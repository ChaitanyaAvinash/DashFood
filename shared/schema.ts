import { pgTable, text, serial, integer, boolean, real, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const orders = pgTable("orders", {
  id: serial("id").primaryKey(),
  orderId: text("order_id").notNull(),
  city: text("city").notNull(),
  agentId: text("agent_id"),
  restaurantId: text("restaurant_id"),
  isDonating: boolean("is_donating").default(false),
  orderValue: real("order_value").notNull(),
  deliveryTime: integer("delivery_time"), // in minutes
  delay: integer("delay"), // in minutes
  paymentMode: text("payment_mode"),
  timeSlot: text("time_slot"),
  weather: text("weather"),
  rating: real("rating"),
});

export const insertOrderSchema = createInsertSchema(orders).omit({ id: true });

export type Order = typeof orders.$inferSelect;
export type InsertOrder = z.infer<typeof insertOrderSchema>;

// API Response Types

export interface OperationalKPIs {
  avgDeliveryTime: number;
  avgDelay: number;
  onTimeDeliveryRate: number; // percentage
  delayByCity: { city: string; avgDelay: number }[];
  delayByTimeSlot: { timeSlot: string; avgDelay: number }[];
  delayByWeather: { weather: string; avgDelay: number }[];
  agentPerformance: { agentId: string; avgRating: number; totalOrders: number }[];
}

export interface BusinessKPIs {
  totalRevenue: number;
  revenueByCity: { city: string; revenue: number }[];
  ordersByPaymentMode: { mode: string; count: number }[];
  orderValueVsDelay: { orderValue: number; delay: number }[]; // For scatter plot
}

export interface SustainabilityKPIs {
  percentRestaurantsDonating: number;
  percentOrdersDonating: number;
  avgRatingDonating: number;
  avgRatingNonDonating: number;
  cityWiseDonation: { city: string; participationRate: number }[];
}

export interface DashboardData {
  operational: OperationalKPIs;
  business: BusinessKPIs;
  sustainability: SustainabilityKPIs;
}
