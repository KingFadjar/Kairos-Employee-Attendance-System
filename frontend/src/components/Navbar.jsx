
import React from 'react'
export default function Navbar({ title, onLogout }) {
  return (
    <div className="w-full p-4 bg-gray-900 text-white flex justify-between">
      <div className="font-semibold">{title}</div>
      <button onClick={onLogout} className="bg-white/10 px-3 py-1 rounded">Logout</button>
    </div>
  )
}
