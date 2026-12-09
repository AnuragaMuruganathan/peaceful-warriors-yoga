'use client';
import { useRef, useState } from 'react';
import Img from './Img';
import Arrow from './Arrow';

type Props = { id: string; image: string; title: string; sizes?: string; h?: string; className?: string; cta?: string };

/** Photo tile that opens the YouTube video in a dialog. No play/pause overlay on the photo. */
export default function VideoTile({ id, image, title, sizes = '50vw', h, className, cta = 'Watch the video' }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const show = () => { setOpen(true); ref.current?.showModal(); };
  const close = () => ref.current?.close();
  return (
    <>
      <button type="button" className={`vtile ${className ?? ''}`} onClick={show} aria-haspopup="dialog">
        <Img slug={image} alt="" sizes={sizes} h={h} />
        <span className="vtile__label">
          <span className="vtile__title">{title}</span>
          <span className="vtile__cta">{cta} <Arrow /></span>
        </span>
      </button>
      <dialog ref={ref} className="vmodal" aria-label={title} onClose={() => setOpen(false)}
        onClick={e => { if (e.target === e.currentTarget) close(); }}>
        <button type="button" className="vmodal__close" onClick={close}>
          Close <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 2l14 14M16 2 2 16" stroke="currentColor" strokeWidth="2" /></svg>
        </button>
        <div className="vmodal__frame">
          {open && (
            <iframe src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`} title={title}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
          )}
        </div>
      </dialog>
    </>
  );
}
