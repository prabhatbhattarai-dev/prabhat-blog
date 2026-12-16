import { usePageMetadata } from '../utils/seo.js'

const projects = [
  ['Hamro Map', 'An interactive map exploring cultural and historical places across Nepal.'],
  ['Sathi AI', 'A learning project connecting a React interface with a Python API.'],
  ['Chiya SAN', 'A small project exploring thoughtful digital experiences.'],
  ['Strapwear', 'A fashion storefront concept focused on clean product presentation.'],
  ['Portfolio', 'A home for selected projects, photography, and ways to get in touch.'],
]

export default function About() {
  usePageMetadata(
    'About — Prabhat Bhattarai',
    'Meet Prabhat Bhattarai, an IT student, web developer, and photographer based in Kathmandu, Nepal.',
  )

  return (
    <>
      <section className="about-layout">
        <div>
          <span className="eyebrow">A little introduction</span>
          <h1 className="about-title">Curious by nature, building by practice.</h1>
        </div>
        <div className="about-card about-copy">
          <p>
            Namaste! I&apos;m Prabhat Bhattarai, an IT student at Janamaitri Multiple
            Campus in Kathmandu, Nepal. I&apos;m learning how thoughtful software can
            make everyday things a little easier and more connected.
          </p>
          <p>
            Outside class, I build web projects and take photographs around the
            city. Coding teaches me to break big ideas into small steps; photography
            reminds me to slow down and notice the details. This blog is where those
            interests meet: practical notes from projects, lessons I&apos;m learning,
            and stories from Kathmandu.
          </p>
          <p>
            I&apos;m especially interested in making useful, approachable digital
            tools for Nepal. There&apos;s always more to learn, and I&apos;m glad you&apos;re
            here for the journey.
          </p>
          <div className="about-links">
            <a href="mailto:prabhatbhattarai456@gmail.com">Email Prabhat ↗</a>
            <a href="https://github.com/prabhatbhattarai-dev" target="_blank" rel="noreferrer">GitHub ↗</a>
            <a href="https://prabhatbhattarai.info.np" target="_blank" rel="noreferrer">Portfolio ↗</a>
          </div>
        </div>
      </section>

      <section className="section" id="projects">
        <div className="section-heading">
          <div><span className="eyebrow">Selected work</span><h2>Projects</h2></div>
        </div>
        <div className="project-grid">
          {projects.map(([name, description]) => (
            <article className="project-card" key={name}>
              <span className="eyebrow">Project</span>
              <h3>{name}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-bottom-grid">
        <div className="about-card">
          <span className="eyebrow">Currently learning</span>
          <h2>Education &amp; practice</h2>
          <div className="timeline-item">
            <strong>IT Studies</strong>
            <span>Janamaitri Multiple Campus · Kathmandu</span>
          </div>
          <div className="timeline-item">
            <strong>Independent projects</strong>
            <span>Learning through building, documenting, and sharing.</span>
          </div>
        </div>
        <div className="about-card">
          <span className="eyebrow">Tools &amp; interests</span>
          <h2>My toolkit</h2>
          <div className="category-row">
            {['React', 'JavaScript', 'Python', 'FastAPI', 'Leaflet', 'Figma', 'Lightroom', 'Photography'].map((item) => (
              <span className="tag" key={item}>{item}</span>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
