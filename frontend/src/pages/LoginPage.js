"use client"

import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { useAuth } from "../contexts/AuthContext"
import Header from "./Header"
import "./LoginPage.css"

function LoginPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [activeTab, setActiveTab] = useState("login")
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
    role: "user",
  })
  const [registerData, setRegisterData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "user",
  })
  const [error, setError] = useState("")

  const { login, user } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (user) {
      navigate(user.role === "admin" ? "/admin" : "/dashboard", { replace: true })
    }
  }, [user, navigate])

  const handleLogin = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")
    try {
      const res = await fetch("http://localhost:5001/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: loginData.email,
          password: loginData.password,
        }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || "Login failed")
      // Check if selected role matches backend role
      if (data.user.role !== loginData.role) {
        throw new Error("Role mismatch: Please select the correct role for this account.")
      }
      login(data.user)
      navigate(data.user.role === "admin" ? "/admin" : "/dashboard")
    } catch (err) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  const handleRegister = async (e) => {
    e.preventDefault()
    setError("")
    if (registerData.password !== registerData.confirmPassword) {
      setError("Passwords do not match!")
      return
    }
    setIsLoading(true)
    try {
      const res = await fetch("http://localhost:5001/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: registerData.name,
          email: registerData.email,
          password: registerData.password,
          role: registerData.role,
        }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || "Registration failed")
      // After successful registration, log in the user by calling the backend login endpoint
      const loginRes = await fetch("http://localhost:5001/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: registerData.email,
          password: registerData.password,
        }),
      })
      const loginDataRes = await loginRes.json()
      if (!loginRes.ok) throw new Error(loginDataRes.error || "Login after registration failed")
      login(loginDataRes.user)
      navigate(loginDataRes.user.role === "admin" ? "/admin" : "/dashboard")
    } catch (err) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="login-page gradient-bg min-h-screen">
      <Header showNavigation={false} />

      <main className="container py-12">
        <div className="login-container max-w-md mx-auto">
          <div className="login-header text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back</h1>
            <p className="text-gray-600">Sign in to access your fatigue detection dashboard</p>
          </div>

          <div className="tabs w-full">
            <div className="tabs-list">
              <button
                className={`tabs-trigger ${activeTab === "login" ? "active" : ""}`}
                onClick={() => setActiveTab("login")}
              >
                Login
              </button>
              <button
                className={`tabs-trigger ${activeTab === "register" ? "active" : ""}`}
                onClick={() => setActiveTab("register")}
              >
                Register
              </button>
            </div>

            {activeTab === "login" && (
              <div className="tabs-content">
                <div className="card">
                  <div className="card-header">
                    <h2 className="card-title">Sign In</h2>
                    <p className="card-description">Enter your credentials to access your account</p>
                  </div>
                  <div className="card-content">
                    <form onSubmit={handleLogin} className="space-y-4">
                      <div className="form-group">
                        <label htmlFor="email" className="label">
                          Email
                        </label>
                        <input
                          id="email"
                          type="email"
                          placeholder="Enter your email"
                          className="input"
                          value={loginData.email}
                          onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                          required
                        />
                      </div>

                      <div className="form-group">
                        <label htmlFor="password" className="label">
                          Password
                        </label>
                        <div className="password-input relative">
                          <input
                            id="password"
                            type={showPassword ? "text" : "password"}
                            placeholder="Enter your password"
                            className="input"
                            value={loginData.password}
                            onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                            required
                          />
                          <button
                            type="button"
                            className="password-toggle"
                            onClick={() => setShowPassword(!showPassword)}
                          >
                            {showPassword ? "🙈" : "👁️"}
                          </button>
                        </div>
                      </div>

                      <div className="form-group">
                        <label htmlFor="role" className="label">
                          Login as
                        </label>
                        <select
                          id="role"
                          className="input"
                          value={loginData.role}
                          onChange={(e) => setLoginData({ ...loginData, role: e.target.value })}
                        >
                          <option value="user">👤 User</option>
                          <option value="admin">🛡️ Admin</option>
                        </select>
                      </div>

                      <button type="submit" className="btn btn-primary w-full" disabled={isLoading}>
                        {isLoading ? "Signing in..." : "Sign In"}
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "register" && (
              <div className="tabs-content">
                <div className="card">
                  <div className="card-header">
                    <h2 className="card-title">Create Account</h2>
                    <p className="card-description">Register for a new account to get started</p>
                  </div>
                  <div className="card-content">
                    <form onSubmit={handleRegister} className="space-y-4">
                      <div className="form-group">
                        <label htmlFor="name" className="label">
                          Full Name
                        </label>
                        <input
                          id="name"
                          type="text"
                          placeholder="Enter your full name"
                          className="input"
                          value={registerData.name}
                          onChange={(e) => setRegisterData({ ...registerData, name: e.target.value })}
                          required
                        />
                      </div>

                      <div className="form-group">
                        <label htmlFor="reg-email" className="label">
                          Email
                        </label>
                        <input
                          id="reg-email"
                          type="email"
                          placeholder="Enter your email"
                          className="input"
                          value={registerData.email}
                          onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })}
                          required
                        />
                      </div>

                      <div className="form-group">
                        <label htmlFor="reg-password" className="label">
                          Password
                        </label>
                        <input
                          id="reg-password"
                          type="password"
                          placeholder="Create a password"
                          className="input"
                          value={registerData.password}
                          onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })}
                          required
                        />
                      </div>

                      <div className="form-group">
                        <label htmlFor="confirm-password" className="label">
                          Confirm Password
                        </label>
                        <input
                          id="confirm-password"
                          type="password"
                          placeholder="Confirm your password"
                          className="input"
                          value={registerData.confirmPassword}
                          onChange={(e) => setRegisterData({ ...registerData, confirmPassword: e.target.value })}
                          required
                        />
                      </div>

                      <div className="form-group">
                        <label htmlFor="reg-role" className="label">
                          Register as
                        </label>
                        <select
                          id="reg-role"
                          className="input"
                          value={registerData.role}
                          onChange={(e) => setRegisterData({ ...registerData, role: e.target.value })}
                        >
                          <option value="user">👤 User</option>
                          <option value="admin">🛡️ Admin</option>
                        </select>
                      </div>

                      <button type="submit" className="btn btn-primary w-full" disabled={isLoading}>
                        {isLoading ? "Creating account..." : "Create Account"}
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            )}
          </div>
          {error && <div className="alert alert-destructive mb-4">{error}</div>}
        </div>
      </main>
    </div>
  )
}

export default LoginPage
