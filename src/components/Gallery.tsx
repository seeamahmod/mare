import { useRef, useState, type KeyboardEvent } from "react";
import type { Photo } from "../data/homes";
import { image } from "../data/images";
import { AreaIcon, ArrowLeftIcon, ArrowRightIcon, CloseIcon } from "./icons";
import { Img } from "./Img";

/** One large photo beside two smaller ones. Any of them opens the full-screen viewer. */
export function Gallery({ photos, title }: { photos: Photo[]; title: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const step = (by: number) => setIndex((index + by + photos.length) % photos.length);

  const show = (at: number) => {
    setIndex(at);
    setOpen(true);
    dialog.current?.showModal();
  };
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowRight") step(1);
    if (event.key === "ArrowLeft") step(-1);
  };

  return (
    <>
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:h-[600px] lg:grid-cols-[2fr_1fr] lg:grid-rows-2 lg:gap-6">
        {photos.map((photo, at) => (
          <button
            key={photo.image}
            type="button"
            aria-label={`Open photo ${at + 1} of ${photos.length}: ${photo.alt}`}
            onClick={() => show(at)}
            className={`group relative overflow-hidden bg-blush ${at === 0 ? "col-span-2 h-[280px] sm:h-[460px] lg:col-span-1 lg:row-span-2 lg:h-auto" : "h-[180px] sm:h-[300px] lg:h-auto"}`}
          >
            <Img
              name={photo.image}
              alt=""
              position={photo.position}
              priority={at === 0}
              eager
              sizes={at === 0 ? "(min-width: 1366px) 900px, 100vw" : "(min-width: 1366px) 440px, 50vw"}
              className="absolute inset-0 size-full transition-transform duration-700 ease-tide group-hover:scale-[1.03]"
            />
            {at === 0 && (
              <span className="absolute bottom-4 left-4 flex items-center gap-2 bg-white px-3 py-2 text-tiny caps text-wine">
                <AreaIcon size={14} /> {photos.length} photos
              </span>
            )}
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        aria-label={`Photos of ${title}`}
        onClose={() => setOpen(false)}
        onKeyDown={onKeyDown}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-ink text-white backdrop:bg-ink"
      >
        {open && (
          <div className="flex h-full flex-col gap-4 p-4 sm:p-8">
            <div className="flex items-center justify-between">
              <p className="font-medium" aria-live="polite">
                {index + 1} / {photos.length}
              </p>
              <button type="button" aria-label="Close photos" onClick={() => dialog.current?.close()} className="flex size-12 items-center justify-center bg-white text-wine">
                <CloseIcon />
              </button>
            </div>
            <img src={image(photos[index].image).src} alt={photos[index].alt} className="min-h-0 flex-1 object-contain" />
            <div className="flex items-center justify-between gap-4">
              <button type="button" aria-label="Previous photo" onClick={() => step(-1)} className="flex size-12 shrink-0 items-center justify-center border-2 border-white/40 hover:bg-white hover:text-wine">
                <ArrowLeftIcon />
              </button>
              <p className="text-center text-small text-rose">{photos[index].alt}</p>
              <button type="button" aria-label="Next photo" onClick={() => step(1)} className="flex size-12 shrink-0 items-center justify-center border-2 border-white/40 hover:bg-white hover:text-wine">
                <ArrowRightIcon />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
