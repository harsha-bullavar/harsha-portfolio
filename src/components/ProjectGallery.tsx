import { ChevronLeft, ChevronRight, Maximize2, X, ZoomIn, ZoomOut } from "lucide-react";
import { useRef, useState } from "react";
import type { Project } from "../data/projects";

export function ProjectGallery({ project }: { project: Project }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const viewer = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState(false);
  const { screenshots, title, id } = project;
  const current = screenshots[index];
  const src = (file: string) => `/projects/${id}/${file}.png`;

  function step(offset: number) {
    setIndex(i => (i + offset + screenshots.length) % screenshots.length);
    setZoom(false);
    viewer.current?.scrollTo(0, 0);
  }

  return (
    <div className="project-gallery">
      <button type="button" className="project-cover" onClick={() => dialog.current?.showModal()}
        aria-haspopup="dialog" aria-label={`View ${screenshots.length} screenshots of ${title}`}>
        <img loading="lazy" decoding="async" src={src(screenshots[0].file)}
          width={id === "sentinel" ? 1920 : 1365} height={id === "sentinel" ? 1200 : 768}
          alt={screenshots[0].caption} />
        <span><Maximize2 size={16} aria-hidden="true" /> View {screenshots.length} screenshots</span>
      </button>
      <dialog ref={dialog} aria-label={`${title} screenshots`} className="project-dialog" data-lenis-prevent=""
        onClose={() => { setIndex(0); setZoom(false); viewer.current?.scrollTo(0, 0); }}
        onKeyDown={event => {
          if (zoom && event.target === viewer.current) return;
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            step(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}>
        <div className="gallery-toolbar">
          <strong className="mr-auto">{title}</strong>
          <button type="button" aria-label={zoom ? "Fit screenshot" : "Zoom to full size"}
            onClick={() => setZoom(!zoom)}>{zoom ? <ZoomOut /> : <ZoomIn />}</button>
          <button type="button" aria-label="Close screenshots" onClick={() => dialog.current?.close()}><X /></button>
        </div>
        <div ref={viewer} className="gallery-image" data-zoom={zoom} tabIndex={zoom ? 0 : -1}
          role="region" aria-label="Screenshot viewer">
          <img src={src(current.file)} alt={current.caption} loading="lazy" />
        </div>
        <div className="gallery-toolbar">
          <button type="button" aria-label="Previous screenshot" onClick={() => step(-1)}><ChevronLeft /></button>
          <p className="text-center text-sm" aria-live="polite" aria-atomic="true">
            <span className="block font-mono text-xs text-(--color-accent-soft)">{index + 1} / {screenshots.length}</span>
            {current.caption}
          </p>
          <button type="button" aria-label="Next screenshot" onClick={() => step(1)}><ChevronRight /></button>
        </div>
      </dialog>
    </div>
  );
}
