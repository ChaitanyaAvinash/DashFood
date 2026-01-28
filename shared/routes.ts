import { z } from 'zod';
import { insertOrderSchema } from './schema';

export const api = {
  dashboard: {
    getAll: {
      method: 'GET' as const,
      path: '/api/dashboard',
      responses: {
        200: z.object({
          operational: z.object({
            avgDeliveryTime: z.number(),
            avgDelay: z.number(),
            onTimeDeliveryRate: z.number(),
            delayByCity: z.array(z.object({ city: z.string(), avgDelay: z.number() })),
            delayByTimeSlot: z.array(z.object({ timeSlot: z.string(), avgDelay: z.number() })),
            delayByWeather: z.array(z.object({ weather: z.string(), avgDelay: z.number() })),
            agentPerformance: z.array(z.object({ agentId: z.string(), avgRating: z.number(), totalOrders: z.number() })),
          }),
          business: z.object({
            totalRevenue: z.number(),
            revenueByCity: z.array(z.object({ city: z.string(), revenue: z.number() })),
            ordersByPaymentMode: z.array(z.object({ mode: z.string(), count: z.number() })),
            orderValueVsDelay: z.array(z.object({ orderValue: z.number(), delay: z.number() })),
          }),
          sustainability: z.object({
            percentRestaurantsDonating: z.number(),
            percentOrdersDonating: z.number(),
            avgRatingDonating: z.number(),
            avgRatingNonDonating: z.number(),
            cityWiseDonation: z.array(z.object({ city: z.string(), participationRate: z.number() })),
          }),
        }),
      },
    },
    // Useful for debugging or raw data view if needed
    listOrders: {
      method: 'GET' as const,
      path: '/api/orders',
      input: z.object({
        limit: z.coerce.number().optional().default(100),
        offset: z.coerce.number().optional().default(0),
      }).optional(),
      responses: {
        200: z.array(insertOrderSchema),
      },
    }
  },
};
