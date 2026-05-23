"use client";

import * as React from "react"
import { cn } from "@/lib/utils"
import { X } from "lucide-react"

interface SheetProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
}

export function Sheet({ isOpen, onClose, children, title, subtitle }: SheetProps) {
  // Prevent body scroll when open
  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <>
      {/* Dark Overlay */}
      <div 
        className="fixed inset-0 z-40 bg-black/50 transition-opacity"
        onClick={onClose}
      />
      
      {/* Right Drawer */}
      <div className={cn(
        "fixed inset-y-0 right-0 z-50 w-full sm:w-[500px] md:w-[600px] glass-panel border-l border-ghost flex flex-col shadow-2xl transition-transform duration-300 ease-in-out",
        isOpen ? "translate-x-0" : "translate-x-full"
      )}>
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-ghost-b">
          <div>
            {title && <h2 className="font-display text-lg font-bold">{title}</h2>}
            {subtitle && <p className="text-sm text-text-max/70 mt-1 font-display tracking-widest uppercase">{subtitle}</p>}
          </div>
          <button 
            onClick={onClose}
            className="p-2 rounded-sm hover:bg-surface-high transition-colors focus:outline-none focus:ring-2 focus:ring-primary outline-ghost"
          >
            <X className="h-5 w-5 text-text-max/70" />
          </button>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-6 scrollbar-hide">
          {children}
        </div>
      </div>
    </>
  );
}
