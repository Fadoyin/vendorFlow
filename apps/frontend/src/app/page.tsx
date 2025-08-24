'use client'

import { useState } from 'react'
import { DashboardOverview } from '@/components/dashboard/DashboardOverview'
import { Sidebar } from '@/components/ui/Sidebar'
import { Header } from '@/components/ui/Header'

export default function DashboardPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar open={sidebarOpen} setOpen={setSidebarOpen} />
      
      <div className="lg:pl-72">
        <Header setSidebarOpen={setSidebarOpen} />
        
        <main className="py-10">
          <div className="px-4 sm:px-6 lg:px-8">
            <DashboardOverview />
          </div>
        </main>
      </div>
    </div>
  )
}
