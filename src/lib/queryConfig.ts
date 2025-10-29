export const QUERY_STALE_TIME = {
  VERY_SHORT: 5000, // 5 segundos
  SHORT: 1000 * 60 * 2, // 2 minutos
  MEDIUM: 1000 * 60 * 5, // 5 minutos
  LONG: 1000 * 60 * 10, // 10 minutos
} as const;

export const QUERY_GC_TIME = {
  VERY_SHORT: 1000 * 60, // 1 minuto
  SHORT: 1000 * 60 * 5, // 5 minutos
  MEDIUM: 1000 * 60 * 10, // 10 minutos
  LONG: 1000 * 60 * 15, // 15 minutos
} as const;

export const DEFAULT_QUERY_CONFIG = {
  TABLE: {
    staleTime: QUERY_STALE_TIME.SHORT,
    gcTime: QUERY_GC_TIME.SHORT,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    refetchInterval: false,
    retry: 1,
  },

  CHART: {
    staleTime: QUERY_STALE_TIME.SHORT,
    gcTime: QUERY_GC_TIME.SHORT,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    refetchInterval: false,
    retry: 1,
  },

  STATIC: {
    staleTime: QUERY_STALE_TIME.LONG,
    gcTime: QUERY_GC_TIME.LONG,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    refetchInterval: false,
    retry: 2,
  },

  REALTIME: {
    staleTime: QUERY_STALE_TIME.VERY_SHORT,
    gcTime: QUERY_GC_TIME.VERY_SHORT,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    refetchInterval: false,
    retry: 1,
  },
} as const;

const LOCAVIBE_COMPANY_IDS = [
  "667dd6ca31c5299c260f03c7",
  "6682e72dc971929a2b6b0535",
  "66fde275917d4974519ae9d5",
  "6780f3a1ecda5f13e36ca402",
  "660d645aa93c4765bfc6f155",
  "68cae0ddcb4fd94eb33c8dd0",
];

export const createApiParams = (
  selectedPartners: string[] = [],
  selectedCompanies: string[] = [],
  userAccessPartners: { id: string }[] = [],
  userAccessCompanies: { id: string }[] = [],
  additionalParams: Record<string, unknown> = {},
  filterLocavibeIds: boolean = false,
) => {
  let finalSelectedPartners = selectedPartners;
  let finalUserAccessPartners = userAccessPartners.map((p) => p.id);

  if (filterLocavibeIds) {
    finalSelectedPartners = selectedPartners.filter(
      (partnerId) => !LOCAVIBE_COMPANY_IDS.includes(partnerId),
    );

    finalUserAccessPartners = userAccessPartners
      .map((p) => p.id)
      .filter((partnerId) => !LOCAVIBE_COMPANY_IDS.includes(partnerId));
  }

  return {
    userAccessPartners: JSON.stringify(
      selectedPartners.length > 0
        ? finalSelectedPartners
        : finalUserAccessPartners,
    ),
    userAccessCompanies: JSON.stringify(
      selectedCompanies.length > 0
        ? selectedCompanies
        : userAccessCompanies.map((c) => c.id),
    ),
    ...additionalParams,
  };
};
