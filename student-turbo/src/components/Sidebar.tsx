"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  NotebookPen, 
  BrainCircuit, 
  CheckSquare, 
  Settings, 
  LogOut 
} from "lucide-react";
import { clsx } from "clsx";

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard, href: "/" },
  { name: "Notes", icon: NotebookPen, href: "/notes" },
  { name: "Quiz", icon: BrainCircuit, href: "/quiz" },
  { name: "Tasks", icon: CheckSquare, href: "/tasks" },
  { name: "Settings", icon: Settings, href: "/settings" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-zinc-900 h-screen border-r border-zinc-800 flex flex-col fixed left-0 top-0">
      <div className="p-6 border-b border-zinc-800">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
          Lumina
        </h1>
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
  );
}