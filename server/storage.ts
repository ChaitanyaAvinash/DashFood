import { db } from "./db";
import { orders, type InsertOrder, type Order, type DashboardData } from "@shared/schema";
import { eq, sql } from "drizzle-orm";

export interface IStorage {
  getOrders(limit?: number, offset?: number): Promise<Order[]>;
  createOrder(order: InsertOrder): Promise<Order>;
  createOrders(ordersList: InsertOrder[]): Promise<void>;
  getDashboardData(): Promise<DashboardData>;
  hasOrders(): Promise<boolean>;
}

export class DatabaseStorage implements IStorage {
  async getOrders(limit = 100, offset = 0): Promise<Order[]> {
    return await db.select().from(orders).limit(limit).offset(offset);
  }

  async createOrder(order: InsertOrder): Promise<Order> {
    const [newOrder] = await db.insert(orders).values(order).returning();
    return newOrder;
  }

  async createOrders(ordersList: InsertOrder[]): Promise<void> {
    if (ordersList.length === 0) return;
    // Batch insert for performance
    const batchSize = 1000;
    for (let i = 0; i < ordersList.length; i += batchSize) {
      const batch = ordersList.slice(i, i + batchSize);
      await db.insert(orders).values(batch);
    }
  }

  async hasOrders(): Promise<boolean> {
    const [result] = await db.select({ count: sql`count(*)` }).from(orders);
    return Number(result.count) > 0;
  }

  async getDashboardData(): Promise<DashboardData> {
    // Fetch all needed data. For very large datasets, this should be done via SQL aggregation.
    // For this dashboard, we'll fetch raw data and aggregate in application logic for flexibility 
    // unless performance becomes an issue.
    const allOrders = await db.select().from(orders);

    // --- Operational KPIs ---
    const totalOrders = allOrders.length;
    const avgDeliveryTime = totalOrders > 0 
      ? allOrders.reduce((sum, o) => sum + (o.deliveryTime || 0), 0) / totalOrders 
      : 0;
    
    const avgDelay = totalOrders > 0
      ? allOrders.reduce((sum, o) => sum + (o.delay || 0), 0) / totalOrders
      : 0;

    // Assuming "On Time" means delay <= 0 or some threshold. Let's assume <= 0 delay is on time.
    const onTimeOrders = allOrders.filter(o => (o.delay || 0) <= 0).length;
    const onTimeDeliveryRate = totalOrders > 0 ? (onTimeOrders / totalOrders) * 100 : 0;

    // Aggregations helpers
    const groupBy = (key: keyof Order) => {
      const groups: Record<string, Order[]> = {};
      for (const o of allOrders) {
        const val = String(o[key] || 'Unknown');
        if (!groups[val]) groups[val] = [];
        groups[val].push(o);
      }
      return groups;
    };

    const avg = (items: Order[], key: keyof Order) => {
      if (items.length === 0) return 0;
      return items.reduce((sum, o) => sum + (Number(o[key]) || 0), 0) / items.length;
    };

    const delayByCity = Object.entries(groupBy('city')).map(([city, items]) => ({
      city,
      avgDelay: avg(items, 'delay')
    }));

    const delayByTimeSlot = Object.entries(groupBy('timeSlot')).map(([slot, items]) => ({
      timeSlot: slot,
      avgDelay: avg(items, 'delay')
    }));

    const delayByWeather = Object.entries(groupBy('weather')).map(([weather, items]) => ({
      weather,
      avgDelay: avg(items, 'delay')
    }));

    // Agent Performance (Avg Rating)
    const agentGroups = groupBy('agentId');
    const agentPerformance = Object.entries(agentGroups).map(([agentId, items]) => ({
      agentId,
      avgRating: avg(items, 'rating'),
      totalOrders: items.length
    })).sort((a, b) => b.avgRating - a.avgRating).slice(0, 10); // Top 10 agents

    // --- Business KPIs ---
    const totalRevenue = allOrders.reduce((sum, o) => sum + o.orderValue, 0);

    const revenueByCity = Object.entries(groupBy('city')).map(([city, items]) => ({
      city,
      revenue: items.reduce((sum, o) => sum + o.orderValue, 0)
    }));

    const ordersByPaymentMode = Object.entries(groupBy('paymentMode')).map(([mode, items]) => ({
      mode,
      count: items.length
    }));

    // Scatter plot data: sample or all? Let's take all.
    const orderValueVsDelay = allOrders.map(o => ({
      orderValue: o.orderValue,
      delay: o.delay || 0
    }));

    // --- Sustainability KPIs ---
    // Percent Restaurants Donating
    const restaurantGroups = groupBy('restaurantId');
    const totalRestaurants = Object.keys(restaurantGroups).length;
    const donatingRestaurants = Object.values(restaurantGroups).filter(items => 
      items.some(o => o.isDonating)
    ).length;
    const percentRestaurantsDonating = totalRestaurants > 0 
      ? (donatingRestaurants / totalRestaurants) * 100 
      : 0;

    const donatingOrders = allOrders.filter(o => o.isDonating).length;
    const percentOrdersDonating = totalOrders > 0 
      ? (donatingOrders / totalOrders) * 100 
      : 0;

    const donatingItems = allOrders.filter(o => o.isDonating);
    const nonDonatingItems = allOrders.filter(o => !o.isDonating);

    const avgRatingDonating = avg(donatingItems, 'rating');
    const avgRatingNonDonating = avg(nonDonatingItems, 'rating');

    const cityWiseDonation = Object.entries(groupBy('city')).map(([city, items]) => {
      const donatingInCity = items.filter(o => o.isDonating).length;
      return {
        city,
        participationRate: items.length > 0 ? (donatingInCity / items.length) * 100 : 0
      };
    });

    return {
      operational: {
        avgDeliveryTime,
        avgDelay,
        onTimeDeliveryRate,
        delayByCity,
        delayByTimeSlot,
        delayByWeather,
        agentPerformance
      },
      business: {
        totalRevenue,
        revenueByCity,
        ordersByPaymentMode,
        orderValueVsDelay
      },
      sustainability: {
        percentRestaurantsDonating,
        percentOrdersDonating,
        avgRatingDonating,
        avgRatingNonDonating,
        cityWiseDonation
      }
    };
  }
}

export const storage = new DatabaseStorage();
