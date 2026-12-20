import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Bookmark, Clock, Trash2, X } from "lucide-react";
import type { PulseArticle } from "@/types/pulse";

interface SavedDrawerProps {
  open: boolean;
  onClose: () => void;
  savedArticles: PulseArticle[];
  suggestedArticle: PulseArticle;
  onOpenArticle: (id: string) => void;
  onRemoveSaved: (id: string) => void;
  onQuickSave: (id: string) => void;
}

export function SavedDrawer({
  open,
  onClose,
  savedArticles,
  suggestedArticle,
  onOpenArticle,
  onRemoveSaved,
  onQuickSave,
}: SavedDrawerProps) {
  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex justify-end bg-[#0B111A]/50 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Saved reading list"
          onClick={onClose}
        >
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className="flex h-full w-full max-w-md flex-col rounded-l-[28px] border-l border-white/60 bg-white/95 shadow-2xl backdrop-blur-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
              <div>
                <div className="flex items-center gap-2">
                  <Bookmark className="h-4 w-4 fill-[#0B4F6C] text-[#0B4F6C]" aria-hidden="true" />
                  <h2 className="font-editorial text-xl font-semibold text-[#0F172A]">
                    Saved Reading List
                  </h2>
                </div>
                <p className="mt-0.5 text-xs text-[#64748B]">
                  <span className="tabular-nums font-semibold text-[#0F172A]">
                    {savedArticles.length}
                  </span>{" "}
                  {savedArticles.length === 1 ? "saved story" : "saved stories"}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-[#0F172A] hover:bg-slate-100"
                aria-label="Close reading list"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {savedArticles.length === 0 ? (
                <div className="rounded-[22px] border border-slate-200/80 bg-[#F8FAFD] p-6 text-center">
                  <Bookmark className="mx-auto h-7 w-7 text-[#64748B]" aria-hidden="true" />
                  <h3 className="font-editorial mt-3 text-lg font-semibold text-[#0F172A]">
                    Your Reading List is Empty
                  </h3>
                  <p className="mt-1.5 text-xs leading-[1.6] text-[#64748B]">
                    Bookmark stories on the portal or inside the reader to save them for quick
                    clinical review.
                  </p>
                  <div className="mt-5 border-t border-slate-200 pt-4 text-left">
                    <span className="block text-[10px] font-bold tracking-[0.09em] uppercase text-[#0B4F6C]">
                      Recommended Save
                    </span>
                    <p className="mt-1 text-xs font-semibold text-[#0F172A]">
                      {suggestedArticle.title}
                    </p>
                    <button
                      type="button"
                      onClick={() => onQuickSave(suggestedArticle.id)}
                      className="mt-3 inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#0B111A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0B4F6C]"
                    >
                      <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                      Save Lead Story
                    </button>
                  </div>
                </div>
              ) : (
                <ul className="space-y-3">
                  {savedArticles.map((art) => (
                    <li
                      key={art.id}
                      className="rounded-[18px] border border-slate-200/80 bg-[#F8FAFD] p-4 transition-colors hover:bg-white"
                    >
                      <div className="mb-1.5 flex items-center justify-between gap-2">
                        <span className="text-[10.5px] font-bold tracking-[0.08em] uppercase text-[#0B4F6C]">
                          {art.topic}
                        </span>
                        <button
                          type="button"
                          onClick={() => onRemoveSaved(art.id)}
                          className="inline-flex cursor-pointer items-center gap-1 text-[11px] font-medium text-[#64748B] hover:text-[#B91C1C]"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          Remove
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onOpenArticle(art.id);
                        }}
                        className="block w-full cursor-pointer text-left"
                      >
                        <h3 className="font-editorial text-base leading-snug font-semibold text-[#0F172A] hover:text-[#0B4F6C]">
                          {art.title}
                        </h3>
                      </button>
                      <div className="mt-2 flex items-center justify-between text-[11px] text-[#64748B]">
                        <span>{art.author.name}</span>
                        <span className="inline-flex items-center gap-1 tabular-nums">
                          <Clock className="h-3 w-3" aria-hidden="true" />
                          {art.readTime}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
