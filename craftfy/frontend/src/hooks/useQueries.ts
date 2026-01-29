import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { RankSubmission, UserProfile, AnalyticsData } from '../backend';

// User Profile Queries
export function useGetCallerUserProfile() {
  const { actor, isFetching: actorFetching } = useActor();

  const query = useQuery<UserProfile | null>({
    queryKey: ['currentUserProfile'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });

  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && query.isFetched,
  };
}

export function useSaveCallerUserProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (profile: UserProfile) => {
      if (!actor) throw new Error('Actor not available');
      return actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
    },
  });
}

// Rank Submission Queries
export function useSubmitRankSubmission() {
  const { actor } = useActor();

  return useMutation({
    mutationFn: async (data: { username: string; discordId: string; whatsappNumber: string }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.submitRankSubmission(data.username, data.discordId, data.whatsappNumber);
    },
  });
}

export function useGetAllRankSubmissions() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<Array<[bigint, RankSubmission]>>({
    queryKey: ['rankSubmissions'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllRankSubmissions();
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useGetAnalyticsData() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<AnalyticsData>({
    queryKey: ['analyticsData'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getAnalyticsData();
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useIsCallerAdmin() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<boolean>({
    queryKey: ['isAdmin'],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !actorFetching,
  });
}

// Player Count Query
export function useGetPlayerCount() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<number>({
    queryKey: ['playerCount'],
    queryFn: async () => {
      if (!actor) return 0;
      const count = await actor.getPlayerCount();
      return Number(count);
    },
    enabled: !!actor && !actorFetching,
    refetchInterval: 60000, // Auto-refresh every 60 seconds
    staleTime: 55000, // Consider data stale after 55 seconds
  });
}
