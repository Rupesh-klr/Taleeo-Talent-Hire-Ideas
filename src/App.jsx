import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import Layout from './components/Layout'
import Landing from './pages/Landing'
import SkillSeeker from './pages/SkillSeeker'
import Recruiter from './pages/Recruiter'
import Dashboard from './pages/Dashboard'
import Subscription from './pages/Subscription'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Landing />} />
          <Route path="/seeker" element={<SkillSeeker />} />
          <Route path="/recruiter" element={<Recruiter />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/subscription" element={<Subscription />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
