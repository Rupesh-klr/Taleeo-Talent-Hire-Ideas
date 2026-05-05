import { Link } from 'react-router-dom'

export default function Landing() {
  return (
    <div>
      <section className="lhero">
        <div className="eyebrow">WELCOME TO THE FUTURE</div>
        <h1>Connect <em>Talent</em> with <em>Opportunities</em></h1>
        <p className="lhero-sub">
          A revolutionary platform where professionals showcase their skills and HR teams find their perfect match. Powered by smart matching and subscription flexibility.
        </p>
        <div className="hero-cards">
          <Link to="/seeker" className="hero-card">
            <div className="hc-dot"></div>
            <h3>For Professionals</h3>
            <p>Post your skills, showcase your expertise, and connect with opportunities that match your profile.</p>
            <div className="hc-arrow">→</div>
          </Link>
          <Link to="/recruiter" className="hero-card">
            <div className="hc-dot"></div>
            <h3>For Recruiters</h3>
            <p>Find the right talent quickly. Search, filter, and match candidates with your open positions.</p>
            <div className="hc-arrow">→</div>
          </Link>
          <Link to="/subscription" className="hero-card">
            <div className="hc-dot"></div>
            <h3>Flexible Plans</h3>
            <p>Choose from various subscription tiers designed for freelancers, teams, and enterprises.</p>
            <div className="hc-arrow">→</div>
          </Link>
        </div>
      </section>

      <section className="trust">
        <div>
          <div className="ti-num">10K+</div>
          <div className="ti-lbl">PROFESSIONALS</div>
        </div>
        <div>
          <div className="ti-num">5K+</div>
          <div className="ti-lbl">PLACEMENTS</div>
        </div>
        <div>
          <div className="ti-num">500+</div>
          <div className="ti-lbl">COMPANIES</div>
        </div>
        <div>
          <div className="ti-num">98%</div>
          <div className="ti-lbl">SUCCESS RATE</div>
        </div>
      </section>
    </div>
  )
}
