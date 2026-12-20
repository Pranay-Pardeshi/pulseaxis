import { useEffect, useMemo, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  Check,
  CheckCircle2,
  Clock,
  Headphones,
  Pause,
  Play,
  Sparkles,
  Star,
} from "lucide-react";
import type { PulseArticle, TopicFilter } from "@/types/pulse";
import {
  ADVISOR_DOCTORS,
  HOURLY_UPDATES,
  JOURNAL_BADGES,
  MORNING_BRIEF_BULLETS,
  RESEARCH_DIGESTS,
  TOPIC_FILTERS,
} from "@/data/pulseData";
import { BlurText, CountUp, SpotlightCard } from "@/components/ui/MotionPrimitives";
import { PortalHeader } from "./PortalHeader";

interface PortalViewProps {
  articles: PulseArticle[];
  bookmarkedIds: string[];
  onToggleBookmark: (id: string) => void;
  onOpenSavedDrawer: () => void;
  onOpenArticle: (articleId: string) => void;
  onOpenStudio: () => void;
}

const REVIEW_STEPS = [
  {
    step: "1. MD Drafts",
    detail: "Physician-writers extract endpoints, hazard ratios, and cohort limits straight from primary tables.",
  },
  {
    step: "2. Specialist Audits",
    detail: "Practising cardiologists, psychiatrists, or endocrinologists verify every clinical takeaway.",
  },
  {
    step: "3. Citations Linked",
    detail: "Timestamped reviewer credentials and peer-reviewed DOIs attach automatically before publishing.",
  },
];

export function PortalView({
  articles,
  bookmarkedIds,
  onToggleBookmark,
  onOpenSavedDrawer,
  onOpenArticle,
  onOpenStudio,
}: PortalViewProps) {
  const [selectedTopic, setSelectedTopic] = useState<TopicFilter>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [briefPlaying, setBriefPlaying] = useState(false);
  const [briefProgress, setBriefProgress] = useState(28);
  const [activeReviewStep, setActiveReviewStep] = useState(0);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);
  const [newsletterError, setNewsletterError] = useState("");
  const [activeGovernanceModal, setActiveGovernanceModal] = useState<{
    title: string;
    body: string;
  } | null>(null);

  useEffect(() => {
    if (!briefPlaying) return;
    const id = window.setInterval(() => {
      setBriefProgress((p) => (p >= 100 ? 0 : p + 3));
    }, 500);
    return () => window.clearInterval(id);
  }, [briefPlaying]);

  const leadStory = useMemo(
    () => articles.find((a) => a.placement === "hero") ?? articles[0],
    [articles]
  );

  const featuredResearch = useMemo(
    () => articles.find((a) => a.placement === "research") ?? articles[articles.length - 1],
    [articles]
  );

  const latestGridStories = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const base = articles.filter((a) => (q ? true : a.placement === "latest"));
    return base.filter((article) => {
      if (selectedTopic !== "All" && article.topic !== selectedTopic) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        article.title,
        article.subtitle,
        article.topic,
        article.breadcrumbCategory,
        article.journalSource,
        article.author.name,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [articles, selectedTopic, searchQuery]);

  const scrollToSection = (id: string) => {
    if (id === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleNewsletterSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = newsletterEmail.trim();
    if (!trimmed || !trimmed.includes("@") || !trimmed.includes(".")) {
      setNewsletterError("Enter a valid email address to receive the morning clinical brief.");
      return;
    }
    setNewsletterError("");
    setNewsletterSubmitted(true);
  };

  return (
    <div id="top" className="min-h-screen bg-[#F8FAFD] pb-24 text-[#0F172A]">
      <PortalHeader
        searchQuery={searchQuery}
        onSearchChange={(q) => {
          setSearchQuery(q);
          if (q.trim()) {
            setTimeout(() => scrollToSection("latest-stories"), 50);
          }
        }}
        onOpenStudio={onOpenStudio}
        onScrollToSection={scrollToSection}
        savedCount={bookmarkedIds.length}
        onOpenSavedDrawer={onOpenSavedDrawer}
      />

      <main>
        {/* SECTION 2: X PROTOCOL SIGNATURE CURVY GLASS HERO */}
        <section className="pt-5 pb-12 sm:pt-7 sm:pb-16" aria-label="Lead clinical dispatch">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
            <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#0F2744] via-[#2B5D92] to-[#1A3B63] p-6 text-white shadow-[0_28px_70px_-22px_rgba(15,39,68,0.52)] sm:p-10 lg:p-12">
              {/* Subtle Architectural Hairline Grid Overlay + Frosted Glow Orbs */}
              <div
                className="pointer-events-none absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, rgba(255,255,255,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.14) 1px, transparent 1px)",
                  backgroundSize: "52px 52px",
                }}
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#38BDF8]/30 blur-3xl"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -right-20 -bottom-24 h-96 w-96 rounded-full bg-[#0B111A]/65 blur-3xl"
                aria-hidden="true"
              />

              <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
                {/* Left (55% / 6 cols) */}
                <div className="lg:col-span-6">
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/14 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-md"
                  >
                    <Sparkles className="h-3.5 w-3.5 text-[#7DD3FC]" aria-hidden="true" />
                    <span>1.2 lakh readers this week</span>
                  </motion.div>

                  <span className="mt-5 block text-xs font-semibold tracking-[0.04em] text-[#BAE6FD]">
                    Today&rsquo;s lead story • {leadStory.breadcrumbCategory}
                  </span>

                  <h1 className="font-editorial mt-2 text-[2.2rem] leading-[1.08] font-semibold tracking-[-0.025em] text-white sm:text-[3rem] lg:text-[3.3rem]">
                    <BlurText text={leadStory.title} />
                  </h1>

                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.25 }}
                    className="mt-4 max-w-xl text-[15px] leading-[1.65] text-blue-50/90 sm:text-base"
                  >
                    {leadStory.subtitle}
                  </motion.p>

                  {/* 3 Clean Verification Ticks */}
                  <motion.ul
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.35 }}
                    className="mt-5 space-y-2 text-xs font-medium text-blue-50/95"
                  >
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#86EFAC]" aria-hidden="true" />
                      <span>Checked by Cardiologist before publishing</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#86EFAC]" aria-hidden="true" />
                      <span>4 peer-reviewed studies cited</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#86EFAC]" aria-hidden="true" />
                      <span>Plain-language summary, zero jargon</span>
                    </li>
                  </motion.ul>

                  {/* Dual Rounded-Full Pill CTAs */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.42 }}
                    className="mt-7 flex flex-wrap items-center gap-3"
                  >
                    <motion.button
                      whileHover={{ scale: 1.02, y: -1 }}
                      whileTap={{ scale: 0.98 }}
                      type="button"
                      onClick={() => onOpenArticle(leadStory.id)}
                      className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-white px-6 text-xs font-bold text-[#0B111A] shadow-lg transition-colors hover:bg-[#BAE6FD]"
                    >
                      Read Full Story
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="button"
                      onClick={() => scrollToSection("latest-stories")}
                      className="inline-flex h-11 cursor-pointer items-center rounded-full border border-white/30 bg-white/14 px-6 text-xs font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/25"
                    >
                      Browse Topics
                    </motion.button>
                  </motion.div>

                  {/* Reader Trust Mini Bar */}
                  <div className="mt-7 flex items-center gap-3">
                    <div className="flex -space-x-2">
                      {ADVISOR_DOCTORS.slice(0, 3).map((doc) => (
                        <img
                          key={doc.id}
                          src={doc.image}
                          alt={doc.name}
                          className="h-8 w-8 rounded-full border-2 border-white/80 object-cover object-top"
                        />
                      ))}
                    </div>
                    <div className="text-xs text-blue-50/90">
                      <span className="inline-flex items-center gap-1 font-bold text-white">
                        <Star className="h-3.5 w-3.5 fill-[#FBBF24] text-[#FBBF24]" aria-hidden="true" />
                        4.9/5
                      </span>{" "}
                      Reader rating • 120+ clinical advisors
                    </div>
                  </div>
                </div>

                {/* Right (45% / 6 cols): Interactive Staggered 2-Column Glass Bento */}
                <div className="grid grid-cols-2 gap-3.5 sm:gap-4 lg:col-span-6">
                  {/* Column 1 */}
                  <div className="space-y-3.5 sm:space-y-4">
                    <motion.button
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.18 }}
                      whileHover={{ y: -5, scale: 1.015 }}
                      whileTap={{ scale: 0.99 }}
                      type="button"
                      onClick={() => onOpenArticle(leadStory.id)}
                      className="group relative block w-full cursor-pointer overflow-hidden rounded-[22px] border border-white/25 bg-white/10 text-left shadow-2xl"
                    >
                      <div className="aspect-[4/4.3] w-full overflow-hidden">
                        <img
                          src="/images/morning-walk.jpg"
                          alt={leadStory.imageAlt}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                        />
                      </div>
                      <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full border border-white/30 bg-[#0B111A]/65 px-2.5 py-1 text-[10px] font-semibold text-white opacity-0 backdrop-blur-md transition-opacity group-hover:opacity-100">
                        Open <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </span>
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B111A]/92 via-[#0B111A]/55 to-transparent p-4 backdrop-blur-[2px]">
                        <span className="font-editorial block text-2xl font-bold text-white sm:text-3xl">
                          <CountUp to={32} suffix="%" />
                        </span>
                        <span className="mt-0.5 block text-[11.5px] leading-snug text-slate-200">
                          lower heart-attack risk with a <span className="underline">daily walk</span>
                        </span>
                      </div>
                    </motion.button>

                    <motion.button
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.3 }}
                      whileHover={{ y: -5, scale: 1.015 }}
                      whileTap={{ scale: 0.99 }}
                      type="button"
                      onClick={() => onOpenArticle("cbt-insomnia-sleep")}
                      className="group relative block w-full cursor-pointer overflow-hidden rounded-[22px] border border-white/25 bg-white/10 text-left shadow-2xl"
                    >
                      <div className="aspect-[4/3.4] w-full overflow-hidden">
                        <img
                          src="/images/sleep-mental-health.jpg"
                          alt="Adult resting calmly in sleep health study"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                        />
                      </div>
                      <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full border border-white/30 bg-[#0B111A]/65 px-2.5 py-1 text-[10px] font-semibold text-white opacity-0 backdrop-blur-md transition-opacity group-hover:opacity-100">
                        Open <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </span>
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B111A]/92 via-[#0B111A]/50 to-transparent p-4 backdrop-blur-[2px]">
                        <span className="font-editorial block text-2xl font-bold text-white">
                          <CountUp to={7} suffix=" hrs" />
                        </span>
                        <span className="mt-0.5 block text-[11.5px] leading-snug text-slate-200">
                          deep sleep linked to sharper memory
                        </span>
                      </div>
                    </motion.button>
                  </div>

                  {/* Column 2 (Staggered) */}
                  <div className="space-y-3.5 sm:mt-6 sm:space-y-4">
                    <motion.button
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.24 }}
                      whileHover={{ y: -5, scale: 1.015 }}
                      whileTap={{ scale: 0.99 }}
                      type="button"
                      onClick={() => onOpenArticle("protein-benchmark-45")}
                      className="group relative block w-full cursor-pointer overflow-hidden rounded-[22px] border border-white/25 bg-white/10 text-left shadow-2xl"
                    >
                      <div className="aspect-[4/3.4] w-full overflow-hidden">
                        <img
                          src="/images/nutrition-bowl.jpg"
                          alt="Balanced whole-food bowl with 30g breakfast protein"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                        />
                      </div>
                      <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full border border-white/30 bg-[#0B111A]/65 px-2.5 py-1 text-[10px] font-semibold text-white opacity-0 backdrop-blur-md transition-opacity group-hover:opacity-100">
                        Open <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </span>
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B111A]/92 via-[#0B111A]/50 to-transparent p-4 backdrop-blur-[2px]">
                        <span className="font-editorial block text-2xl font-bold text-white">
                          <CountUp to={30} suffix=" g" />
                        </span>
                        <span className="mt-0.5 block text-[11.5px] leading-snug text-slate-200">
                          protein benchmark after age 45
                        </span>
                      </div>
                    </motion.button>

                    <motion.button
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.36 }}
                      whileHover={{ y: -5, scale: 1.015 }}
                      whileTap={{ scale: 0.99 }}
                      type="button"
                      onClick={() => onOpenArticle("aiims-lancet-triage")}
                      className="group relative block w-full cursor-pointer overflow-hidden rounded-[22px] border border-white/25 bg-white/10 text-left shadow-2xl"
                    >
                      <div className="aspect-[4/4.3] w-full overflow-hidden">
                        <img
                          src="/images/ai-triage-er.jpg"
                          alt="Physician consulting via digital clinical tablet"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                        />
                      </div>
                      <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full border border-white/30 bg-[#0B111A]/65 px-2.5 py-1 text-[10px] font-semibold text-white opacity-0 backdrop-blur-md transition-opacity group-hover:opacity-100">
                        Open <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </span>
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B111A]/92 via-[#0B111A]/55 to-transparent p-4 backdrop-blur-[2px]">
                        <span className="font-editorial tabular-nums block text-2xl font-bold text-white">
                          1 in 4
                        </span>
                        <span className="mt-0.5 block text-[11.5px] leading-snug text-slate-200">
                          doctor consults now via <span className="underline">video clinics</span>
                        </span>
                      </div>
                    </motion.button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: 21ST.DEV SPOTLIGHT BENTO — "HEALTH NEWS YOU CAN ACTUALLY TRUST" */}
        <section
          id="clinical-infrastructure"
          className="py-12 lg:py-16"
          aria-labelledby="infra-heading"
        >
          <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45 }}
              className="mb-9 max-w-2xl"
            >
              <h2
                id="infra-heading"
                className="font-editorial text-3xl leading-[1.15] font-semibold tracking-[-0.02em] text-[#0F172A] sm:text-[2.45rem]"
              >
                Health news you can{" "}
                <span className="text-[#4C82BA]">actually trust.</span>
              </h2>
              <p className="mt-2.5 text-sm leading-[1.6] text-[#475569]">
                Every story is written by MD journalists, audited by a practising specialist, and
                linked straight to peer-reviewed citations before going live.
              </p>
            </motion.div>

            {/* 4-Card 21st.dev Spotlight Frosted Bento Grid */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Top-Left Card: Evidence-Based Medical Journalism */}
              <SpotlightCard
                color="rgba(56, 189, 248, 0.2)"
                className="glass-card-soft rounded-[24px] border border-white p-7 lg:col-span-6"
              >
                <div className="grid h-full grid-cols-1 items-center gap-6 sm:grid-cols-12">
                  <div className="sm:col-span-6">
                    <h3 className="font-editorial text-2xl leading-tight font-semibold text-[#0F172A]">
                      Evidence-based medical journalism
                    </h3>
                    <p className="mt-2 text-xs leading-[1.6] text-[#475569]">
                      We read the journals so you don&rsquo;t have to, and link every clinical
                      claim directly to its source.
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {JOURNAL_BADGES.map((badge) => (
                        <button
                          key={badge.name}
                          type="button"
                          onClick={() => onOpenArticle(badge.articleId)}
                          className="cursor-pointer rounded-full border border-slate-200 bg-white/95 px-3 py-1 text-[11px] font-semibold text-[#0F172A] shadow-2xs transition-all hover:-translate-y-0.5 hover:border-[#0B4F6C] hover:text-[#0B4F6C]"
                        >
                          {badge.name}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="overflow-hidden rounded-[18px] border border-white bg-white shadow-sm sm:col-span-6">
                    <img
                      src="/images/oncology-lab.jpg"
                      alt="Laboratory microscopy and medical evidence evaluation"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-500 hover:scale-[1.04]"
                    />
                  </div>
                </div>
              </SpotlightCard>

              {/* Top-Right Card: Interactive 3-Step Specialist Audit */}
              <SpotlightCard
                color="rgba(76, 130, 186, 0.22)"
                className="glass-card-soft rounded-[24px] border border-white p-7 lg:col-span-6"
              >
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="inline-flex items-center -space-x-3 rounded-full border border-white bg-white/80 p-2 shadow-sm backdrop-blur-md">
                    {ADVISOR_DOCTORS.map((doc) => (
                      <img
                        key={doc.id}
                        src={doc.image}
                        alt={doc.name}
                        className="h-13 w-13 rounded-full border-2 border-white object-cover object-top"
                      />
                    ))}
                  </div>
                  <h3 className="font-editorial mt-4 text-2xl font-semibold text-[#0F172A]">
                    Reviewed by 120+ specialists
                  </h3>

                  {/* Interactive 3-Step Audit Pills */}
                  <div className="mt-3.5 flex flex-wrap justify-center gap-2">
                    {REVIEW_STEPS.map((item, idx) => {
                      const active = activeReviewStep === idx;
                      return (
                        <button
                          key={item.step}
                          type="button"
                          onClick={() => setActiveReviewStep(idx)}
                          className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-semibold transition-all ${
                            active
                              ? "bg-[#0B111A] text-white shadow-sm"
                              : "bg-white/90 text-[#0B4F6C] hover:bg-white"
                          }`}
                        >
                          {item.step}
                        </button>
                      );
                    })}
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.p
                      key={activeReviewStep}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.18 }}
                      className="mt-3 max-w-md text-xs leading-[1.6] text-[#475569]"
                    >
                      {REVIEW_STEPS[activeReviewStep].detail}
                    </motion.p>
                  </AnimatePresence>
                </div>
              </SpotlightCard>

              {/* Bottom-Left Card: Updated Every Hour */}
              <SpotlightCard
                color="rgba(56, 189, 248, 0.2)"
                className="glass-card-soft rounded-[24px] border border-white p-7 lg:col-span-6"
              >
                <div className="flex h-full flex-col justify-between">
                  <div className="space-y-2.5">
                    {HOURLY_UPDATES.map((upd) => (
                      <button
                        key={upd.id}
                        type="button"
                        onClick={() => onOpenArticle(upd.articleId)}
                        className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl border border-slate-200/75 bg-white/90 px-4 py-3 text-left shadow-2xs backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-[#0B4F6C]/45 hover:bg-white"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <span className="tabular-nums shrink-0 rounded-full bg-[#EEF4FB] px-2.5 py-0.5 text-[10.5px] font-bold text-[#0B4F6C]">
                            {upd.timeAgo}
                          </span>
                          <span className="truncate text-xs font-medium text-[#0F172A]">
                            {upd.headline}
                          </span>
                        </div>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 shrink-0 text-[#64748B]"
                          aria-hidden="true"
                        />
                      </button>
                    ))}
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-4">
                    <div>
                      <h3 className="font-editorial text-2xl font-semibold text-[#0F172A]">
                        Updated every hour
                      </h3>
                      <p className="mt-1 text-xs text-[#475569]">
                        Breaking drug pricing, seasonal advisories, and trial readouts same-day.
                      </p>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-[10.5px] font-bold text-[#047857]">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#047857]" />
                      Live Wire
                    </span>
                  </div>
                </div>
              </SpotlightCard>

              {/* Bottom-Right Card: Interactive 3-Min Morning Brief Phone Mockup */}
              <SpotlightCard
                color="rgba(56, 189, 248, 0.2)"
                className="glass-card-soft rounded-[24px] border border-white p-7 lg:col-span-6"
              >
                <div className="flex h-full flex-col justify-between sm:flex-row sm:items-center sm:gap-6">
                  <div className="flex-1">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0B111A] px-3 py-1 text-[10.5px] font-bold tracking-[0.08em] uppercase text-white">
                      <Headphones className="h-3 w-3 text-[#38BDF8]" aria-hidden="true" />
                      3-Min Morning Brief
                    </span>
                    <h3 className="font-editorial mt-3 text-2xl font-semibold text-[#0F172A]">
                      Listen or scan today&rsquo;s 3 key briefs
                    </h3>
                    <p className="mt-2 text-xs leading-[1.6] text-[#475569]">
                      One calm audio dispatch every weekday morning. Click any bullet on the phone
                      to read the full breakdown.
                    </p>

                    <div className="mt-5 flex items-center gap-3">
                      <motion.button
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        type="button"
                        onClick={() => setBriefPlaying((p) => !p)}
                        className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#0B111A] px-5 py-2.5 text-xs font-semibold text-white shadow-md transition-colors hover:bg-[#0B4F6C]"
                      >
                        {briefPlaying ? (
                          <>
                            <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                            Pause Brief
                          </>
                        ) : (
                          <>
                            <Play className="h-3.5 w-3.5 fill-white" aria-hidden="true" />
                            Play 3-Min Brief
                          </>
                        )}
                      </motion.button>

                      <div className="flex h-5 items-end gap-1" aria-hidden="true">
                        <span
                          className={`w-1 rounded-full bg-[#0B4F6C] ${
                            briefPlaying ? "h-4 animate-eq-1" : "h-1.5 opacity-40"
                          }`}
                        />
                        <span
                          className={`w-1 rounded-full bg-[#0B4F6C] ${
                            briefPlaying ? "h-5 animate-eq-2" : "h-3 opacity-40"
                          }`}
                        />
                        <span
                          className={`w-1 rounded-full bg-[#0B4F6C] ${
                            briefPlaying ? "h-3.5 animate-eq-3" : "h-2 opacity-40"
                          }`}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Interactive Tilted Smartphone Brief Preview */}
                  <motion.div
                    whileHover={{ rotate: 0, scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 260, damping: 20 }}
                    className="mt-6 w-full shrink-0 sm:mt-0 sm:w-56 sm:rotate-2"
                  >
                    <div className="rounded-[26px] border-[5px] border-[#0B111A] bg-white p-3.5 shadow-xl">
                      <div className="mb-2 flex items-center justify-between text-[10px] font-bold text-[#0B4F6C]">
                        <span>PULSEAXIS BRIEF</span>
                        <span className="tabular-nums text-[#64748B]">06:30</span>
                      </div>
                      <div
                        className="mb-2.5 h-1 w-full overflow-hidden rounded-full bg-slate-100"
                        role="progressbar"
                        aria-valuenow={briefProgress}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-label="3-Minute Morning Brief playback progress"
                      >
                        <div
                          className="h-full rounded-full bg-[#0B4F6C] transition-all duration-300"
                          style={{ width: `${briefProgress}%` }}
                        />
                      </div>
                      <ul className="space-y-2 text-[10.5px] leading-snug text-[#334155]">
                        {MORNING_BRIEF_BULLETS.map((b, i) => {
                          const targetIds = [
                            "walk-heart-risk",
                            "nppa-price-caps",
                            "troponin-er-protocol",
                          ];
                          return (
                            <li key={i}>
                              <button
                                type="button"
                                onClick={() => onOpenArticle(targetIds[i] ?? "walk-heart-risk")}
                                className="w-full cursor-pointer rounded-xl bg-[#F4F7FB] p-2 text-left font-medium text-[#0F172A] transition-colors hover:bg-[#E7EFFA]"
                              >
                                {b}
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </motion.div>
                </div>
              </SpotlightCard>
            </div>
          </div>
        </section>

        {/* SECTION 4: FILTERABLE "LATEST STORIES" WITH FLUID SPRING PILLS */}
        <section
          id="latest-stories"
          className="py-12 lg:py-16"
          aria-labelledby="latest-stories-heading"
        >
          <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2
                  id="latest-stories-heading"
                  className="font-editorial text-3xl font-semibold tracking-[-0.02em] text-[#0F172A] sm:text-[2.2rem]"
                >
                  Latest <span className="text-[#4C82BA]">stories</span>
                </h2>
                <p className="mt-1 text-xs text-[#64748B]">
                  Pick a topic. Fresh doctor-verified stories through the day.
                </p>
              </div>

              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="cursor-pointer rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0B4F6C] shadow-2xs hover:border-[#0B4F6C]"
                >
                  Clear search: &ldquo;{searchQuery}&rdquo;
                </button>
              )}
            </div>

            {/* Fluid Spring layoutId Pill Filter Tabs */}
            <div
              className="no-scrollbar mb-8 flex items-center gap-1.5 overflow-x-auto pb-1"
              role="tablist"
              aria-label="Filter latest stories by topic"
            >
              {TOPIC_FILTERS.map((topic) => {
                const active = selectedTopic === topic;
                return (
                  <button
                    key={topic}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedTopic(topic)}
                    className={`relative shrink-0 cursor-pointer rounded-full px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                      active
                        ? "text-white"
                        : "border border-slate-200/80 bg-white/90 text-[#475569] hover:text-[#0F172A]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="latest-topic-pill"
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-[#0B111A] shadow-sm"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{topic}</span>
                  </button>
                );
              })}
            </div>

            {latestGridStories.length === 0 ? (
              <div className="rounded-[24px] border border-slate-200/80 bg-white px-6 py-14 text-center shadow-sm">
                <p className="font-editorial text-xl font-semibold text-[#0F172A]">
                  No stories matched your filter.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedTopic("All");
                    setSearchQuery("");
                  }}
                  className="mt-4 cursor-pointer rounded-full bg-[#0B111A] px-5 py-2 text-xs font-semibold text-white hover:bg-[#0B4F6C]"
                >
                  Show All Stories
                </button>
              </div>
            ) : (
              <motion.div
                layout
                className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3"
              >
                <AnimatePresence mode="popLayout">
                  {latestGridStories.map((story) => {
                    const isSaved = bookmarkedIds.includes(story.id);
                    return (
                      <motion.article
                        key={story.id}
                        layout
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.96 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="group"
                      >
                        <SpotlightCard
                          color="rgba(76, 130, 186, 0.14)"
                          className="flex h-full flex-col overflow-hidden rounded-[22px] border border-slate-200/80 bg-white shadow-[0_10px_28px_-14px_rgba(15,23,42,0.08)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_44px_-16px_rgba(15,23,42,0.14)]"
                        >
                          <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                            <button
                              type="button"
                              onClick={() => onOpenArticle(story.id)}
                              className="block h-full w-full cursor-pointer text-left focus:outline-none"
                            >
                              <img
                                src={story.image}
                                alt={story.imageAlt}
                                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                              />
                            </button>
                            <span className="pointer-events-none absolute top-3.5 left-3.5 rounded-full border border-white/50 bg-white/85 px-3 py-1 text-[10.5px] font-bold tracking-[0.04em] text-[#0F172A] backdrop-blur-md">
                              {story.topic}
                            </span>
                            <button
                              type="button"
                              onClick={() => onToggleBookmark(story.id)}
                              aria-label={
                                isSaved
                                  ? `Remove ${story.title} from reading list`
                                  : `Save ${story.title} to reading list`
                              }
                              className={`absolute top-3.5 right-3.5 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border backdrop-blur-md transition-all ${
                                isSaved
                                  ? "border-[#0B111A] bg-[#0B111A] text-white"
                                  : "border-white/50 bg-white/85 text-[#0F172A] hover:bg-white"
                              }`}
                            >
                              <Bookmark
                                className={`h-3.5 w-3.5 ${isSaved ? "fill-white" : ""}`}
                                aria-hidden="true"
                              />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => onOpenArticle(story.id)}
                            className="flex flex-1 cursor-pointer flex-col justify-between p-5 text-left focus:outline-none"
                          >
                            <h3 className="font-editorial line-clamp-2 text-[1.18rem] leading-[1.3] font-semibold tracking-[-0.012em] text-[#0F172A] transition-colors group-hover:text-[#0B4F6C]">
                              {story.title}
                            </h3>

                            <div className="mt-4 flex items-center justify-between text-xs text-[#64748B]">
                              <span className="font-medium text-[#334155]">
                                {story.author.name}
                              </span>
                              <span className="inline-flex items-center gap-1 tabular-nums">
                                <Clock className="h-3 w-3" aria-hidden="true" />
                                {story.readTime}
                              </span>
                            </div>
                          </button>
                        </SpotlightCard>
                      </motion.article>
                    );
                  })}
                </AnimatePresence>
              </motion.div>
            )}
          </div>
        </section>

        {/* SECTION 5: THE RESEARCH DESK (CURVY EDITORIAL SPLIT) */}
        <section
          id="research-desk"
          className="py-12 lg:py-16"
          aria-labelledby="research-desk-heading"
        >
          <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
            <div className="mb-8">
              <h2
                id="research-desk-heading"
                className="font-editorial text-3xl font-semibold tracking-[-0.02em] text-[#0F172A] sm:text-[2.2rem]"
              >
                The <span className="text-[#4C82BA]">research desk</span>
              </h2>
              <p className="mt-1 text-xs text-[#64748B]">
                Landmark peer-reviewed studies explained in plain language every week.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Left: Featured Clinical Study Card */}
              <article className="lg:col-span-6">
                <motion.button
                  whileHover={{ y: -4 }}
                  transition={{ type: "spring", stiffness: 260, damping: 24 }}
                  type="button"
                  onClick={() => onOpenArticle(featuredResearch.id)}
                  className="group relative block h-full min-h-[380px] w-full cursor-pointer overflow-hidden rounded-[24px] border border-white bg-slate-900 text-left shadow-xl focus:outline-none"
                >
                  <img
                    src={featuredResearch.image}
                    alt={featuredResearch.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B111A]/95 via-[#0B111A]/75 to-transparent p-6 sm:p-8 backdrop-blur-[3px]">
                    <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-3 py-1 text-[10.5px] font-bold tracking-[0.06em] uppercase text-white backdrop-blur-md">
                      <span>{featuredResearch.journalSource}</span>
                      <span>•</span>
                      <span className="tabular-nums">{featuredResearch.sampleBadge}</span>
                    </div>
                    <h3 className="font-editorial text-2xl leading-[1.2] font-semibold text-white sm:text-[1.7rem]">
                      {featuredResearch.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-200">
                      {featuredResearch.subtitle}
                    </p>
                  </div>
                </motion.button>
              </article>

              {/* Right: 4 Spotlight Research Digests */}
              <div className="flex flex-col justify-between gap-3.5 lg:col-span-6">
                {RESEARCH_DIGESTS.map((digest) => (
                  <SpotlightCard
                    key={digest.id}
                    color="rgba(76, 130, 186, 0.16)"
                    className="glass-card-soft rounded-[20px] border border-white"
                  >
                    <button
                      type="button"
                      onClick={() => onOpenArticle(digest.articleId)}
                      className="group flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left focus:outline-none"
                    >
                      <div>
                        <span className="text-[11px] font-bold tracking-[0.06em] text-[#0B4F6C]">
                          {digest.journalMeta}
                        </span>
                        <h3 className="font-editorial mt-0.5 text-base leading-snug font-semibold text-[#0F172A] group-hover:text-[#0B4F6C]">
                          {digest.title}
                        </h3>
                        <p className="mt-0.5 text-xs text-[#64748B]">{digest.summary}</p>
                      </div>
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#0F172A] shadow-xs transition-all group-hover:scale-105 group-hover:bg-[#0B111A] group-hover:text-white">
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </button>
                  </SpotlightCard>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 6: MEDICAL ADVISORY BOARD WITH ANIMATED COUNTUP METRICS */}
        <section
          id="medical-board"
          className="py-12 lg:py-16"
          aria-labelledby="board-heading"
        >
          <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
            <div className="mb-8">
              <h2
                id="board-heading"
                className="font-editorial text-3xl font-semibold tracking-[-0.02em] text-[#0F172A] sm:text-[2.2rem]"
              >
                Checked by <span className="text-[#4C82BA]">real doctors</span>
              </h2>
              <p className="mt-1 text-xs text-[#64748B]">
                Our medical board is made up of practising specialists across India and global
                academic centres.
              </p>
            </div>

            {/* 4 Curvy CountUp Metric Cards */}
            <div className="mb-7 grid grid-cols-2 gap-4 lg:grid-cols-4">
              <SpotlightCard className="glass-card-soft rounded-[22px] border border-white p-6">
                <span className="font-editorial block text-3xl font-bold tracking-tight text-[#0B111A] sm:text-4xl">
                  <CountUp to={120} suffix="+" />
                </span>
                <span className="mt-1 block text-xs font-medium text-[#64748B]">
                  Board-Certified Specialists
                </span>
              </SpotlightCard>

              <SpotlightCard className="glass-card-soft rounded-[22px] border border-white p-6">
                <span className="font-editorial block text-3xl font-bold tracking-tight text-[#0B111A] sm:text-4xl">
                  <CountUp to={2.4} decimals={1} suffix="M" />
                </span>
                <span className="mt-1 block text-xs font-medium text-[#64748B]">
                  Monthly Physician &amp; Patient Readers
                </span>
              </SpotlightCard>

              <SpotlightCard className="glass-card-soft rounded-[22px] border border-white p-6">
                <span className="font-editorial block text-3xl font-bold tracking-tight text-[#0B111A] sm:text-4xl">
                  <CountUp to={18} />
                </span>
                <span className="mt-1 block text-xs font-medium text-[#64748B]">
                  Clinical Specialties Audited
                </span>
              </SpotlightCard>

              <SpotlightCard className="glass-card-soft rounded-[22px] border border-white p-6">
                <span className="font-editorial block text-3xl font-bold tracking-tight text-[#0B111A] sm:text-4xl">
                  <CountUp to={6500} suffix="+" />
                </span>
                <span className="mt-1 block text-xs font-medium text-[#64748B]">
                  Peer-Reviewed Stories Published
                </span>
              </SpotlightCard>
            </div>

            {/* 4 Curvy Doctor Advisor Spotlight Cards */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {ADVISOR_DOCTORS.map((doc) => (
                <SpotlightCard
                  key={doc.id}
                  color="rgba(76, 130, 186, 0.14)"
                  className="rounded-[22px] border border-slate-200/80 bg-white p-5 shadow-[0_10px_28px_-14px_rgba(15,23,42,0.07)] transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="mb-4 flex items-center gap-3.5">
                    <img
                      src={doc.image}
                      alt={`${doc.name}, ${doc.credentials}`}
                      className="h-13 w-13 shrink-0 rounded-full border border-slate-200 object-cover object-top"
                    />
                    <div className="min-w-0">
                      <h3 className="font-editorial text-base leading-tight font-bold text-[#0F172A]">
                        {doc.name}
                      </h3>
                      <span className="mt-0.5 block text-[11px] font-semibold text-[#0B4F6C]">
                        {doc.credentials}
                      </span>
                    </div>
                  </div>
                  <p className="text-xs font-semibold text-[#0F172A]">{doc.specialty}</p>
                  <p className="mt-0.5 text-xs text-[#64748B]">{doc.hospital}</p>
                  <p className="mt-3 border-t border-slate-100 pt-3 text-[11.5px] leading-[1.5] text-[#64748B]">
                    {doc.focus}
                  </p>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 7: CURVY GRADIENT GLASS NEWSLETTER BANNER */}
        <section
          id="newsletter-section"
          className="py-10 lg:py-14"
          aria-labelledby="newsletter-heading"
        >
          <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
            <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#0F2744] via-[#2B5D92] to-[#1A3B63] px-6 py-12 text-center text-white shadow-[0_24px_54px_-18px_rgba(15,39,68,0.45)] sm:px-12 sm:py-16">
              <div
                className="pointer-events-none absolute -top-20 right-12 h-64 w-64 rounded-full bg-[#38BDF8]/25 blur-3xl"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -bottom-24 left-12 h-72 w-72 rounded-full bg-[#0B111A]/60 blur-3xl"
                aria-hidden="true"
              />

              <div className="relative z-10 mx-auto max-w-xl">
                <h2
                  id="newsletter-heading"
                  className="font-editorial text-3xl leading-[1.15] font-semibold tracking-[-0.02em] text-white sm:text-4xl"
                >
                  Start Your Day With the 5-Minute Clinical Brief
                </h2>
                <p className="mt-3 text-sm leading-[1.6] text-blue-50/90">
                  Doctor-reviewed medical news that matters, delivered weekday mornings. Free
                  for clinicians and health readers.
                </p>

                {newsletterSubmitted ? (
                  <motion.div
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="mx-auto mt-7 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/15 px-5 py-3 text-xs font-semibold text-white backdrop-blur-md"
                  >
                    <Check className="h-4 w-4 text-[#86EFAC]" aria-hidden="true" />
                    Confirmed — {newsletterEmail} subscribed for 06:30 IST briefings
                  </motion.div>
                ) : (
                  <form
                    onSubmit={handleNewsletterSubmit}
                    className="mx-auto mt-7 max-w-md"
                    noValidate
                  >
                    <div className="flex flex-col gap-2 rounded-[26px] border border-white/30 bg-white/15 p-1.5 backdrop-blur-md sm:flex-row sm:rounded-full">
                      <label htmlFor="pulse-newsletter-email" className="sr-only">
                        Email address
                      </label>
                      <input
                        id="pulse-newsletter-email"
                        type="email"
                        value={newsletterEmail}
                        onChange={(e) => setNewsletterEmail(e.target.value)}
                        placeholder="you@hospital-or-clinic.org"
                        className="h-10 flex-1 rounded-full bg-white px-4 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none"
                        required
                      />
                      <button
                        type="submit"
                        className="h-10 shrink-0 cursor-pointer rounded-full bg-[#0B111A] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#152033]"
                      >
                        Subscribe Free
                      </button>
                    </div>
                    {newsletterError && (
                      <p className="mt-2.5 text-xs font-medium text-rose-200" role="alert">
                        {newsletterError}
                      </p>
                    )}
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* CURVY DARK ARCHITECTURAL FOOTER WITH SUBTLE WATERMARK */}
      <footer className="relative overflow-hidden rounded-t-[32px] bg-[#0B111A] pt-14 pb-24 text-slate-300">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
          <div className="grid grid-cols-2 gap-8 border-b border-white/12 pb-12 lg:grid-cols-4">
            <div>
              <h3 className="mb-4 text-[11px] font-bold tracking-[0.12em] uppercase text-white">
                Topics
              </h3>
              <ul className="space-y-2.5 text-xs">
                {(["Heart", "Mental Health", "Nutrition", "Research", "Policy"] as TopicFilter[]).map(
                  (topic) => (
                    <li key={topic}>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedTopic(topic);
                          scrollToSection("latest-stories");
                        }}
                        className="cursor-pointer hover:text-white"
                      >
                        {topic}
                      </button>
                    </li>
                  )
                )}
              </ul>
            </div>

            <div>
              <h3 className="mb-4 text-[11px] font-bold tracking-[0.12em] uppercase text-white">
                Editorial Governance
              </h3>
              <ul className="space-y-2.5 text-xs">
                <li>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveGovernanceModal({
                        title: "3-Step Medical Review Protocol",
                        body: "Every PulseAxis article is drafted by an MD/health journalist, audited by a specialist on our 120-doctor advisory board, and published with direct journal citations.",
                      })
                    }
                    className="cursor-pointer hover:text-white"
                  >
                    Medical Review Process
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveGovernanceModal({
                        title: "Zero Pharma Sponsorship Policy",
                        body: "PulseAxis accepts zero pharmaceutical advertorials or sponsored clinical claims. Editorial desks operate with complete financial independence.",
                      })
                    }
                    className="cursor-pointer hover:text-white"
                  >
                    Zero Pharma Ads Charter
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToSection("medical-board")}
                    className="cursor-pointer hover:text-white"
                  >
                    120+ Clinical Advisors
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="mb-4 text-[11px] font-bold tracking-[0.12em] uppercase text-white">
                X Protocol Studio
              </h3>
              <ul className="space-y-2.5 text-xs">
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenArticle(leadStory.id)}
                    className="cursor-pointer hover:text-white"
                  >
                    Full Article Reader (View 2)
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenStudio}
                    className="cursor-pointer hover:text-white"
                  >
                    PulseAxis Studio Admin (View 3)
                  </button>
                </li>
                <li>New Delhi • Bengaluru • Mumbai</li>
              </ul>
            </div>

            <div>
              <h3 className="mb-4 text-[11px] font-bold tracking-[0.12em] uppercase text-white">
                Legal &amp; Disclaimer
              </h3>
              <ul className="space-y-2.5 text-xs">
                <li>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveGovernanceModal({
                        title: "Medical Information Disclaimer",
                        body: "PulseAxis content is educational medical journalism reviewed by physicians. It does not replace individualized clinical examination, diagnosis, or prescription judgement.",
                      })
                    }
                    className="cursor-pointer hover:text-white"
                  >
                    Medical Disclaimer
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveGovernanceModal({
                        title: "Privacy & Corrections Policy",
                        body: "PulseAxis updates timestamped corrections transparently whenever journal errata or regulatory advisories change.",
                      })
                    }
                    className="cursor-pointer hover:text-white"
                  >
                    Privacy &amp; Corrections
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 text-[11px] text-slate-400">
            <span>© 2026 PulseAxis Media • Engineered by X Protocol Studio</span>
            <span>Doctor-Reviewed • India &amp; Global Clinical Network</span>
          </div>

          {/* Large Subtle Typographic Watermark */}
          <div
            className="font-editorial pointer-events-none mt-8 select-none text-center text-[14vw] leading-none font-bold tracking-[-0.04em] text-white/[0.035] sm:text-[8.5rem]"
            aria-hidden="true"
          >
            PULSEAXIS
          </div>
        </div>
      </footer>

      {/* Frosted Governance Modal */}
      <AnimatePresence>
        {activeGovernanceModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B111A]/60 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            onClick={() => setActiveGovernanceModal(null)}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0, y: 8 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.96, opacity: 0, y: 8 }}
              transition={{ duration: 0.2 }}
              className="w-full max-w-md rounded-[24px] border border-white/60 bg-white/95 p-7 text-[#0F172A] shadow-2xl backdrop-blur-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <span className="text-[10.5px] font-bold tracking-[0.12em] uppercase text-[#0B4F6C]">
                PulseAxis Governance
              </span>
              <h3 className="font-editorial mt-1.5 text-xl font-bold">
                {activeGovernanceModal.title}
              </h3>
              <p className="mt-3 text-sm leading-[1.6] text-[#475569]">
                {activeGovernanceModal.body}
              </p>
              <button
                type="button"
                onClick={() => setActiveGovernanceModal(null)}
                className="mt-5 cursor-pointer rounded-full bg-[#0B111A] px-5 py-2 text-xs font-semibold text-white hover:bg-[#0B4F6C]"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
