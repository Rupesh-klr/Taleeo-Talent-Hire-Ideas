import { Link, Outlet } from 'react-router-dom'
import { useState } from 'react'

export default function Layout() {
  const [userType, setUserType] = useState('visitor')

  return (
    <>
      <nav>
        <Link to="/" className="logo">
          Talent<span className="logo-tag">MEETS IDEAS</span>
        </Link>
        <div className="nav-btns">
          <Link to="/seeker" className="nbtn ghost">Skill Seeker</Link>
          <Link to="/recruiter" className="nbtn ghost">Recruiter</Link>
          <Link to="/subscription" className="nbtn ghost">Plans</Link>
          <Link to="/dashboard" className="nbtn solid">Dashboard</Link>
        </div>
      </nav>
      <main>
        <Outlet />
      </main>
    </>
  )
}
