import Sidebar from '../../component/sidebar'
import React from 'react'
import { Outlet } from 'react-router-dom'

export default function Admin() {
  return (
    <div className="flex min-h-screen">
          {/* Sidebar */}
          <Sidebar />
    
          {/* Main Content */}
          <main className="flex-1 p-6">
            <Outlet />
          </main>
        </div>
  )
}
