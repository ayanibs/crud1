'use client';

import React from 'react';
import { Customer, CustomerStatus } from '@/types';
import { formatCurrency } from '@/utils/validation';
import Link from 'next/link';

interface CustomerTableProps {
  customers: Customer[];
  onDelete: (id: string) => void;
  onEdit: (customer: Customer) => void;
}

const statusColors: Record<CustomerStatus, string> = {
  Paid: 'bg-green-100 text-green-800',
  Overdue: 'bg-red-100 text-red-800',
  Unpaid: 'bg-yellow-100 text-yellow-800',
  Partial: 'bg-orange-100 text-orange-800',
};

export function CustomerTable({
  customers,
  onDelete,
  onEdit,
}: CustomerTableProps) {
  return (
    <div className="overflow-x-auto bg-white rounded-lg shadow">
      <table className="w-full">
        <thead className="bg-gray-100 border-b">
          <tr>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">ID</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
              Client Name
            </th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
              Officer in Charge
            </th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
              Phone Number
            </th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
              Project Cost
            </th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
              Amount Paid
            </th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Due Date</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Actions</th>
          </tr>
        </thead>
        <tbody>
          {customers.length === 0 ? (
            <tr>
              <td colSpan={9} className="px-6 py-8 text-center text-gray-500">
                No customers found
              </td>
            </tr>
          ) : (
            customers.map((customer) => (
              <tr key={customer.id} className="border-b hover:bg-gray-50">
                <td className="px-6 py-4 text-sm text-gray-900">{customer.id}</td>
                <td className="px-6 py-4 text-sm text-gray-900">{customer.clientName}</td>
                <td className="px-6 py-4 text-sm text-gray-900">{customer.officerInCharge}</td>
                <td className="px-6 py-4 text-sm text-gray-900">{customer.phoneNumber}</td>
                <td className="px-6 py-4 text-sm">
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                      statusColors[customer.status]
                    }`}
                  >
                    {customer.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-900">
                  {formatCurrency(customer.projectCost)}
                </td>
                <td className="px-6 py-4 text-sm text-gray-900">
                  {formatCurrency(customer.amountPaid)}
                </td>
                <td className="px-6 py-4 text-sm text-gray-900">{customer.dueDate}</td>
                <td className="px-6 py-4 text-sm">
                  <div className="flex gap-2">
                    <Link
                      href={`/customers/${customer.id}`}
                      className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 text-xs"
                    >
                      View
                    </Link>
                    <button
                      onClick={() => onEdit(customer)}
                      className="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600 text-xs"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => {
                        if (window.confirm('Are you sure you want to delete this customer?')) {
                          onDelete(customer.id);
                        }
                      }}
                      className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 text-xs"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
