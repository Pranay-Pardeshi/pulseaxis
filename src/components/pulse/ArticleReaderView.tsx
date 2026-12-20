import { useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import {
  ArrowLeft,
  Bookmark,
  Check,
  CheckCircle2,
  Clock,
  Minus,
  Plus,
  Share2,
  ShieldCheck,
} from "lucide-react";
import type { PulseArticle } from "@/types/pulse";
import { BlurText, SpotlightCard } from "@/components/ui/MotionPrimitives";
import { PortalHeader } from "./PortalHeader";

interface ArticleReaderViewProps {
  article: PulseArticle;
  allArticles: PulseArticle[];
  isBookmarked: boolean;
  savedCount: number;
  onToggleBookmark: (id: string) => void;
  onOpenSavedDrawer: () => void;
  onBackToPortal: () => void;
  onSelectArticle: (id: string) => void;
  onOpenStudio: () => void;
}

const FONT_SCALES = [
  { label: "Compact", bodyClass: "text-[15.5px] leading-[1.72]" },
  { label: "Standard", bodyClass: "text-[17px] leading-[1.78]" },
  { label: "Large", bodyClass: "text-[19px] leading-[1.82]" },
];

export function ArticleReaderView({
  article,
  allArticles,
  isBookmarked,
  savedCount,
  onToggleBookmark,
  onOpenSavedDrawer,
  onBackToPortal,
  onSelectArticle,
  onOpenStudio,
}: ArticleReaderViewProps) {
  const [sharedCopied, setSharedCopied] = useState(false);
  const [fontIdx, setFontIdx] = useState(1);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 28, restDelta: 0.001 });

  const relatedStories = allArticles
    .filter((a) => a.id !== article.id)
    .slice(0, 4);

  const handleShare = () => {
    const shareText = `${article.title} — PulseAxis (${article.journalSource})`;
    navigator.clipboard?.writeText(shareText).catch(() => {});
    setSharedCopied(true);
    setTimeout(() => setSharedCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFD] pb-28 text-[#0F172A]">
      {/* Scroll-Linked Reading Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 right-0 left-0 z-50 h-[3px] origin-left bg-gradient-to-r from-[#0B4F6C] via-[#38BDF8] to-[#0B4F6C]"
        aria-hidden="true"
      />

      <PortalHeader
        searchQuery=""
        onSearchChange={() => {}}
        onOpenStudio={onOpenStudio}
        onScrollToSection={() => onBackToPortal()}
        savedCount={savedCount}
        onOpenSavedDrawer={onOpenSavedDrawer}
        showSearch={false}
      />

      <main className="mx-auto max-w-[1040px] px-4 py-8 sm:px-8 lg:py-12">
        {/* Top Back + Breadcrumb Row */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <nav
            className="flex items-center gap-2 text-xs font-medium text-[#64748B]"
            aria-label="Breadcrumb"
          >
            <button
              type="button"
              onClick={onBackToPortal}
              className="cursor-pointer hover:text-[#0B4F6C]"
            >
              Home
            </button>
            <span aria-hidden="true">/</span>
            <button
              type="button"
              onClick={onBackToPortal}
              className="cursor-pointer hover:text-[#0B4F6C]"
            >
              Research
            </button>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-[#0B111A]">
              {article.breadcrumbCategory}
            </span>
          </nav>

          <div className="flex items-center gap-2">
            {/* Font-size A- / A+ control */}
            <div
              className="inline-flex items-center rounded-full border border-slate-200 bg-white px-1.5 py-0.5 shadow-2xs"
              role="group"
              aria-label="Article text size"
            >
              <button
                type="button"
                onClick={() => setFontIdx((i) => Math.max(0, i - 1))}
                disabled={fontIdx === 0}
                className="inline-flex h-7 cursor-pointer items-center gap-0.5 px-2 text-xs font-semibold text-[#0F172A] disabled:opacity-40"
                aria-label="Decrease font size"
              >
                A<Minus className="h-3 w-3" aria-hidden="true" />
              </button>
              <span className="border-x border-slate-200 px-2 text-[10px] font-semibold text-[#64748B]">
                {FONT_SCALES[fontIdx].label}
              </span>
              <button
                type="button"
                onClick={() => setFontIdx((i) => Math.min(FONT_SCALES.length - 1, i + 1))}
                disabled={fontIdx === FONT_SCALES.length - 1}
                className="inline-flex h-7 cursor-pointer items-center gap-0.5 px-2 text-xs font-semibold text-[#0F172A] disabled:opacity-40"
                aria-label="Increase font size"
              >
                A<Plus className="h-3 w-3" aria-hidden="true" />
              </button>
            </div>

            <button
              type="button"
              onClick={onBackToPortal}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-200/90 bg-white/90 px-4 py-1.5 text-xs font-semibold text-[#0F172A] shadow-2xs backdrop-blur-md transition-colors hover:border-[#0B111A]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Back to Portal
            </button>
          </div>
        </div>

        {/* Curvy Frosted Article Shell */}
        <article className="rounded-[28px] border border-slate-200/80 bg-white p-6 shadow-[0_18px_48px_-20px_rgba(15,23,42,0.08)] sm:p-10 lg:p-12">
          <div className="mx-auto max-w-[72ch]">
            <span className="inline-block rounded-full border border-slate-200 bg-[#F4F7FB] px-3.5 py-1 text-[10.5px] font-bold tracking-[0.09em] uppercase text-[#0B4F6C]">
              {article.eyebrow}
            </span>

            <h1 className="font-editorial mt-4 text-3xl leading-[1.12] font-semibold tracking-[-0.025em] text-[#0B111A] sm:text-[2.65rem]">
              <BlurText text={article.title} delayStep={0.025} />
            </h1>

            <p className="mt-4 text-base leading-[1.6] text-[#475569] sm:text-lg">
              {article.subtitle}
            </p>

            {/* Author + Bookmark/Share + Medically Reviewed Badge */}
            <div className="mt-6 flex flex-col gap-4 border-y border-slate-100 py-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#475569]">
                  <span className="font-bold text-[#0F172A]">
                    {article.author.name}, {article.author.credentials}
                  </span>
                  <span aria-hidden="true">•</span>
                  <span className="tabular-nums">{article.publishedDate}</span>
                  <span aria-hidden="true">•</span>
                  <span className="inline-flex items-center gap-1 tabular-nums">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {article.readTime}
                  </span>
                </div>

                <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200/80 bg-emerald-50/90 px-3 py-1 text-[11.5px] font-semibold text-emerald-900">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#047857]" aria-hidden="true" />
                  Medically Reviewed by {article.reviewer.name}, {article.reviewer.specialty} (
                  {article.reviewer.hospital})
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <motion.button
                  whileTap={{ scale: 0.96 }}
                  type="button"
                  onClick={() => onToggleBookmark(article.id)}
                  className={`inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border px-4 text-xs font-semibold transition-all ${
                    isBookmarked
                      ? "border-[#0B111A] bg-[#0B111A] text-white"
                      : "border-slate-200 bg-white text-[#0F172A] hover:border-[#0B4F6C]"
                  }`}
                >
                  <Bookmark
                    className={`h-3.5 w-3.5 ${isBookmarked ? "fill-white" : ""}`}
                    aria-hidden="true"
                  />
                  {isBookmarked ? "Saved" : "Bookmark"}
                </motion.button>

                <motion.button
                  whileTap={{ scale: 0.96 }}
                  type="button"
                  onClick={handleShare}
                  className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 text-xs font-semibold text-[#0F172A] transition-all hover:border-[#0B4F6C]"
                >
                  {sharedCopied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#047857]" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Share
                    </>
                  )}
                </motion.button>
              </div>
            </div>

            {/* Wide Curvy Hero Photo + Caption */}
            <figure className="my-7">
              <div className="aspect-[16/9] w-full overflow-hidden rounded-[22px] bg-slate-100 shadow-sm">
                <img
                  src={article.image}
                  alt={article.imageAlt}
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="mt-2.5 text-xs leading-relaxed text-[#64748B]">
                {article.imageCaption}
              </figcaption>
            </figure>

            {/* Highlighted KEY TAKEAWAYS Spotlight Callout */}
            <SpotlightCard
              color="rgba(56, 189, 248, 0.16)"
              className="glass-card-soft mb-8 rounded-[20px] border border-slate-200/70 p-6"
            >
              <span className="mb-3 block text-[11px] font-bold tracking-[0.12em] uppercase text-[#0B4F6C]">
                Key Takeaways
              </span>
              <ul className="space-y-2.5 text-[14px] leading-[1.6] text-[#0F172A]">
                {article.takeaways.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0B4F6C]"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </SpotlightCard>

            {/* Editorial Article Body */}
            <div className={`space-y-6 text-[#1E293B] ${FONT_SCALES[fontIdx].bodyClass}`}>
              {article.sections.map((sec, sIdx) => (
                <div key={sIdx} className="space-y-5">
                  {sec.subheading && (
                    <h2 className="font-editorial pt-2 text-2xl leading-snug font-semibold text-[#0B111A]">
                      {sec.subheading}
                    </h2>
                  )}

                  {sec.paragraphs.map((para, pIdx) => (
                    <p
                      key={pIdx}
                      className={sIdx === 0 && pIdx === 0 ? "editorial-dropcap" : ""}
                    >
                      {para}
                    </p>
                  ))}

                  {sIdx === 0 && (
                    <blockquote className="my-7 rounded-r-[18px] border-l-4 border-[#0B4F6C] bg-[#F4F7FB] py-5 pr-6 pl-6">
                      <p className="font-editorial text-xl leading-[1.45] font-medium italic text-[#0B111A]">
                        &ldquo;{article.pullQuote.quote}&rdquo;
                      </p>
                      <footer className="mt-2.5 text-xs font-semibold text-[#0B4F6C]">
                        — {article.pullQuote.attribution}
                      </footer>
                    </blockquote>
                  )}
                </div>
              ))}
            </div>

            {/* Primary Citations */}
            <div className="mt-9 border-t border-slate-100 pt-6">
              <span className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#64748B]">
                Sources &amp; Citations ({article.journalSource})
              </span>
              <ol className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-[#475569]">
                {article.references.map((ref, idx) => (
                  <li key={idx}>
                    <strong className="tabular-nums text-[#0B4F6C]">[{idx + 1}]</strong> {ref}
                  </li>
                ))}
              </ol>
            </div>

            {/* Author Bio Card */}
            <div className="mt-8 rounded-[20px] border border-slate-200/80 bg-[#F8FAFD] p-5">
              <span className="text-[10px] font-bold tracking-[0.1em] uppercase text-[#0B4F6C]">
                About the Author
              </span>
              <p className="mt-1 text-sm font-bold text-[#0F172A]">
                {article.author.name}, {article.author.credentials} —{" "}
                <span className="font-medium text-[#475569]">{article.author.role}</span>
              </p>
              <p className="mt-1.5 text-xs leading-[1.6] text-[#475569]">
                {article.author.bio}
              </p>
            </div>

            {/* Medical Disclaimer */}
            <div className="mt-5 flex items-start gap-2.5 rounded-[18px] border border-slate-200/80 bg-white p-4 text-[11.5px] leading-[1.55] text-[#64748B]">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#0B4F6C]" aria-hidden="true" />
              <span>
                <strong>Medical Disclaimer:</strong> This article has been audited for clinical
                accuracy by {article.reviewer.name} ({article.reviewer.credentials}),{" "}
                {article.reviewer.hospital}. Content is intended for health education and does not
                replace personalised clinical diagnosis or treatment.
              </span>
            </div>
          </div>
        </article>

        {/* 4-Card Related Stories Row */}
        <section className="mt-12" aria-labelledby="related-heading">
          <div className="mb-5 flex items-center justify-between">
            <h2
              id="related-heading"
              className="font-editorial text-2xl font-semibold text-[#0F172A]"
            >
              Related <span className="text-[#4C82BA]">stories</span>
            </h2>
            <button
              type="button"
              onClick={onBackToPortal}
              className="cursor-pointer rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0B4F6C] hover:border-[#0B4F6C]"
            >
              View All Coverage →
            </button>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {relatedStories.map((rel) => (
              <SpotlightCard
                key={rel.id}
                color="rgba(76, 130, 186, 0.14)"
                className="rounded-[20px] border border-slate-200/80 bg-white shadow-xs transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
              >
                <button
                  type="button"
                  onClick={() => {
                    onSelectArticle(rel.id);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="group flex h-full w-full cursor-pointer flex-col overflow-hidden text-left"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                    <img
                      src={rel.image}
                      alt={rel.imageAlt}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <span className="text-[10px] font-bold tracking-[0.08em] uppercase text-[#0B4F6C]">
                        {rel.topic}
                      </span>
                      <h3 className="font-editorial mt-1 line-clamp-2 text-base leading-snug font-semibold text-[#0F172A] group-hover:text-[#0B4F6C]">
                        {rel.title}
                      </h3>
                    </div>
                    <span className="tabular-nums mt-3 text-[11px] text-[#64748B]">
                      {rel.author.name} • {rel.readTime}
                    </span>
                  </div>
                </button>
              </SpotlightCard>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
