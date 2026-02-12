import { useQuery } from '@tanstack/react-query'
import {
  mockGetStats,
  mockGetFrontOfficeDistribution,
  mockGetMFDistribution,
} from '../api/mockStore'
import type {
  MockStats,
  FrontOfficeDistribution,
  MFDistribution,
} from '../api/mockStore'

const useMock = () => !import.meta.env.VITE_BASE_URL || import.meta.env.VITE_USE_MOCK === 'true'

export function useStats() {
  return useQuery({
    queryKey: ['stats'],
    queryFn: (): Promise<MockStats> => Promise.resolve(mockGetStats()),
    enabled: useMock(),
    staleTime: 0, // Always refetch so dashboard updates in real time
    refetchOnMount: 'always',
  })
}

export function useFrontOfficeDistribution() {
  return useQuery({
    queryKey: ['stats', 'front-office'],
    queryFn: (): Promise<FrontOfficeDistribution> =>
      Promise.resolve(mockGetFrontOfficeDistribution()),
    enabled: useMock(),
    staleTime: 0,
    refetchOnMount: 'always',
  })
}

export function useMFDistribution() {
  return useQuery({
    queryKey: ['stats', 'mf'],
    queryFn: (): Promise<MFDistribution> => Promise.resolve(mockGetMFDistribution()),
    enabled: useMock(),
    staleTime: 0,
    refetchOnMount: 'always',
  })
}
