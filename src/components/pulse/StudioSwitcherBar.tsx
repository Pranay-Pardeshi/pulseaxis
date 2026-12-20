import { motion } from "motion/react";
import type { ActiveView } from "@/types/pulse";

interface StudioSwitcherBarProps {
  activeView: ActiveView;
  onChangeView: (view: ActiveView) => void;
}

export function StudioSwitcherBar({ activeView, onChangeView }: StudioSwitcherBarProps) {
  const tabs: { id: ActiveView; label: string }[] = [
    { id: "portal", label: "Public Portal" },
    { id: "article", label: "Article View" },
    { id: "studio", label: "Admin Studio" },
  ];

  return (
    <div
      className="fixed bottom-3.5 left-1/2 z-50 w-[calc(100%-1.5rem)] max-w-2xl -translate-x-1/2 rounded-[22px] border border-white/20 bg-[#0B111A]/85 px-4 py-2 text-white shadow-2xl backdrop-blur-xl sm:w-auto sm:rounded-full sm:px-5"
      role="region"
      aria-label="X Protocol Studio live view switcher"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 sm:flex-nowrap">
        <div className="flex items-center gap-2 text-[11px] font-medium text-slate-300">
          <span className="h-2 w-2 shrink-0 rounded-full bg-[#38BDF8]" aria-hidden="true" />
          <span className="truncate">
            Engineered by <strong className="text-white">X Protocol Studio</strong> • Live
            Interactive Preview
          </span>
        </div>

        <div
          className="inline-flex shrink-0 items-center rounded-full border border-white/15 bg-white/8 p-0.5"
          role="tablist"
          aria-label="Switch application view"
        >
          {tabs.map((tab) => {
            const active = activeView === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onChangeView(tab.id)}
                className={`relative cursor-pointer rounded-full px-3 py-1 text-[11px] font-semibold whitespace-nowrap transition-colors ${
                  active ? "text-[#0B111A]" : "text-slate-300 hover:text-white"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="x-protocol-dock-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-white shadow-xs"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
