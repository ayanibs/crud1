'use client';

import React, { useState, useEffect } from 'react';
import { Customer, CustomerStatus } from '@/types';
import { CustomerTable } from '@/components/CustomerTable';
import { CustomerForm } from '@/components/CustomerForm';
import { useAuth } from '@/context/AuthContext';
import { UserRole } from '@/types';

export default function DashboardPage() {
  const { user, hasRole } = useAuth();
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [filteredCustomers, setFilteredCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<CustomerStatus | ''>('');
  const [showForm, setShowForm] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Fetch customers
  useEffect(() => {
    const fetchCustomers = async () => {
      try {
        setLoading(true);
        const response = await fetch('/api/customers');
        const json = await response.json();

        if (json.success) {
          setCustomers(json.data);
        } else {
          setError('Failed to fetch customers');
        }
      } catch (err) {
        setError('Error fetching customers');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchCustomers();
  }, []);

  // Filter customers based on search and status
  useEffect(() => {
    let filtered = customers;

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

    if (selectedStatus) {
      filtered = filtered.filter((c) => c.status === selectedStatus);
    }

    setFilteredCustomers(filtered);
  }, [customers, searchTerm, selectedStatus]);

  const handleCreateCustomer = async (formData: any) => {
    if (!hasRole(UserRole.MANAGER)) {
      setError('You do not have permission to create customers');
      return;
    }

    try {
      const response = await fetch('/api/customers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const json = await response.json();

      if (json.success) {
        setCustomers([...customers, json.data]);
        setShowForm(false);
        setError(null);
      } else {
        setError(json.error || 'Failed to create customer');
      }
    } catch (err) {
      setError('Error creating customer');
      console.error(err);
    }
  };

  const handleUpdateCustomer = async (formData: any) => {
    if (!editingCustomer || !hasRole(UserRole.MANAGER)) {
      setError('You do not have permission to update customers');
      return;
    }

    try {
      const response = await fetch(`/api/customers?id=${editingCustomer.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const json = await response.json();

      if (json.success) {
        setCustomers(
          customers.map((c) => (c.id === editingCustomer.id ? json.data : c))
        );
        setEditingCustomer(null);
        setShowForm(false);
        setError(null);
      } else {
        setError(json.error || 'Failed to update customer');
      }
    } catch (err) {
      setError('Error updating customer');
      console.error(err);
    }
  };

  const handleDeleteCustomer = async (id: string) => {
    if (!hasRole(UserRole.ADMIN)) {
      setError('You do not have permission to delete customers');
      return;
    }

    try {
      const response = await fetch(`/api/customers?id=${id}`, {
        method: 'DELETE',
      });

      const json = await response.json();

      if (json.success) {
        setCustomers(customers.filter((c) => c.id !== id));
        setError(null);
      } else {
        setError(json.error || 'Failed to delete customer');
      }
    } catch (err) {
      setError('Error deleting customer');
      console.error(err);
    }
  };

  const handleEditCustomer = (customer: Customer) => {
    setEditingCustomer(customer);
    setShowForm(true);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Customer Management</h1>
          <p className="mt-2 text-gray-600">
            Logged in as: <strong>{user?.name}</strong> ({user?.role})
          </p>
        </div>

        {/* Error message */}
        {error && (
          <div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded">
            {error}
          </div>
        )}

        {/* Form Section */}
        {showForm && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {editingCustomer ? 'Edit Customer' : 'Create New Customer'}
            </h2>
            <CustomerForm
              customer={editingCustomer || undefined}
              onSubmit={editingCustomer ? handleUpdateCustomer : handleCreateCustomer}
              onCancel={() => {
                setShowForm(false);
                setEditingCustomer(null);
              }}
            />
          </div>
        )}

        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Search
              </label>
              <input
                type="text"
                placeholder="Search by name, officer, phone, or ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Filter by Status
              </label>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value as CustomerStatus | '')}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">All Statuses</option>
                <option value={CustomerStatus.PAID}>Paid</option>
                <option value={CustomerStatus.UNPAID}>Unpaid</option>
                <option value={CustomerStatus.PARTIAL}>Partial</option>
                <option value={CustomerStatus.OVERDUE}>Overdue</option>
              </select>
            </div>

            <div className="flex items-end">
              {!showForm && hasRole(UserRole.MANAGER) && (
                <button
                  onClick={() => {
                    setEditingCustomer(null);
                    setShowForm(true);
                  }}
                  className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium"
                >
                  + Add Client
                </button>
              )}
            </div>
          </div>

          <div className="mt-4 text-sm text-gray-600">
            Showing {filteredCustomers.length} of {customers.length} customers
          </div>
        </div>

        {/* Table */}
        <CustomerTable
          customers={filteredCustomers}
          onDelete={handleDeleteCustomer}
          onEdit={handleEditCustomer}
        />
      </div>
    </div>
  );
}
