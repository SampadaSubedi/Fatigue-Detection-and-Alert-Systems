"use client"

import { useState } from "react"
import { useAuth } from "../contexts/AuthContext"
import Header from "../components/Header"
import "./AdminPage.css"

const userData = [
  {
    id: 1,
    name: "John Doe",
    email: "john@example.com",
    status: "Active",
    fatigueEvents: 12,
    lastSession: "2024-01-22 15:30",
    alertScore: 85,
    totalSessions: 45,
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane@example.com",
    status: "Active",
    fatigueEvents: 8,
    lastSession: "2024-01-22 14:15",
    alertScore: 92,
    totalSessions: 38,
  },
  {
    id: 3,
    name: "Mike Johnson",
    email: "mike@example.com",
    status: "Inactive",
    fatigueEvents: 15,
    lastSession: "2024-01-21 16:45",
    alertScore: 78,
    totalSessions: 52,
  },
  {
    id: 4,
    name: "Sarah Wilson",
    email: "sarah@example.com",
    status: "Active",
    fatigueEvents: 6,
    lastSession: "2024-01-22 13:20",
    alertScore: 95,
    totalSessions: 29,
  },
]

const fatigueByUser = [
  { name: "John Doe", events: 12 },
  { name: "Jane Smith", events: 8 },
  { name: "Mike Johnson", events: 15 },
  { name: "Sarah Wilson", events: 6 },
]

const severityData = [
  { name: "Low", value: 45, color: "#10b981" },
  { name: "Medium", value: 30, color: "#f59e0b" },
  { name: "High", value: 25, color: "#ef4444" },
]

function AdminPage() {
  const { user } = useAuth()
  const [searchTerm, setSearchTerm] = useState("")

  const filteredUsers = userData.filter(
    (user) =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const getStatusClass = (status) => {
    return status === "Active" ? "badge-default" : "badge-secondary"
  }

  const getAlertScoreClass = (score) => {
    if (score >= 90) return "text-green-600"
    if (score >= 80) return "text-yellow-600"
    return "text-red-600"
  }

  return (
    <div className="admin-page bg-gray-50 min-h-screen">
      <Header showNavigation={false} />

      <main className="container py-8">
        <div className="admin-header mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
          <p className="text-gray-600">Monitor and manage all users and their fatigue detection data</p>
        </div>

        {/* Admin Stats */}
        <div className="admin-stats grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="stat-card card">
            <div className="card-header flex justify-between items-center">
              <h3 className="card-title text-sm font-medium">Total Users</h3>
              <span className="stat-icon">👥</span>
            </div>
            <div className="card-content">
              <div className="stat-value text-2xl font-bold">{userData.length}</div>
              <p className="stat-change text-sm text-gray-600">+2 new this week</p>
            </div>
          </div>

          <div className="stat-card card">
            <div className="card-header flex justify-between items-center">
              <h3 className="card-title text-sm font-medium">Active Users</h3>
              <span className="stat-icon">🛡️</span>
            </div>
            <div className="card-content">
              <div className="stat-value text-2xl font-bold">
                {userData.filter((u) => u.status === "Active").length}
              </div>
              <p className="stat-change text-sm text-gray-600">75% of total users</p>
            </div>
          </div>

          <div className="stat-card card">
            <div className="card-header flex justify-between items-center">
              <h3 className="card-title text-sm font-medium">Total Events</h3>
              <span className="stat-icon">⚠️</span>
            </div>
            <div className="card-content">
              <div className="stat-value text-2xl font-bold">
                {userData.reduce((sum, user) => sum + user.fatigueEvents, 0)}
              </div>
              <p className="stat-change text-sm text-gray-600">This month</p>
            </div>
          </div>

          <div className="stat-card card">
            <div className="card-header flex justify-between items-center">
              <h3 className="card-title text-sm font-medium">Avg Alert Score</h3>
              <span className="stat-icon">📈</span>
            </div>
            <div className="card-content">
              <div className="stat-value text-2xl font-bold">
                {Math.round(userData.reduce((sum, user) => sum + user.alertScore, 0) / userData.length)}%
              </div>
              <p className="stat-change text-sm text-gray-600">+3% from last month</p>
            </div>
          </div>
        </div>

        <div className="admin-content grid lg:grid-cols-2 gap-8 mb-8">
          {/* Fatigue Events by User */}
          <div className="chart-card card">
            <div className="card-header">
              <h2 className="card-title">Fatigue Events by User</h2>
              <p className="card-description">Number of fatigue events detected per user</p>
            </div>
            <div className="card-content">
              <div className="bar-chart">
                {fatigueByUser.map((user, index) => (
                  <div key={index} className="bar-item">
                    <div className="bar-label">{user.name}</div>
                    <div className="bar-container">
                      <div className="bar-fill" style={{ width: `${(user.events / 15) * 100}%` }}></div>
                    </div>
                    <div className="bar-value">{user.events}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Severity Distribution */}
          <div className="pie-chart-card card">
            <div className="card-header">
              <h2 className="card-title">Event Severity Distribution</h2>
              <p className="card-description">Breakdown of fatigue events by severity level</p>
            </div>
            <div className="card-content">
              <div className="pie-chart">
                {severityData.map((item, index) => (
                  <div key={index} className="pie-item flex items-center gap-3 mb-3">
                    <div className="pie-color" style={{ backgroundColor: item.color }}></div>
                    <span className="pie-label">{item.name}</span>
                    <span className="pie-value">{item.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Users Table */}
        <div className="users-table-card card">
          <div className="card-header">
            <h2 className="card-title flex items-center gap-2">
              <span>👥</span>
              User Management
            </h2>
            <p className="card-description">Manage users and view their fatigue detection statistics</p>
            <div className="search-container flex items-center gap-2 mt-4">
              <span className="search-icon">🔍</span>
              <input
                type="text"
                placeholder="Search users..."
                className="input max-w-sm"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <div className="card-content">
            <div className="table-container">
              <table className="table">
                <thead>
                  <tr>
                    <th>User</th>
                    <th>Status</th>
                    <th>Fatigue Events</th>
                    <th>Alert Score</th>
                    <th>Total Sessions</th>
                    <th>Last Session</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map((user) => (
                    <tr key={user.id}>
                      <td>
                        <div>
                          <div className="font-medium">{user.name}</div>
                          <div className="text-sm text-gray-600">{user.email}</div>
                        </div>
                      </td>
                      <td>
                        <span className={`badge ${getStatusClass(user.status)}`}>{user.status}</span>
                      </td>
                      <td>
                        <div className="flex items-center gap-2">
                          <span>⚠️</span>
                          {user.fatigueEvents}
                        </div>
                      </td>
                      <td>
                        <span className={`font-semibold ${getAlertScoreClass(user.alertScore)}`}>
                          {user.alertScore}%
                        </span>
                      </td>
                      <td>
                        <div className="flex items-center gap-2">
                          <span>🕐</span>
                          {user.totalSessions}
                        </div>
                      </td>
                      <td className="text-sm text-gray-600">{user.lastSession}</td>
                      <td>
                        <button className="btn btn-outline btn-sm">
                          <span>👁️</span>
                          View Details
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default AdminPage
