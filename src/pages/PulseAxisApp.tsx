import { lazy, Suspense, useEffect, useMemo, useState } from "react";
import type { ActiveView } from "@/types/pulse";
import { PULSE_ARTICLES } from "@/data/pulseData";
import { PortalView } from "@/components/pulse/PortalView";
import { StudioSwitcherBar } from "@/components/pulse/StudioSwitcherBar";
import { SavedDrawer } from "@/components/pulse/SavedDrawer";

const ArticleReaderView = lazy(() =>
  import("@/components/pulse/ArticleReaderView").then((m) => ({
    default: m.ArticleReaderView,
  }))
);

const StudioAdminView = lazy(() =>
  import("@/components/pulse/StudioAdminView").then((m) => ({
    default: m.StudioAdminView,
  }))
);

const BOOKMARKS_KEY = "pulseaxis_bookmarks_v1";

function ViewLoadingFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F8FAFD] text-xs font-semibold text-[#475569]">
      Loading PulseAxis workspace...
    </div>
  );
}

export function PulseAxisApp() {
  const [activeView, setActiveView] = useState<ActiveView>("portal");
  const [selectedArticleId, setSelectedArticleId] = useState<string>(PULSE_ARTICLES[0].id);
  const [savedDrawerOpen, setSavedDrawerOpen] = useState(false);
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(BOOKMARKS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarkedIds));
    } catch {
      // ignore storage errors
    }
  }, [bookmarkedIds]);

  const activeArticle = useMemo(
    () => PULSE_ARTICLES.find((a) => a.id === selectedArticleId) ?? PULSE_ARTICLES[0],
    [selectedArticleId]
  );

  const savedArticles = useMemo(
    () => PULSE_ARTICLES.filter((a) => bookmarkedIds.includes(a.id)),
    [bookmarkedIds]
  );

  const openArticle = (articleId: string) => {
    setSelectedArticleId(articleId);
    setActiveView("article");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openStudio = () => {
    setActiveView("studio");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openPortal = () => {
    setActiveView("portal");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleToggleBookmark = (id: string) => {
    setBookmarkedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  return (
    <>
      {activeView === "portal" && (
        <PortalView
          articles={PULSE_ARTICLES}
          bookmarkedIds={bookmarkedIds}
          onToggleBookmark={handleToggleBookmark}
          onOpenSavedDrawer={() => setSavedDrawerOpen(true)}
          onOpenArticle={openArticle}
          onOpenStudio={openStudio}
        />
      )}

      {activeView === "article" && (
        <Suspense fallback={<ViewLoadingFallback />}>
          <ArticleReaderView
            article={activeArticle}
            allArticles={PULSE_ARTICLES}
            isBookmarked={bookmarkedIds.includes(activeArticle.id)}
            savedCount={bookmarkedIds.length}
            onToggleBookmark={handleToggleBookmark}
            onOpenSavedDrawer={() => setSavedDrawerOpen(true)}
            onBackToPortal={openPortal}
            onSelectArticle={openArticle}
            onOpenStudio={openStudio}
          />
        </Suspense>
      )}

      {activeView === "studio" && (
        <Suspense fallback={<ViewLoadingFallback />}>
          <StudioAdminView
            onOpenPortal={openPortal}
            onOpenArticle={openArticle}
          />
        </Suspense>
      )}

      <SavedDrawer
        open={savedDrawerOpen}
        onClose={() => setSavedDrawerOpen(false)}
        savedArticles={savedArticles}
        suggestedArticle={PULSE_ARTICLES[0]}
        onOpenArticle={openArticle}
        onRemoveSaved={handleToggleBookmark}
        onQuickSave={(id) => {
          if (!bookmarkedIds.includes(id)) handleToggleBookmark(id);
        }}
      />

      <StudioSwitcherBar
        activeView={activeView}
        onChangeView={(view) => {
          setActiveView(view);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
      />
    </>
  );
}
