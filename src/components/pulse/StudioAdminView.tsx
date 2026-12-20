import { useMemo, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Copy,
  ExternalLink,
  FileText,
  Image as ImageIcon,
  LayoutDashboard,
  Mail,
  Menu,
  Plus,
  Search,
  Send,
  Settings,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import type {
  ArticleTableStatus,
  StudioArticleRow,
  StudioReviewItem,
  TrafficRange,
} from "@/types/pulse";
import {
  ADVISOR_DOCTORS,
  INITIAL_REVIEW_QUEUE,
  INITIAL_STUDIO_ARTICLES,
  MORNING_BRIEF_BULLETS,
  STUDIO_TRAFFIC,
  TOP_CATEGORIES_BREAKDOWN,
} from "@/data/pulseData";
import { CountUp, SpotlightCard } from "@/components/ui/MotionPrimitives";

interface StudioAdminViewProps {
  onOpenPortal: () => void;
  onOpenArticle: (articleId: string) => void;
}

type SidebarTab =
  | "Dashboard"
  | "Articles"
  | "Medical Review"
  | "Media Library"
  | "Authors & Doctors"
  | "Analytics"
  | "Newsletter"
  | "Settings";

const MEDIA_ASSETS = [
  { name: "morning-walk.jpg", label: "Cardiology Cohort Hero", path: "/images/morning-walk.jpg" },
  { name: "hero-cardiology.jpg", label: "Cardiac Catheterization Suite", path: "/images/hero-cardiology.jpg" },
  { name: "sleep-mental-health.jpg", label: "CBT-I Sleep Recovery", path: "/images/sleep-mental-health.jpg" },
  { name: "nutrition-bowl.jpg", label: "30g Protein Whole-Food Plate", path: "/images/nutrition-bowl.jpg" },
  { name: "oncology-lab.jpg", label: "Translational Oncology Assay", path: "/images/oncology-lab.jpg" },
  { name: "ai-triage-er.jpg", label: "AIIMS–Lancet ER Triage", path: "/images/ai-triage-er.jpg" },
  { name: "neurology-mri.jpg", label: "3T Brain Diffusion MRI", path: "/images/neurology-mri.jpg" },
  { name: "policy-briefing.jpg", label: "NPPA Health Policy Hall", path: "/images/policy-briefing.jpg" },
];

function buildSmoothSvgPath(points: number[], width: number, height: number, maxVal = 95) {
  const padX = 24;
  const padY = 18;
  const usableW = width - padX * 2;
  const usableH = height - padY * 2;
  const stepX = points.length > 1 ? usableW / (points.length - 1) : usableW;

  const coords = points.map((v, i) => ({
    x: padX + i * stepX,
    y: padY + usableH - (v / maxVal) * usableH,
    value: v,
  }));

  if (coords.length === 0) return { line: "", area: "", coords };
  let d = `M ${coords[0].x} ${coords[0].y}`;
  for (let i = 0; i < coords.length - 1; i++) {
    const p0 = coords[i];
    const p1 = coords[i + 1];
    const cx = (p0.x + p1.x) / 2;
    d += ` C ${cx} ${p0.y}, ${cx} ${p1.y}, ${p1.x} ${p1.y}`;
  }
  const area = `${d} L ${coords[coords.length - 1].x} ${height - padY} L ${coords[0].x} ${height - padY} Z`;
  return { line: d, area, coords };
}

export function StudioAdminView({ onOpenPortal, onOpenArticle }: StudioAdminViewProps) {
  const [activeSidebar, setActiveSidebar] = useState<SidebarTab>("Dashboard");
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [trafficRange, setTrafficRange] = useState<TrafficRange>("7D");
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [tableFilter, setTableFilter] = useState<"All" | "Live" | "Drafts">("All");
  const [reviewQueue, setReviewQueue] = useState<StudioReviewItem[]>(INITIAL_REVIEW_QUEUE);
  const [articleRows, setArticleRows] = useState<StudioArticleRow[]>(INITIAL_STUDIO_ARTICLES);
  const [newArticleModalOpen, setNewArticleModalOpen] = useState(false);
  const [draftTitle, setDraftTitle] = useState("");
  const [draftCategory, setDraftCategory] = useState("Heart");
  const [draftStatus, setDraftStatus] = useState<ArticleTableStatus>("In review");
  const [copiedPath, setCopiedPath] = useState<string | null>(null);
  const [testBriefSent, setTestBriefSent] = useState(false);
  const [settingsState, setSettingsState] = useState({
    requireSpecialistSignoff: true,
    autoAttachDois: true,
    zeroPharmaAds: true,
  });

  const pendingReviewCount = useMemo(
    () => reviewQueue.filter((item) => item.status !== "Approved").length,
    [reviewQueue]
  );

  const filteredTableRows = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return articleRows.filter((row) => {
      if (tableFilter === "Live" && row.status !== "Live") return false;
      if (
        tableFilter === "Drafts" &&
        row.status !== "Draft" &&
        row.status !== "In review"
      ) {
        return false;
      }
      if (!q) return true;
      return (
        row.title.toLowerCase().includes(q) ||
        row.category.toLowerCase().includes(q) ||
        row.status.toLowerCase().includes(q)
      );
    });
  }, [articleRows, tableFilter, searchQuery]);

  const filteredQueue = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return reviewQueue;
    return reviewQueue.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.author.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    );
  }, [reviewQueue, searchQuery]);

  const handleApproveReview = (id: string) => {
    setReviewQueue((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: "Approved" } : item))
    );
  };

  const handleCreateDraft = (e: FormEvent) => {
    e.preventDefault();
    if (!draftTitle.trim()) return;

    const newRow: StudioArticleRow = {
      id: `row-${Date.now()}`,
      title: draftTitle.trim(),
      category: draftCategory,
      thumbnail: "/images/hero-cardiology.jpg",
      status: draftStatus,
      views: draftStatus === "Live" ? "1,240" : "—",
      updatedAt: "Just now",
      articleId: "walk-heart-risk",
    };

    const newReview: StudioReviewItem = {
      id: `rev-${Date.now()}`,
      title: draftTitle.trim(),
      author: "Dr. Ananya Rao, MD",
      category: draftCategory,
      submittedAt: "Just now",
      status: draftStatus === "Live" ? "Approved" : "In review",
      articleId: "walk-heart-risk",
    };

    setArticleRows((prev) => [newRow, ...prev]);
    setReviewQueue((prev) => [newReview, ...prev]);
    setDraftTitle("");
    setNewArticleModalOpen(false);
  };

  const chartData = STUDIO_TRAFFIC[trafficRange];
  const primarySvg = buildSmoothSvgPath(chartData.primaryPoints, 640, 210);
  const secondarySvg = buildSmoothSvgPath(chartData.secondaryPoints, 640, 210);

  const sidebarItems: {
    id: SidebarTab;
    label: string;
    badge?: string | number;
    icon: typeof LayoutDashboard;
  }[] = [
    { id: "Dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "Articles", label: "Articles", badge: 248 + (articleRows.length - 6), icon: FileText },
    { id: "Medical Review", label: "Medical Review", badge: pendingReviewCount + 4, icon: ClipboardCheck },
    { id: "Media Library", label: "Media Library", icon: ImageIcon },
    { id: "Authors & Doctors", label: "Authors & Doctors", icon: Users },
    { id: "Analytics", label: "Analytics", icon: BarChart3 },
    { id: "Newsletter", label: "Newsletter", icon: Mail },
    { id: "Settings", label: "Settings", icon: Settings },
  ];

  const statusDotClass = (status: ArticleTableStatus) => {
    if (status === "Live") return "bg-emerald-500";
    if (status === "Scheduled") return "bg-sky-500";
    if (status === "In review") return "bg-amber-500";
    return "bg-slate-400";
  };

  const showOverview = activeSidebar === "Dashboard";
  const showAnalytics = showOverview || activeSidebar === "Analytics";
  const showReviewQueue = showOverview || activeSidebar === "Medical Review";
  const showArticlesTable = showOverview || activeSidebar === "Articles";

  return (
    <div className="flex min-h-screen bg-[#F3F6FB] pb-24 text-[#0F172A]">
      {/* Sticky Curvy Dark Glass Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 shrink-0 flex-col justify-between bg-[#0B111A] text-slate-300 transition-transform duration-200 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 lg:overflow-y-auto lg:rounded-r-[24px] ${
          mobileSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        aria-label="PulseAxis Studio navigation"
      >
        <div>
          <div className="flex h-16 items-center justify-between border-b border-white/10 px-5">
            <button
              type="button"
              onClick={onOpenPortal}
              className="flex cursor-pointer items-center gap-2 text-left"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-white text-[#0B111A]">
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M3 12h4l2.5-6 4 12 2.5-6H21" />
                </svg>
              </span>
              <span className="font-editorial text-lg font-bold text-white">PulseAxis</span>
              <span className="rounded-full border border-[#38BDF8]/40 bg-[#0B4F6C]/60 px-2 py-0.5 text-[9.5px] font-bold tracking-[0.06em] uppercase text-[#BAE6FD]">
                Studio
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileSidebarOpen(false)}
              className="text-slate-400 hover:text-white lg:hidden"
              aria-label="Close studio sidebar"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <nav className="space-y-1 p-3">
            {sidebarItems.map((item) => {
              const Icon = item.icon;
              const active = activeSidebar === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveSidebar(item.id);
                    setMobileSidebarOpen(false);
                  }}
                  className={`relative flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-left text-xs font-medium transition-colors ${
                    active ? "text-white" : "text-slate-400 hover:bg-white/5 hover:text-slate-200"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="studio-sidebar-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-white/12 shadow-xs backdrop-blur-md"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2.5">
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{item.label}</span>
                  </span>
                  {item.badge !== undefined && (
                    <span className="relative z-10 tabular-nums rounded-full bg-white/12 px-2 py-0.5 text-[10px] font-bold text-slate-200">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Ad Revenue Card (INR ₹) */}
        <div className="p-4">
          <div className="rounded-[20px] border border-white/15 bg-white/8 p-4 backdrop-blur-md">
            <span className="text-[10px] font-bold tracking-[0.08em] uppercase text-[#7DD3FC]">
              Ad Revenue (Month)
            </span>
            <div className="font-editorial mt-1.5 text-2xl font-bold text-white">
              <CountUp to={184250} prefix="₹" duration={1} />
            </div>
            <div className="mt-1 text-[11px] font-semibold text-emerald-400">
              +12.4% vs last month
            </div>
            <button
              type="button"
              onClick={onOpenPortal}
              className="mt-3 inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-full border border-white/20 bg-white/10 py-2 text-[11px] font-semibold text-white transition-colors hover:bg-white/20"
            >
              View Live Portal
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Studio Workspace */}
      <div className="min-w-0 flex-1">
        {/* Frosted Top Studio Bar */}
        <header className="sticky top-0 z-30 border-b border-slate-200/75 bg-white/82 px-4 py-3.5 backdrop-blur-xl sm:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileSidebarOpen(true)}
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-[#0F172A] lg:hidden"
                aria-label="Open studio sidebar"
              >
                <Menu className="h-4 w-4" />
              </button>
              <div>
                <h1 className="font-editorial text-xl font-bold text-[#0B111A] sm:text-2xl">
                  Good evening, Dr. Ananya
                </h1>
                <p className="text-xs text-[#64748B]">
                  Saturday, 19 Dec 2026 • {activeSidebar} Desk
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <div className="relative">
                <Search
                  className="pointer-events-none absolute top-1/2 left-3.5 h-3.5 w-3.5 -translate-y-1/2 text-[#64748B]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter studio articles..."
                  aria-label="Global Studio search"
                  className="h-9 w-44 rounded-full border border-slate-200 bg-white/90 pr-3.5 pl-9 text-xs text-[#0F172A] placeholder:text-[#64748B] focus:border-[#0B4F6C] focus:outline-none sm:w-56"
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                type="button"
                onClick={() => setNewArticleModalOpen(true)}
                className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full bg-[#0B111A] px-4.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#0B4F6C]"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                New Article
              </motion.button>
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-[1280px] space-y-6 p-4 sm:p-8">
          {/* 4 Curvy CountUp KPI Cards */}
          {(showOverview || activeSidebar === "Analytics") && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <SpotlightCard className="rounded-[20px] border border-slate-200/80 bg-white/95 p-5 shadow-[0_8px_24px_-14px_rgba(15,23,42,0.08)]">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-[#64748B]">Page Views</span>
                  <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-50 px-2 py-0.5 text-[10.5px] font-bold text-[#047857]">
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" /> +14.2%
                  </span>
                </div>
                <div className="font-editorial mt-2 text-3xl font-bold text-[#0B111A]">
                  <CountUp to={2.48} decimals={2} suffix="M" />
                </div>
              </SpotlightCard>

              <SpotlightCard className="rounded-[20px] border border-slate-200/80 bg-white/95 p-5 shadow-[0_8px_24px_-14px_rgba(15,23,42,0.08)]">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-[#64748B]">Unique Readers</span>
                  <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-50 px-2 py-0.5 text-[10.5px] font-bold text-[#047857]">
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" /> +9.8%
                  </span>
                </div>
                <div className="font-editorial mt-2 text-3xl font-bold text-[#0B111A]">
                  <CountUp to={612} suffix="K" />
                </div>
              </SpotlightCard>

              <SpotlightCard className="rounded-[20px] border border-slate-200/80 bg-white/95 p-5 shadow-[0_8px_24px_-14px_rgba(15,23,42,0.08)]">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-[#64748B]">Subscribers</span>
                  <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-50 px-2 py-0.5 text-[10.5px] font-bold text-[#047857]">
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" /> +6.4%
                  </span>
                </div>
                <div className="font-editorial mt-2 text-3xl font-bold text-[#0B111A]">
                  <CountUp to={38940} />
                </div>
              </SpotlightCard>

              <SpotlightCard className="rounded-[20px] border border-slate-200/80 bg-white/95 p-5 shadow-[0_8px_24px_-14px_rgba(15,23,42,0.08)]">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-[#64748B]">Avg. Read Time</span>
                  <span className="inline-flex items-center gap-0.5 rounded-full bg-rose-50 px-2 py-0.5 text-[10.5px] font-bold text-[#B91C1C]">
                    <ArrowDownRight className="h-3 w-3" aria-hidden="true" /> -0.3%
                  </span>
                </div>
                <div className="font-editorial tabular-nums mt-2 text-3xl font-bold text-[#0B111A]">
                  4m 12s
                </div>
              </SpotlightCard>
            </div>
          )}

          {/* Middle Row: Interactive Traffic Area Chart + Medical Review Queue */}
          {(showAnalytics || showReviewQueue) && (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              {showAnalytics && (
                <div
                  className={`rounded-[22px] border border-slate-200/80 bg-white p-6 shadow-[0_10px_28px_-14px_rgba(15,23,42,0.08)] ${
                    showReviewQueue ? "lg:col-span-7" : "lg:col-span-12"
                  }`}
                >
                  <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2.5">
                        <h2 className="font-editorial text-lg font-bold text-[#0B111A]">
                          Traffic Overview
                        </h2>
                        <span className="tabular-nums rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-[#047857]">
                          {chartData.todayLabel}
                        </span>
                      </div>
                      <div className="mt-1 flex items-center gap-4 text-[11px] text-[#64748B]">
                        <span className="inline-flex items-center gap-1.5">
                          <span className="h-2 w-2 rounded-full bg-[#4C82BA]" aria-hidden="true" />
                          {chartData.primaryLegend}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <span className="h-2 w-2 rounded-full bg-[#93C5FD]" aria-hidden="true" />
                          {chartData.secondaryLegend}
                        </span>
                      </div>
                    </div>

                    {/* Fluid Spring 7D / 30D / 90D Pills */}
                    <div
                      className="inline-flex rounded-full border border-slate-200 bg-[#F8FAFD] p-1"
                      role="group"
                      aria-label="Select traffic time range"
                    >
                      {(["7D", "30D", "90D"] as TrafficRange[]).map((range) => {
                        const active = trafficRange === range;
                        return (
                          <button
                            key={range}
                            type="button"
                            onClick={() => {
                              setTrafficRange(range);
                              setHoveredIdx(null);
                            }}
                            className={`relative cursor-pointer rounded-full px-3 py-1 text-xs font-bold transition-colors ${
                              active ? "text-white" : "text-[#475569] hover:text-[#0F172A]"
                            }`}
                          >
                            {active && (
                              <motion.span
                                layoutId="studio-traffic-range"
                                transition={{ type: "spring", stiffness: 360, damping: 28 }}
                                className="absolute inset-0 rounded-full bg-[#0B111A]"
                                aria-hidden="true"
                              />
                            )}
                            <span className="relative z-10">{range}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Interactive Hover-Tooltip SVG Chart */}
                  <div className="relative w-full overflow-hidden">
                    <svg
                      viewBox="0 0 640 210"
                      className="h-52 w-full"
                      role="img"
                      aria-label={`Traffic chart for ${trafficRange}`}
                    >
                      <defs>
                        <linearGradient id="pulsePrimaryFill" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#4C82BA" stopOpacity="0.24" />
                          <stop offset="100%" stopColor="#4C82BA" stopOpacity="0.01" />
                        </linearGradient>
                        <linearGradient id="pulseSecondaryFill" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#93C5FD" stopOpacity="0.22" />
                          <stop offset="100%" stopColor="#93C5FD" stopOpacity="0.01" />
                        </linearGradient>
                      </defs>

                      {[42, 88, 134, 180].map((y) => (
                        <line
                          key={y}
                          x1="24"
                          y1={y}
                          x2="616"
                          y2={y}
                          stroke="#E2E8F0"
                          strokeDasharray="3 3"
                        />
                      ))}

                      <path d={primarySvg.area} fill="url(#pulsePrimaryFill)" />
                      <path d={secondarySvg.area} fill="url(#pulseSecondaryFill)" />

                      <motion.path
                        key={`p-${trafficRange}`}
                        initial={{ pathLength: 0.4, opacity: 0.6 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                        d={primarySvg.line}
                        fill="none"
                        stroke="#3B6FA6"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />
                      <motion.path
                        key={`s-${trafficRange}`}
                        initial={{ pathLength: 0.4, opacity: 0.6 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                        d={secondarySvg.line}
                        fill="none"
                        stroke="#93C5FD"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />

                      {primarySvg.coords.map((pt, i) => (
                        <g key={i}>
                          {hoveredIdx === i && (
                            <line
                              x1={pt.x}
                              y1="16"
                              x2={pt.x}
                              y2="190"
                              stroke="#0B4F6C"
                              strokeDasharray="2 2"
                            />
                          )}
                          <circle
                            cx={pt.x}
                            cy={pt.y}
                            r={hoveredIdx === i ? 6 : 4}
                            fill={hoveredIdx === i ? "#0B4F6C" : "#0B111A"}
                            stroke="#FFFFFF"
                            strokeWidth="2"
                            className="cursor-pointer transition-all"
                            onMouseEnter={() => setHoveredIdx(i)}
                            onMouseLeave={() => setHoveredIdx(null)}
                          />
                          <text
                            x={pt.x}
                            y="204"
                            textAnchor="middle"
                            fontSize="10"
                            fill="#64748B"
                            fontFamily="Plus Jakarta Sans, sans-serif"
                          >
                            {chartData.labels[i]}
                          </text>
                        </g>
                      ))}
                    </svg>

                    {hoveredIdx !== null && primarySvg.coords[hoveredIdx] && (
                      <div className="pointer-events-none absolute top-2 right-4 rounded-full border border-slate-200 bg-white/95 px-3 py-1 text-[11px] font-semibold text-[#0B111A] shadow-md backdrop-blur-md">
                        {chartData.labels[hoveredIdx]}:{" "}
                        <span className="tabular-nums text-[#0B4F6C]">
                          {chartData.primaryPoints[hoveredIdx]}K views
                        </span>{" "}
                        •{" "}
                        <span className="tabular-nums text-[#64748B]">
                          {chartData.secondaryPoints[hoveredIdx]}K MDs
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {showReviewQueue && (
                <div
                  className={`rounded-[22px] border border-slate-200/80 bg-white p-6 shadow-[0_10px_28px_-14px_rgba(15,23,42,0.08)] ${
                    showAnalytics ? "lg:col-span-5" : "lg:col-span-12"
                  }`}
                >
                  <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3">
                    <div>
                      <h2 className="font-editorial text-lg font-bold text-[#0B111A]">
                        Medical Review Queue
                      </h2>
                      <p className="text-[11px] text-[#64748B]">
                        Specialist sign-off before publishing
                      </p>
                    </div>
                    <span className="tabular-nums rounded-full bg-amber-50 px-2.5 py-0.5 text-[10.5px] font-bold text-amber-800">
                      {pendingReviewCount} Pending
                    </span>
                  </div>

                  <ul className="space-y-3">
                    {filteredQueue.map((item) => (
                      <li
                        key={item.id}
                        className="rounded-2xl border border-slate-100 bg-[#F8FAFD] p-3.5 transition-colors hover:bg-white"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <div className="flex items-center gap-2 text-[10px] font-bold tracking-[0.06em] uppercase">
                              <span className="text-[#0B4F6C]">{item.category}</span>
                              <span className="text-slate-300">•</span>
                              <span className="text-[#64748B]">{item.submittedAt}</span>
                            </div>
                            <button
                              type="button"
                              onClick={() => item.articleId && onOpenArticle(item.articleId)}
                              className="mt-1 block cursor-pointer text-left text-xs leading-snug font-semibold text-[#0F172A] hover:text-[#0B4F6C]"
                            >
                              {item.title}
                            </button>
                            <span className="mt-0.5 block text-[11px] text-[#64748B]">
                              {item.author}
                            </span>
                          </div>

                          <div className="flex shrink-0 flex-col items-end gap-1.5">
                            <span
                              className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                                item.status === "Approved"
                                  ? "bg-emerald-50 text-[#047857]"
                                  : item.status === "In review"
                                  ? "bg-amber-50 text-amber-800"
                                  : "bg-slate-100 text-[#475569]"
                              }`}
                            >
                              {item.status}
                            </span>

                            {item.status !== "Approved" && (
                              <button
                                type="button"
                                onClick={() => handleApproveReview(item.id)}
                                className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#0B4F6C] bg-white px-2.5 py-0.5 text-[10.5px] font-bold text-[#0B4F6C] transition-colors hover:bg-[#0B4F6C] hover:text-white"
                              >
                                <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                                Approve
                              </button>
                            )}
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {/* Bottom Row: Recent Articles Table + Top Categories */}
          {(showArticlesTable || showAnalytics) && (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              {showArticlesTable && (
                <div
                  className={`rounded-[22px] border border-slate-200/80 bg-white p-6 shadow-[0_10px_28px_-14px_rgba(15,23,42,0.08)] ${
                    showAnalytics ? "lg:col-span-8" : "lg:col-span-12"
                  }`}
                >
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                    <h2 className="font-editorial text-lg font-bold text-[#0B111A]">
                      Recent Articles
                    </h2>

                    <div
                      className="inline-flex rounded-full border border-slate-200 bg-[#F8FAFD] p-1"
                      role="tablist"
                      aria-label="Filter recent articles"
                    >
                      {(["All", "Live", "Drafts"] as const).map((tab) => {
                        const active = tableFilter === tab;
                        return (
                          <button
                            key={tab}
                            type="button"
                            role="tab"
                            aria-selected={active}
                            onClick={() => setTableFilter(tab)}
                            className={`relative cursor-pointer rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                              active ? "text-white" : "text-[#475569] hover:text-[#0F172A]"
                            }`}
                          >
                            {active && (
                              <motion.span
                                layoutId="studio-table-tab"
                                transition={{ type: "spring", stiffness: 360, damping: 28 }}
                                className="absolute inset-0 rounded-full bg-[#0B111A]"
                                aria-hidden="true"
                              />
                            )}
                            <span className="relative z-10">{tab}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[540px] border-collapse text-left text-xs">
                      <thead>
                        <tr className="border-b border-slate-100 text-[10.5px] font-bold tracking-[0.08em] uppercase text-[#64748B]">
                          <th className="py-2.5 pr-4">Article</th>
                          <th className="py-2.5 pr-4">Category</th>
                          <th className="py-2.5 pr-4">Status</th>
                          <th className="py-2.5 text-right">Views</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {filteredTableRows.map((row) => (
                          <tr key={row.id} className="transition-colors hover:bg-[#F8FAFD]">
                            <td className="py-3 pr-4">
                              <button
                                type="button"
                                onClick={() => row.articleId && onOpenArticle(row.articleId)}
                                className="flex cursor-pointer items-center gap-3 text-left"
                              >
                                <img
                                  src={row.thumbnail}
                                  alt=""
                                  className="h-10 w-14 shrink-0 rounded-xl border border-slate-200 object-cover"
                                />
                                <div>
                                  <span className="line-clamp-1 font-semibold text-[#0F172A] hover:text-[#0B4F6C]">
                                    {row.title}
                                  </span>
                                  <span className="mt-0.5 block text-[11px] text-[#64748B]">
                                    Updated {row.updatedAt}
                                  </span>
                                </div>
                              </button>
                            </td>
                            <td className="py-3 pr-4 font-medium text-[#475569]">
                              {row.category}
                            </td>
                            <td className="py-3 pr-4">
                              <span className="inline-flex items-center gap-1.5 font-semibold text-[#0F172A]">
                                <span
                                  className={`h-2 w-2 rounded-full ${statusDotClass(row.status)}`}
                                  aria-hidden="true"
                                />
                                {row.status}
                              </span>
                            </td>
                            <td className="tabular-nums py-3 text-right font-semibold text-[#0F172A]">
                              {row.views}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {showAnalytics && (
                <div className={`space-y-6 ${showArticlesTable ? "lg:col-span-4" : "lg:col-span-12"}`}>
                  <div className="rounded-[22px] border border-slate-200/80 bg-white p-6 shadow-[0_10px_28px_-14px_rgba(15,23,42,0.08)]">
                    <h2 className="font-editorial text-lg font-bold text-[#0B111A]">
                      Top Categories
                    </h2>
                    <p className="mt-0.5 text-[11px] text-[#64748B]">
                      Share of verified monthly clinical readership
                    </p>

                    <div className="mt-5 space-y-4">
                      {TOP_CATEGORIES_BREAKDOWN.map((cat) => (
                        <div key={cat.name}>
                          <div className="mb-1.5 flex items-center justify-between text-xs">
                            <span className="font-semibold text-[#0F172A]">{cat.name}</span>
                            <span className="tabular-nums font-bold text-[#0B4F6C]">
                              {cat.pct}%
                            </span>
                          </div>
                          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${cat.pct * 3}%` }}
                              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                              className="h-full rounded-full bg-[#4C82BA]"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-[22px] bg-gradient-to-br from-[#0F2744] to-[#2B5D92] p-5 text-white shadow-lg">
                    <div className="flex items-center gap-2 text-[10.5px] font-bold tracking-[0.09em] uppercase text-[#BAE6FD]">
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      X Protocol Studio Insight
                    </div>
                    <p className="mt-2 text-xs leading-[1.6] text-blue-50">
                      Cardiology stories get <strong className="text-white">2.2× more</strong>{" "}
                      newsletter sign-ups. Consider pairing weekly heart series with a specialist
                      check badge.
                    </p>
                    <div className="mt-4 border-t border-white/15 pt-3 text-[11px] text-blue-100/80">
                      Active Reviewers:{" "}
                      <strong className="text-white">{ADVISOR_DOCTORS.length} Lead Chairs</strong>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Dedicated Media Library Tab */}
          {activeSidebar === "Media Library" && (
            <div className="rounded-[22px] border border-slate-200/80 bg-white p-6 shadow-sm">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <h2 className="font-editorial text-xl font-bold text-[#0B111A]">
                    Clinical Media Library
                  </h2>
                  <p className="text-xs text-[#64748B]">
                    Verified high-resolution medical &amp; lifestyle assets
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {MEDIA_ASSETS.map((asset) => (
                  <div
                    key={asset.name}
                    className="overflow-hidden rounded-[18px] border border-slate-200 bg-[#F8FAFD]"
                  >
                    <img
                      src={asset.path}
                      alt={asset.label}
                      className="aspect-[16/10] w-full object-cover"
                    />
                    <div className="flex items-center justify-between gap-2 p-3">
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold text-[#0F172A]">
                          {asset.label}
                        </p>
                        <p className="truncate text-[10.5px] text-[#64748B]">{asset.name}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard?.writeText(asset.path).catch(() => {});
                          setCopiedPath(asset.name);
                          setTimeout(() => setCopiedPath(null), 1500);
                        }}
                        className="inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-[#0F172A] hover:border-[#0B4F6C]"
                        aria-label={`Copy path for ${asset.name}`}
                      >
                        {copiedPath === asset.name ? (
                          <Check className="h-3.5 w-3.5 text-[#047857]" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Dedicated Authors & Doctors Tab */}
          {activeSidebar === "Authors & Doctors" && (
            <div className="rounded-[22px] border border-slate-200/80 bg-white p-6 shadow-sm">
              <h2 className="font-editorial text-xl font-bold text-[#0B111A]">
                Medical Advisory Board &amp; Desk Chairs
              </h2>
              <p className="mt-1 text-xs text-[#64748B]">
                120+ board-certified specialists auditing clinical stories
              </p>
              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {ADVISOR_DOCTORS.map((doc) => (
                  <div
                    key={doc.id}
                    className="rounded-[20px] border border-slate-200 bg-[#F8FAFD] p-5"
                  >
                    <div className="mb-3 flex items-center gap-3">
                      <img
                        src={doc.image}
                        alt={doc.name}
                        className="h-12 w-12 rounded-full border border-slate-200 object-cover object-top"
                      />
                      <div>
                        <h3 className="font-editorial text-base font-bold text-[#0F172A]">
                          {doc.name}
                        </h3>
                        <span className="text-[11px] font-semibold text-[#0B4F6C]">
                          {doc.credentials}
                        </span>
                      </div>
                    </div>
                    <p className="text-xs font-semibold text-[#0F172A]">{doc.specialty}</p>
                    <p className="mt-0.5 text-xs text-[#64748B]">{doc.hospital}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Dedicated Newsletter Tab */}
          {activeSidebar === "Newsletter" && (
            <div className="rounded-[22px] border border-slate-200/80 bg-white p-6 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
                <div>
                  <h2 className="font-editorial text-xl font-bold text-[#0B111A]">
                    5-Minute Morning Clinical Brief Dispatch
                  </h2>
                  <p className="mt-0.5 text-xs text-[#64748B]">
                    38,940 active subscribers • Scheduled daily at 06:30 IST
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setTestBriefSent(true)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#0B111A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0B4F6C]"
                >
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  {testBriefSent ? "Test Dispatch Sent" : "Send Test Digest"}
                </button>
              </div>
              <ul className="mt-5 space-y-3">
                {MORNING_BRIEF_BULLETS.map((b, i) => (
                  <li
                    key={i}
                    className="rounded-2xl border border-slate-100 bg-[#F8FAFD] p-4 text-xs leading-relaxed text-[#0F172A]"
                  >
                    <strong className="mr-2 text-[#0B4F6C]">0{i + 1}.</strong>
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Dedicated Settings Tab */}
          {activeSidebar === "Settings" && (
            <div className="rounded-[22px] border border-slate-200/80 bg-white p-6 shadow-sm">
              <h2 className="font-editorial text-xl font-bold text-[#0B111A]">
                Editorial Governance &amp; Publishing Rules
              </h2>
              <div className="mt-5 space-y-3">
                {[
                  {
                    key: "requireSpecialistSignoff" as const,
                    title: "Require Specialist Board Sign-Off",
                    desc: "Block public publishing until a board-certified physician marks the story Approved.",
                  },
                  {
                    key: "autoAttachDois" as const,
                    title: "Auto-Verify Primary Journal Citations",
                    desc: "Validate PubMed/DOI links for Lancet, NEJM, BMJ, and ICMR references.",
                  },
                  {
                    key: "zeroPharmaAds" as const,
                    title: "Zero Pharma Native Ad Firewall",
                    desc: "Disable pharmaceutical sponsored placements across all consumer & clinical feeds.",
                  },
                ].map((rule) => {
                  const enabled = settingsState[rule.key];
                  return (
                    <div
                      key={rule.key}
                      className="flex items-center justify-between gap-4 rounded-2xl border border-slate-100 bg-[#F8FAFD] p-4"
                    >
                      <div>
                        <h3 className="text-sm font-semibold text-[#0F172A]">{rule.title}</h3>
                        <p className="mt-0.5 text-xs text-[#64748B]">{rule.desc}</p>
                      </div>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={enabled}
                        onClick={() =>
                          setSettingsState((prev) => ({
                            ...prev,
                            [rule.key]: !prev[rule.key],
                          }))
                        }
                        className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors ${
                          enabled ? "bg-[#0B4F6C]" : "bg-slate-300"
                        }`}
                      >
                        <span
                          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                            enabled ? "translate-x-6" : "translate-x-1"
                          }`}
                        />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Frosted Quick-Draft "+ New Article" Modal */}
      <AnimatePresence>
        {newArticleModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B111A]/60 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label="Create new PulseAxis article draft"
            onClick={() => setNewArticleModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0, y: 10 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.96, opacity: 0, y: 10 }}
              transition={{ duration: 0.2 }}
              className="w-full max-w-md overflow-hidden rounded-[24px] border border-white/60 bg-white/95 shadow-2xl backdrop-blur-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
                <span className="text-[11px] font-bold tracking-[0.09em] uppercase text-[#0B4F6C]">
                  PulseAxis Studio • Quick Draft
                </span>
                <button
                  type="button"
                  onClick={() => setNewArticleModalOpen(false)}
                  className="rounded-full p-1 text-[#64748B] hover:bg-slate-100 hover:text-[#0F172A]"
                  aria-label="Close new article modal"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <form onSubmit={handleCreateDraft} className="space-y-4 p-6">
                <div>
                  <label
                    htmlFor="studio-draft-title"
                    className="mb-1.5 block text-xs font-semibold text-[#0F172A]"
                  >
                    Headline
                  </label>
                  <input
                    id="studio-draft-title"
                    type="text"
                    value={draftTitle}
                    onChange={(e) => setDraftTitle(e.target.value)}
                    placeholder="e.g., ICMR Updates Hypertension Screening Age to 25"
                    className="h-10 w-full rounded-xl border border-slate-200 px-3.5 text-sm text-[#0F172A] focus:border-[#0B4F6C] focus:outline-none"
                    required
                    autoFocus
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="studio-draft-cat"
                      className="mb-1.5 block text-xs font-semibold text-[#0F172A]"
                    >
                      Category
                    </label>
                    <select
                      id="studio-draft-cat"
                      value={draftCategory}
                      onChange={(e) => setDraftCategory(e.target.value)}
                      className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-[#0F172A] focus:border-[#0B4F6C] focus:outline-none"
                    >
                      <option value="Heart">Heart</option>
                      <option value="Mental Health">Mental Health</option>
                      <option value="Nutrition">Nutrition</option>
                      <option value="Research">Research</option>
                      <option value="Policy">Policy</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="studio-draft-status"
                      className="mb-1.5 block text-xs font-semibold text-[#0F172A]"
                    >
                      Initial Stage
                    </label>
                    <select
                      id="studio-draft-status"
                      value={draftStatus}
                      onChange={(e) => setDraftStatus(e.target.value as ArticleTableStatus)}
                      className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-[#0F172A] focus:border-[#0B4F6C] focus:outline-none"
                    >
                      <option value="In review">In review</option>
                      <option value="Draft">Draft</option>
                      <option value="Scheduled">Scheduled</option>
                      <option value="Live">Live</option>
                    </select>
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setNewArticleModalOpen(false)}
                    className="cursor-pointer rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-[#475569] hover:text-[#0F172A]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="cursor-pointer rounded-full bg-[#0B111A] px-5 py-2 text-xs font-semibold text-white hover:bg-[#0B4F6C]"
                  >
                    Save to Studio Queue
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
