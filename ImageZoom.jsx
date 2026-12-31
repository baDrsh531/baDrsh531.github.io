import { useEffect, useRef, useState } from "react";

/**
 * Agrandit les captures des cartes, au clic, au doigt ou au clavier.
 * ProjectCard.jsx n'est jamais modifié : les images sont rendues activables
 * d'ici. <dialog> gère nativement Échap, le focus et l'arrière-plan.
 */
export default function ImageZoom({ className, lang, zoomLabel, closeLabel, children }) {
  const root = useRef(null);
  const dialog = useRef(null);
  const [shot, setShot] = useState(null);

  useEffect(() => {
    root.current.querySelectorAll(".pc-shot img").forEach((img) => {
      img.tabIndex = 0;
      img.setAttribute("role", "button");
      img.setAttribute("aria-label", `${zoomLabel} : ${img.alt}`);
    });
  }, [lang, zoomLabel]);

  const open = (e) => {
    const img = e.target.closest?.(".pc-shot img");
    if (!img) return;
    if (e.type === "keydown" && e.key !== "Enter" && e.key !== " ") return;
    e.preventDefault();
    setShot({ src: img.src, alt: img.alt });
    dialog.current.showModal();
  };
  const close = () => dialog.current.close();

  return (
    <>
      <div className={className} ref={root} onClick={open} onKeyDown={open}>{children}</div>
      <dialog
        className="zoom"
        ref={dialog}
        aria-label={shot?.alt}
        onClose={() => setShot(null)}
        onClick={(e) => { if (e.target === e.currentTarget) close(); }}
      >
        <div className="zoom-bar">
          <p>{shot?.alt}</p>
          <button type="button" onClick={close}>{closeLabel}</button>
        </div>
        {/* Focalisable : l'image plus grande que l'écran défile au clavier. */}
        <div className="zoom-view" tabIndex={0} role="group" aria-label={shot?.alt}>
          {shot && <img src={shot.src} alt={shot.alt} />}
        </div>
      </dialog>
    </>
  );
}
