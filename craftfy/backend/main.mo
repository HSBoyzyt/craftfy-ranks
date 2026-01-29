import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Iter "mo:core/Iter";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Text "mo:core/Text";
import Int "mo:core/Int";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";
import OutCall "http-outcalls/outcall";
import Migration "migration";

// Specify the migration in the with clause
(with migration = Migration.run)
actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  public query func transform(input : OutCall.TransformationInput) : async OutCall.TransformationOutput {
    OutCall.transform(input);
  };

  public type UserProfile = {
    name : Text;
  };

  public type RankSubmission = {
    username : Text;
    discordId : Text;
    whatsappNumber : Text;
    timestamp : Time.Time;
  };

  public type AnalyticsData = {
    totalOrders : Nat;
    dailyCounts : [(Text, Nat)];
    submissions : [(Nat, RankSubmission)];
  };

  let userProfiles = Map.empty<Principal, UserProfile>();
  let rankSubmissions = Map.empty<Nat, RankSubmission>();
  var nextSubmissionId : Nat = 0;

  // Player count caching variables
  var cachedPlayerCount : Nat = 0;
  var lastFetchTimestamp : Time.Time = 0;
  let cacheDuration : Int = 60_000_000_000; // 60 seconds in nanoseconds

  // User Profile Management
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view profiles other than their own");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Rank Submission Management
  public shared ({ caller }) func submitRankSubmission(
    username : Text,
    discordId : Text,
    whatsappNumber : Text,
  ) : async Nat {
    let submissionId = nextSubmissionId;
    let submission : RankSubmission = {
      username;
      discordId;
      whatsappNumber;
      timestamp = Time.now();
    };
    rankSubmissions.add(submissionId, submission);
    nextSubmissionId += 1;
    submissionId;
  };

  public query ({ caller }) func getAllRankSubmissions() : async [(Nat, RankSubmission)] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view all rank submissions");
    };
    rankSubmissions.entries().toArray();
  };

  public query ({ caller }) func getRankSubmission(id : Nat) : async ?RankSubmission {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view rank submissions");
    };
    rankSubmissions.get(id);
  };

  public query func getRankSubmissionCount() : async Nat {
    rankSubmissions.size();
  };

  public shared ({ caller }) func clearAllSubmissions() : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can clear all submissions");
    };
    rankSubmissions.clear();
    nextSubmissionId := 0;
  };

  public query ({ caller }) func getAnalyticsData() : async AnalyticsData {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can access analytics data");
    };

    let totalOrders = rankSubmissions.size();
    let dailyCounts = Map.empty<Text, Nat>();
    for ((_, submission) in rankSubmissions.entries()) {
      let day = timestampToDay(submission.timestamp);
      let currentCount = switch (dailyCounts.get(day)) {
        case (null) { 0 };
        case (?count) { count };
      };
      dailyCounts.add(day, currentCount + 1);
    };

    let dailyCountsArray = dailyCounts.toArray();
    let submissions = rankSubmissions.entries().toArray();

    {
      totalOrders;
      dailyCounts = dailyCountsArray;
      submissions;
    };
  };

  func timestampToDay(timestamp : Time.Time) : Text {
    let seconds = timestamp / 1_000_000_000;
    let days = seconds / (24 * 60 * 60);
    days.toText();
  };

  // Live Player Count Functionality
  public shared ({ caller }) func getPlayerCount() : async Nat {
    let currentTime = Time.now();

    if (currentTime - lastFetchTimestamp < cacheDuration) {
      return cachedPlayerCount;
    };

    switch (await fetchPlayerCountFromExternal()) {
      case (#ok(count)) {
        cachedPlayerCount := count;
        lastFetchTimestamp := currentTime;
        count;
      };
      case (#err(_)) {
        cachedPlayerCount;
      };
    };
  };

  func fetchPlayerCountFromExternal() : async {
    #ok : Nat;
    #err : Text;
  } {
    try {
      let apiUrl = "https://api.mclive.com/status/java/craftfy.apexmc.co";
      let headers = [{ name = "Accept"; value = "application/json" }];
      let responseText = await OutCall.httpGetRequest(apiUrl, headers, transform);
      let playerCount = parsePlayerCountFromJson(responseText);

      switch (playerCount) {
        case (?count) { #ok(count) };
        case (null) { #err("Failed to parse player count from external API") };
      };
    } catch (e) {
      #err("HTTP request failed");
    };
  };

  func parsePlayerCountFromJson(json : Text) : ?Nat {
    let playerCountPattern = "\"playerCount\":";
    if (not json.contains(#text playerCountPattern)) {
      return null;
    };

    if (json.size() > playerCountPattern.size()) {
      let afterKey = json.trimStart(
        #text playerCountPattern
      );
      var numText = "";
      label l for (char in afterKey.chars()) {
        if (char == ',' or char == '}' or char == ' ') {
          break l;
        };
        numText #= Text.fromChar(char);
      };

      switch (Nat.fromText(numText)) {
        case (?count) { ?count };
        case (null) { null };
      };
    } else { null };
  };
};
