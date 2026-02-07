'use client';

import React, { useState, useEffect } from 'react';
import { Customer } from '@/types';
import { formatCurrency, formatDate } from '@/utils/validation';
import Link from 'next/link';

interface CustomerDetailsPageProps {
  params: { id: string };
}

export default function CustomerDetailsPage({ params }: CustomerDetailsPageProps) {
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCustomer = async () => {
      try {
        setLoading(true);
        const response = await fetch(`/api/customers?id=${params.id}`);
        const json = await response.json();

        if (json.success) {
          setCustomer(json.data);
        } else {
          setError('Customer not found');
        }
      } catch (err) {
        setError('Error fetching customer details');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchCustomer();
  }, [params.id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    );
  }

  if (error || !customer) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-3xl mx-auto px-4">
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error || 'Customer not found'}
          </div>
          <Link href="/" className="text-blue-600 hover:text-blue-800">
            ← Back to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  const remainingBalance = customer.projectCost - customer.amountPaid;
  const paymentPercentage = (customer.amountPaid / customer.projectCost) * 100;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-3xl mx-auto px-4">
        {/* Header */}
        <div className="mb-6">
          <Link href="/" className="text-blue-600 hover:text-blue-800 mb-4 inline-block">
            ← Back to Dashboard
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">{customer.clientName}</h1>
          <p className="text-gray-600 mt-2">Customer ID: {customer.id}</p>
        </div>

        {/* Main Details Card */}
        <div className="bg-white rounded-lg shadow p-8 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Left Column */}
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Contact Information</h2>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-600">Officer in Charge</p>
                  <p className="text-lg font-medium text-gray-900">{customer.officerInCharge}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Phone Number</p>
                  <p className="text-lg font-medium text-gray-900">{customer.phoneNumber}</p>
                </div>
                {customer.email && (
                  <div>
                    <p className="text-sm text-gray-600">Email</p>
                    <p className="text-lg font-medium text-gray-900">{customer.email}</p>
                  </div>
                )}
                {customer.address && (
                  <div>
                    <p className="text-sm text-gray-600">Address</p>
                    <p className="text-lg font-medium text-gray-900">{customer.address}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Right Column */}
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Financial Information</h2>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-600">Status</p>
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-sm font-medium mt-1 ${
                      customer.status === 'Paid'
                        ? 'bg-green-100 text-green-800'
                        : customer.status === 'Overdue'
                          ? 'bg-red-100 text-red-800'
                          : customer.status === 'Unpaid'
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-orange-100 text-orange-800'
                    }`}
                  >
                    {customer.status}
                  </span>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Project Cost</p>
                  <p className="text-lg font-medium text-gray-900">
                    {formatCurrency(customer.projectCost)}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Amount Paid</p>
                  <p className="text-lg font-medium text-gray-900">
                    {formatCurrency(customer.amountPaid)}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Remaining Balance</p>
                  <p className="text-lg font-medium text-red-600">{formatCurrency(remainingBalance)}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-8">
            <p className="text-sm text-gray-600 mb-2">Payment Progress</p>
            <div className="w-full bg-gray-200 rounded-full h-4">
              <div
                className="bg-green-500 h-4 rounded-full transition-all duration-300"
                style={{ width: `${Math.min(paymentPercentage, 100)}%` }}
              />
            </div>
            <p className="text-sm text-gray-600 mt-2">{paymentPercentage.toFixed(1)}% paid</p>
          </div>

          {/* Due Date and Notes */}
          <div className="mt-8 pt-6 border-t">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-gray-600">Due Date</p>
                <p className="text-lg font-medium text-gray-900">{customer.dueDate}</p>
              </div>
              {customer.notes && (
                <div>
                  <p className="text-sm text-gray-600">Notes</p>
                  <p className="text-gray-900 mt-1">{customer.notes}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4">
          <Link
            href="/"
            className="px-6 py-2 bg-gray-300 text-gray-800 rounded-lg hover:bg-gray-400"
          >
            Back to Dashboard
          </Link>
          <Link
            href={`/?edit=${customer.id}`}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Edit Customer
          </Link>
        </div>
      </div>
    </div>
  );
}
