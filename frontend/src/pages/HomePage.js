"use client"

import { useState } from "react"
import { Link } from "react-router-dom"
import { useAuth } from "../contexts/AuthContext"
import Header from "./Header"
import Footer from "./Footer"
import CameraFeed from "../components/CameraFeed"
import "./HomePage.css"

function HomePage() {
  const { user } = useAuth()
  const [showCamera, setShowCamera] = useState(false)

  return (
    <div className="home-page gradient-bg min-h-screen">
      <Header showNavigation={true} />

      <main className="container py-8">
        <div className="hero-section grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Image */}
          <div className="hero-image relative">
            <div className="image-container aspect-square rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
                alt="Fatigue Detection System"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="status-badge absolute">
              <div className="flex items-center gap-2 text-green-600">
                <div className="status-icon">👁</div>
                <span className="font-semibold">Real-time Monitoring</span>
              </div>
            </div>
          </div>

          {/* Right side - Title and Content */}
          <div className="hero-content space-y-8">
            <div className="space-y-4">
              <h1 className="hero-title text-5xl font-bold text-gray-900 leading-tight">
                Fatigue Detection &<span className="text-blue-600"> Alert System</span>
              </h1>
              <p className="hero-description text-xl text-gray-600 leading-relaxed">
                Advanced AI-powered system that monitors driver alertness in real-time, detecting signs of fatigue and
                drowsiness to prevent accidents and save lives.
              </p>
            </div>

            <div className="stats-grid grid grid-cols-2 gap-4">
              <div className="stat-card card border-blue-200 bg-blue-50">
                <div className="card-content p-4 text-center">
                  <div className="stat-icon">🛡️</div>
                  <p className="font-semibold text-blue-900">99.5% Accuracy</p>
                </div>
              </div>
              <div className="stat-card card border-green-200 bg-green-50">
                <div className="card-content p-4 text-center">
                  <div className="stat-icon">👥</div>
                  <p className="font-semibold text-green-900">24/7 Monitoring</p>
                </div>
              </div>
            </div>

            <div className="action-buttons space-y-4">
              <button onClick={() => setShowCamera(!showCamera)} className="btn btn-primary btn-lg w-full">
                <span className="btn-icon">📷</span>
                {showCamera ? "Stop Camera" : "Start Fatigue Detection"}
              </button>

              <div className="secondary-buttons flex gap-4">
                <Link to="/about" className="flex-1">
                  <button className="btn btn-outline btn-lg w-full">
                    <span className="btn-icon">▶️</span>
                    Learn More
                  </button>
                </Link>
                {user && (
                  <Link to={user.role === "admin" ? "/admin" : "/dashboard"} className="flex-1">
                    <button className="btn btn-outline btn-lg w-full">Go to Dashboard</button>
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Camera Feed */}
        {showCamera && (
          <div className="camera-section mt-12">
            <CameraFeed />
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}

export default HomePage
