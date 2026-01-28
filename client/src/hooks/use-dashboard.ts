import { useQuery } from "@tanstack/react-query";
import { api } from "@shared/routes";

export function useDashboardData() {
  return useQuery({
    queryKey: [api.dashboard.getAll.path],
    queryFn: async () => {
      const res = await fetch(api.dashboard.getAll.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch dashboard data");
      return api.dashboard.getAll.responses[200].parse(await res.json());
    },
  });
}

export function useOrdersList(limit = 100, offset = 0) {
  return useQuery({
    queryKey: [api.dashboard.listOrders.path, limit, offset],
    queryFn: async () => {
      const url = `${api.dashboard.listOrders.path}?limit=${limit}&offset=${offset}`;
      const res = await fetch(url, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch orders");
      return api.dashboard.listOrders.responses[200].parse(await res.json());
    },
  });
}
