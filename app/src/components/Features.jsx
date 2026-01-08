import React from 'react'

const cards = [
  { title: 'Applied AI', text: 'Deliver AI solutions with measurable business outcomes.' },
  { title: 'Cloud & Infra', text: 'Design, migrate and optimize cloud landscapes.' },
  { title: 'Engineering at Scale', text: 'Modernize applications and platforms.' }
]

export default function Features(){
  return (
    <section className="ust-features">
      <div className="ust-features-inner">
        {cards.map((c,i)=> (
          <div className="feature-card" key={i}>
            <h3>{c.title}</h3>
            <p>{c.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
