import { CreateUpdateCustomerPayload } from '@/types';

export interface ValidationErrors {
  [key: string]: string;
}

export const validateCustomerForm = (
  data: Partial<CreateUpdateCustomerPayload>
): ValidationErrors => {
  const errors: ValidationErrors = {};

  if (!data.clientName?.trim()) {
    errors.clientName = 'Client name is required';
  }

  if (!data.officerInCharge?.trim()) {
    errors.officerInCharge = 'Officer in charge is required';
  }

  if (!data.phoneNumber?.trim()) {
    errors.phoneNumber = 'Phone number is required';
  } else if (!/^[\d\s\-\+\(\)]{7,}$/.test(data.phoneNumber)) {
    errors.phoneNumber = 'Please enter a valid phone number';
  }

  if (!data.status) {
    errors.status = 'Status is required';
  }

  if (data.projectCost === undefined || data.projectCost === null) {
    errors.projectCost = 'Project cost is required';
  } else if (data.projectCost < 0) {
    errors.projectCost = 'Project cost must be a positive number';
  }

  if (data.amountPaid === undefined || data.amountPaid === null) {
    errors.amountPaid = 'Amount paid is required';
  } else if (data.amountPaid < 0) {
    errors.amountPaid = 'Amount paid must be a positive number';
  } else if (data.amountPaid > (data.projectCost || 0)) {
    errors.amountPaid = 'Amount paid cannot exceed project cost';
  }

  if (!data.dueDate) {
    errors.dueDate = 'Due date is required';
  }

  if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = 'Please enter a valid email address';
  }

  return errors;
};

export const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(value);
};

export const formatDate = (dateString: string): string => {
  try {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(date);
  } catch {
    return dateString;
  }
};
