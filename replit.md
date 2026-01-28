# DashFood - Food Delivery Analytics Dashboard

## Overview

DashFood is a full-stack analytics dashboard for food delivery operations. It provides real-time insights across three key areas: operational metrics (delivery times, delays, agent performance), business intelligence (revenue, payment modes), and sustainability tracking (restaurant food donation programs). The application ingests data from an Excel dataset and presents aggregated KPIs through interactive charts and visualizations.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight alternative to React Router)
- **State Management**: TanStack React Query for server state and caching
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **UI Components**: Shadcn/ui component library (New York style) built on Radix UI primitives
- **Charts**: Recharts for data visualization (bar charts, pie charts, scatter plots, radial charts)
- **Build Tool**: Vite with HMR support

The frontend follows a component-based architecture with:
- `pages/` - Route-level components (Dashboard)
- `components/dashboard/` - Feature sections (Operational, Business, Sustainability)
- `components/layout/` - Shell and navigation components
- `components/ui/` - Reusable Shadcn components
- `hooks/` - Custom React hooks for data fetching

### Backend Architecture
- **Framework**: Express.js 5 with TypeScript
- **Runtime**: Node.js with tsx for development
- **API Pattern**: REST endpoints defined in shared route schemas with Zod validation
- **Database ORM**: Drizzle ORM with PostgreSQL dialect

The backend uses a layered architecture:
- `server/index.ts` - Express app setup and middleware
- `server/routes.ts` - API route handlers with data seeding logic
- `server/storage.ts` - Database access layer implementing IStorage interface
- `server/db.ts` - Database connection pool configuration

### Data Layer
- **Database**: PostgreSQL (connection via DATABASE_URL environment variable)
- **Schema**: Single `orders` table storing delivery order data with fields for city, agent, restaurant, order value, delivery metrics, payment mode, weather conditions, and donation status
- **Migrations**: Drizzle Kit for schema management (`db:push` command)
- **Data Seeding**: Automatic import from Excel file on first run using xlsx library

### Shared Code
- `shared/schema.ts` - Drizzle table definitions and TypeScript types
- `shared/routes.ts` - API contract definitions with Zod schemas for type-safe client-server communication

### Build Process
- Development: Vite dev server with Express backend proxy
- Production: esbuild bundles server code, Vite builds static frontend assets
- Output: `dist/` directory with `index.cjs` (server) and `public/` (frontend)

## External Dependencies

### Database
- **PostgreSQL**: Primary data store, connected via `DATABASE_URL` environment variable
- **connect-pg-simple**: Session storage for Express (available but sessions not currently implemented)

### Data Processing
- **xlsx**: Excel file parsing for initial data seeding from `attached_assets/food_delivery_dataset_1769595834320.xlsx`
- **drizzle-orm**: Type-safe database queries and schema management
- **drizzle-zod**: Automatic Zod schema generation from Drizzle tables

### Frontend Libraries
- **@tanstack/react-query**: Server state management with caching
- **recharts**: Chart rendering library
- **Radix UI**: Headless UI primitives (dialog, dropdown, tabs, etc.)
- **class-variance-authority**: Component variant styling
- **date-fns**: Date manipulation utilities

### Development Tools
- **Vite**: Frontend build and HMR
- **esbuild**: Server bundling for production
- **Replit plugins**: Runtime error overlay, cartographer, dev banner (development only)