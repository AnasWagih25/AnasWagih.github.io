import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Moon,
  Sun,
} from "lucide-react";
import { Dots } from "./Dots";
import { Sculpture } from "./Sculpture";
import { email, github, linkedin } from "./work";
import { Portfolio } from "./Portfolio";
import { Profile } from "./Profile";

const cairo = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Africa/Cairo",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
});

function Clock() {
  const [time, setTime] = useState(cairo.format());
  useEffect(() => {
    const timer = setInterval(() => setTime(cairo.format()), 1000);
    return () => clearInterval(timer);
  }, []);
  return (
    <div className="clock">
      <i />
      Cairo, Egypt <span>/</span> <time>{time}</time>
    </div>
  );
}

function App() {
  const [dark, setDark] = useState(
    document.documentElement.dataset.theme === "dark",
  );
  function toggleTheme() {
    const theme = dark ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", dark ? "#fafaf8" : "#121212");
    try {
      localStorage.setItem("theme", theme);
    } catch {
      /* Session only */
    }
    setDark(!dark);
  }

  return (
    <>
      <a className="skip" href="#projects">
        Skip to projects
      </a>
      <header className="wrap" id="hero">
        <a href="#hero" className="brand" aria-label="Anas Wagih, home">
          <Dots name="logo" />
          <i />
        </a>
        <nav>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#about">About</a>
          <a href="#contact">
            Contact <ArrowUpRight size={15} />
          </a>
        </nav>
        <button
          className="theme"
          onClick={toggleTheme}
          aria-label={dark ? "Use light theme" : "Use dark theme"}
        >
          {dark ? <Sun size={19} /> : <Moon size={19} />}
        </button>
      </header>
      <main className="wrap">
        <section className="intro" aria-label="Introduction">
          <div className="bio">
            <Clock />
            <h1>
              Anas Wagih<span>.</span>
            </h1>
            <h2>Software &amp; Embedded Systems Engineer</h2>
            <p>
              I design circuit boards for AI and build the software that runs on
              them. At <a href="#coulomb">Coulomb</a>, I’m building a browser
              IDE to train models and flash them to a board over USB.
            </p>
            <div className="actions">
              <a className="primary" href="#projects">
                View projects <ArrowDown size={17} />
              </a>
              <a href={github} aria-label="GitHub" title="GitHub">
                <Github />
              </a>
              <a href={linkedin} aria-label="LinkedIn" title="LinkedIn">
                <Linkedin />
              </a>
              <a href={`mailto:${email}`} aria-label="Email Anas" title="Email">
                <Mail />
              </a>
            </div>
          </div>
          <Sculpture dark={dark} />
        </section>
        <Portfolio />
        <Profile />
      </main>
    </>
  );
}

export default App;
