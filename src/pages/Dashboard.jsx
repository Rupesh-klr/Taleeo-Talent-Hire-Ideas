import { useState } from 'react'

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('overview')

  const stats = [
    { icon: '👁️', label: 'Profile Views', value: '1,234' },
    { icon: '💬', label: 'Messages', value: '42' },
    { icon: '⭐', label: 'Connections', value: '128' },
    { icon: '🎯', label: 'Matches', value: '18' }
  ]

  const recentActivity = [
    { type: 'view', text: 'Your profile was viewed by Acme Corp', time: '2 hours ago' },
    { type: 'match', text: 'New job match: Senior React Developer', time: '5 hours ago' },
    { type: 'message', text: 'New message from Jane Doe', time: '1 day ago' },
    { type: 'view', text: 'Your profile was viewed by Tech Startup Inc', time: '2 days ago' }
  ]

  return (
    <>
      <section className="s-hero">
        <h1>Your Dashboard</h1>
        <p>Manage your profile, skills, and applications</p>
      </section>

      <div className="rbody">
        {/* Tabs */}
        <div style={{
          display: 'flex',
          gap: '24px',
          borderBottom: '2px solid var(--line)',
          marginBottom: '32px'
        }}>
          {['overview', 'skills', 'applications', 'settings'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                background: 'none',
                border: 'none',
                padding: '12px 0',
                fontSize: '14px',
                fontWeight: activeTab === tab ? 600 : 400,
                color: activeTab === tab ? 'var(--p600)' : 'var(--ink3)',
                cursor: 'pointer',
                borderBottom: activeTab === tab ? '2px solid var(--p600)' : 'none',
                marginBottom: '-2px',
                textTransform: 'capitalize',
                transition: 'all 0.2s'
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <>
            <div style={{ marginBottom: '40px' }}>
              <div className="sec-label">YOUR STATS</div>
              <h2 className="sec-title">Profile Performance</h2>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '20px',
                marginTop: '24px'
              }}>
                {stats.map((stat, idx) => (
                  <div
                    key={idx}
                    style={{
                      background: 'var(--white)',
                      border: '1px solid var(--line)',
                      borderRadius: '10px',
                      padding: '24px',
                      textAlign: 'center'
                    }}
                  >
                    <div style={{ fontSize: '28px', marginBottom: '12px' }}>{stat.icon}</div>
                    <div style={{ fontSize: '24px', fontWeight: 600, color: 'var(--ink)', marginBottom: '4px' }}>
                      {stat.value}
                    </div>
                    <div style={{ fontSize: '12px', color: 'var(--ink3)' }}>{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="sec-label">RECENT ACTIVITY</div>
              <h2 className="sec-title">What's Happening</h2>
              <div style={{
                background: 'var(--white)',
                border: '1px solid var(--line)',
                borderRadius: '10px',
                overflow: 'hidden',
                marginTop: '20px'
              }}>
                {recentActivity.map((activity, idx) => (
                  <div
                    key={idx}
                    style={{
                      padding: '16px 20px',
                      borderBottom: idx < recentActivity.length - 1 ? '1px solid var(--line)' : 'none',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px'
                    }}
                  >
                    <div style={{
                      width: '8px',
                      height: '8px',
                      borderRadius: '50%',
                      background: activity.type === 'view' ? 'var(--p600)' : activity.type === 'match' ? 'var(--p400)' : 'var(--p800)'
                    }}></div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: '13px', color: 'var(--ink2)', fontWeight: 500 }}>
                        {activity.text}
                      </div>
                      <div style={{ fontSize: '11px', color: 'var(--ink3)', marginTop: '2px' }}>
                        {activity.time}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* Skills Tab */}
        {activeTab === 'skills' && (
          <div>
            <div className="sec-label">MANAGE SKILLS</div>
            <h2 className="sec-title">Your Expertise</h2>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
              gap: '16px',
              marginTop: '24px'
            }}>
              {['React', 'Node.js', 'Python', 'UI Design', 'DevOps', 'AWS'].map((skill, idx) => (
                <div
                  key={idx}
                  style={{
                    background: 'var(--white)',
                    border: '1px solid var(--line)',
                    borderRadius: '8px',
                    padding: '16px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}
                >
                  <span style={{ fontSize: '14px', fontWeight: 500 }}>{skill}</span>
                  <button
                    style={{
                      background: 'none',
                      border: 'none',
                      color: 'var(--ink3)',
                      cursor: 'pointer',
                      fontSize: '16px'
                    }}
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
            <button className="btn-p" style={{ marginTop: '24px' }}>
              + Add New Skill
            </button>
          </div>
        )}

        {/* Applications Tab */}
        {activeTab === 'applications' && (
          <div>
            <div className="sec-label">YOUR APPLICATIONS</div>
            <h2 className="sec-title">Job Applications</h2>
            <div style={{
              background: 'var(--white)',
              border: '1px solid var(--line)',
              borderRadius: '10px',
              overflow: 'hidden',
              marginTop: '20px'
            }}>
              {[
                { company: 'Tech Corp', role: 'Senior Developer', status: 'Pending', appliedDate: '3 days ago' },
                { company: 'Startup Inc', role: 'Full Stack Engineer', status: 'Accepted', appliedDate: '1 week ago' },
                { company: 'Design Studio', role: 'UI Developer', status: 'Rejected', appliedDate: '2 weeks ago' }
              ].map((app, idx) => (
                <div
                  key={idx}
                  style={{
                    padding: '16px 20px',
                    borderBottom: idx < 2 ? '1px solid var(--line)' : 'none',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}
                >
                  <div>
                    <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--ink)', marginBottom: '4px' }}>
                      {app.role}
                    </div>
                    <div style={{ fontSize: '12px', color: 'var(--ink3)' }}>
                      {app.company} • Applied {app.appliedDate}
                    </div>
                  </div>
                  <span
                    style={{
                      fontSize: '12px',
                      fontWeight: 600,
                      padding: '6px 12px',
                      borderRadius: '6px',
                      background: app.status === 'Accepted' ? 'var(--p50)' : app.status === 'Rejected' ? 'rgba(255, 0, 0, 0.1)' : 'var(--p50)',
                      color: app.status === 'Accepted' ? 'var(--p600)' : app.status === 'Rejected' ? '#d32f2f' : 'var(--p600)'
                    }}
                  >
                    {app.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Settings Tab */}
        {activeTab === 'settings' && (
          <div>
            <div className="sec-label">PREFERENCES</div>
            <h2 className="sec-title">Account Settings</h2>
            <div style={{
              background: 'var(--white)',
              border: '1px solid var(--line)',
              borderRadius: '10px',
              padding: '24px',
              marginTop: '20px'
            }}>
              <div style={{ marginBottom: '24px' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '8px' }}>
                  Email Notifications
                </label>
                <input
                  type="checkbox"
                  defaultChecked
                  style={{ marginRight: '8px' }}
                />
                <span style={{ fontSize: '13px' }}>Receive job recommendations via email</span>
              </div>

              <div style={{ marginBottom: '24px' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '8px' }}>
                  Profile Visibility
                </label>
                <select style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid var(--line)',
                  borderRadius: '6px',
                  fontSize: '13px',
                  fontFamily: 'inherit'
                }}>
                  <option>Public</option>
                  <option>Private</option>
                  <option>Visible to Recruiters Only</option>
                </select>
              </div>

              <button className="btn-p">Save Changes</button>
            </div>
          </div>
        )}
      </div>
    </>
  )
}
