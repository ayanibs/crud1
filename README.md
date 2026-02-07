This is a [Next.js](https://nextjs.org) project for Customer CRUD Management.

## Getting Started

First, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the Customer Management Dashboard.

## Features

✅ List/Table view with search & filters
✅ Create and edit forms with validation
✅ View details page
✅ Delete action with confirmation
✅ Role-based access controls (Admin, Manager, User)
✅ Payment tracking and progress visualization
✅ Real-time search and filtering
✅ Responsive design with Tailwind CSS

## Tech Stack

- Next.js 16+ (App Router)
- TypeScript
- Tailwind CSS
- React Context API

## Project Structure

- `src/app/` - Pages and API routes
- `src/components/` - Reusable components
- `src/context/` - Authentication context
- `src/types/` - TypeScript types
- `src/utils/` - Validation and utilities

## API Endpoints

- `GET /api/customers` - Get all customers or search
- `GET /api/customers?id=C001` - Get single customer
- `POST /api/customers` - Create new customer
- `PUT /api/customers?id=C001` - Update customer
- `DELETE /api/customers?id=C001` - Delete customer

## User Roles

- **Admin**: Full permissions (CRUD)
- **Manager**: Create, read, and update
- **User**: Read-only access

## Development Commands

```bash
npm run build    # Build for production
npm start        # Start production server
npm run lint     # Run ESLint
```

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
