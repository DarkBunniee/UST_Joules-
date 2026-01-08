import React, { useEffect, useState } from 'react'
import axios from 'axios'
import EmployeeDetails from './EmployeeDetails'

export default function EmployeeDashboard(){
  const [employees, setEmployees] = useState([])
  const [selected, setSelected] = useState(null)
  const [loading, setLoading] = useState(false)

  const fetchEmployees = async () => {
    setLoading(true)
    try{
      // consuming CAP OData service - request Employees and expand Department
      const res = await axios.get('/odata/Employees?$expand=department&$format=json')
      setEmployees(res.data.value || [])
    }catch(e){ console.error(e); alert('Failed to load employees: '+(e.message||e)) }
    setLoading(false)
  }

  useEffect(()=>{ fetchEmployees() }, [])

  return (
    <div>
      <h3>Employees</h3>
      <div style={{ marginBottom: 12 }}>
        <button onClick={fetchEmployees}>Refresh</button>
        <button onClick={()=>setSelected({})} style={{ marginLeft:8 }}>Create Employee</button>
      </div>

      {loading ? <div>Loading...</div> : (
        <table className="table">
          <thead><tr><th>Employee ID</th><th>Name</th><th>Email</th><th>Department</th><th></th></tr></thead>
          <tbody>
            {employees.map(e => (
              <tr key={e.ID}>
                <td>{e.employeeId}</td>
                <td>{e.firstName} {e.lastName}</td>
                <td>{e.email}</td>
                <td>{(e.department && (e.department.name || e.department.ID)) || e.department_ID}</td>
                <td><button onClick={()=>setSelected(e)}>Details</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {selected && <EmployeeDetails entity={selected} onClose={()=>{ setSelected(null); fetchEmployees() }} />}
    </div>
  )
}
