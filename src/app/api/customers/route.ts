import { NextRequest, NextResponse } from 'next/server';
import { Customer, CreateUpdateCustomerPayload, ApiResponse, CustomerStatus } from '@/types';

// Mock database - in production, use a real database
let customers: Customer[] = [
  {
    id: 'C001',
    clientName: 'Metro Solutions Group',
    officerInCharge: 'Emily Rodriguez',
    phoneNumber: '(+63) 123 456 7890',
    status: CustomerStatus.PAID,
    projectCost: 145000,
    amountPaid: 72500,
    dueDate: '01/25/2026',
    email: 'contact@metrosolutions.org',
    address: '123 Business Ave, Metro City',
  },
  {
    id: 'C002',
    clientName: 'Metro Solutions Group',
    officerInCharge: 'Emily Rodriguez',
    phoneNumber: '(+63) 123 456 7890',
    status: CustomerStatus.OVERDUE,
    projectCost: 145000,
    amountPaid: 72500,
    dueDate: '01/25/2026',
    email: 'billing@metrosolutions.org',
    address: '123 Business Ave, Metro City',
  },
  {
    id: 'C003',
    clientName: 'Metro Solutions Group',
    officerInCharge: 'Emily Rodriguez',
    phoneNumber: '(+63) 123 456 7890',
    status: CustomerStatus.UNPAID,
    projectCost: 145000,
    amountPaid: 72500,
    dueDate: '01/25/2026',
    email: 'accounts@metrosolutions.org',
    address: '123 Business Ave, Metro City',
  },
  {
    id: 'C004',
    clientName: 'Metro Solutions Group',
    officerInCharge: 'Emily Rodriguez',
    phoneNumber: '(+63) 123 456 7890',
    status: CustomerStatus.PARTIAL,
    projectCost: 145000,
    amountPaid: 72500,
    dueDate: '01/25/2026',
    email: 'admin@metrosolutions.org',
    address: '123 Business Ave, Metro City',
  },
];

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (id) {
      // Get single customer
      const customer = customers.find((c) => c.id === id);
      if (!customer) {
        return NextResponse.json<ApiResponse<null>>(
          { success: false, error: 'Customer not found' },
          { status: 404 }
        );
      }
      return NextResponse.json<ApiResponse<Customer>>(
        { success: true, data: customer },
        { status: 200 }
      );
    }

    // Get all customers with optional filtering
    const status = searchParams.get('status');
    const searchTerm = searchParams.get('search');

    let filtered = customers;

    if (status) {
      filtered = filtered.filter((c) => c.status === status);
    }

    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(
        (c) =>
          c.clientName.toLowerCase().includes(term) ||
          c.officerInCharge.toLowerCase().includes(term) ||
          c.phoneNumber.includes(term) ||
          c.id.toLowerCase().includes(term)
      );
    }

    return NextResponse.json<ApiResponse<Customer[]>>(
      { success: true, data: filtered },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json<ApiResponse<null>>(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body: CreateUpdateCustomerPayload = await request.json();

    // Validation
    if (
      !body.clientName ||
      !body.officerInCharge ||
      !body.phoneNumber ||
      body.projectCost === undefined ||
      body.amountPaid === undefined
    ) {
      return NextResponse.json<ApiResponse<null>>(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const newCustomer: Customer = {
      id: `C${String(customers.length + 1).padStart(3, '0')}`,
      ...body,
    };

    customers.push(newCustomer);

    return NextResponse.json<ApiResponse<Customer>>(
      { success: true, data: newCustomer, message: 'Customer created successfully' },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json<ApiResponse<null>>(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json<ApiResponse<null>>(
        { success: false, error: 'Customer ID is required' },
        { status: 400 }
      );
    }

    const body: CreateUpdateCustomerPayload = await request.json();
    const customerIndex = customers.findIndex((c) => c.id === id);

    if (customerIndex === -1) {
      return NextResponse.json<ApiResponse<null>>(
        { success: false, error: 'Customer not found' },
        { status: 404 }
      );
    }

    customers[customerIndex] = {
      ...customers[customerIndex],
      ...body,
    };

    return NextResponse.json<ApiResponse<Customer>>(
      {
        success: true,
        data: customers[customerIndex],
        message: 'Customer updated successfully',
      },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json<ApiResponse<null>>(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json<ApiResponse<null>>(
        { success: false, error: 'Customer ID is required' },
        { status: 400 }
      );
    }

    const customerIndex = customers.findIndex((c) => c.id === id);

    if (customerIndex === -1) {
      return NextResponse.json<ApiResponse<null>>(
        { success: false, error: 'Customer not found' },
        { status: 404 }
      );
    }

    const deletedCustomer = customers[customerIndex];
    customers.splice(customerIndex, 1);

    return NextResponse.json<ApiResponse<Customer>>(
      {
        success: true,
        data: deletedCustomer,
        message: 'Customer deleted successfully',
      },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json<ApiResponse<null>>(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
