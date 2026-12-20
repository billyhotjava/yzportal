"use client";

import Image from "next/image";
import { useRef } from "react";
import { useLocale, useTranslations } from "next-intl";
import Icon from "@/components/ui/Icon";

export default function ProductFigure({ src, title, priority = false }: { src: string; title: string; priority?: boolean }) {
  const t = useTranslations("products.presentation");
  const locale = useLocale();
  const imageSrc = locale === "en" && src.endsWith(".svg") ? src.replace(/\.svg$/, ".en.svg") : src;
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <figure className="min-w-0">
      <button type="button" onClick={() => dialog.current?.showModal()} aria-label={`${t("viewImage")}: ${title}`} className="group relative block w-full overflow-hidden rounded-2xl border border-accent-blue/15 bg-white text-left shadow-[0_16px_50px_rgba(24,93,165,0.09)] transition-shadow hover:shadow-[0_20px_60px_rgba(24,93,165,0.16)]">
        <Image src={imageSrc} alt={title} width={1440} height={900} sizes="(max-width: 1023px) 100vw, 60vw" priority={priority} className="h-auto w-full" />
        <span aria-hidden="true" className="absolute bottom-3 right-3 flex items-center gap-2 rounded-full border border-accent-blue/15 bg-white/95 px-3 py-2 text-xs font-medium text-accent-blue shadow-sm"><Icon name="search" className="h-4 w-4" />{t("viewImage")}</span>
      </button>
      <figcaption className="mt-3 flex flex-wrap justify-between gap-x-4 gap-y-1 text-xs leading-6 text-muted"><span>{title}</span><span>{t("imageNote")}</span></figcaption>
      <dialog ref={dialog} aria-label={title} onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }} className="fixed inset-0 m-auto max-h-[94dvh] w-[min(1440px,96vw)] max-w-none overflow-y-auto rounded-2xl border border-accent-blue/20 bg-white p-0 text-foreground shadow-2xl backdrop:bg-slate-950/65">
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-accent-blue/10 bg-white/95 px-5 py-3 backdrop-blur"><p className="text-sm font-semibold">{title}</p><button type="button" onClick={() => dialog.current?.close()} className="shrink-0 rounded-full border border-accent-blue/20 px-4 py-2 text-sm font-medium text-accent-blue">{t("closeImage")} <span aria-hidden="true">×</span></button></div>
        <Image src={imageSrc} alt={title} width={1440} height={900} sizes="100vw" className="h-auto w-full" />
        <p className="border-t border-accent-blue/10 px-5 py-3 text-xs leading-6 text-muted">{t("imageNote")}</p>
      </dialog>
    </figure>
  );
}
