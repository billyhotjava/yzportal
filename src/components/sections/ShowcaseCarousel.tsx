"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { getShowcaseSlides } from "@/content/showcase";
import ExplainerVisual from "@/components/visuals/ExplainerVisual";
import Icon from "@/components/ui/Icon";
import ShowcaseMiniVisual from "./ShowcaseMiniVisual";

export default function ShowcaseCarousel() {
  const locale = useLocale();
  const en = locale === "en";
  const t = useTranslations("hero");
  const slides = getShowcaseSlides(locale);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [explicitPlay, setExplicitPlay] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [inView, setInView] = useState(true);
  const [pageVisible, setPageVisible] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const region = useRef<HTMLElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const slide = slides[active];
  const rotating = playing && (explicitPlay || (!hovered && !focused)) && inView && pageVisible;

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => { setReducedMotion(media.matches); if (media.matches) setPlaying(false); setExplicitPlay(false); };
    updateMotion();
    media.addEventListener("change", updateMotion);
    const visibility = () => setPageVisible(!document.hidden);
    visibility();
    document.addEventListener("visibilitychange", visibility);
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.15 });
    if (region.current) observer.observe(region.current);
    return () => { media.removeEventListener("change", updateMotion); document.removeEventListener("visibilitychange", visibility); observer.disconnect(); };
  }, []);

  useEffect(() => {
    if (!rotating) return;
    const timer = window.setTimeout(() => setActive((index) => (index + 1) % slides.length), 7500);
    return () => window.clearTimeout(timer);
  }, [rotating, active, slides.length]);

  const select = (index: number) => { setActive((index + slides.length) % slides.length); setPlaying(false); setExplicitPlay(false); };
  const moveTab = (index: number) => { const next = (index + slides.length) % slides.length; select(next); tabRefs.current[next]?.focus(); };

  return <section ref={region} aria-label={en ? "DTS product and engineering showcase" : "DTS 产品与研发展示"} aria-roledescription={en ? "carousel" : "轮播图"} data-slide={slide.id} data-playing={rotating} className={`showcase-carousel relative overflow-hidden border-b border-accent-blue/15 pt-18 ${rotating ? "showcase-running" : ""}`} onMouseEnter={() => { setHovered(true); setExplicitPlay(false); }} onMouseLeave={() => setHovered(false)} onFocusCapture={(event) => { setFocused(true); if (!(event.target as HTMLElement).closest("[data-rotation-toggle]")) setExplicitPlay(false); }} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}>
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 showcase-background" />
    <div className="relative mx-auto max-w-7xl px-6">
      <div className="grid">{slides.map((slide, index) => { const current = index === active; const Heading = current ? "h1" : "h2"; return <motion.div key={slide.id} id={`home-showcase-${slide.id}`} role="tabpanel" aria-labelledby={`showcase-tab-${slide.id}`} aria-hidden={!current} inert={!current} aria-live={current && !playing ? "polite" : "off"} initial={false} animate={{ opacity: current ? 1 : 0, y: current || reducedMotion ? 0 : 8 }} transition={{ duration: reducedMotion ? 0 : 0.4 }} style={{ visibility: current ? "visible" : "hidden" }} className="showcase-stage col-start-1 row-start-1 grid items-center gap-6 py-8 sm:gap-9 sm:py-10 lg:min-h-[570px] lg:grid-cols-[0.95fr_1.2fr] lg:gap-14 lg:py-12">
        <div className="min-w-0"><p className="mb-5 flex items-center gap-2 text-xs font-semibold tracking-wider text-accent-blue"><span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent-blue" />{slide.eyebrow}</p><Heading className={`mb-6 font-bold tracking-tight ${en ? "text-3xl leading-[1.22] sm:text-4xl xl:text-[44px]" : "text-4xl leading-[1.3] sm:text-5xl xl:text-[50px]"}`}>{slide.title.map((line, index) => <span key={line} className={`block ${index === 0 ? "text-accent-blue" : "mt-2 text-foreground"}`}>{line}</span>)}</Heading><p className="max-w-xl text-base leading-8 text-muted">{slide.description}</p><ul className="mt-6 hidden flex-wrap gap-x-5 gap-y-3 sm:flex">{slide.points.map((point) => <li key={point} className="flex items-center gap-2 text-xs font-medium text-foreground"><Icon name="check" className="h-3.5 w-3.5 text-accent-blue" />{point}</li>)}</ul><div className="mt-8 flex flex-wrap gap-3"><Link href={`/${locale}${slide.path}`} className="inline-flex items-center gap-2 rounded-full bg-accent-blue px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-accent-blue/15 transition-colors hover:bg-accent-purple">{slide.action}<Icon name="arrowRight" className="h-4 w-4" /></Link><Link href={`/${locale}${slide.secondaryPath}`} className="inline-flex items-center rounded-full border border-accent-blue/25 bg-white/80 px-5 py-3 text-sm font-semibold text-accent-blue hover:bg-white">{slide.secondary}</Link></div></div>
        <div className="showcase-art min-w-0">{slide.image ? <figure><div className="overflow-hidden rounded-2xl border border-accent-blue/20 bg-white p-2 shadow-[0_24px_80px_rgba(20,111,188,0.12)]"><Image src={`/products/${slide.image}${en ? ".en" : ""}.svg`} alt={en ? "DTS Studio interface illustration: a business question, tools and referenced sources" : "DTS Studio 功能界面示意：业务问题、分析工具与引用来源"} width={1440} height={900} sizes="(max-width: 1023px) 100vw, 55vw" className="h-auto w-full rounded-xl" /></div><figcaption className="mt-3 text-xs leading-6 text-muted">{en ? "Interface illustration · Demo data. Tool permissions depend on the connected services." : "功能界面示意 · 演示数据。工具权限由对应服务校验。"}</figcaption></figure> : <><div className="sm:hidden"><ShowcaseMiniVisual variant={slide.visual} locale={locale} /></div><div className="hidden sm:block"><ExplainerVisual variant={slide.visual} locale={locale} compact /></div></>}</div>
      </motion.div>; })}</div>
      <div className="flex flex-col gap-5 border-t border-accent-blue/15 py-5 sm:flex-row sm:items-center">
        <div role="tablist" aria-label={en ? "Showcase topics" : "展示主题"} className="grid flex-1 grid-cols-5 gap-1 sm:gap-3" onKeyDown={(event) => { if (event.key === "ArrowRight") { event.preventDefault(); moveTab(active + 1); } else if (event.key === "ArrowLeft") { event.preventDefault(); moveTab(active - 1); } else if (event.key === "Home") { event.preventDefault(); moveTab(0); } else if (event.key === "End") { event.preventDefault(); moveTab(slides.length - 1); } }}>
          {slides.map((item, index) => <button key={item.id} ref={(element) => { tabRefs.current[index] = element; }} id={`showcase-tab-${item.id}`} role="tab" type="button" aria-label={item.label} aria-selected={index === active} aria-controls={`home-showcase-${item.id}`} tabIndex={index === active ? 0 : -1} onClick={() => select(index)} className={`relative min-w-0 rounded-lg px-1 py-3 text-xs leading-5 transition-colors sm:px-3 sm:text-sm ${index === active ? "bg-white font-semibold text-accent-blue shadow-sm" : "text-muted hover:bg-white/60 hover:text-accent-blue"}`}><span aria-hidden="true" className="mr-2 hidden font-mono text-xs opacity-60 sm:inline">0{index + 1}</span><span className="sm:hidden">{en ? ({ engineering: "Build", architecture: "Platform", analysis: "Analyze", security: "Safety", industries: "Industries" } as Record<string, string>)[item.id] : item.label}</span><span className="hidden sm:inline">{item.label}</span><span aria-hidden="true" className={`absolute inset-x-3 bottom-0 h-0.5 rounded-full ${index === active ? "bg-accent-blue" : "bg-transparent"}`} /></button>)}
        </div>
        <div className="flex items-center justify-end gap-2"><span aria-hidden="true" className="mr-2 font-mono text-xs text-muted">0{active + 1} / 0{slides.length}</span><button type="button" aria-label={en ? "Previous slide" : "上一张"} onClick={() => select(active - 1)} className="rounded-full border border-accent-blue/20 bg-white p-2.5 text-accent-blue hover:bg-accent-blue/5"><Icon name="arrowRight" className="h-4 w-4 rotate-180" /></button><button type="button" aria-label={en ? "Next slide" : "下一张"} onClick={() => select(active + 1)} className="rounded-full border border-accent-blue/20 bg-white p-2.5 text-accent-blue hover:bg-accent-blue/5"><Icon name="arrowRight" className="h-4 w-4" /></button><button data-rotation-toggle type="button" aria-label={playing ? (en ? "Pause slideshow" : "暂停轮播") : (en ? "Play slideshow" : "播放轮播")} aria-pressed={playing} onClick={() => { setExplicitPlay(!playing); setPlaying(!playing); }} className="ml-1 rounded-full border border-accent-blue/20 bg-white px-4 py-2.5 text-xs font-semibold text-accent-blue hover:bg-accent-blue/5">{playing ? (en ? "Pause" : "暂停") : (en ? "Play" : "播放")}</button></div>
      </div>
    </div>
    <div className="relative border-t border-accent-blue/10 bg-white/75 px-6 py-3"><p className="mx-auto max-w-7xl text-xs leading-6 text-muted">{t("claimNote")} <Link href={`/${locale}/engineering#scope`} className="font-semibold text-accent-blue underline underline-offset-4">{t("scopeLink")}</Link></p></div>
  </section>;
}
