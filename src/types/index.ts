// User roles for access control
export enum UserRole {
  ADMIN = 'admin',
  MANAGER = 'manager',
  USER = 'user',
}

// Customer status types
export enum CustomerStatus {
  PAID = 'Paid',
  OVERDUE = 'Overdue',
  UNPAID = 'Unpaid',
  PARTIAL = 'Partial',
}

// Customer model
export interface Customer {
  id: string;
  clientName: string;
  officerInCharge: string;
  phoneNumber: string;
  status: CustomerStatus;
  projectCost: number;
  amountPaid: number;
  dueDate: string;
  email?: string;
  address?: string;
  notes?: string;
}

// Create/Update customer payload
export interface CreateUpdateCustomerPayload {
  clientName: string;
  officerInCharge: string;
  phoneNumber: string;
  status: CustomerStatus;
  projectCost: number;
  amountPaid: number;
  dueDate: string;
  email?: string;
  address?: string;
  notes?: string;
}

// API response types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// Filter and search options
export interface FilterOptions {
  status?: CustomerStatus;
  searchTerm?: string;
  startDate?: string;
  endDate?: string;
}

// User context type
export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}
