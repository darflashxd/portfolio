import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ArsenalEvent } from "@/components/ArsenalEvent";
import { pomicatArsenal, work } from "@/data/work";

export function generateStaticParams() {
  return work.map(project => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = work.find(item => item.slug === slug);
  return { title: project ? `${project.title} — Ahmad Rafi Sutanto` : "Project not found", description: project?.summary };
}

export default async function WorkPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = work.find(item => item.slug === slug);
  if (!project) notFound();
  const nextProject = work[(work.indexOf(project) + 1) % work.length];

  const additionalDetails = <>
    {project.writing && <section className="case-writing"><h2>From the blog</h2><h3>{project.writing.title}</h3><p>{project.writing.description}</p><a className="text-link" href={project.writing.href} target="_blank" rel="noopener noreferrer">Read the post <ArrowUpRight size={16} /><span className="sr-only"> (opens in new tab)</span></a></section>}
    {project.nextSteps && <section><h2>Next steps</h2><p>{project.nextSteps}</p></section>}
    <section><h2>Project links</h2><div className="project-actions">{project.links.map(link => <a key={link.href} className="text-link" href={link.href} target="_blank" rel="noopener noreferrer">{link.label} <ArrowUpRight size={16} /><span className="sr-only"> (opens in new tab)</span></a>)}</div></section>
  </>;

  return <><Navbar /><main id="main-content" tabIndex={-1} className="shell case-study">
    <Link className="text-link back-link" href="/#work"><ArrowLeft size={16} /> All work</Link>
    <header className="case-header"><p className="eyebrow">{project.category} / {project.year}</p><h1>{project.title}</h1><p className="case-summary">{project.summary}</p><p className="case-contribution">{project.contribution}</p><ul className="tool-list">{project.tools.map(tool => <li key={tool}>{tool}</li>)}</ul></header>
    {project.slug === "pomicat" && <section id="arsenal" className="arsenal-note" aria-labelledby="arsenal-title">
      <h2 id="arsenal-title"><ArsenalEvent /></h2>
      <p>PomiCat was selected for an open-source tool demo at Arsenal in Singapore.</p>
      <a className="text-link" href={pomicatArsenal.sessionUrl}>View session on Black Hat <ArrowUpRight size={16} aria-hidden="true" /></a>
    </section>}
    {project.screenshots ? <section className="case-gallery" aria-label="Product screenshots">
      {project.screenshots.map((shot, index) => <figure className="case-image" key={shot.src}>
        <h2>{shot.title}</h2>
        <a href={shot.src} target="_blank" rel="noopener noreferrer" aria-label={`Enlarge ${shot.title.toLowerCase()} (opens in new tab)`}>
          <Image src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} priority={index === 0} sizes="(max-width: 700px) calc(100vw - 40px), (max-width: 1216px) 46vw, 548px" />
        </a>
        <figcaption>{shot.caption} <a className="text-link" href={shot.src} target="_blank" rel="noopener noreferrer">View full size <ArrowUpRight size={16} /><span className="sr-only"> (opens in new tab)</span></a></figcaption>
      </figure>)}
    </section> : project.slug === "the-poisoned-aur" ? <figure className="field-artifact aur-artifact aur-case-artifact"><span className="aur-artifact-head">BEECTF / 2026 <span>DIGITAL FORENSICS</span></span><span className="aur-artifact-title">THE<br />POISONED<br />AUR<span className="accent">.</span></span><figcaption className="aur-artifact-foot">Simulated investigation <span>Package logs / shell history / systemd / ELF &amp; xattr</span></figcaption></figure> : <figure className="case-image"><Image src={project.image} alt={project.imageAlt} width={1400} height={900} priority sizes="(max-width: 1120px) 100vw, 1120px" /><figcaption>{project.imageAlt}</figcaption></figure>}
    <div className="case-body">
      <section><h2>Context</h2><p>{project.context}</p></section>
      <section><h2>Approach</h2>{project.approach.map((step, index) => <article className="case-step" key={step.title}><span className="date">0{index + 1}</span><div><h3>{step.title}</h3><p>{step.text}</p></div></article>)}</section>
      <section><h2>Current outcome</h2><p>{project.outcome}</p></section>
      <section><h2>Limitations</h2><p>{project.limitations}</p></section>
      {additionalDetails}
      <nav className="case-next" aria-label="More projects"><span className="eyebrow">Next project</span><Link href={`/work/${nextProject.slug}`}>{nextProject.title} <ArrowUpRight size={22} /></Link></nav>
      <div className="case-contact"><p>Want to discuss this project?</p><a className="text-link" href="mailto:rafisutanto@gmail.com">Email me <ArrowUpRight size={16} /></a></div>
    </div>
  </main><Footer /></>;
}
