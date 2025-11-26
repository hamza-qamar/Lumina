"use client";

import { useEffect, useState } from "react";
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from "recharts";
import { Flame, CheckCircle2, TrendingUp, AlertCircle, ArrowRight, Clock } from "lucide-react";
import { Task } from "@/types/task";
import Link from "next/link";

const graphData = [
  { name: 'Mon', mcq: 12, progress: 20 },
  { name: 'Tue', mcq: 18, progress: 35 },
  { name: 'Wed', mcq: 15, progress: 45 },
  { name: 'Thu', mcq: 25, progress: 60 },
  { name: 'Fri', mcq: 32, progress: 75 },
  { name: 'Sat', mcq: 20, progress: 80 },
  { name: 'Sun', mcq: 45, progress: 95 },
];

export default function Dashboard() {
  const [tasks, setTasks] = useState<Task[]>([]);

  // Function to check if task is within next 10 hours
  const checkUrgency = (task: Task) => {
    if (!task.dueDate) return false;
    
    // Default to end of day if no time set
    const taskTime = task.dueTime || "23:59";
    const taskDate = new Date(`${task.dueDate}T${taskTime}`);
    const now = new Date();

    const diffMs = taskDate.getTime() - now.getTime();
    const diffHours = diffMs / (1000 * 60 * 60);

    // Urgent if strictly between 0 and 10 hours left
    return diffHours > 0 && diffHours <= 10;
  };

  useEffect(() => {
    const getTasks = async () => {
      try {
        const res = await fetch("/api/tasks");
        const data = await res.json();
        
        const activeTasks = data.filter((t: Task) => t.status !== "Done");

        const sorted = activeTasks.sort((a: Task, b: Task) => {
             const dateA = new Date(`${a.dueDate}T${a.dueTime || "23:59"}`).getTime();
             const dateB = new Date(`${b.dueDate}T${b.dueTime || "23:59"}`).getTime();
             return dateA - dateB;
        });

        setTasks(sorted.slice(0, 3));
      } catch (e) {
        console.error("Dashboard fetch error", e);
      }
    };
    getTasks();
  }, []);

  return (
    <div className="space-y-8 fade-in pb-10">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white">Welcome back, Student 👋</h1>
          <p className="text-zinc-400 mt-1">Here is your daily breakdown</p>
        </div>
        <div className="flex items-center gap-2 bg-zinc-900 border border-zinc-800 px-4 py-2 rounded-full shadow-[0_0_15px_rgba(34,197,94,0.1)]">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.8)]"></span>
          <span className="text-sm text-zinc-300">System Online</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-2xl flex items-center gap-4 hover:border-orange-500/30 hover:shadow-[0_0_20px_rgba(249,115,22,0.1)] transition-all duration-300">
          <div className="p-3 bg-orange-500/10 rounded-xl text-orange-500">
            <Flame size={28} />
          </div>
          <div>
            <p className="text-zinc-400 text-sm">Daily Streak</p>
            <h3 className="text-2xl font-bold">12 Days</h3>
          </div>
        </div>
        <div className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-2xl flex items-center gap-4 hover:border-blue-500/30 hover:shadow-[0_0_20px_rgba(59,130,246,0.1)] transition-all duration-300">
          <div className="p-3 bg-blue-500/10 rounded-xl text-blue-500">
            <CheckCircle2 size={28} />
          </div>
          <div>
            <p className="text-zinc-400 text-sm">MCQs Today</p>
            <h3 className="text-2xl font-bold">45 <span className="text-sm font-normal text-green-400 ml-1">↑ 12%</span></h3>
          </div>
        </div>
        <div className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-2xl flex items-center gap-4 hover:border-purple-500/30 hover:shadow-[0_0_20px_rgba(168,85,247,0.1)] transition-all duration-300">
          <div className="p-3 bg-purple-500/10 rounded-xl text-purple-500">
            <TrendingUp size={28} />
          </div>
          <div>
            <p className="text-zinc-400 text-sm">Overall Progress</p>
            <h3 className="text-2xl font-bold">87%</h3>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-zinc-900 border border-zinc-800 p-6 rounded-2xl hover:shadow-[0_0_30px_rgba(0,0,0,0.3)] transition-shadow">
          <h3 className="text-lg font-semibold mb-6">Learning Velocity</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={graphData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                <XAxis dataKey="name" stroke="#71717a" />
                <YAxis stroke="#71717a" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#18181b', border: '1px solid #27272a', borderRadius: '8px' }}
                />
                <Line type="monotone" dataKey="mcq" stroke="#3b82f6" strokeWidth={3} dot={{r: 4}} activeDot={{r: 8}} />
                <Line type="monotone" dataKey="progress" stroke="#a855f7" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Priority Focus */}
        <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl flex flex-col relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/5 rounded-full blur-3xl -z-10 group-hover:bg-red-500/10 transition-colors"></div>
          
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold flex items-center gap-2">
               Priority Focus
               <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                </span>
            </h3>
            <Link href="/tasks" className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1">
              View All <ArrowRight size={12} />
            </Link>
          </div>
          
          <div className="space-y-4 flex-1">
            {tasks.length === 0 ? (
              <div className="text-center text-zinc-500 text-sm py-8 border border-dashed border-zinc-800 rounded-xl">
                All clear! No pending tasks.
              </div>
            ) : (
              tasks.map((task) => {
                const isUrgent = checkUrgency(task);
                
                return (
                  <div key={task.id} className="p-4 bg-zinc-950/50 rounded-xl border border-zinc-800 hover:border-red-500/30 hover:bg-zinc-900 transition-all cursor-pointer group/item flex items-start gap-3">
                     {isUrgent ? (
                         <AlertCircle size={18} className="text-red-500 mt-1 shrink-0 animate-pulse" />
                     ) : (
                         <Clock size={18} className="text-zinc-500 mt-1 shrink-0 group-hover/item:text-blue-500" />
                     )}
                    
                    <div className="overflow-hidden w-full">
                      <div className="flex justify-between">
                         <h4 className="font-medium text-sm truncate text-zinc-200">{task.title}</h4>
                         {task.priority === "High" && <span className="w-2 h-2 rounded-full bg-red-500 mt-1.5"></span>}
                      </div>
                      <div className="flex justify-between items-center mt-1">
                          <p className="text-xs text-zinc-500">Due: {task.dueDate} {task.dueTime ? `@ ${task.dueTime}` : ''}</p>
                          {/* FIXED LINE BELOW: Used &lt; instead of < */}
                          {isUrgent && <span className="text-[10px] text-red-400 font-bold uppercase tracking-wider animate-pulse">Urgent (&lt;10h)</span>}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
          
          <Link href="/tasks">
            <button className="w-full mt-6 py-3 rounded-xl border border-dashed border-zinc-700 text-zinc-400 text-sm hover:border-zinc-500 hover:text-white transition-colors hover:shadow-[0_0_15px_rgba(255,255,255,0.05)]">
              + Add New Task
            </button>
          </Link>
        </div>

      </div>
    </div>
  );
}