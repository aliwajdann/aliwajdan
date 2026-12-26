"use client";

import { ArrowUpRight, Maximize2, X } from "lucide-react";
import Image from "next/image";
import { useId, useRef, useState, type ReactNode } from "react";
import { captureViewports } from "@/app/lib/projects.mjs";

type Device = keyof typeof captureViewports;

export default function PreviewDialog({ children, title, alt, images, full, buttonClassName, dimensions }: {
  children: ReactNode;
  title: string;
  alt: string;
  images: Record<Device, string | undefined>;
  full?: string;
  buttonClassName?: string;
  dimensions?: Partial<Record<Device, { width: number; height: number }>>;
}) {
  const headingId = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [device, setDevice] = useState<Device>("desktop");
  const [opened, setOpened] = useState(false);
  const src = images[device];

  function openPreview() {
    setDevice(images.mobile && (!images.desktop || matchMedia("(max-width: 680px)").matches) ? "mobile" : "desktop");
    setOpened(true);
    dialog.current?.showModal();
  }

  return (
    <>
      <button className={buttonClassName ?? "project-picture-button"} type="button" ref={trigger} aria-label={`Expand ${title} preview`} onClick={openPreview}>
        {children}
        <span className="project-expand" aria-hidden="true"><Maximize2 size={18} /></span>
      </button>
      <dialog className="preview-dialog" ref={dialog} aria-labelledby={headingId} onClose={() => {
        setOpened(false);
        trigger.current?.focus({ preventScroll: true });
      }} onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}>
        {opened && (
          <div className="preview-content">
            <div className="dialog-header">
              <h2 id={headingId}>{title}</h2>
              {images.desktop && images.mobile && <div className="preview-devices" role="group" aria-label="Screenshot device">
                {(["desktop", "mobile"] as const).map((variant) => (
                  <button type="button" key={variant} aria-pressed={device === variant} onClick={() => setDevice(variant)}>{variant}</button>
                ))}
              </div>}
              <button className="dialog-close" type="button" aria-label="Close preview" onClick={() => dialog.current?.close()} autoFocus>
                <X size={22} aria-hidden="true" />
              </button>
            </div>
            <div className="preview-image" data-device={device}>
              {src && <Image src={src} alt={alt} {...(dimensions?.[device] ?? captureViewports[device])} sizes={device === "desktop" ? "(max-width: 1120px) 90vw, 1080px" : "(max-width: 442px) 88vw, 390px"} />}
            </div>
            {full && <a className="text-link full-preview-link" href={full} target="_blank" rel="noreferrer">Open full page capture <ArrowUpRight size={17} aria-hidden="true" /></a>}
          </div>
        )}
      </dialog>
    </>
  );
}
