import { useState } from "react";
import { FaLinkedin, FaInstagram, FaTiktok } from "react-icons/fa6";
import { profile, education, hardSkills, softSkills, events, projects } from "./data.js";
import useReveal from "./hooks/useReveal.js";
import DetailModal from "./components/DetailModal.jsx";

const navLinks = [
  { id: "about", label: "About me" },
  { id: "background", label: "Background" },
  { id: "work", label: "Event Experience" },
  { id: "contact", label: "Contact" },
];

// A full-screen section that fades in on scroll
function Section({ id, className = "", children }) {
  const ref = useReveal();

  return (
    <section id={id} className={`screen ${className}`}>
      <div ref={ref} className="wrap reveal">{children}</div>
    </section>
  );
}

// Clickable cards for events and projects
function Cards({ items, onSelect }) {
  return (
    <ul className="cards">
      {items.map((item) => (
        <li key={item.id}>
          <button className="card" onClick={() => onSelect(item)}>
            <img src={item.images[0]} alt="" />
            <strong>{item.title}</strong>
            <span>{item.role}, {item.date}</span>
          </button>
        </li>
      ))}
      {items.length === 0 && <li className="slot">Coming soon</li>}
    </ul>
  );
}

// A heading with a row of skill tags
function Skills({ title, items }) {
  return (
    <>
      <h3>{title}</h3>
      <ul className="tags">
        {items.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
    </>
  );
}

export default function App() {
  const [selected, setSelected] = useState(null);

  return (
    <>
      <nav className="nav">
        {navLinks.map((link) => (
          <a key={link.id} href={`#${link.id}`}>{link.label}</a>
        ))}
      </nav>

      <Section id="home">
        <div className="two">
          <div>
            <h1>
              Hi, I’m <span>{profile.name}</span>
            </h1>
            <p>{profile.headline}</p>
            <a className="pill" href="#about">Get to know me</a>
          </div>
          <img className="frame" src={profile.photo} alt={profile.name} />
        </div>
      </Section>

      <Section id="about">
        <div className="two">
          <img className="frame" src={profile.storyPhoto} alt={`${profile.name} at an event`} />
          <div>
            <h2>About me</h2>
            {profile.about.map((text) => (
              <p key={text}>{text}</p>
            ))}
            <a className="pill" href="#background">My background →</a>
          </div>
        </div>
      </Section>

      <Section id="background">
        <div className="two top">
          <h2>Background</h2>
          <div>
            <h3>Education</h3>
            {education.map((item) => (
              <p key={item.years}>{item.detail}, {item.place}, {item.years}.</p>
            ))}
            <div className="skills-grid">
              <div>
                <Skills title="Hard Skills" items={hardSkills} />
              </div>
              <div>
                <Skills title="Soft Skills" items={softSkills} />
              </div>
            </div>
            <a className="pill" href="#work">My Experience →</a>
          </div>
        </div>
      </Section>

      <Section id="work" className="paper">
        <h2>Event Experience</h2>
        <Cards items={events} onSelect={setSelected} />
        <h2>Projects</h2>
        <Cards items={projects} onSelect={setSelected} />
      </Section>

      <Section id="contact">
        <div className="two">
          <div>
            <h2>Contact</h2>
            <div className="info">
              <div>
                <h3>Location</h3>
                <p>{profile.location}</p>
              </div>
              <div>
                <h3>Email</h3>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </div>
              <div className="socials">
                <h3>Social media</h3>
                <a href={profile.linkedin} target="_blank" rel="noreferrer">
                  <FaLinkedin /> LinkedIn
                </a>
                <a href={profile.instagram} target="_blank" rel="noreferrer">
                  <FaInstagram /> Instagram
                </a>
                <a href={profile.tiktok} target="_blank" rel="noreferrer">
                  <FaTiktok /> TikTok
                </a>
              </div>
            </div>
          </div>
          <img className="frame small" src={profile.contactPhoto} alt="" />
        </div>
      </Section>

      {selected && <DetailModal item={selected} onClose={() => setSelected(null)} />}
    </>
  );
}