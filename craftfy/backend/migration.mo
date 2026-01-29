import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Time "mo:core/Time";
import Principal "mo:core/Principal";

module {
  type OldUserProfile = {
    name : Text;
  };

  type OldRankSubmission = {
    username : Text;
    discordId : Text;
    whatsappNumber : Text;
    timestamp : Time.Time;
  };

  type OldActor = {
    userProfiles : Map.Map<Principal, OldUserProfile>;
    rankSubmissions : Map.Map<Nat, OldRankSubmission>;
    nextSubmissionId : Nat;
  };

  type NewUserProfile = {
    name : Text;
  };

  type NewRankSubmission = {
    username : Text;
    discordId : Text;
    whatsappNumber : Text;
    timestamp : Time.Time;
  };

  type NewActor = {
    userProfiles : Map.Map<Principal, NewUserProfile>;
    rankSubmissions : Map.Map<Nat, NewRankSubmission>;
    nextSubmissionId : Nat;
    cachedPlayerCount : Nat;
    lastFetchTimestamp : Time.Time;
    cacheDuration : Int;
  };

  public func run(old : OldActor) : NewActor {
    { old with cachedPlayerCount = 0; lastFetchTimestamp = 0; cacheDuration = 60_000_000_000 };
  };
};
