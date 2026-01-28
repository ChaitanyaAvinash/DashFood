import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import xlsx from "xlsx";
import fs from "fs";
import path from "path";
import { type InsertOrder } from "@shared/schema";

async function seedData() {
  const hasData = await storage.hasOrders();
  if (hasData) {
    console.log("Database already has data, skipping seed.");
    return;
  }

  const filePath = path.join(process.cwd(), "attached_assets", "food_delivery_dataset_1769595834320.xlsx");
  if (!fs.existsSync(filePath)) {
    console.error("Dataset file not found at:", filePath);
    return;
  }

  console.log("Seeding data from:", filePath);
  try {
    const workbook = xlsx.readFile(filePath);
    const sheetName = workbook.SheetNames[0];
    const sheet = workbook.Sheets[sheetName];
    const jsonData = xlsx.utils.sheet_to_json(sheet);

    console.log(`Found ${jsonData.length} rows in Excel.`);
    if (jsonData.length > 0) {
      console.log("First row keys:", Object.keys(jsonData[0]));
      console.log("First row sample:", JSON.stringify(jsonData[0]));
    }

    const ordersToInsert: InsertOrder[] = jsonData.map((row: any) => {
      // Map Excel columns to Schema
      // Keys based on log inspection:
      // 'Order_ID', 'City', 'Restaurant Type', 'Order Value', 'Estimated_Time_Min', 
      // 'Delivery_Time_Min', 'Distance_km', 'Weather', 'Order Time Slot', 'Customer Rating', 
      // 'Delay_Min', 'Delivery Status', 'Restaurant_Name', 'Agent_ID', 'Payment_Mode', 
      // 'Order_DateTime', 'Donates_Leftover_Food'

      return {
        orderId: String(row['Order_ID'] || Math.random().toString(36).substring(7)),
        city: String(row['City'] || 'Unknown'),
        agentId: String(row['Agent_ID'] || 'Unknown'),
        restaurantId: String(row['Restaurant_Name'] || 'Unknown'),
        orderValue: Number(row['Order Value'] || 0),
        deliveryTime: Number(row['Delivery_Time_Min'] || 0),
        delay: Number(row['Delay_Min'] || 0),
        paymentMode: String(row['Payment_Mode'] || 'Unknown'),
        timeSlot: String(row['Order Time Slot'] || 'Unknown'),
        weather: String(row['Weather'] || 'Unknown'),
        rating: Number(row['Customer Rating'] || 0),
        isDonating: (String(row['Donates_Leftover_Food'] || 'No').toLowerCase() === 'yes'),
      };
    });

    await storage.createOrders(ordersToInsert);
    console.log("Seeding complete.");

  } catch (error) {
    console.error("Error seeding data:", error);
  }
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Seed data on startup
  seedData();

  app.get(api.dashboard.getAll.path, async (req, res) => {
    try {
      const data = await storage.getDashboardData();
      res.json(data);
    } catch (error) {
      console.error("Dashboard error:", error);
      res.status(500).json({ message: "Internal Server Error" });
    }
  });

  app.get(api.dashboard.listOrders.path, async (req, res) => {
    try {
      const limit = Number(req.query.limit) || 100;
      const offset = Number(req.query.offset) || 0;
      const orders = await storage.getOrders(limit, offset);
      res.json(orders);
    } catch (error) {
      res.status(500).json({ message: "Internal Server Error" });
    }
  });

  return httpServer;
}
