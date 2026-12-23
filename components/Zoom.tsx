import React, { useRef } from "react";

type Props = { src: string; alt: string; className?: string };

// A thumbnail that opens full size in a native dialog (Esc or click to close).
export default function Zoom({ src, alt, className = "" }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button type="button" onClick={() => dialog.current?.showModal()} aria-label={`Enlarge: ${alt}`} className={`block w-full overflow-hidden rounded-xl border border-line cursor-zoom-in ${className}`}>
        <img src={src} alt={alt} loading="lazy" className="w-full h-full object-cover object-top transition-transform duration-500 ease-out hover:scale-105 motion-reduce:transform-none" />
      </button>
      <dialog ref={dialog} onClick={() => dialog.current?.close()} aria-label={alt} className="bg-transparent p-0 max-w-[96vw] max-h-[94vh] backdrop:bg-black/90">
        <img src={src} alt={alt} loading="lazy" className="max-w-[96vw] max-h-[88vh] rounded-lg bg-white" />
        <form method="dialog" className="text-center mt-2">
          <button className="btn bg-ink">Close</button>
        </form>
      </dialog>
    </>
  );
}
