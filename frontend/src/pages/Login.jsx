import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api, setToken } from '../api'

export default function Login() {
  const nav = useNavigate()
  const [email, setEmail] = useState('admin@company.com')
  const [password, setPassword] = useState('admin123')
  const [err, setErr] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    try {
      const { data } = await api.post('/auth/login', { email, password })
      setToken(data.access_token)
      localStorage.setItem('token', data.access_token)
      localStorage.setItem('user', JSON.stringify(data.user))
      if (data.user.role === 'ADMIN') nav('/admin')
      else nav('/employee')
    } catch (e) {
      setErr('Login failed. Please check your credentials.')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-200">
      <div className="bg-white shadow-lg rounded-xl w-full max-w-md p-8">
        {/* Logo & Title */}
        <div className="text-center mb-6">
          <img 
            src="https://media.licdn.com/dms/image/v2/C4E0BAQEklJ7qKkYvCQ/company-logo_200_200/company-logo_200_200/0/1631315068931?e=2147483647&v=beta&t=CB_yQ_iEDQuxQMgeMR8CGlWa6RAOcULgZBqMh-ij1ik" 
            alt="Company Logo" 
            className="mx-auto w-20 h-20 mb-2 rounded-full shadow"
          />
          <h1 className="text-2xl font-bold text-gray-800">Kairos Corporation</h1>
          <p className="text-gray-500 text-sm">Secure Employee Access Portal</p>
        </div>

        {/* Form */}
        <form onSubmit={submit} className="space-y-4">
          {err && <div className="text-red-500 text-sm bg-red-50 p-2 rounded">{err}</div>}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              value={email}
              onChange={e=>setEmail(e.target.value)}
              type="email"
              placeholder="yourname@company.com"
              className="border p-3 w-full rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input
              value={password}
              onChange={e=>setPassword(e.target.value)}
              type="password"
              placeholder="Enter your password"
              className="border p-3 w-full rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition"
          >
            Sign In
          </button>
        </form>

        {/* Footer */}
        <div className="text-center mt-6 text-xs text-gray-500">
          © {new Date().getFullYear()} Kairos Corporation · All Rights Reserved
        </div>
      </div>
    </div>
  )
}
