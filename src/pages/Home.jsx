import { Link } from 'react-router-dom';
import { FiArrowRight, FiCheckCircle, FiMapPin } from 'react-icons/fi';
import { ctfWriteups, blogPosts } from '../data/posts';
import projects from '../data/projects';
import PostCard from '../components/PostCard';

export default function Home() {
  const featuredWriteups = ctfWriteups.filter((post) => post.featured).slice(0, 3);
  const featuredProject = projects.find((project) => project.id === 'sentinellite');

  return (
    <div className="home-page fade-in">
      <section className="hero">
        <div className="hero-copy">
          <div className="availability">
            <span />
            Open to cybersecurity opportunities
          </div>
          <p className="eyebrow">Cybersecurity · CTF</p>
          <h1>Cybersecurity <span>Engineer</span></h1>
          <p className="hero-lead">Ahmed Chouaib Boudouh · ESTIN</p>
          <div className="hero-actions">
            <Link to="/ctf" className="button button-primary">
              Explore writeups <FiArrowRight />
            </Link>
            <Link to="/projects" className="button button-secondary">
              View projects
            </Link>
          </div>
          <div className="hero-location">
            <FiMapPin /> Algeria · UTC+1
          </div>
        </div>

        <div className="hero-visual" aria-label="Profile">
          <div className="hero-grid" />
          <div className="portrait-frame">
            <img src="/DSC_0346.jpg" alt="Boudouh Ahmed Chouaib" />
          </div>
          <div className="hero-stamp">
            <span>AHMED CHOUIAB BOUDOUH</span>
            <strong>CYBER<br />SECURITY</strong>
            <small>ESTIN · ALGERIA</small>
          </div>
          <div className="terminal-card">
            <div className="terminal-dots"><span /><span /><span /></div>
            <div className="terminal-body">
              <div className="terminal-command">
                <span className="terminal-prompt">$</span>
                <span>whoami</span>
              </div>
              <div className="terminal-output">chouaibdh</div>
              <div className="terminal-command">
                <span className="terminal-prompt">$</span>
                <span>focus --current</span>
              </div>
              <div className="terminal-output">CYBERSECURITY</div>
            </div>
          </div>
        </div>
      </section>

      <section className="metrics" aria-label="Portfolio metrics">
        <div><strong>{ctfWriteups.length}</strong><span>CTF writeups</span></div>
        <div><strong>{new Set(ctfWriteups.map((post) => post.platform)).size}</strong><span>Platforms</span></div>
        <div><strong>{projects.length}</strong><span>Featured projects</span></div>
        <div>
          <strong>{new Set(ctfWriteups.map((post) => post.category)).size}</strong>
          <span>Security disciplines</span>
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Selected investigations</p>
            <h2>Featured CTF writeups</h2>
            <p>
              I document my CTF writeups and security research findings to share knowledge and insights with the cybersecurity community. These writeups cover a range of topics, including web application security, reverse engineering, cryptography, and more.
            </p>
          </div>
          <Link to="/ctf" className="text-link">View all challenges <FiArrowRight /></Link>
        </div>
        <div className="featured-grid">
          {featuredWriteups.map((post, index) => (
            <div className={`featured-item featured-item-${index + 1}`} key={post.id}>
              <PostCard post={post} compact />
            </div>
          ))}
        </div>
      </section>

      <section className="section-block project-spotlight">
        <div className="project-copy">
          <p className="eyebrow">Featured project · {featuredProject.eyebrow}</p>
          <h2>{featuredProject.title}</h2>
          <p>{featuredProject.description}</p>
          <ul>
            <li><FiCheckCircle /> Log collection and normalization</li>
            <li><FiCheckCircle /> Rule-based detection and correlation</li>
            <li><FiCheckCircle /> Local SOC triage dashboard</li>
          </ul>
          <div className="hero-actions">
            <a
              className="button button-primary"
              href={featuredProject.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              View on GitHub <FiArrowRight />
            </a>
            <Link className="button button-secondary" to="/projects">Project details</Link>
          </div>
        </div>
        <div className="project-window">
          <div className="window-bar">
            <span /><span /><span /><small>sentinellite · local SOC</small>
          </div>
          <div className="window-content siem-preview">
            <div className="siem-preview-head"><span className="window-badge">SL</span><span>SECURITY OPERATIONS CENTER<br /><strong>SentinelLite</strong></span></div>
            <div className="siem-preview-status"><span /> Monitoring active <span>12 detection rules</span></div>
            <div className="siem-preview-panels"><div><small>EVENTS INGESTED</small><strong>1,284</strong></div><div><small>OPEN ALERTS</small><strong>08</strong></div><div><small>INCIDENTS</small><strong>03</strong></div></div>
            <div className="siem-preview-bars"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
          </div>
        </div>
      </section>

      <section className="section-block compact-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">From the notebook</p>
            <h2>Security notes</h2>
          </div>
          <Link to="/blog" className="text-link">Read the blog <FiArrowRight /></Link>
        </div>
        {blogPosts.map((post) => <PostCard post={post} key={post.id} />)}
      </section>

      <section className="home-cta">
        <p className="eyebrow">Cybersecurity · CTF</p>
        <h2>Open to cybersecurity opportunities.</h2>
        <a
          className="button button-primary"
          href="https://www.linkedin.com/in/ahmed-chouaib-boudouh-34a3a52bb/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Start a conversation <FiArrowRight />
        </a>
      </section>
    </div>
  );
}
