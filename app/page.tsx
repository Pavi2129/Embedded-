 "use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";

const navItems = ["Home", "About", "Skills", "Experience", "Projects", "Education", "Contact"];

const projects = [
  {
    number: "01",
    category: "Embedded Systems",
    title: "DTMF-Based Home Automation",
    summary:
      "Designed a GSM-based home automation system that lets users control appliances through mobile phone calls, without requiring an internet connection.",
    details: [
      "Used the MT8870 DTMF decoder IC to convert keypad tones into 4-bit digital output.",
      "Programmed a microcontroller to interpret decoded tones and control relay-driven switching.",
      "Designed the relay driver interface for controlling 4+ appliances.",
      "Reported 95% reliable signal detection in the project work.",
    ],
    tags: ["Embedded C", "MT8870", "DTMF", "Relays"],
  },
  {
    number: "02",
    category: "IoT & Signal Processing",
    title: "ECG Analysis using Raspberry Pi Pico",
    summary:
      "Developed an ECG monitoring prototype using electrodes, signal-conditioning circuitry and a Raspberry Pi Pico for real-time signal acquisition.",
    details: [
      "Used an instrumentation amplifier and filter circuit to condition low-amplitude ECG signals.",
      "Configured the Pico ADC to sample the conditioned signal.",
      "Transmitted digitized samples to a PC over UART at 9600 baud.",
      "Visualized P wave, QRS complex and T wave patterns using Thonny.",
    ],
    tags: ["Raspberry Pi Pico", "ADC", "UART", "Thonny"],
  },
  {
    number: "03",
    category: "Desktop Applications",
    title: "CXL Treatment Control & Monitoring",
    summary:
      "Worked on a Qt/C++ application for controlling and monitoring Corneal Cross-Linking treatment procedures during an embedded software internship.",
    details: [
      "Integrated OpenCV camera functionality for real-time patient-eye visualization.",
      "Designed treatment parameter screens for Conventional and Accelerated Epi-On procedures.",
      "Implemented patient data management and workflow navigation modules.",
      "Customized Qt interfaces and performed debugging and functional testing.",
    ],
    tags: ["Qt", "C++", "OpenCV", "Qt Designer"],
  },
];

const skillGroups = [
  { title: "Programming", items: ["C", "C++", "Embedded C", "Python (Basics)"], icon: "⌘" },
  { title: "Microcontrollers", items: ["PIC16F877A", "8051", "STM32", "Arduino UNO", "ESP32", "Raspberry Pi Pico"], icon: "▦" },
  { title: "Communication", items: ["UART", "SPI", "I²C", "MQTT", "MODBUS"], icon: "⇄" },
  { title: "Embedded Concepts", items: ["Timers / Counters", "Interrupts", "ADC", "PWM", "Watchdog", "GPIO", "Sensor & Motor Interfacing"], icon: "⌁" },
  { title: "Tools & Platforms", items: ["MPLAB X", "STM32CubeIDE", "Keil uVision", "Proteus", "PICkit", "KiCad", "GitHub", "Linux"], icon: "⚙" },
  { title: "Application Development", items: ["Qt Creator", "Qt Framework", "OpenCV", "SQL"], icon: "▤" },
];

const experience = [
  {
    date: "Aug 2026 — Present",
    role: "Embedded Software Engineer",
    company: "V-Bro Tech India Private Limited",
    points: [
      "Working on the development and implementation of numerical protection relays, including Overcurrent Protection (OCR), Differential Protection (DPR), and Wrong Phase Coupling Protection (WPCP).",

      "Developing and debugging embedded firmware for microcontroller-based numerical protection relay systems.",

      "Working with LPC1768 and i.MX RT1024 microcontrollers for relay control, data acquisition, and protection-related applications.",

      "Implementing and working with protection functions, relay settings, measurement parameters, and fault monitoring logic.",

      "Working with ADC, GPIO, UART, SPI, I2C, and CAN communication interfaces for hardware and firmware integration.",

      "Developing Qt/C++ graphical user interfaces for relay configuration, monitoring, and displaying real-time electrical parameters.",

      "Performing firmware debugging, functional testing, and hardware-software integration to improve relay reliability."
    ],
},
  {
    date: "APR 2026 — JULY 2026",
    role: "Embedded Software Engineer Intern",
    company: "Adithya Meditech",
    points: [
      "Developed a Qt/C++ application for controlling and monitoring Corneal Cross-Linking (CXL) treatment procedures.",
      "Integrated OpenCV camera functionality for real-time patient-eye visualization.",
      "Built treatment parameter screens, patient data management and workflow navigation modules.",
      "Customized Qt interfaces and carried out debugging and functional testing.",
    ],
  },
  {
    date: "JUL 2024 — JUL 2025",
    role: "Tekla Model Editor",
    company: "Metal Drafting Engineering Pvt. Ltd.",
    points: [
      "Updated and optimized structural models in Tekla Structures.",
      "Improved drawing consistency and reduced model errors through precise editing.",
      "Collaborated with engineers to deliver high-quality structural outputs.",
    ],
  },
];

const certifications = [
  "IoT — Naan Mudhalvan",
  "Embedded Systems — Pumo Technovation",
  "Smartphone Service Workshop",
  "Python with Data Science — Internship",
  "Cisco Networking Essential",
];

function ChipArtwork() {
  return (
    <div className="chip-scene" aria-label="Decorative microcontroller chip illustration">
      <div className="chip-orbit orbit-one" />
      <div className="chip-orbit orbit-two" />
      <div className="chip-glow" />
      <svg className="trace-svg" viewBox="0 0 600 520" fill="none" aria-hidden="true">
        <path d="M0 110H112V164H190M410 164H488V92H600M0 390H112V336H190M410 336H488V410H600M300 0V95M300 425V520M0 250H88V270H165M435 270H512V250H600" />
        <path d="M54 36V78H126M474 36V78H546M54 484V442H126M474 484V442H546" />
        <circle cx="112" cy="110" r="4"/><circle cx="488" cy="92" r="4"/><circle cx="112" cy="390" r="4"/><circle cx="488" cy="410" r="4"/>
        <circle cx="300" cy="95" r="4"/><circle cx="300" cy="425" r="4"/>
      </svg>
      <div className="chip-halo" />
      <div className="microchip">
        <div className="chip-pin-row top-pins">{Array.from({ length: 8 }).map((_, i) => <i key={i} />)}</div>
        <div className="chip-pin-row bottom-pins">{Array.from({ length: 8 }).map((_, i) => <i key={i} />)}</div>
        <div className="chip-pin-row left-pins">{Array.from({ length: 8 }).map((_, i) => <i key={i} />)}</div>
        <div className="chip-pin-row right-pins">{Array.from({ length: 8 }).map((_, i) => <i key={i} />)}</div>
        <div className="chip-face">
          <span className="chip-mini-label">PK / MCU</span>
          <div className="chip-core">
            <span>EMBEDDED</span>
            <strong>CORE</strong>
            <small>CONTROL · COMPUTE · CONNECT</small>
          </div>
          <span className="chip-bottom-label">MICROCONTROLLER</span>
        </div>
      </div>
      <div className="chip-caption"><span className="caption-dot" /> EMBEDDED SYSTEMS / HARDWARE + FIRMWARE</div>
      <div className="floating-code code-a">ADC_INIT();</div>
      <div className="floating-code code-b">UART_TX →</div>
    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");

  const categories = ["All", ...Array.from(new Set(projects.map((project) => project.category)))];
  const visibleProjects = useMemo(
    () => activeFilter === "All" ? projects : projects.filter((project) => project.category === activeFilter),
    [activeFilter]
  );

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      document.documentElement.style.setProperty("--progress", String(max > 0 ? Math.min(window.scrollY / max, 1) : 0));
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }),
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));

    const spy = new IntersectionObserver(
      (entries) => entries.forEach((entry) => { if (entry.isIntersecting) setActive(entry.target.id); }),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    document.querySelectorAll("main section[id]").forEach((section) => spy.observe(section));

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
      observer.disconnect();
      spy.disconnect();
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="scroll-progress" aria-hidden="true" />
      <div className="page-backdrop" />
      <header className={`site-header ${scrolled ? "header-scrolled" : ""}`}>
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Pavithra home">
          <span className="brand-symbol">P<span>.</span></span>
          <span className="brand-copy">PAVITHRA K<small>EMBEDDED SOFTWARE DEVELOPER</small></span>
        </a>
        <button className={`menu-toggle ${menuOpen ? "menu-open" : ""}`} onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" aria-expanded={menuOpen}>
          <span /><span /><span />
        </button>
        <nav className={menuOpen ? "main-nav nav-open" : "main-nav"} aria-label="Main navigation">
          {navItems.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu} className={active === item.toLowerCase() ? "nav-active" : ""} aria-current={active === item.toLowerCase() ? "true" : undefined}>{item}</a>
          ))}
        </nav>
        <a className="nav-cta" href="#contact">Let&apos;s connect <span>↗</span></a>
      </header>

      <main id="main">
        <section className="hero section-shell" id="home">
          <div className="hero-copy">
            <div className="availability"><span /> EMBEDDED SOFTWARE DEVELOPER</div>
            <p className="eyebrow">HELLO, I&apos;M</p>
            <h1>Pavithra<span className="accent"> K.</span></h1>
            <h2>Building at the<br /><em>edge of hardware</em><br />and software.</h2>
            <p className="hero-intro">
              I develop embedded applications and microcontroller-based systems, combining firmware, hardware interfacing and intuitive software experiences.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <span>↘</span></a>
              <a className="button button-outline" href="/Pavithra-K-Resume.pdf" target="_blank" rel="noreferrer">View resume <span>↗</span></a>
            </div>
            <div className="hero-meta"><span>C / C++ / EMBEDDED C</span><i /> <span>MICROCONTROLLERS</span><i /> <span>QT / IOT</span></div>
          </div>
          <div className="hero-visual">
            <div className="visual-topline"><span>FIG. 01 / EMBEDDED CONTROL UNIT</span><span>01 — 06</span></div>
            <ChipArtwork />
            <div className="visual-bottomline"><span>FIRMWARE</span><span className="line" /><span>INTERFACING</span><span className="line" /><span>INTEGRATION</span></div>
          </div>
          <a className="scroll-cue" href="#about"><span className="scroll-line" /> SCROLL TO EXPLORE</a>
        </section>

        <section className="about section-shell section-pad tone-light" id="about">
          <div className="section-kicker reveal"><span>01</span> / A LITTLE ABOUT ME</div>
          <div className="about-layout">
            <div className="portrait-wrap reveal">
              <div className="portrait-frame">
                <Image src="/images/pavithra-profile.webp" alt="Portrait of Pavithra K" fill priority sizes="(max-width: 760px) 80vw, 360px" className="portrait-image" />
              </div>
              <div className="portrait-note"><span>BASED IN</span><strong>Tamil Nadu, India</strong></div>
              <div className="portrait-index">P / 001</div>
            </div>
            <div className="about-copy reveal">
              <p className="mini-label">ENGINEERING MINDSET. PRACTICAL BUILDER.</p>
              <h2>Curious by nature.<br /><span>Driven by how things work.</span></h2>
              <p className="large-copy">I&apos;m Pavithra, an Embedded Software Developer interested in building reliable systems where electronics and software meet.</p>
              <p>My experience spans Qt/C++ application development, microcontroller programming, sensor interfacing and IoT systems. I enjoy understanding a complete workflow — from acquiring a signal and communicating with hardware to building an interface that makes a system useful.</p>
              <div className="about-stats">
                <div><strong>8.8</strong><span>CGPA</span></div>
                <div><strong>3</strong><span>FEATURED PROJECTS</span></div>
                <div><strong>6+</strong><span>MCU PLATFORMS / FAMILIES</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="skills section-shell section-pad" id="skills">
          <div className="section-kicker reveal"><span>02</span> / TECHNICAL TOOLKIT</div>
          <div className="section-heading reveal">
            <h2>Tools I use to<br /><span>make things work.</span></h2>
            <p>A practical toolkit across firmware, device communication, embedded concepts and desktop application development.</p>
          </div>
          <div className="skills-grid">
            {skillGroups.map((group, index) => (
              <article className="skill-card reveal" key={group.title} style={{ transitionDelay: `${index * 70}ms` }}>
                <div className="skill-card-top"><span className="skill-icon">{group.icon}</span><span className="skill-index">0{index + 1}</span></div>
                <h3>{group.title}</h3>
                <div className="skill-tags">{group.items.map((item) => <span key={item}>{item}</span>)}</div>
              </article>
            ))}
          </div>
        </section>

        <section className="experience section-shell section-pad tone-light" id="experience">
          <div className="section-kicker reveal"><span>03</span> / PROFESSIONAL JOURNEY</div>
          <div className="section-heading reveal">
            <h2>Experience that<br /><span>shapes my approach.</span></h2>
            <p>Learning through practical engineering work, software development and collaboration.</p>
          </div>
          <div className="timeline">
            {experience.map((item) => (
              <article className="timeline-item reveal" key={item.company}>
                <div className="timeline-date">{item.date}</div>
                <div className="timeline-marker"><span /></div>
                <div className="timeline-content">
                  <p className="mini-label">{item.company}</p>
                  <h3>{item.role}</h3>
                  <ul>{item.points.map((point) => <li key={point}>{point}</li>)}</ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="projects section-shell section-pad" id="projects">
          <div className="section-kicker reveal"><span>04</span> / SELECTED PROJECTS</div>
          <div className="section-heading projects-heading reveal">
            <h2>Ideas turned into<br /><span>working systems.</span></h2>
            <p>A selection of projects involving embedded control, signal acquisition and software interfaces.</p>
          </div>
          <div className="project-filters reveal" aria-label="Filter projects">
            {categories.map((category) => (
              <button key={category} className={activeFilter === category ? "filter-active" : ""} onClick={() => setActiveFilter(category)} aria-pressed={activeFilter === category}>{category}</button>
            ))}
          </div>
          <div className="project-grid">
            {visibleProjects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-card-head"><span>PROJECT / {project.number}</span></div>
                <p className="project-category">{project.category}</p>
                <h3>{project.title}</h3>
                <p className="project-summary">{project.summary}</p>
                <ul className="project-details">{project.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
                <div className="project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
              </article>
            ))}
          </div>
        </section>

        <section className="education section-shell section-pad tone-light" id="education">
          <div className="section-kicker reveal"><span>05</span> / EDUCATION & CERTIFICATIONS</div>
          <div className="education-layout">
            <div className="education-main reveal">
              <p className="mini-label">ACADEMIC BACKGROUND</p>
              <h2>Built on a foundation<br /><span>of electronics.</span></h2>
              <div className="degree-card">
                <span className="degree-year">2024</span>
                <div><h3>B.E. — Electronics and Communication Engineering</h3><p>St. Joseph College of Engineering · Anna University</p></div>
                <strong>8.8 <small>CGPA</small></strong>
              </div>
              <div className="school-row"><span>2020</span><p>HSC — Govt. Higher Secondary School, Madharpakkam</p><strong>70%</strong></div>
              <div className="school-row"><span>2018</span><p>SSLC — Govt. Higher Secondary School, Madharpakkam</p><strong>86%</strong></div>
            </div>
            <div className="certifications reveal">
              <p className="mini-label">CONTINUOUS LEARNING</p>
              <h3>Certifications</h3>
              {certifications.map((cert, index) => <div className="cert-row" key={cert}><span>0{index + 1}</span>{cert}<b aria-hidden="true">✓</b></div>)}
            </div>
          </div>
        </section>

        <section className="contact section-shell section-pad" id="contact">
          <div className="section-kicker reveal"><span>06</span> / GET IN TOUCH</div>
          <div className="contact-panel reveal">
            <div className="contact-main">
              <p className="mini-label">HAVE AN IDEA, ROLE OR PROJECT?</p>
              <h2>Let&apos;s make<br /><span>something meaningful.</span></h2>
              <p>I&apos;m open to connecting with engineers, developers and teams working on interesting embedded systems and software.</p>
              <a className="button button-primary" href="mailto:kpavithra29112002@gmail.com">Send me an email <span>↗</span></a>
            </div>
            <div className="contact-links">
              <div><span>EMAIL</span><a href="mailto:kpavithra29112002@gmail.com">kpavithra29112002@gmail.com ↗</a></div>
              <div><span>PHONE</span><a href="tel:+919500142985">+91 95001 42985 ↗</a></div>
              <div><span>LINKEDIN</span><a href="https://linkedin.com/in/pavithra-k-412577398" target="_blank" rel="noreferrer">Connect on LinkedIn ↗</a></div>
              <div><span>GITHUB</span><a href="https://github.com/Pavi2129" target="_blank" rel="noreferrer">github.com/Pavi2129 ↗</a></div>
              <a className="resume-link" href="/Pavithra-K-Resume.pdf" target="_blank" rel="noreferrer">OPEN MY RESUME <span>↗</span></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer section-shell">
        <a className="brand" href="#home"><span className="brand-symbol">P<span>.</span></span><span className="brand-copy">PAVITHRA K<small>EMBEDDED SOFTWARE DEVELOPER</small></span></a>
        <p>Designed with curiosity. Built with purpose.</p>
        <span suppressHydrationWarning>© {new Date().getFullYear()} PAVITHRA K</span>
      </footer>
    </>
  );
}
