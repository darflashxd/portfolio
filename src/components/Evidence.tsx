"use client";

import Image from "next/image";
import { useId, useRef, useState } from "react";
import { ArrowUpRight, X, ZoomIn } from "lucide-react";

export function ProductPreview() {
  const [redacted, setRedacted] = useState(false);
  return (
    <figure className="redaction-demo">
      <figcaption>Fictional chat excerpt</figcaption>
      <div className="demo-switch" role="group" aria-label="PomiCat preview">
        {([false, true] as const).map(value => (
          <button key={String(value)} type="button" aria-pressed={redacted === value} onClick={() => setRedacted(value)}>
            {value ? "Redacted" : "Original"}
          </button>
        ))}
      </div>
      <div className="demo-excerpt" aria-live="polite" aria-atomic="true">
        <p>My salary is <mark key={`salary-${redacted}`}>{redacted ? "[hidden]" : "$4,800"}</mark> a month.</p>
        <p>Savings (25%): <mark key={`savings-${redacted}`}>{redacted ? "[hidden]" : "$1,200"}</mark></p>
        <small>{redacted ? "Both amounts are hidden in the shared copy." : "The savings amount alone reveals the salary: $1,200 ÷ 25%."}</small>
      </div>
      <div className="demo-originals">Screenshots:
        <a href="/images/projects/pomicat-chat-review.webp">Conversation</a>
        <a href="/images/projects/pomicat-word-review.webp">Document</a>
      </div>
    </figure>
  );
}

export function CertificatePreview({ src, title, original, width, height }: { src: string; title: string; original: string; width: number; height: number }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const id = useId();
  return <div className="certificate-preview"><button type="button" ref={trigger} className="certificate-open" onClick={() => dialog.current?.showModal()} aria-haspopup="dialog" aria-label={`Preview ${title}`}><Image src={src} alt={`${title} certificate`} width={width} height={height} sizes="(max-width: 700px) 100vw, 260px" /><span><ZoomIn size={16} /> Preview document</span></button><dialog ref={dialog} className="certificate-dialog" aria-labelledby={id} onClose={() => trigger.current?.focus()} onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}><div className="document-toolbar"><h3 id={id}>{title}</h3><button autoFocus type="button" onClick={() => dialog.current?.close()} aria-label="Close certificate preview"><X size={22} /></button></div><div className="document-image"><Image src={src} alt={`${title} certificate`} width={width} height={height} sizes="90vw" /></div><a className="text-link" href={original} target="_blank" rel="noopener noreferrer">Open original document <ArrowUpRight size={16} /><span className="sr-only"> (opens in new tab)</span></a></dialog></div>;
}
