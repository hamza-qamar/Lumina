"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  NotebookPen,
  BrainCircuit,
  CheckSquare,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { clsx } from "clsx";

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard, href: "/" },
  { name: "Notes", icon: NotebookPen, href: "/notes" },
  { name: "Quiz", icon: BrainCircuit, href: "/quiz" },
  { name: "Tasks", icon: CheckSquare, href: "/tasks" },
  { name: "Settings", icon: Settings, href: "/settings" },
];

type Props = {
  collapsed?: boolean;
  onToggle?: () => void;
};

export default function Sidebar({ collapsed = false, onToggle }: Props) {
  const pathname = usePathname();

  return (
    <>
      <aside
        className={clsx(
          "bg-zinc-900 h-screen border-r border-zinc-800 flex flex-col fixed left-0 top-0 z-40 w-64 transition-transform duration-300 ease-in-out",
          collapsed ? "-translate-x-full" : "translate-x-0"
        )}
        aria-hidden={collapsed}
      >
        <div className="p-6 border-b border-zinc-800 flex items-center justify-between">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Lumina
          </h1>
          <button
            aria-label={collapsed ? "Open sidebar" : "Close sidebar"}
            onClick={onToggle}
            className="p-2 rounded-md hover:bg-zinc-800"
          >
            {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={clsx(
                  "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200",
                  isActive
                    ? "bg-blue-600/10 text-blue-400 font-medium"
                    : "text-zinc-400 hover:bg-zinc-800 hover:text-white"
                )}
              >
                <item.icon size={20} />
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-zinc-800">
          <button className="flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-red-500/10 rounded-xl w-full transition-colors">
            <LogOut size={20} />
            Logout
          </button>
        </div>
      </aside>

      {/* Small floating button to open sidebar when collapsed */}
      {collapsed && (
        <button
          onClick={onToggle}
          aria-label="Open sidebar"
          className="fixed left-3 top-5 z-50 p-2 rounded-md bg-zinc-900 border border-zinc-800 text-zinc-200 shadow-lg hover:bg-zinc-800"
        >
          <ChevronRight size={18} />
        </button>
      )}
    </>
  );
}