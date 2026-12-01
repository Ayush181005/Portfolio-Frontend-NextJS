
import Head from 'next/head'
import styles from '@/styles/Publications.module.css'
import Seo from '@/components/Seo'

const GROUPS = [
  {
    status: 'Published',
    tone: 'done',
    items: [
      {
        title: 'Property and Composition Dependence of Hot Cracking in LPBF for Different Materials',
        authors: <><span className={styles.authorHighlight}><b>Ayush Singh</b></span>, Chaitya Doshi, Vishvesh Badheka</>,
        venue: 'Conference Paper, IMECE-2025, ASME · Hyderabad',
        doi: 'https://doi.org/10.1115/IMECE-INDIA2025-161260',
      },
    ],
  },
  {
    status: 'Accepted',
    tone: 'done',
    items: [
      {
        title: 'Predictive ANN Model for Multi-Effect Distillation System Output',
        authors: <>Rahul Deharkar, Param Soni, <span className={styles.authorHighlight}><b>Ayush Singh</b></span></>,
        venue: 'Conference Paper, ICAWTM-25, Springer Nature · PDEU',
      },
      {
        title: 'Physics-Aligned Modeling and Multi-Objective Fitness Function Development for Design Optimization of a Batch Reverse Osmosis System',
        authors: <>Rahul Deharkar, Rasesh Nair, <span className={styles.authorHighlight}><b>Ayush Singh</b></span></>,
        venue: 'Conference Paper, IMECE-2026, ASME · Chennai',
      },
      {
        title: 'Physical Interpretation and Parameter Sensitivity of the Three-Element Windkessel Model, with Implications for Vascular Stenting',
        authors: <><span className={styles.authorHighlight}><b>Ayush Singh</b></span>, Dev Pateliya, Ojas Satbhai, Jnana Ranjan Senapati</>,
        venue: 'Conference Paper, FMFP-2026 · NIT Rourkela',
      },
      {
        title: '3D-Printed Mandibular Implants Without a Bone Graft: A Novel Surgical Technique',
        authors: <><span className={styles.authorHighlight}><b>Ayush Singh</b></span>, Neev Kansara, Pavan Kumar Gurrala</>,
        venue: 'Conference Paper, ICEDMAM 2026 (The manuscript was initially submitted to ICRAMIE 2027, but that submission was subsequently withdrawn)',
      },
    ],
  },
  {
    status: 'Under Review',
    tone: 'live',
    items: [
      {
        title: 'Additive Manufacturing of Batteries: Recent Trends and Challenges',
        authors: <><span className={styles.authorHighlight}><b>Ayush Singh</b></span>, Ojas Satbhai</>,
        venue: 'Conference Paper, ICTEA · PDEU · McMaster University · Toronto Metropolitan University · Yalova University',
      },
    ],
  },
  {
    status: 'In Preparation',
    tone: 'live',
    items: [
      {
        title: 'Design of Lattice-Based Structures for Mitigating Snow-Avalanche Impact via Granular-Fluid CFD Modeling',
        authors: <><span className={styles.authorHighlight}><b>Ayush Singh</b></span>, Manish Kumar, Pranab Kumar Mohapatra</>,
        venue: 'IIT Gandhinagar · Targeting journal submission',
      },
      {
        title: 'A Novel Design Approach for Pressure Drop Reduction in TPMS-Based Heat Exchangers',
        authors: <>Neev Kansara, <span className={styles.authorHighlight}><b>Ayush Singh</b></span>, Pavan Kumar Gurrala</>,
        venue: 'PDEU · Targeting journal submission',
      },
    ],
  },
  {
    status: 'Patent Applications Under Review',
    tone: 'live',
    unit: 'patent application',
    items: [
      {
        title: 'Self-Aligning Slider–Rotary Linkage Exoskeleton Mechanism for Post-Stroke Hand Rehabilitation',
        authors: <>Inventors: Dev Pateliya, Darsh Dobariya, <span className={styles.authorHighlight}><b>Ayush Singh</b></span>, Nilavjyoti Sarmah</>,
        venue: 'Patent Application · Under Review',
      },
      {
        title: 'High-Precision Launch Mount for Small Rockets Featuring Gear-Driven Angular Control',
        authors: <>Inventors: Priyank Patel, Rudra Gondalia, Dhroov Simpi, <span className={styles.authorHighlight}><b>Ayush Singh</b></span>, Neev Kansara, Kishan Fuse, Bhasuru Abhinaya Srinivas</>,
        venue: 'Patent Application · Under Review',
      },
    ],
  },
]

export default function Publications() {
  return (
    <>
      <Seo
        title="Publications | Ayush Singh"
        description="Ayush Singh's research publications across computational fluid dynamics, thermal systems, additive manufacturing, and biomedical design, alongside manuscripts in preparation and patent applications under review."
        path="/publications"
      />

      <main className="pageContainer">
        <p className="sheetLabel">
          <span className="tick">+</span> Drawing Sheet 04 &middot; Publications
        </p>

        <header className={styles.header}>
          <h1>Publications</h1>
          <p className={styles.intro}>
            I have explored various domains across mechanical engineering and now want to go deeper into fluid mechanics and architected materials.
          </p>
        </header>

        {GROUPS.map((group) => (
          <section key={group.status} className={styles.group}>
            <div className={styles.groupHead}>
              <span className={`${styles.statusTag} ${group.tone === 'done' ? styles.tagDone : styles.tagLive}`}>
                {group.status}
              </span>
              <span className={styles.groupCount}>
                {group.items.length}{' '}
                {group.unit
                  ? (group.items.length === 1 ? group.unit : `${group.unit}s`)
                  : (group.items.length === 1 ? 'paper' : 'papers')}
              </span>
            </div>

            <ol className={styles.pubList}>
              {group.items.map((item) => (
                <li key={item.title} className={styles.pubItem}>
                  <h3 className={styles.pubTitle}>{item.title}</h3>
                  <p className={styles.pubAuthors}>{item.authors}</p>
                  <p className={styles.pubVenue}>{item.venue}</p>
                  {item.doi && (
                    <p className={styles.pubDoi}>
                      <a
                        href={item.doi}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.pubLink}
                      >
                        {item.doi}
                      </a>
                    </p>
                  )}
                </li>
              ))}
            </ol>
          </section>
        ))}
      </main>
    </>
  )
}
