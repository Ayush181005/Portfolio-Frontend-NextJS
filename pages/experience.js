import { useEffect, useRef, useState } from 'react'
import styles from '@/styles/Experience.module.css'
import ProjectCard from '@/components/ProjectCard'
import Seo from '@/components/Seo'

/* =====================================================================
   DATA
   Point format: string  |  { text, href, label }  (text followed by link)
   ===================================================================== */

const SRIP_REPORT = '/docs/Avalanche CFD_SRIP2025_IIT-Gandhinagar_Report.pdf'

const CHAPTERS = [
  { id: 'flagship', label: 'Flagship' },
  { id: 'research', label: 'Research' },
  { id: 'beyond', label: 'Beyond the lab' },
]

/* ---------- TIER 1: flagship ---------- */
const FLAGSHIP = [
  {
    id: 'avalanche',
    kicker: 'Research · IIT Gandhinagar',
    title: 'Lattice structures to reduce avalanche impact',
    role: 'Undergraduate Research Fellow (began as SRIP Intern)',
    org: 'Department of Civil Engineering, IIT Gandhinagar',
    period: 'May 2025 — Present',
    advisor: { name: 'Prof. Manish Kumar', href: 'https://iitgn.ac.in/faculty/civil/fac-manish' },
    metrics: [
      { value: '≤5%', label: 'error vs experiment' },
      { value: '−30%', label: 'peak impact force' },
      { value: '1st prize (₹50,000)', label: 'Bhalodia–Khetan Research Excellence Award' },
    ],
    points: [
      'Selected for SRIP (~0.3% selection rate); continued as an Undergraduate Research Fellow in the group',
      'Treats snow as a granular fluid (Bingham plastic), VOF-based CFD in Ansys Fluent, validated to within 5% of experimental data',
      'Two lattice geometries simulated and impact-tested; the strongest design cuts peak impact force by up to 30%',
      { text: 'Summer internship report:', href: SRIP_REPORT, label: 'read the PDF' },
    ],
  },
  {
    id: 'zenith',
    kicker: 'Leadership · PDEU',
    title: 'Team Zenith: Co-founding a rocketry team',
    role: 'Founder & Technical Head (2025) · Core Systems Engineer · Treasurer, Apogee3 (2024)',
    org: 'Team Zenith & Apogee3 - Aerospace Society, PDEU',
    period: 'Jun 2023 — Present',
    metrics: [
      { value: '½', label: 'fuel weight, same thrust' },
      { value: '₹3.5L', label: 'sponsorship secured' },
      { value: 'Finalist', label: 'National Model Rocketry' },
    ],
    points: [
      'Built the team from scratch within Apogee3; systems engineering across propulsion, design & analysis; FRR-approved',
      'Redesigned the propellant and an additively manufactured CD nozzle — same thrust at almost half the fuel weight, validated in static fires and launches',
      'Motor fitting, body design & analysis, electronics subsystems and launch-pad fabrication — all in-house',
      'Handled budgets and sponsorships alongside propulsion and design work',
    ],
  },
  {
    id: 'mandibular',
    kicker: 'Biomedical · PDEU',
    title: '3D-printed mandibular implants, without a bone graft',
    role: 'Researcher',
    org: 'PDEU',
    period: 'Complete',
    advisor: {
      name: 'Prof. Pavan Gurrala',
      href: 'https://orsp.pdpu.ac.in/adminfacviewprofile.aspx?facid=pavan.gurrala',
    },
    metrics: [
      { value: 'Live case', label: 'tumour patient' },
      { value: 'ICEDMAM', label: '2026 · accepted' },
    ],
    points: [
      'Designed and 3D-printed a patient-specific mandibular implant technique that removes the need for a bone graft entirely',
      'Applied and tested successfully in a live case, a tumour patient',
      'Paper accepted and recommended for journal at ICEDMAM 2026',
    ],
  },
  {
    id: 'tpms-heat-exchanger',
    kicker: 'Thermal · Design · TPMS · CFD',
    title: 'Cutting pressure drop in TPMS heat exchangers',
    role: 'Researcher',
    org: 'PDEU',
    period: 'Ongoing',
    advisor: {
      name: 'Prof. Pavan Gurrala',
      href: 'https://orsp.pdpu.ac.in/adminfacviewprofile.aspx?facid=pavan.gurrala',
    },
    metrics: [
      { value: '↓ΔP', label: 'lower pressure drop' },
      { value: '3% error', label: 'Validation with in-house fabricated experiments' },
      { value: 'Parametric equation', label: 'Working on pressure drop equation with novel parameters' },
    ],
    points: [
      'Exploring triply periodic minimal surface (TPMS) geometries as an alternative to conventional fin-and-channel exchanger designs',
      'While it increases the surface area for heat transfer, it affects adversely to the pressure drop. We have created our parameters to modify these structures to reduce pressure drop while retaining heat transfer performance.',
    ],
  },
]

/* ---------- TIER 2: research (ProjectCard shape unchanged) ---------- */
const ACTIVE_PROJECTS = [
  {
    id: 'sma-exoskeleton',
    title: 'SMA-actuated exoskeleton for stroke rehabilitation',
    field: 'Biomechanics · Smart Materials',
    advisor: 'Prof. Nilavjyoti Sarmah',
    org: 'PDEU',
    advisorLink: 'https://orsp.pdpu.ac.in/adminfacviewprofile.aspx?facid=nilavjyoti.sarmah_ad',
    duration: 'Early stage',
    points: [
      'Designing a rehabilitation exoskeleton driven by shape memory alloy (SMA) actuators for stroke patients',
      'Currently deep in literature review and actuator characterisation',
    ],
    stage: { currentIndex: 1, complete: false },
  },
]

const PUBLISHED_PROJECTS = [
  {
    id: 'ann-med',
    title: 'ANN model for multi-effect distillation output',
    field: 'Machine Learning · Thermal Systems',
    advisor: 'Dr. Rahul Deharkar',
    org: 'PDEU',
    advisorLink: 'https://orsp.pdpu.ac.in/adminfacviewprofile.aspx?facid=rahul.deharkar',
    points: [
      'Built an artificial neural network to predict distillate output of a Multi-Effect Distillation (MED) system',
      'Accepted for publication, Springer-Nature conference proceedings, ICAWTM-25, PDEU',
    ],
    stage: { complete: true, completeLabel: 'Accepted · ICAWTM-25' },
  },
  {
    id: 'lpbf-hot-cracking',
    title: 'Hot cracking across materials in LPBF',
    field: 'Additive Manufacturing · Materials',
    advisor: 'Prof. Vishvesh Badheka, former Dean of Academic Affairs',
    org: 'PDEU',
    advisorLink: 'https://orsp.pdpu.ac.in/adminfacviewprofile.aspx?facid=vishvesh.badheka',
    points: [
      'Studied how material property and composition drive hot cracking in Laser Powder Bed Fusion (LPBF) across different alloy systems',
      'Published, conference proceedings, IMECE-2025, ASME, Hyderabad',
    ],
    stage: { complete: true, completeLabel: 'Published · IMECE 2025' },
  },
  {
    id: 'batch-ro',
    title: 'Fitness-function optimisation for batch reverse osmosis',
    field: 'Optimisation · Water Systems',
    advisor: 'Dr. Rahul Deharkar',
    org: 'PDEU',
    advisorLink: 'https://orsp.pdpu.ac.in/adminfacviewprofile.aspx?facid=rahul.deharkar',
    points: [
      'Developed a physics-aligned model and a multi-objective fitness function for design optimisation of a batch reverse osmosis (RO) system',
      'Accepted for publication, conference proceedings, IMECE-2026, ASME',
    ],
    stage: { complete: true, completeLabel: 'Accepted · IMECE 2026' },
  },
]

/* ---------- TIER 3: ledger ---------- */
const LEDGER = [
  {
    group: 'Leadership & volunteering',
    rows: [
      {
        title: 'Lawn Tennis Secretary & Player, PDEU',
        period: '2024 — 2026',
        summary: '1st place at Energy Cup 2025 & 2026 · 95% win rate',
        points: [
          'Promoting the sport across campus and organising inter-college and recreational tournaments',
          'Flagship PDEU Energy Cup 2025 and 2026, Intracup & Freshers Cup',
          '100+ participants across 3 tournaments in 2025; 150+ across 4 tournaments in 2026',
        ],
      },
      {
        title: 'Volunteer, Rotary Club of Ahmedabad Shantigram',
        period: '2024 — Present',
        summary: 'Yoga Day, blood donation camps, school awareness drives',
        points: [
          'International Yoga Day event preparation and execution',
          'Climate change & waste management awareness campaign in rural schools, Jaspur village',
          'Blood donation camp with the Red Cross Society of India',
          'Blanket distribution drive for the underprivileged and homeless in Ahmedabad',
          { text: '', href: 'https://www.linkedin.com/company/rcashantigram/about/', label: 'Rotary Club of Ahmedabad Shantigram LinkedIn' },
        ],
      },
      {
        title: 'Founding President, SciKnowTech VIPNET Club',
        period: '2021 — 2023',
        summary: 'Student science-outreach club with Gujarat govt & VIPNET',
        points: [
          'Hands-on STEM workshops and events, and online expert sessions during the COVID-19 lockdown',
          'Still mentoring the club: STEM projects, year-end carnival and flagship events (egg-drop, bridge building, parachute challenge)',
          { text: '', href: 'https://sciknowtech.com/sciknowtech-education-foundation/', label: 'SciKnowTech Education Foundation' },
        ],
      },
      {
        title: "Space Science content developer, Tanmaye's Amazing Space",
        period: '2023',
        summary: 'ISRO-recognised outreach: solar flares',
        points: [
          "Researched and wrote content on the Sun: the solar flare cycle, solar storms, and their impact on Earth's magnetosphere and satellites",
          { text: '', href: 'https://tanmayesamazingspace.com/', label: "Tanmaye's Amazing Space" },
          { text: '', href: 'https://our-sun.my.canva.site/the-sun-tanmayes-amazing-space', label: 'Solar Flares and Their Impact on Earth' },
        ],
      },
      {
        title: 'Logistics Subcommittee, Daastan (dramatics club, PDEU)',
        period: '2023',
        summary: '4 events incl. flagship "Emotions"',
        points: ['Stage setup, lighting, sound and crew coordination for the annual dramatics festival; started learning acting'],
      },
      {
        title: 'Technical Subcommittee, Encode (programming club, PDEU)',
        period: '2023',
        summary: 'Programming workshops and events for students',
        points: [],
      },
      {
        title: 'Technical trainer, Royal Tecknosoft Pvt. Ltd.',
        period: '2020',
        summary: '800+ students worldwide · C, C++, Unity',
        points: [
          'Online training during the COVID-19 lockdown in C, C++ and game development with Unity',
          { text: '', href: 'https://royaltechnosoft.com/', label: 'Royal Tecknosoft website' },
        ],
      },
    ],
  },
  {
    group: 'Coordination',
    rows: [
      {
        title: 'Lead Coordinator, 1st International Battery Symposium, ICTEA 2024',
        period: '2024',
        summary: '200+ participants from 5+ countries',
        points: [
          'PDEU with McMaster, Toronto Metropolitan and Yalova Universities',
          'Event management, speaker coordination, logistics, graphic design and session management; presented a review on battery thermal management',
        ],
      },
      {
        title: 'CFD (FDM & FVM) Python Workshops',
        period: '',
        summary: '100+ BTech, MTech & PhD students trained',
        points: ['Coordinated and assisted Dr. Anirudh Kulkarni in peer-to-peer workshops at PDEU'],
      },
      {
        title: 'FEA Bootcamp, ASME PDEU Student Chapter',
        period: '',
        summary: '50+ students · FEA mathematics & ANSYS Mechanical',
        points: ['Coordinated the workshop with Dr. Pravesh Kumar and Dr. Manjeet Keshav'],
      },
    ],
  },
  {
    group: 'Earlier research',
    rows: [
      {
        title: 'Acoustic signal-based real-time monitoring of LPBF & GTAW for crack mitigation in ZK60 magnesium implants',
        period: 'From 1st year',
        summary: 'Dr. Ojas Satbhai, PDEU, the project that started it all',
        points: [],
      },
      {
        title: 'Additive Manufacturing of Batteries: Recent Trends and Challenges (review)',
        period: '',
        summary: 'Dr. Ojas Satbhai, PDEU, under review, ICTEA',
        points: ['Presented as lead coordinator at the 1st International Battery Symposium'],
      },
    ],
  },
]

const OUTREACH = {
  title: 'Astronomy outreach, @astroyush',
  detail: 'A dedicated Instagram account for astronomy outreach, sharing accessible explainers and observation updates.',
  href: 'https://instagram.com/astroyush',
}

const MEMBERSHIPS = [
  'American Society of Mechanical Engineers (ASME)',
  'Indian Institute of Welding (IIW)',
  'Society of Automotive Engineers (SAE)',
]

/* =====================================================================
   SMALL COMPONENTS (kept in this file)
   ===================================================================== */

function Point({ p }) {
  if (typeof p === 'string') return <li>{p}</li>
  return (
    <li>
      {p.text}
      {p.text ? ' ' : ''}
      <a href={p.href} className={styles.link} target="_blank" rel="noopener noreferrer">
        {p.label}
      </a>
    </li>
  )
}

/** Fades/slides children in once they scroll into view. Respects reduced motion. */
function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setVisible(true)
      return
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          io.disconnect()
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'revealIn' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

/** Tier 1 — sticky cards; each next card slides over the previous one. */
function FlagshipStack({ items }) {
  const wrapRef = useRef(null)

  useEffect(() => {
    const wrap = wrapRef.current
    if (!wrap) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const cards = Array.from(wrap.querySelectorAll('[data-card]'))
    let raf = 0

    const update = () => {
      raf = 0
      cards.forEach((card, i) => {
        const next = cards[i + 1]
        if (!next) return
        const stickTop = parseFloat(getComputedStyle(card).top) || 0
        const nextTop = next.getBoundingClientRect().top
        const dist = Math.max(0, Math.min(1, 1 - (nextTop - stickTop) / window.innerHeight))
        card.style.setProperty('--cover', (dist * dist).toFixed(3))
      })
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div ref={wrapRef} className={styles.stack}>
      {items.map((f, i) => (
        <article key={f.id} data-card className={styles.flagCard} style={{ '--i': i }}>
          <div className={styles.flagInner}>
            <header className={styles.flagHead}>
              <span className={styles.flagIndex}>
                {String(i + 1).padStart(2, '0')}
                <i>/{String(items.length).padStart(2, '0')}</i>
              </span>
              <span className={styles.flagKicker}>{f.kicker}</span>
              <span className={styles.flagPeriod}>{f.period}</span>
            </header>

            <div className={styles.flagBody}>
              <div>
                <h3 className={styles.flagTitle}>{f.title}</h3>
                <p className={styles.flagRole}>{f.role}</p>
                <p className={styles.flagOrg}>
                  {f.org}
                  {f.advisor && (
                    <>
                      {' · '}
                      <a href={f.advisor.href} className={styles.link} target="_blank" rel="noopener noreferrer">
                        {f.advisor.name}
                      </a>
                    </>
                  )}
                </p>
                <ul className={styles.pointList}>
                  {f.points.map((p, k) => (
                    <Point key={k} p={p} />
                  ))}
                </ul>
              </div>

              <dl className={styles.metrics}>
                {f.metrics.map((m) => (
                  <div key={m.label} className={styles.metric}>
                    <dt>{m.value}</dt>
                    <dd>{m.label}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </article>
      ))}
    </div>
  )
}

/** Tier 3 — compact, expandable rows. */
function LedgerRow({ row }) {
  const [open, setOpen] = useState(false)
  const expandable = row.points.length > 0
  const Head = expandable ? 'button' : 'div'

  return (
    <div className={`${styles.ledgerRow} ${open ? styles.ledgerOpen : ''}`}>
      <Head
        className={styles.ledgerHead}
        {...(expandable ? { type: 'button', onClick: () => setOpen(!open), 'aria-expanded': open } : {})}
      >
        <span className={styles.ledgerPeriod}>{row.period || '—'}</span>
        <span className={styles.ledgerText}>
          <strong>{row.title}</strong>
          <em>{row.summary}</em>
        </span>
        {expandable ? (
          <span className={styles.ledgerChevron} aria-hidden>+</span>
        ) : (
          <span />
        )}
      </Head>
      {expandable && (
        <div className={styles.ledgerPanel} hidden={!open}>
          <ul className={styles.pointList}>
            {row.points.map((p, i) => (
              <Point key={i} p={p} />
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

function Ledger({ groups }) {
  return (
    <div className={styles.ledger}>
      {groups.map((g) => (
        <Reveal key={g.group}>
          <h3 className={styles.ledgerGroupTitle}>{g.group}</h3>
          {g.rows.map((r) => (
            <LedgerRow key={r.title} row={r} />
          ))}
        </Reveal>
      ))}
    </div>
  )
}

/* =====================================================================
   PAGE
   ===================================================================== */

export default function Experience() {
  const [chapter, setChapter] = useState('flagship')
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const els = CHAPTERS.map((c) => document.getElementById(c.id)).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setChapter(e.target.id)),
      { rootMargin: '-30% 0px -60% 0px' }
    )
    els.forEach((el) => io.observe(el))

    const onScroll = () => {
      const h = document.documentElement
      const max = h.scrollHeight - h.clientHeight
      setProgress(max > 0 ? h.scrollTop / max : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      io.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <>
      <Seo
        title="Experience & Involvement | Ayush Singh"
        description="Research, engineering and leadership by Ayush Singh, VOF-based CFD of avalanche flow at IIT Gandhinagar, founding Team Zenith (PDEU's rocketry team), 3D-printed mandibular implants, TPMS heat exchangers, and STEM outreach and volunteering."
        path="/experience"
      />

      <div className={styles.blueprint} data-chapter={chapter} aria-hidden />
      <div className={styles.progressBar} style={{ transform: `scaleX(${progress})` }} aria-hidden />

      <nav className={styles.rail} aria-label="Sections">
        {CHAPTERS.map((c, i) => (
          <a
            key={c.id}
            href={`#${c.id}`}
            className={`${styles.railItem} ${chapter === c.id ? styles.railActive : ''}`}
          >
            <span className={styles.railNum}>{String(i + 1).padStart(2, '0')}</span>
            <span className={styles.railLabel}>{c.label}</span>
          </a>
        ))}
      </nav>

      <main className="pageContainer">
        <p className="sheetLabel">
          <span className="tick">+</span> Drawing Sheet 03 &middot; Experience &amp; Involvement
        </p>

        <header className={styles.header}>
          <h1>Experience &amp; Involvement</h1>
          <p className={styles.intro}>
            The work I&apos;d stake my name on first, every research thread I&apos;m pulling on next,
            and the leadership, outreach and workshops that keep me building outside the lab.
          </p>
          {/* <p className={styles.scrollHint}>Scroll — the sheets stack as you go ↓</p> */}
        </header>

        {/* 01 FLAGSHIP */}
        <section id="flagship" className={styles.chapter}>
          <Reveal>
            <p className="eyebrow">01 · Flagship work</p>
          </Reveal>
          <FlagshipStack items={FLAGSHIP} />
        </section>

        {/* 02 RESEARCH */}
        <section id="research" className={styles.chapter}>
          <Reveal>
            <p className="eyebrow">02 · Research in motion</p>
          </Reveal>

          <Reveal>
            <h2 className={styles.subHead}>Active &amp; ongoing</h2>
          </Reveal>
          <div className={styles.cardGrid}>
            {ACTIVE_PROJECTS.map((p, i) => (
              <Reveal key={p.id} delay={i * 90}>
                <ProjectCard project={p} />
              </Reveal>
            ))}
          </div>

          <Reveal>
            <h2 className={styles.subHead}>Published &amp; accepted</h2>
          </Reveal>
          <div className={styles.cardGrid}>
            {PUBLISHED_PROJECTS.map((p, i) => (
              <Reveal key={p.id} delay={i * 90}>
                <ProjectCard project={p} />
              </Reveal>
            ))}
          </div>
        </section>

        {/* 03 BEYOND THE LAB */}
        <section id="beyond" className={styles.chapter}>
          <Reveal>
            <p className="eyebrow">03 · Beyond the lab</p>
            <p className={styles.chapterIntro}>
              The skills I wanted to learn, I helped the university organise workshops for; the skills
              I already had, I shared through volunteering and mentoring. Tap a row for details.
            </p>
          </Reveal>

          <Ledger groups={LEDGER} />

          <div className={styles.outreachWrap}>
            <Reveal>
              <a href={OUTREACH.href} target="_blank" rel="noopener noreferrer" className={styles.outreachCard}>
                <h3>{OUTREACH.title}</h3>
                <p>{OUTREACH.detail}</p>
              </a>
            </Reveal>
          </div>

          <Reveal>
            <p className="eyebrow">Professional bodies</p>
            <div className={styles.membershipWrap}>
              {MEMBERSHIPS.map((m) => (
                <span key={m} className="pill">{m}</span>
              ))}
            </div>
          </Reveal>
        </section>
      </main>
    </>
  )
}