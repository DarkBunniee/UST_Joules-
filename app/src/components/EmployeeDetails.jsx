import React, { useState } from 'react'
import axios from 'axios'

export default function EmployeeDetails({ entity, onClose }){
  const [form, setForm] = useState({ ...entity })
  const [saving, setSaving] = useState(false)
  const isNew = !entity.ID

  const [error, setError] = React.useState(null)

  const save = async () => {
    setSaving(true)
    setError(null)

    // basic client-side validation
    if (!form.employeeId || !form.employeeId.trim()) {
      setError('Employee ID is required')
      setSaving(false)
      return
    }
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError('Email looks invalid')
      setSaving(false)
      return
    }

    try{
      if (isNew) {
        await axios.post('/odata/Employees', form)
      } else {
        // update using MERGE (PATCH)
        await axios.patch(`/odata/Employees('${form.ID}')`, form)
      }
      onClose()
    }catch(e){
      console.error(e)
      // Try to surface server-side validation message if available
      const msg = e.response && e.response.data && e.response.data.error && e.response.data.error.message
      setError(msg || 'Save failed, see console for details')
    }
    setSaving(false)
  }

  return (
    <div style={{ position:'fixed', left:'50%', top:'10%', transform:'translateX(-50%)', width:640, background:'#fff', padding:16, border:'1px solid #eee', borderRadius:8 }}>
      <h4>{isNew ? 'Create Employee' : 'Edit Employee'}</h4>
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:8 }}>
        <input placeholder="employeeId" value={form.employeeId||''} onChange={e=>setForm({...form, employeeId:e.target.value})} />
        <input placeholder="email" value={form.email||''} onChange={e=>setForm({...form, email:e.target.value})} />
        <input placeholder="firstName" value={form.firstName||''} onChange={e=>setForm({...form, firstName:e.target.value})} />
        <input placeholder="lastName" value={form.lastName||''} onChange={e=>setForm({...form, lastName:e.target.value})} />
        <input placeholder="designation" value={form.designation||''} onChange={e=>setForm({...form, designation:e.target.value})} />
        <input placeholder="location" value={form.location||''} onChange={e=>setForm({...form, location:e.target.value})} />
      </div>

      <div style={{ marginTop:12, display:'flex', gap:8, alignItems:'center' }}>
        <button onClick={save} disabled={saving} style={{ background:'#0a6ed1', color:'#fff', padding:'8px 14px', borderRadius:6, border:'none' }}>{saving ? 'Saving...' : 'Save'}</button>
        <button onClick={onClose} style={{ padding:'8px 12px' }}>Cancel</button>
        {error && <div style={{ color:'crimson', marginLeft:12 }}>{error}</div>}
      </div>
    </div>
  )
}
