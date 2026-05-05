import { useState } from 'react'

export default function SkillSeeker() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    skills: [],
    experience: ''
  })
  const [step, setStep] = useState(0)
  const [submitted, setSubmitted] = useState(false)

  const skills = [
    { icon: '💻', title: 'Web Development', sub: 'React, Vue, Node' },
    { icon: '🎨', title: 'Design', sub: 'UI/UX, Figma' },
    { icon: '📊', title: 'Data Analysis', sub: 'Python, SQL' },
    { icon: '🛡️', title: 'DevOps', sub: 'Docker, Kubernetes' },
    { icon: '📱', title: 'Mobile App', sub: 'React Native' },
    { icon: '🤖', title: 'AI/ML', sub: 'TensorFlow, PyTorch' },
  ]

  const handleSkillToggle = (skill) => {
    if (formData.skills.includes(skill)) {
      setFormData(prev => ({
        ...prev,
        skills: prev.skills.filter(s => s !== skill)
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        skills: [...prev.skills, skill]
      }))
    }
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleNext = () => {
    if (step < 2) {
      setStep(step + 1)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setStep(0)
      setSubmitted(false)
      setFormData({ fullName: '', email: '', skills: [], experience: '' })
    }, 3000)
  }

  const progressWidth = ((step + 1) / 3) * 100

  return (
    <>
      <section className="s-hero">
        <h1>Showcase Your Expertise</h1>
        <p>Post your skills and let opportunities find you</p>
        <div className="spills">
          <span className={`spill ${step >= 0 ? 'on' : ''}`}>Profile</span>
          <span className={`spill ${step >= 1 ? 'on' : ''}`}>Skills</span>
          <span className={`spill ${step >= 2 ? 'on' : ''}`}>Experience</span>
        </div>
      </section>

      <div className="qwrap">
        <div className="qbar">
          <div className="qbar-fill" style={{ width: `${progressWidth}%` }}></div>
        </div>

        {!submitted && (
          <form onSubmit={handleSubmit}>
            {step === 0 && (
              <>
                <div className="qlabel">Step 1 of 3</div>
                <h2>Create Your Profile</h2>
                <p className="qsub">Start by telling us about yourself</p>

                <input
                  type="text"
                  name="fullName"
                  placeholder="Full Name"
                  className="qin"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  required
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  className="qin"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />

                <div className="qnav">
                  <span></span>
                  <button type="button" className="btn-p" onClick={handleNext}>
                    Next
                  </button>
                </div>
              </>
            )}

            {step === 1 && (
              <>
                <div className="qlabel">Step 2 of 3</div>
                <h2>Select Your Skills</h2>
                <p className="qsub">Choose all that apply</p>

                <div className="chips">
                  {skills.map((skill, idx) => (
                    <button
                      key={idx}
                      type="button"
                      className={`chip ${formData.skills.includes(skill.title) ? 'on' : ''}`}
                      onClick={() => handleSkillToggle(skill.title)}
                    >
                      <div className="chip-icon">{skill.icon}</div>
                      <div className="chip-title">{skill.title}</div>
                      <div className="chip-sub">{skill.sub}</div>
                    </button>
                  ))}
                </div>

                <div className="qnav">
                  <button type="button" className="btn-g" onClick={() => setStep(step - 1)}>
                    Back
                  </button>
                  <button type="button" className="btn-p" onClick={handleNext}>
                    Next
                  </button>
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <div className="qlabel">Step 3 of 3</div>
                <h2>Experience Level</h2>
                <p className="qsub">Help recruiters understand your background</p>

                <select
                  name="experience"
                  className="qin"
                  value={formData.experience}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select experience level</option>
                  <option value="entry">Entry Level (0-2 years)</option>
                  <option value="mid">Mid Level (2-5 years)</option>
                  <option value="senior">Senior (5-10 years)</option>
                  <option value="expert">Expert (10+ years)</option>
                </select>

                <div className="qnav">
                  <button type="button" className="btn-g" onClick={() => setStep(step - 1)}>
                    Back
                  </button>
                  <button type="submit" className="btn-p">
                    Submit Profile
                  </button>
                </div>
              </>
            )}
          </form>
        )}

        {submitted && (
          <div className="fin-box">
            <div className="fin-dot">✓</div>
            <h2>Profile Created!</h2>
            <p>Your skills have been added to our platform. Recruiters can now find you!</p>
            <div className="steps-list">
              <div className="sli">
                <div className="sli-num">1</div>
                <div className="sli-txt">Your profile is now visible to recruiters</div>
              </div>
              <div className="sli">
                <div className="sli-num">2</div>
                <div className="sli-txt">You'll receive notifications about matching opportunities</div>
              </div>
              <div className="sli">
                <div className="sli-num">3</div>
                <div className="sli-txt">Upgrade your subscription for premium features</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  )
}
