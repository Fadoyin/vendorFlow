'use client'

import { useState, useEffect } from 'react'
import { DashboardLayout } from '@/components/ui/DashboardLayout'


export default function VendorPayments() {
  const [activeTab, setActiveTab] = useState('subscription')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Payment data
  const [subscriptionData, setSubscriptionData] = useState({
    plan: 'Professional',
    price: '$79',
    billing: 'Monthly',
    nextBilling: '2024-02-15',
    features: [
      'Up to 50 vendors',
      '10,000 inventory items',
      'AI-powered forecasting',
      'Priority support',
      'Advanced reporting',
      'API access'
    ]
  })

  const [paymentHistory, setPaymentHistory] = useState([
    {
      id: 1,
      date: '2024-01-15',
      amount: '$79.00',
      status: 'Completed',
      description: 'Professional Plan - Monthly',
      method: 'Visa ending in 4242'
    },
    {
      id: 2,
      date: '2023-12-15',
      amount: '$79.00',
      status: 'Completed',
      description: 'Professional Plan - Monthly',
      method: 'Visa ending in 4242'
    },
    {
      id: 3,
      date: '2023-11-15',
      amount: '$79.00',
      status: 'Completed',
      description: 'Professional Plan - Monthly',
      method: 'Visa ending in 4242'
    }
  ])

  const [paymentMethods, setPaymentMethods] = useState([
    {
      id: 1,
      type: 'Visa',
      last4: '4242',
      expiry: '12/26',
      isDefault: true
    }
  ])

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setLoading(false)
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  const handlePlanChange = (newPlan: string) => {
    // Simulate plan change
    setLoading(true)
    setTimeout(() => {
      setSubscriptionData(prev => ({
        ...prev,
        plan: newPlan,
        price: newPlan === 'Starter' ? '$29' : newPlan === 'Professional' ? '$79' : '$199'
      }))
      setLoading(false)
      alert(`Plan changed to ${newPlan} successfully!`)
    }, 1500)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <DashboardHeader onMenuClick={() => setSidebarOpen(true)} />
        
        <div className="flex">
          <DashboardSidebar 
            isOpen={sidebarOpen} 
            setIsOpen={setSidebarOpen} 
          />
          
          <main className="flex-1 dashboard-content pt-16">
            <div className="px-4 sm:px-6 lg:px-8 pt-4 pb-8">
              <div className="flex items-center justify-center h-64">
                <div className="text-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                  <p className="text-gray-600">Loading payment information...</p>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50">
        <DashboardHeader onMenuClick={() => setSidebarOpen(true)} />
        
        <div className="flex">
          <DashboardSidebar 
            isOpen={sidebarOpen} 
            setIsOpen={setSidebarOpen} 
          />
          
          <main className="flex-1 dashboard-content pt-16">
            <div className="px-4 sm:px-6 lg:px-8 pt-4 pb-8">
              <div className="bg-red-50 border border-red-200 rounded-md p-4">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <h3 className="text-sm font-medium text-red-800">
                      Error loading payment information
                    </h3>
                    <div className="mt-2 text-sm text-red-700">
                      <p>{error}</p>
                    </div>
                    <div className="mt-4">
                      <button
                        onClick={() => {
                          setError(null)
                          setLoading(true)
                          setTimeout(() => setLoading(false), 1000)
                        }}
                        className="bg-red-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-red-700"
                      >
                        Retry
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardHeader onMenuClick={() => setSidebarOpen(true)} />
      
      <div className="flex">
        <DashboardSidebar 
          isOpen={sidebarOpen} 
          setIsOpen={setSidebarOpen} 
        />

        <main className="flex-1 dashboard-content pt-16">
          <div className="px-4 sm:px-6 lg:px-8 pt-4 pb-8">
            <div className="max-w-7xl mx-auto">
              <h1 className="text-3xl font-bold text-gray-900 mb-8">Payments & Billing</h1>

              {/* Tab Navigation */}
              <div className="border-b border-gray-200 mb-8">
                <nav className="-mb-px flex space-x-8">
                  {['subscription', 'history', 'methods'].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`py-2 px-1 border-b-2 font-medium text-sm capitalize ${
                        activeTab === tab
                          ? 'border-blue-500 text-blue-600'
                          : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                      }`}
                    >
                      {tab === 'methods' ? 'Payment Methods' : tab}
                    </button>
                  ))}
                </nav>
              </div>

              {/* Subscription Tab */}
              {activeTab === 'subscription' && (
                <div className="space-y-8">
                  {/* Current Plan */}
                  <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                    <div className="p-6 border-b border-gray-200">
                      <h2 className="text-xl font-semibold text-gray-900">Current Plan</h2>
                      <p className="text-gray-600 mt-1">Manage your subscription and billing preferences.</p>
                    </div>
                    
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-6">
                        <div>
                          <h3 className="text-lg font-medium text-gray-900">{subscriptionData.plan} Plan</h3>
                          <p className="text-gray-600">
                            {subscriptionData.price}/{subscriptionData.billing}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-gray-600">Next billing date</p>
                          <p className="font-medium text-gray-900">{subscriptionData.nextBilling}</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <h4 className="font-medium text-gray-900 mb-3">Plan Features</h4>
                          <ul className="space-y-2">
                            {subscriptionData.features.map((feature, index) => (
                              <li key={index} className="flex items-center text-sm text-gray-600">
                                <svg className="w-4 h-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                </svg>
                                {feature}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h4 className="font-medium text-gray-900 mb-3">Available Plans</h4>
                          <div className="space-y-3">
                            {['Free Trial', 'Standard', 'Premium'].map((plan) => (
                              <div
                                key={plan}
                                className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                                  plan === subscriptionData.plan
                                    ? 'border-blue-500 bg-blue-50'
                                    : 'border-gray-200 hover:border-gray-300'
                                }`}
                                onClick={() => plan !== subscriptionData.plan && handlePlanChange(plan)}
                              >
                                <div className="flex items-center justify-between">
                                  <span className="font-medium text-gray-900">{plan}</span>
                                  <span className="text-sm text-gray-600">
                                    {plan === 'Free Trial' ? '$0' : plan === 'Standard' ? '$49' : '$149'}/month
                                  </span>
                                </div>
                                {plan === 'Standard' && (
                                  <div className="mt-1">
                                    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-purple-100 text-purple-800">
                                      Most Popular
                                    </span>
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Payment History Tab */}
              {activeTab === 'history' && (
                <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                  <div className="p-6 border-b border-gray-200">
                    <h2 className="text-xl font-semibold text-gray-900">Payment History</h2>
                    <p className="text-gray-600 mt-1">View your past transactions and invoices.</p>
                  </div>
                  
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Date
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Description
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Amount
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Status
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Method
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {paymentHistory.map((payment) => (
                          <tr key={payment.id}>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                              {payment.date}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                              {payment.description}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                              {payment.amount}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                payment.status === 'Completed'
                                  ? 'bg-green-100 text-green-800'
                                  : 'bg-yellow-100 text-yellow-800'
                              }`}>
                                {payment.status}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                              {payment.method}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Payment Methods Tab */}
              {activeTab === 'methods' && (
                <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                  <div className="p-6 border-b border-gray-200">
                    <div className="flex items-center justify-between">
                      <div>
                        <h2 className="text-xl font-semibold text-gray-900">Payment Methods</h2>
                        <p className="text-gray-600 mt-1">Manage your saved payment methods.</p>
                      </div>
                      <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                        Add Payment Method
                      </button>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <div className="space-y-4">
                      {paymentMethods.map((method) => (
                        <div key={method.id} className="border border-gray-200 rounded-lg p-4">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                              <div className="w-8 h-8 bg-blue-100 rounded flex items-center justify-center">
                                <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                                  <path d="M4 4a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2H4zm0 2h12v8H4V6z" />
                                </svg>
                              </div>
                              <div>
                                <p className="font-medium text-gray-900">
                                  {method.type} ending in {method.last4}
                                </p>
                                <p className="text-sm text-gray-600">Expires {method.expiry}</p>
                              </div>
                            </div>
                            <div className="flex items-center space-x-2">
                              {method.isDefault && (
                                <span className="px-2 py-1 text-xs font-semibold bg-green-100 text-green-800 rounded-full">
                                  Default
                                </span>
                              )}
                              <button className="text-sm text-gray-600 hover:text-gray-900">
                                Edit
                              </button>
                              <button className="text-sm text-red-600 hover:text-red-900">
                                Remove
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
