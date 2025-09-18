import React, { useEffect, useState } from 'react'
import { Routes, Route, Link, useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { api, setToken } from '../api'
import { io } from 'socket.io-client'
import Swal from 'sweetalert2'

function Employees() {
  const [rows, setRows] = useState([])
  const [form, setForm] = useState({ email:'', name:'', position:'', password:'' })

  const load = async () => {
    const { data } = await api.get('/users')
    setRows(data)
  }
  useEffect(()=>{ load() }, [])

  const save = async () => {
    if (!form.email || !form.name || !form.position || !form.password) {
      Swal.fire({
        icon: 'error',
        title: 'DATA TIDAK BOLEH KOSONG',
        text: 'HARAP PERIKSA KEMBALI',
      })
      return
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(form.email)) {
      Swal.fire({
        icon: 'error',
        title: 'FORMAT EMAIL TIDAK VALID',
        text: 'Masukkan email dengan format yang benar',
      })
      return
    }

    try {
      await api.post('/users', form)
      setForm({ email:'', name:'', position:'', password:'' })
      await load()
      Swal.fire({
        icon: 'success',
        title: 'Berhasil',
        text: 'Data karyawan berhasil ditambahkan/diupdate!',
      })
    } catch (err) {
      Swal.fire({
        icon: 'error',
        title: 'Gagal',
        text: 'Terjadi kesalahan saat menyimpan data!',
      })
    }
  }

  return (
    <div className="p-4 space-y-3">
      <div className="grid grid-cols-4 gap-2">
        {['email','name','position','password'].map(k=>(
          <input
            key={k}
            type={k === 'password' ? 'password' : 'text'}
            className="border p-1 rounded"
            placeholder={k}
            value={form[k]}
            onChange={e=>setForm({...form,[k]:e.target.value})}
          />
        ))}
      </div>
      <button
        onClick={save}
        className="bg-gray-900 text-white px-3 py-1 rounded"
      >
        Add / Update
      </button>

      <table className="w-full border mt-3">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-2 border">Name</th>
            <th className="p-2 border">Email</th>
            <th className="p-2 border">Position</th>
            <th className="p-2 border">Phone</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(r=>(
            <tr key={r.id}>
              <td className="border p-2">{r.name}</td>
              <td className="border p-2">{r.email}</td>
              <td className="border p-2">{r.position}</td>
              <td className="border p-2">{r.phone || '-'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function AttendanceRO() {
  const [rows, setRows] = useState([])
  const [from, setFrom] = useState('')
  const [to, setTo] = useState('')

  const load = async () => {
    const { data } = await api.get('/attendance/all', { params: { from, to } })
    setRows(data)
  }
  useEffect(()=>{ load() }, [])

  return (
    <div className="p-4">
      <div className="flex gap-2 mb-2">
        <input type="date" className="border p-1 rounded" value={from} onChange={e=>setFrom(e.target.value)}/>
        <input type="date" className="border p-1 rounded" value={to} onChange={e=>setTo(e.target.value)}/>
        <button onClick={load} className="bg-gray-900 text-white px-3 py-1 rounded">Filter</button>
      </div>
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-2 border">Employee</th>
            <th className="p-2 border">Date</th>
            <th className="p-2 border">Time</th>
            <th className="p-2 border">Status</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(r=>(
            <tr key={r.id}>
              <td className="border p-2">{r.user?.name}</td>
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


function Alerts() {
  const [logs, setLogs] = useState([])

  useEffect(() => {
    const socket = io('http://localhost:3001')

    socket.on('profile.updated', (p) => {
      setLogs(prev => [
        { msg: `Profile updated by ${p.userId}`, at: new Date().toLocaleString() },
        ...prev
      ])
      alert('Profile updated by a user') 
    })

    return () => socket.disconnect()
  }, [])

  return (
    <div className="p-4">
      <h2 className="font-semibold mb-2">Realtime Alerts</h2>
      <ul className="space-y-1">
        {logs.map((l, i) => (
          <li key={i} className="text-sm">
            {l.at} - {l.msg}
          </li>
        ))}
      </ul>
    </div>
  )
}


export default function AdminHome() {
  const nav = useNavigate()
  useEffect(()=>{
    const token = localStorage.getItem('token'); 
    if (token) setToken(token)
  },[])
  const logout = () => { localStorage.clear(); nav('/login') }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar title="Admin HRD" onLogout={logout} />
      <div className="p-4 flex gap-4">
        <div className="w-56">
          <div className="space-y-2">
            <Link to="" className="block p-2 bg-white rounded shadow">Employees</Link>
            <Link to="attendance" className="block p-2 bg-white rounded shadow">Attendance (RO)</Link>
            <Link to="alerts" className="block p-2 bg-white rounded shadow">Realtime Alerts</Link>
          </div>
        </div>
        <div className="flex-1 bg-white rounded shadow">
        <Routes>
          <Route index element={<Employees />} />
          <Route path="attendance" element={<AttendanceRO />} />
          <Route path="alerts" element={<Alerts />} />
        </Routes>
        </div>
      </div>
    </div>
  )
}
