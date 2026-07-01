const services = [
  {
    number: '01',
    title: 'Website Development',
    description:
      'Modern, responsive websites built for speed, performance, and business growth.',
    tags: ['React', 'Next.js', 'Responsive Design'],
  },
  {
    number: '02',
    title: 'Custom Web Applications',
    description:
      'Scalable web applications tailored to automate business operations.',
    tags: ['React', 'Node.js', 'Express'],
  },
  {
    number: '03',
    title: 'Mobile App Development',
    description:
      'Cross-platform Android & iOS applications with modern UI/UX.',
    tags: ['React Native', 'Firebase', 'API Integration'],
  },
  {
    number: '04',
    title: 'Cloud & DevOps',
    description:
      'Deploy, manage, and scale applications securely on cloud infrastructure.',
    tags: ['AWS', 'Docker', 'CI/CD'],
  },
  {
    number: '05',
    title: 'AI & Automation',
    description:
      'AI-powered chatbots, workflow automation, and intelligent business solutions.',
    tags: ['OpenAI', 'Automation', 'LLMs'],
  },
  {
    number: '06',
    title: 'Maintenance & Support',
    description:
      'Continuous monitoring, updates, and technical support for your applications.',
    tags: ['Bug Fixes', 'Monitoring', 'Optimization'],
  },
];

const workItems = [
  {
    category: 'E-COMMERCE',
    title: 'Online Shopping Platform',
    year: '2025',
    summary:
      'Developed a full-featured eCommerce platform with secure payments and inventory management.',
  },
  {
    category: 'HEALTHCARE',
    title: 'Hospital Management Portal',
    year: '2025',
    summary:
      'Built a cloud-based patient management system with appointment scheduling.',
  },
  {
    category: 'FINTECH',
    title: 'Digital Payment Dashboard',
    year: '2024',
    summary:
      'Created an analytics dashboard with real-time transaction monitoring and reporting.',
  },
];

const team = [
  {
    name: 'Pradeep Bhangi',
    role: 'Software Developer',
    description:
      'Builds scalable web applications using React, Node.js, Python, and AWS. Passionate about creating high-performance, secure, and user-friendly digital solutions.',
  },
  {
    name: 'Aakash Kumar',
    role: 'Software Developer',
    description:
      'Experienced in React, Node.js, Scala, and cloud technologies. Focuses on developing robust backend services and responsive frontend applications.',
  },
  {
    name: 'Mohan Kumar',
    role: 'Cloud Engineer',
    description:
      'Designs, deploys, and manages secure cloud infrastructure on AWS. Specializes in CI/CD pipelines, Docker, Kubernetes, and infrastructure automation.',
  },
  {
    name: 'Manas Swain',
    role: 'Quality Engineer',
    description:
      'Ensures software quality through comprehensive manual and automated testing. Dedicated to delivering reliable, bug-free, and high-performing applications.',
  },
];

function App() {
  return (
    <div className="site-shell" id="top">
      <header className="hero-section">
        <div className="nav-bar">
          <a className="brand" href="#top">Dev<span>Fusion</span></a>
          <nav className="nav-links">
            <a href="#services">Services</a>
            <a href="#work">Work</a>
            <a href="#about">About</a>
            <a href="#team">Team</a>
            <a href="#contact">Contact</a>
            <a className="nav-cta" href="#contact">Get in Touch</a>
          </nav>
        </div>

        <div className="hero-content">
          <p className="eyebrow">Turning ideas into digital solutions</p>
          <h1>
            We Build<br />
            <span>Technology</span><br />
            That Scales.
          </h1>
          <div className="hero-bottom">
            <p>
              DevFusion partners with enterprises and growth-stage companies to architect, build, and operate the systems that run their business.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#work">Our Work</a>
              <a className="btn btn-secondary" href="#services">Services ↓</a>
            </div>
          </div>
          <div className="stats-row">
            <div><strong>140+</strong><span>Engagements Delivered</span></div>
            <div><strong>38%</strong><span>Avg. Cloud Cost Reduction</span></div>
            <div><strong>99.97%</strong><span>Uptime SLA Achieved</span></div>
            <div><strong>12</strong><span>Industries Served</span></div>
          </div>
        </div>
      </header>

      <main>
        <section id="services" className="section-block">
          <div className="section-heading">
            <p className="eyebrow">What We Do</p>
            <h2>Core Services</h2>
          </div>
          <div className="services-grid">
            {services.map((service) => (
              <article key={service.title} className="card">
                <div className="card-top">
                  <span>{service.number}</span>
                  <span className="arrow">↗</span>
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <div className="tag-row">
                  {service.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="work" className="section-block">
          <div className="section-heading">
            <p className="eyebrow">Selected Work</p>
            <h2>Case Studies</h2>
          </div>
          <div className="work-list">
            {workItems.map((item, index) => (
              <div key={item.title} className="work-item">
                <span className="work-number">0{index + 1}</span>
                <div className="work-meta">
                  <p className="work-category">{item.category}</p>
                  <h3>{item.title}</h3>
                  <p className="work-year">{item.year}</p>
                </div>
                <p className="work-summary">{item.summary}</p>
                <div className="work-image" />
              </div>
            ))}
          </div>
        </section>

        <section id="about" className="section-block about-section">
          <div>
            <p className="eyebrow">About DevFusion</p>
            <h2>Building Software.<br /><span>Creating Impact.</span></h2>
            <p className="about-copy">
              DevFusion is a software development agency focused on helping startups,
                small businesses, and enterprises build reliable digital products.
            </p>
            <p className="about-copy">
              We specialize in web applications, mobile apps, cloud solutions,
                AI-powered automation, and scalable backend systems. Every project is
                crafted with performance, security, and user experience in mind.
            </p>
          </div>
          <div className="about-visual" />
        </section>

        <section id="team" className="section-block">
          <div className="section-heading">
            <p className="eyebrow">Leadership</p>
            <h2>The Team</h2>
          </div>
          <div className="team-grid">
            {team.map((person) => (
              <article key={person.name} className="team-card">
                <div className="team-avatar" />
                <h3>{person.name}</h3>
                <p className="team-role">{person.role}</p>
                <p>{person.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="section-block contact-section">
          <div>
            <p className="eyebrow">Start a Conversation</p>
            <h2>Let's Build<br /><span>Something Amazing Together.</span></h2>
            <p className="contact-copy">Whether you need a website, mobile app, AI solution, or cloud migration,
                    our team is ready to help turn your ideas into reality.</p>
            <div className="contact-details">
              <div><span>Email</span><strong>devfusion.online@gmail.com</strong></div>
              <div><span>Phone</span><strong>+91 83202 52290</strong></div>
            </div>
          </div>
          <form className="contact-form">
            <label>
              Full Name
              <input type="text" placeholder="Jane Smith" />
            </label>
            <label>
              Company
              <input type="text" placeholder="Acme Corp" />
            </label>
            <label>
              Work Email
              <input type="email" placeholder="jane@acme.com" />
            </label>
            <label>
              Tell Us About the Engagement
              <textarea rows="5" placeholder="Briefly describe your technology challenge and timeline..."></textarea>
            </label>
            <button type="submit">Send Message</button>
          </form>
        </section>
      </main>

      <footer className="footer">
        <a className="brand" href="#top">Dev<span>Fusion</span></a>
        <div className="footer-links">
          <a href="#services">Services</a>
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#team">Team</a>
          <a href="#contact">Contact</a>
        </div>
        <p>© 2026 DevFusion. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;
