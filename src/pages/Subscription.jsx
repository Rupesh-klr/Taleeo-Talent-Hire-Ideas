import { useState } from 'react'

export default function Subscription() {
  const [selectedPlan, setSelectedPlan] = useState('pro')

  const plans = [
    {
      id: 'free',
      name: 'Free',
      price: '$0',
      period: 'Forever',
      description: 'For getting started',
      features: [
        '✓ Basic profile',
        '✓ Post 5 skills',
        '✓ Limited search results',
        '✗ Job recommendations',
        '✗ Priority support'
      ],
      color: 'var(--p50)'
    },
    {
      id: 'pro',
      name: 'Professional',
      price: '$29',
      period: 'per month',
      description: 'Most popular for seekers',
      features: [
        '✓ Complete profile',
        '✓ Post unlimited skills',
        '✓ Advanced search filters',
        '✓ Job recommendations',
        '✓ Email support'
      ],
      color: 'var(--p600)',
      highlight: true
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      price: 'Custom',
      period: 'contact sales',
      description: 'For teams and companies',
      features: [
        '✓ Team management',
        '✓ Unlimited everything',
        '✓ API access',
        '✓ Dedicated account manager',
        '✓ 24/7 support'
      ],
      color: 'var(--p800)'
    }
  ]

  return (
    <>
      <section className="s-hero">
        <h1>Choose Your Plan</h1>
        <p>Flexible pricing designed for everyone</p>
      </section>

      <div className="qwrap" style={{ maxWidth: '1000px', paddingTop: '40px', paddingBottom: '40px' }}>
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <h2 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: '32px',
            color: 'var(--ink)',
            marginBottom: '12px',
            fontWeight: 600
          }}>
            Simple, Transparent Pricing
          </h2>
          <p style={{ fontSize: '14px', color: 'var(--ink3)', maxWidth: '400px', margin: '0 auto' }}>
            Choose the plan that works best for your needs. Upgrade or downgrade anytime.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '24px',
          marginBottom: '48px'
        }}>
          {plans.map((plan) => (
            <div
              key={plan.id}
              onClick={() => setSelectedPlan(plan.id)}
              style={{
                background: plan.highlight ? plan.color : 'var(--white)',
                border: plan.highlight ? `2px solid ${plan.color}` : '1px solid var(--line)',
                borderRadius: '12px',
                padding: '32px 24px',
                cursor: 'pointer',
                transition: 'all 0.3s',
                transform: selectedPlan === plan.id ? 'scale(1.02)' : 'scale(1)',
                position: 'relative',
                color: plan.highlight ? '#fff' : 'var(--ink)'
              }}
            >
              {plan.highlight && (
                <div style={{
                  position: 'absolute',
                  top: '-12px',
                  right: '20px',
                  background: 'var(--p400)',
                  color: '#fff',
                  padding: '4px 12px',
                  borderRadius: '20px',
                  fontSize: '11px',
                  fontWeight: 600,
                  letterSpacing: '0.5px'
                }}>
                  POPULAR
                </div>
              )}

              <h3 style={{
                fontSize: '20px',
                fontWeight: 600,
                marginBottom: '8px',
                color: plan.highlight ? '#fff' : 'var(--ink)'
              }}>
                {plan.name}
              </h3>
              <p style={{
                fontSize: '12px',
                opacity: plan.highlight ? 0.8 : 0.6,
                marginBottom: '24px'
              }}>
                {plan.description}
              </p>

              <div style={{ marginBottom: '24px' }}>
                <span style={{
                  fontSize: '32px',
                  fontWeight: 700,
                  color: plan.highlight ? '#fff' : 'var(--ink)'
                }}>
                  {plan.price}
                </span>
                <span style={{
                  fontSize: '12px',
                  opacity: plan.highlight ? 0.7 : 0.5,
                  marginLeft: '8px'
                }}>
                  {plan.period}
                </span>
              </div>

              <ul style={{
                listStyle: 'none',
                marginBottom: '28px',
                fontSize: '13px',
                lineHeight: '1.8',
                color: plan.highlight ? 'rgba(255, 255, 255, 0.9)' : 'var(--ink3)'
              }}>
                {plan.features.map((feature, idx) => (
                  <li key={idx}>{feature}</li>
                ))}
              </ul>

              <button
                style={{
                  width: '100%',
                  padding: '12px 24px',
                  background: plan.highlight ? '#fff' : 'var(--p600)',
                  color: plan.highlight ? 'var(--p600)' : '#fff',
                  border: 'none',
                  borderRadius: '7px',
                  fontSize: '14px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
                onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
                onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
              >
                Get Started
              </button>
            </div>
          ))}
        </div>

        <div style={{
          background: 'var(--p50)',
          border: '1px solid var(--p100)',
          borderRadius: '12px',
          padding: '32px 24px',
          textAlign: 'center'
        }}>
          <h3 style={{
            fontSize: '18px',
            fontWeight: 600,
            color: 'var(--ink)',
            marginBottom: '12px'
          }}>
            Still have questions?
          </h3>
          <p style={{
            fontSize: '13px',
            color: 'var(--ink3)',
            marginBottom: '16px'
          }}>
            Our team is here to help. Contact us for a personalized demo or custom pricing.
          </p>
          <button className="btn-p">Schedule a Demo</button>
        </div>

        <div style={{ marginTop: '48px', paddingTop: '40px', borderTop: '1px solid var(--line)' }}>
          <h3 style={{
            fontSize: '20px',
            fontWeight: 600,
            color: 'var(--ink)',
            marginBottom: '24px',
            textAlign: 'center'
          }}>
            Subscription Features
          </h3>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '20px'
          }}>
            {[
              { icon: '🔄', title: 'Flexible Billing', desc: 'Cancel anytime, no hidden fees' },
              { icon: '🛡️', title: 'Money-back Guarantee', desc: '30-day refund guarantee' },
              { icon: '⚡', title: 'Instant Upgrades', desc: 'Change plans instantly' },
              { icon: '💳', title: 'Multiple Payment', desc: 'Card, PayPal, and more' }
            ].map((feature, idx) => (
              <div key={idx} style={{
                textAlign: 'center',
                padding: '20px'
              }}>
                <div style={{ fontSize: '28px', marginBottom: '8px' }}>{feature.icon}</div>
                <h4 style={{ fontSize: '13px', fontWeight: 600, marginBottom: '4px' }}>{feature.title}</h4>
                <p style={{ fontSize: '12px', color: 'var(--ink3)' }}>{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
