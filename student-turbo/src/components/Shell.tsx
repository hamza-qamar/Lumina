"use client";

import { useState } from "react";
import { clsx } from "clsx";
import Sidebar from "@/components/Sidebar";

export default function Shell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(true);

  return (
    <div className="flex min-h-screen">
      <Sidebar collapsed={!open} onToggle={() => setOpen((v) => !v)} />

      <main
        className={clsx(
          "flex-1 p-8 overflow-y-auto h-screen bg-black/50 transition-all duration-300",
          open ? "ml-64" : "ml-0"
        )}
      >
        {/* Sidebar toggle is handled inside the Sidebar (arrow button) */}

        {children}
      </main>
    </div>
  );
}
