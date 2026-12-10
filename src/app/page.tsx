import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import { pomicatArsenal, work } from "@/data/work";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Experience } from "@/components/Experience";
import { Cat } from "@/components/Cat";
import { ArsenalEvent } from "@/components/ArsenalEvent";
import { CertificatePreview, ProductPreview } from "@/components/Evidence";

export default function Home() {
  const { siteInfo, socials, ctfWriteups, competitionRecognition: award } = portfolioData;
  const btl1 = portfolioData.certifications.find(item => item.badgeLetter === "B")!;
  const recognition = portfolioData.certifications.find(item => item.badgeLetter === "W")!;
  const selected = [work[0], work[1], work[2]];
  return <><Navbar /><main id="main-content" tabIndex={-1}>
    <section className="shell poster-intro" aria-labelledby="intro-title">
      <div className="poster-meta"><p className="eyebrow">Cybersecurity · BINUS University</p><p className="eyebrow">Tangerang &amp; Jakarta, Indonesia</p></div>
      <div className="poster-spread">
        <div className="poster-copy">
          <h1 id="intro-title"><span>AHMAD RAFI </span><span>SUTANTO</span></h1>
          <p className="poster-role">Digital forensics &amp; defensive security.</p>
          <p>I build forensic challenges, privacy tools, and competition infrastructure.</p>
          <div className="actions">
            <a className="button primary" href="#work">Explore selected work <ArrowDown size={16} aria-hidden="true" /></a>
            <a className="text-link" href={siteInfo.resumeUrl} target="_blank" rel="noopener noreferrer">View CV <ArrowUpRight size={16} aria-hidden="true" /><span className="sr-only"> (PDF, opens in new tab)</span></a>
          </div>
        </div>
        <Link className="arsenal-feature" href="/work/pomicat#arsenal">
          <Image className="pomicat-hero-logo" src="/images/projects/pomicat-dark.webp" alt="PomiCat" width={740} height={169} priority unoptimized />
          <ArsenalEvent />
          <small>Selected for a tool demo</small>
          <span className="arsenal-action">Explore PomiCat <ArrowUpRight size={16} aria-hidden="true" /></span>
        </Link>
      </div>
      <Cat />
      <div className="hero-proof" aria-label="Verified credentials and team awards"><a href={btl1.credentialUrl} target="_blank" rel="noopener noreferrer"><Image className="hero-proof-badge" src="/images/certifications/cert-btl1.png" alt="Blue Team Level 1 badge" width={72} height={72} sizes="72px" /><span className="hero-proof-copy"><span>Professional certification / 2026</span><strong>Blue Team Level 1</strong><small>Verify on Credly <ArrowUpRight size={13} /></small></span><span className="sr-only"> (opens in new tab)</span></a><a href={award.resultsUrl} target="_blank" rel="noopener noreferrer"><Image className="hero-proof-certificate" src="/images/certifications/cyber-frontier-preview.webp" alt="Cyber Frontier 2026 third-place team certificate" width={706} height={1000} sizes="56px" /><span className="hero-proof-copy"><span>National competition / Team award</span><strong>3rd Place · Best CTF Solver</strong><small>Cyber Frontier 2026 · Official results <ArrowUpRight size={13} /></small></span><span className="sr-only"> (opens in new tab)</span></a></div>
    </section>

    <section id="work" className="section paper-section" aria-labelledby="work-title"><div className="shell"><div className="section-heading"><h2 id="work-title" className="chapter-title">Selected work</h2><p>Browser privacy tooling, forensic challenges, and CTF deployment automation.</p></div>
      {selected.map(project => (
        <article className={`field-project project-${project.slug}`} key={project.slug}>
          <div className="field-project-heading"><span className="eyebrow">{project.year}</span><span className="project-meta">{project.category}</span></div>
          <div className="project-title-row">
            <h3><Link href={`/work/${project.slug}`}>
              {project.slug === "pomicat"
                ? <Image className="pomicat-work-logo" src="/images/projects/pomicat-light.webp" alt={project.title} width={440} height={100} unoptimized />
                : project.title}
              <ArrowUpRight size={24} aria-hidden="true" />
            </Link></h3>
            {project.slug === "pomicat" && (
              <a className="arsenal-credit" href={pomicatArsenal.sessionUrl}>
                <strong><ArsenalEvent /></strong>
                <small>Selected for a tool demo</small>
                <span className="session-link">View session <ArrowUpRight size={15} aria-hidden="true" /></span>
              </a>
            )}
          </div>
          <p className="work-deck">{project.summary}</p>
          {project.slug === "pomicat" && <ProductPreview />}
          {project.slug === "the-poisoned-aur" && <span className="eyebrow">Simulated investigation</span>}
          <div className="project-sources">
            <p className="project-contribution">{project.contribution}</p>
            <div className="project-actions">
              <Link className="text-link" href={`/work/${project.slug}`}>Read case study <ArrowUpRight size={16} /></Link>
              {project.links.map(link => <a className="text-link" key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">{link.label} <ArrowUpRight size={14} /><span className="sr-only"> (opens in new tab)</span></a>)}
            </div>
          </div>
        </article>
      ))}
      <div className="field-additional"><span className="eyebrow">Also built</span><a href="https://github.com/darflashxd/pulmoai" className="text-link" target="_blank" rel="noopener noreferrer">PulmoAI <ArrowUpRight size={16} /><span className="sr-only"> (opens in new tab)</span></a><p>Chest X-ray classification with MobileNetV2, Flask, and React. Academic project, not a clinical diagnostic tool.</p></div>
    </div></section>

    <section id="credentials" className="section shell field-credentials" aria-labelledby="credentials-title"><div className="section-heading"><h2 id="credentials-title" className="chapter-title">Certifications<br />&amp; awards</h2><p>Professional certification and national competition achievements.</p></div>
      <div className="certificate-gallery">
        <article className="credential-card"><CertificatePreview src="/images/certifications/btl1-preview.webp" title="Blue Team Level 1 (BTL1)" original={btl1.certificateUrl!} width={1000} height={707} /><div className="credential-copy"><span className="eyebrow">Professional certification</span><h3>Blue Team Level 1 (BTL1)</h3><p>{btl1.issuer} · {btl1.date}</p><p>Practical 24-hour incident response exam · ID {btl1.credentialId}</p><a className="text-link" href={btl1.credentialUrl} target="_blank" rel="noopener noreferrer">Verify on Credly <ArrowUpRight size={16} /><span className="sr-only"> (opens in new tab)</span></a></div></article>
        <article className="credential-card"><CertificatePreview src="/images/certifications/cyber-frontier-preview.webp" title="Cyber Frontier 2026 — Team third place" original="/certificates/cyber-frontier-2026-third-place.jpg" width={706} height={1000} /><div className="credential-copy"><span className="eyebrow">Team achievement</span><h3>{award.title}</h3><p className="credential-result">3rd Place · Best CTF Solver</p><p>Team {award.team} · {award.date}. Both recognitions were awarded to the team; the third-place certificate names Ahmad Rafi Sutanto as a member.</p><a className="text-link" href={award.resultsUrl} target="_blank" rel="noopener noreferrer">Read official results <ArrowUpRight size={16} /><span className="sr-only"> (Semarang City Government, opens in new tab)</span></a></div></article>
        <article className="credential-card"><CertificatePreview src="/images/certifications/wreckit-preview.webp" title="Wreck-IT 7.0 — Finalist" original={recognition.credentialUrl!} width={1000} height={707} /><div className="credential-copy"><span className="eyebrow">Team recognition</span><h3 id="recognition-title">Wreck-IT 7.0 Finalist</h3><p>General CTF · Poltek SSN · Aug 2026</p><p>Team HM Plenger</p><a className="text-link" href={recognition.credentialUrl} target="_blank" rel="noopener noreferrer">View certificate <ArrowUpRight size={16} /><span className="sr-only"> (PDF, opens in new tab)</span></a></div></article>
      </div>
    </section>

    <section id="about" className="section shell field-about" aria-labelledby="about-title"><div><h2 id="about-title">About me</h2></div><div><p>I’m a cybersecurity undergraduate at BINUS University. My primary focus is digital forensics, and I also work on penetration testing and reverse engineering.</p><p>Through PETIR and CSC, I author forensic challenges, document investigation workflows, and help run competitions. I also build privacy tools and deployment automation. My projects include simulations and academic work, with their scope and limitations explained in each case study.</p><a className="text-link" href={`mailto:${socials.email}`}>Get in touch <ArrowUpRight size={16} /></a></div></section>
    <Experience />
    <section id="writing" className="section shell" aria-labelledby="writing-title"><div className="section-heading"><h2 id="writing-title">Writeups</h2><p>Competition walkthroughs and reference solutions.</p></div><div className="writing-list">{ctfWriteups.items.map(item => <a key={item.id} href={item.docUrl} target="_blank" rel="noopener noreferrer" className="writing-row"><span className="writing-year">{item.year}</span><div><h3>{item.competition}</h3><p>{item.tags.filter(tag => !["Puspresnas", "BSSN"].includes(tag)).slice(-2).join(" / ")}</p></div><span className="pdf-label">PDF <ArrowUpRight size={17} /><span className="sr-only"> (opens in new tab)</span></span></a>)}</div></section>
    <section id="contact" className="section contact-section" aria-labelledby="contact-title"><div className="shell"><h2 id="contact-title">Contact</h2><p>Open to internships and roles in digital forensics, SOC, and defensive security.</p><a className="contact-email" href={`mailto:${socials.email}`}>{socials.email} <ArrowUpRight aria-hidden="true" /></a><div className="contact-links"><a href={socials.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={16} /><span className="sr-only"> (opens in new tab)</span></a><a href={socials.github} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={16} /><span className="sr-only"> (opens in new tab)</span></a></div></div></section>
  </main><Footer /></>;
}
