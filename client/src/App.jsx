import { useEffect, useState } from "react";
import { profile, skills, projects, experience } from "./data";
import "./App.css";

const rawApi = import.meta.env.VITE_API_URL || "http://localhost:5000";
const API = (
  /^https?:\/\//.test(rawApi) ? rawApi : `https://${rawApi}`
).replace(/\/+$/, "");

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus("Sending...");
    try {
      const res = await fetch(`${API}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok)
        throw new Error(
          data.error || "Could not reach the server. Please try again.",
        );
      setStatus("Message sent! I'll reply soon.");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      setStatus(err.message || "Something went wrong.");
    }
  };

  return (
    <form className="form" onSubmit={onSubmit}>
      <input
        name="name"
        placeholder="Your name"
        value={form.name}
        onChange={onChange}
        required
      />
      <input
        name="email"
        type="email"
        placeholder="Your email"
        value={form.email}
        onChange={onChange}
        required
      />
      <textarea
        name="message"
        rows="5"
        placeholder="Your message"
        value={form.message}
        onChange={onChange}
        required
      />
      <button className="btn" type="submit">
        Send message
      </button>
      {status && <p role="status">{status}</p>}
    </form>
  );
}

export default function App() {
  const [theme, setTheme] = useState("light");
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const categories = ["All", ...new Set(projects.map((p) => p.category))];
  const shown =
    filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <>
      <nav>
        <strong>{profile.name}</strong>
        <div>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#resume">Resume</a>
          <a href="#contact">Contact</a>
          <button
            className="icon"
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            aria-label="Toggle theme"
          >
            {theme === "light" ? "🌙" : "☀️"}
          </button>
        </div>
      </nav>

      <main>
        <header className="hero section">
          <p>Hi, I'm</p>
          <h1>{profile.name}</h1>
          <h2>{profile.title}</h2>
          <p>{profile.bio}</p>
          <a className="btn" href="#contact">
            Hire me
          </a>{" "}
          <a className="btn" href="/resume.pdf" download>
            Download CV
          </a>
        </header>

        <section id="about" className="section">
          <h2>Skills</h2>
          <div className="grid">
            {Object.entries(skills).map(([group, list]) => (
              <div className="card" key={group}>
                <h3>{group}</h3>
                {list.map((s) => (
                  <span className="tag" key={s}>
                    {s}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="section">
          <h2>Projects</h2>
          <div className="filters">
            {categories.map((c) => (
              <button
                key={c}
                className={c === filter ? "active" : ""}
                onClick={() => setFilter(c)}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="grid">
            {shown.map((p) => (
              <article className="card" key={p.title}>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                {p.tags.map((t) => (
                  <span className="tag" key={t}>
                    {t}
                  </span>
                ))}
                <p>
                  {p.github && (
                    <a href={p.github} target="_blank" rel="noreferrer">
                      GitHub
                    </a>
                  )}{" "}
                  {p.live && (
                    <a href={p.live} target="_blank" rel="noreferrer">
                      Live
                    </a>
                  )}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section id="resume" className="section">
          <h2>Experience</h2>
          {experience.map((e) => (
            <div className="card" key={e.role}>
              <h3>
                {e.role} · {e.org}
              </h3>
              <small>{e.period}</small>
              <ul>
                {e.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section id="contact" className="section">
          <h2>Contact</h2>
          <Contact />
          <p>
            <a href={profile.github}>GitHub</a> ·{" "}
            <a href={profile.linkedin}>LinkedIn</a> ·{" "}
            <a href={`mailto:${profile.email}`}>Email</a>
          </p>
        </section>
      </main>
      <footer className="section">
        © {new Date().getFullYear()} {profile.name}
      </footer>
    </>
  );
}
