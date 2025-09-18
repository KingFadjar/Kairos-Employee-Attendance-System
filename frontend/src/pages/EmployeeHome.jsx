
import React, { useEffect, useState } from 'react'
import { Routes, Route, Link, useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { api, setToken } from '../api'

function Profile() {
  const [me, setMe] = useState(null)
  const [phone, setPhone] = useState('')
  const [photoUrl, setPhotoUrl] = useState('')
  const [password, setPassword] = useState('')

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (token) setToken(token)
    api.get('/users/me').then(r=>{
      setMe(r.data); setPhone(r.data.phone||''); setPhotoUrl(r.data.photoUrl||'')
    })
  }, [])

  const save = async () => {
    await api.patch('/users/me', { phone, photoUrl, password: password || undefined })
    alert('Updated!')
    setPassword('')
  }

  if (!me) return <div className="p-4">Loading...</div>
  return (
    <div className="p-4 space-y-3">
      <div><b>Name:</b> {me.name}</div>
      <div><b>Email:</b> {me.email}</div>
      <div><b>Position:</b> {me.position}</div>
      <div><b>Phone:</b> <input className="border p-1 rounded" value={phone} onChange={e=>setPhone(e.target.value)}/></div>
      <div><b>Photo URL:</b> <input className="border p-1 rounded w-full" value={photoUrl} onChange={e=>setPhotoUrl(e.target.value)}/></div>
      {photoUrl && <img src={photoUrl} alt="avatar" className="w-24 h-24 rounded-full"/>}
      <div><b>New Password:</b> <input type="password" className="border p-1 rounded" value={password} onChange={e=>setPassword(e.target.value)}/></div>
      <button onClick={save} className="bg-gray-900 text-white px-4 py-2 rounded">Save Changes</button>
    </div>
  )
}

function Attendance() {
  const [list, setList] = useState([])
  const [from, setFrom] = useState('')
  const [to, setTo] = useState('')
  const [checkedIn, setCheckedIn] = useState(false)
  const [checkedOut, setCheckedOut] = useState(false)

  const refresh = async () => {
    const { data } = await api.get('/attendance/summary', { params: { from, to } })
    setList(data)

    // cek apakah sudah IN / OUT hari ini
    const today = new Date().toISOString().slice(0,10)
    setCheckedIn(data.some(r => r.date === today && r.status === 'IN'))
    setCheckedOut(data.some(r => r.date === today && r.status === 'OUT'))
  }

  useEffect(()=>{ refresh() }, [])

  const mark = async (status) => {
    if (status === 'IN' && checkedIn) {
      Swal.fire({ icon: 'warning', title: 'ANDA SUDAH MELAKUKAN CHECK IN HARI INI!!!' })
      return
    }
    if (status === 'OUT' && checkedOut) {
      Swal.fire({ icon: 'warning', title: 'ANDA SUDAH MELAKUKAN CHECK OUT HARI INI!!!' })
      return
    }

    try {
      await api.post('/attendance/mark', { status })
      await refresh()
      Swal.fire({ icon: 'success', title: 'BERHASIL DI SIMPAN' })
    } catch (err) {
      Swal.fire({ icon: 'error', title: 'Gagal', text: 'Terjadi kesalahan saat menyimpan absensi' })
    }
  }

  return (
    <div className="p-4 space-y-3">
      <div className="space-x-2">
        <button
          onClick={()=>mark('IN')}
          disabled={checkedIn}
          className={`px-3 py-1 rounded text-white ${checkedIn ? 'bg-gray-400 cursor-not-allowed' : 'bg-green-600'}`}
        >
          Check-in
        </button>
        <button
          onClick={()=>mark('OUT')}
          disabled={checkedOut}
          className={`px-3 py-1 rounded text-white ${checkedOut ? 'bg-gray-400 cursor-not-allowed' : 'bg-red-600'}`}
        >
          Check-out
        </button>
      </div>

      <div className="flex gap-2">
        <input type="date" className="border p-1 rounded" value={from} onChange={e=>setFrom(e.target.value)}/>
        <input type="date" className="border p-1 rounded" value={to} onChange={e=>setTo(e.target.value)}/>
        <button onClick={refresh} className="bg-gray-900 text-white px-3 py-1 rounded">Filter</button>
      </div>

      <table className="w-full border">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-2 border">Date</th>
            <th className="p-2 border">Time</th>
            <th className="p-2 border">Status</th>
          </tr>
        </thead>
        <tbody>
          {list.map(r=>(
            <tr key={r.id}>
              <td className="border p-2">{r.date}</td>
              <td className="border p-2">{r.time}</td>
              <td
                className={`border p-2 font-semibold ${
                  r.status === 'IN' ? 'text-green-600' : 'text-red-600'
                }`}
              >
                {r.status}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default function EmployeeHome() {
  const nav = useNavigate()
  const logout = () => { localStorage.clear(); nav('/login') }
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar title="Employee Portal" onLogout={logout} />
      <div className="p-4 flex gap-4">
        <div className="w-48">
          <div className="space-y-2">
            <Link to="" className="block p-2 bg-white rounded shadow">Profile</Link>
            <Link to="attendance" className="block p-2 bg-white rounded shadow">Attendance</Link>
          </div>
        </div>
        <div className="flex-1 bg-white rounded shadow">
          <Routes>
            <Route index element={<Profile />} />
            <Route path="attendance" element={<Attendance />} />
          </Routes>
        </div>
      </div>
    </div>
  )
}
