import { useState } from 'react'

export default function Recruiter() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState('all')

  const candidates = [
    { id: 1, initials: 'AB', name: 'Alice Brown', skills: 'React, Node.js', exp: '5 years', match: '92%' },
    { id: 2, initials: 'CD', name: 'Charlie Davis', skills: 'Python, Django', exp: '3 years', match: '85%' },
    { id: 3, initials: 'EF', name: 'Emma Foster', skills: 'UI/UX Design', exp: '7 years', match: '88%' },
    { id: 4, initials: 'GH', name: 'George Hill', skills: 'DevOps, AWS', exp: '4 years', match: '90%' },
    { id: 5, initials: 'IJ', name: 'Isabella Jones', skills: 'Data Science', exp: '6 years', match: '87%' },
    { id: 6, initials: 'KL', name: 'Kevin Lee', skills: 'Mobile Dev', exp: '2 years', match: '82%' },
  ]

  const filteredCandidates = candidates.filter(candidate => {
    const matchesSearch = candidate.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         candidate.skills.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesSearch
  })

  return (
    <>
      <section className="r-hero">
        <h1>Find Your Next Great Hire</h1>
        <p>Search and match with skilled professionals in seconds</p>
      </section>

      <section className="rbody">
        <div className="sec-label">SEARCH CANDIDATES</div>
        <h2 className="sec-title">Find Perfect Matches</h2>
        <p className="sec-sub">Use our advanced search to find candidates that match your requirements</p>

        <div className="sbar">
          <input
            type="text"
            placeholder="Search by name or skills..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <select value={filterType} onChange={(e) => setFilterType(e.target.value)}>
            <option value="all">All Skills</option>
            <option value="dev">Development</option>
            <option value="design">Design</option>
            <option value="data">Data</option>
          </select>
          <button className="btn-p">Search</button>
        </div>

        {filteredCandidates.length > 0 ? (
          <div className="cgrid">
            {filteredCandidates.map((candidate) => (
              <div key={candidate.id} className="ccard">
                <div className="ctop">
                  <div className={`av av${(candidate.id % 3) + 1}`}>
                    {candidate.initials}
                  </div>
                  <div>
                    <h3 style={{ fontSize: '15px', fontWeight: 600, color: 'var(--ink)' }}>
                      {candidate.name}
                    </h3>
                    <p style={{ fontSize: '12px', color: 'var(--ink3)', marginTop: '2px' }}>
                      {candidate.exp} experience
                    </p>
                  </div>
                </div>
                <p style={{ fontSize: '13px', color: 'var(--ink2)', marginBottom: '12px' }}>
                  <strong>Skills:</strong> {candidate.skills}
                </p>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingTop: '12px',
                  borderTop: '1px solid var(--line)'
                }}>
                  <span style={{ fontSize: '12px', color: 'var(--p600)', fontWeight: 600 }}>
                    Match: {candidate.match}
                  </span>
                  <button className="btn-p" style={{ padding: '8px 16px', fontSize: '12px' }}>
                    View
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '40px 20px' }}>
            <p style={{ color: 'var(--ink3)' }}>No candidates found. Try a different search.</p>
          </div>
        )}

        <div style={{ marginTop: '40px', paddingTop: '40px', borderTop: '1px solid var(--line)' }}>
          <div className="sec-label">ADVANCED FEATURES</div>
          <h2 className="sec-title">Save Time with Smart Matching</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginTop: '24px' }}>
            <div style={{ padding: '20px', background: 'var(--p50)', borderRadius: '8px', border: '1px solid var(--p100)' }}>
              <div style={{ fontSize: '20px', marginBottom: '10px' }}>🎯</div>
              <h3 style={{ fontSize: '14px', fontWeight: 600, marginBottom: '6px' }}>Smart Filtering</h3>
              <p style={{ fontSize: '12px', color: 'var(--ink3)' }}>Filter by skills, experience, and availability</p>
            </div>
            <div style={{ padding: '20px', background: 'var(--p50)', borderRadius: '8px', border: '1px solid var(--p100)' }}>
              <div style={{ fontSize: '20px', marginBottom: '10px' }}>⚡</div>
              <h3 style={{ fontSize: '14px', fontWeight: 600, marginBottom: '6px' }}>Instant Notifications</h3>
              <p style={{ fontSize: '12px', color: 'var(--ink3)' }}>Get alerts when matching profiles are posted</p>
            </div>
            <div style={{ padding: '20px', background: 'var(--p50)', borderRadius: '8px', border: '1px solid var(--p100)' }}>
              <div style={{ fontSize: '20px', marginBottom: '10px' }}>💼</div>
              <h3 style={{ fontSize: '14px', fontWeight: 600, marginBottom: '6px' }}>Bulk Actions</h3>
              <p style={{ fontSize: '12px', color: 'var(--ink3)' }}>Interview multiple candidates at once</p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
