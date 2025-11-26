"use client";

import { useState, useEffect } from "react";
import { 
  Plus, Calendar, Trash2, CheckCircle2, 
  Clock, Filter, ChevronDown, Link as LinkIcon, FileText, X 
} from "lucide-react";
import { Task, Priority, Status, LinkedNote } from "@/types/task";
import Link from "next/link";

// Mock Notes
const MOCK_NOTES = [
  { id: "n1", title: "Physics: Thermodynamics" },
  { id: "n2", title: "History: Cold War Summary" },
  { id: "n3", title: "Math: Calculus Formulas" },
  { id: "n4", title: "Chemistry: Organic Compounds" },
  { id: "n5", title: "English: Hamlet Character Analysis" },
];

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<Status | "All">("All");
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  
  // Form State
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isNoteDropdownOpen, setIsNoteDropdownOpen] = useState(false);
  
  const [newTask, setNewTask] = useState({
    title: "",
    description: "",
    priority: "Medium" as Priority,
    dueDate: "",
    dueTime: "",
    linkedNotes: [] as LinkedNote[] // Array for multiple notes
  });

  const fetchTasks = async () => {
    try {
      const res = await fetch("/api/tasks");
      const data = await res.json();
      setTasks(data);
      setLoading(false);
    } catch (error) {
      console.error("Failed to fetch tasks", error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleAddTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.title || !newTask.dueDate) return;

    await fetch("/api/tasks", {
      method: "POST",
      body: JSON.stringify(newTask),
    });

    setIsFormOpen(false);
    setNewTask({ 
      title: "", description: "", priority: "Medium", 
      dueDate: "", dueTime: "", linkedNotes: [] 
    });
    fetchTasks();
  };

  const handleDelete = async (id: string) => {
    await fetch(`/api/tasks?id=${id}`, { method: "DELETE" });
    fetchTasks();
  };

  const handleStatusChange = async (id: string, newStatus: Status) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, status: newStatus } : t));
    await fetch("/api/tasks", {
      method: "PUT",
      body: JSON.stringify({ id, status: newStatus }),
    });
  };

  // Logic to Add/Remove notes from selection
  const toggleNoteSelection = (note: {id: string, title: string}) => {
    const exists = newTask.linkedNotes.find(n => n.id === note.id);
    if (exists) {
        setNewTask({
            ...newTask,
            linkedNotes: newTask.linkedNotes.filter(n => n.id !== note.id)
        });
    } else {
        setNewTask({
            ...newTask,
            linkedNotes: [...newTask.linkedNotes, { id: note.id, title: note.title }]
        });
    }
  };

  const filteredTasks = tasks.filter(t => filter === "All" ? true : t.status === filter);
  
  const sortedTasks = [...filteredTasks].sort((a, b) => {
    const dateA = new Date(`${a.dueDate}T${a.dueTime || "23:59"}`).getTime();
    const dateB = new Date(`${b.dueDate}T${b.dueTime || "23:59"}`).getTime();
    if (a.status === "Done" && b.status !== "Done") return 1;
    if (a.status !== "Done" && b.status === "Done") return -1;
    return dateA - dateB;
  });

  const getPriorityStyle = (p: Priority) => {
    switch (p) {
      case "High": return "text-red-400 bg-red-500/10 border-red-500/20 shadow-[0_0_10px_rgba(248,113,113,0.1)]";
      case "Medium": return "text-yellow-400 bg-yellow-500/10 border-yellow-500/20";
      case "Low": return "text-blue-400 bg-blue-500/10 border-blue-500/20";
    }
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 animate-in fade-in slide-in-from-top-4 duration-500">
        <div>
          <h1 className="text-4xl font-bold text-white tracking-tight flex items-center gap-3">
            Task Command 
            <span className="text-xs font-normal px-2 py-1 rounded border border-zinc-700 bg-zinc-800 text-zinc-400">v2.1</span>
          </h1>
          <p className="text-zinc-400 mt-1">Focus on what matters most, right now.</p>
        </div>
        
        <div className="flex gap-3 relative z-20">
          <div className="relative">
            <button 
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="flex items-center gap-2 bg-black/40 backdrop-blur-md border border-zinc-700 text-zinc-300 px-4 py-2.5 rounded-xl hover:bg-zinc-800 transition-all w-32 justify-between"
            >
              <div className="flex items-center gap-2">
                <Filter size={14} /> {filter}
              </div>
              <ChevronDown size={14} className={`transition-transform ${isFilterOpen ? "rotate-180" : ""}`} />
            </button>
            {isFilterOpen && (
              <div className="absolute right-0 mt-2 w-40 bg-zinc-900/90 backdrop-blur-xl border border-zinc-700 rounded-xl shadow-2xl overflow-hidden z-50">
                {(["All", "To Do", "In Progress", "Done"] as const).map((f) => (
                  <button
                    key={f}
                    onClick={() => { setFilter(f); setIsFilterOpen(false); }}
                    className={`w-full text-left px-4 py-3 text-sm transition-colors ${filter === f ? "bg-blue-600/20 text-blue-400" : "hover:bg-zinc-800 text-zinc-300"}`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button 
            onClick={() => setIsFormOpen(true)}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-xl font-medium transition-all hover:scale-105 active:scale-95"
          >
            <Plus size={18} /> New Task
          </button>
        </div>
      </div>

      {isFormOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-zinc-900 border border-zinc-700 w-full max-w-2xl rounded-2xl shadow-2xl animate-in zoom-in-95 duration-300 overflow-hidden">
            <div className="p-6 border-b border-zinc-800 bg-zinc-900/50">
              <h3 className="text-xl font-bold text-white">Create New Task</h3>
            </div>
            
            <form onSubmit={handleAddTask} className="p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-2">
                  <label className="text-xs text-zinc-500 uppercase font-bold tracking-wider mb-1 block">Task Title</label>
                  <input 
                    placeholder="e.g., Physics Lab Report" 
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-3 text-white focus:border-blue-500 outline-none"
                    value={newTask.title}
                    onChange={(e) => setNewTask({...newTask, title: e.target.value})}
                    autoFocus
                  />
                </div>
                <div>
                   <label className="text-xs text-zinc-500 uppercase font-bold tracking-wider mb-1 block">Priority</label>
                   <select 
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-3 text-zinc-300 outline-none focus:border-blue-500"
                    value={newTask.priority}
                    onChange={(e) => setNewTask({...newTask, priority: e.target.value as Priority})}
                  >
                    <option value="High">High 🔥</option>
                    <option value="Medium">Medium ⚡</option>
                    <option value="Low">Low ☕</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                 <div>
                  <label className="text-xs text-zinc-500 uppercase font-bold tracking-wider mb-1 block">Due Date</label>
                  <input 
                    type="date"
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-3 text-zinc-300 outline-none focus:border-blue-500"
                    value={newTask.dueDate}
                    onChange={(e) => setNewTask({...newTask, dueDate: e.target.value})}
                  />
                 </div>
                 <div>
                  <label className="text-xs text-zinc-500 uppercase font-bold tracking-wider mb-1 block">Due Time</label>
                  <input 
                    type="time"
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-3 text-zinc-300 outline-none focus:border-blue-500"
                    value={newTask.dueTime}
                    onChange={(e) => setNewTask({...newTask, dueTime: e.target.value})}
                  />
                 </div>
              </div>

              {/* Multi-Link Note Section */}
              <div className="relative">
                <label className="text-xs text-zinc-500 uppercase font-bold tracking-wider mb-1 block">Link Notes (Multiple)</label>
                
                {/* Display Selected Chips */}
                {newTask.linkedNotes.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-2">
                        {newTask.linkedNotes.map(note => (
                            <span key={note.id} className="text-xs flex items-center gap-1 bg-blue-500/10 text-blue-400 border border-blue-500/20 px-2 py-1 rounded">
                                <LinkIcon size={10} /> {note.title}
                                <button type="button" onClick={() => toggleNoteSelection(note)} className="hover:text-white"><X size={12}/></button>
                            </span>
                        ))}
                    </div>
                )}

                <button
                  type="button"
                  onClick={() => setIsNoteDropdownOpen(!isNoteDropdownOpen)}
                  className="w-full flex items-center justify-between bg-zinc-950 border border-zinc-800 rounded-lg p-3 text-zinc-300 outline-none focus:border-blue-500"
                >
                  <span className="flex items-center gap-2 text-sm">
                    <LinkIcon size={16} className="text-zinc-500"/>
                    Select notes to link...
                  </span>
                  <ChevronDown size={14} />
                </button>
                
                {isNoteDropdownOpen && (
                  <div className="absolute z-10 w-full mt-2 bg-zinc-900 border border-zinc-700 rounded-xl shadow-xl max-h-40 overflow-y-auto p-1">
                    {MOCK_NOTES.map(note => {
                      const isSelected = newTask.linkedNotes.some(n => n.id === note.id);
                      return (
                        <div 
                            key={note.id}
                            onClick={() => toggleNoteSelection(note)}
                            className={`p-2 rounded-lg cursor-pointer flex items-center justify-between gap-2 text-sm mb-1 ${isSelected ? 'bg-blue-600/20 text-blue-400' : 'hover:bg-zinc-800 text-zinc-300'}`}
                        >
                            <span className="flex items-center gap-2"><FileText size={14}/> {note.title}</span>
                            {isSelected && <CheckCircle2 size={14} />}
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>

              <div className="flex gap-3 justify-end mt-4 pt-4 border-t border-zinc-800">
                <button type="button" onClick={() => setIsFormOpen(false)} className="text-zinc-400 hover:text-white px-4 py-2">Cancel</button>
                <button type="submit" className="bg-white text-black hover:bg-zinc-200 px-6 py-2 rounded-lg font-bold">Save Task</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 space-y-4">
          <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-zinc-500">Syncing with headquarters...</p>
        </div>
      ) : (
        <div className="space-y-4">
          {sortedTasks.map((task, index) => (
            <div 
              key={task.id} 
              className={`
                group relative flex flex-col md:flex-row items-start md:items-center justify-between 
                p-6 rounded-2xl border transition-all duration-300
                ${task.status === "Done" 
                  ? "bg-zinc-950/50 border-zinc-900 opacity-50 grayscale" 
                  : "bg-zinc-900/60 backdrop-blur-sm border-zinc-800 hover:border-zinc-600 hover:bg-zinc-900"
                }
              `}
            >
              <div className="flex items-start gap-5">
                <button 
                  onClick={() => handleStatusChange(task.id, task.status === "Done" ? "To Do" : "Done")}
                  className={`mt-1 md:mt-0 p-1 rounded-full transition-all duration-300 ${
                    task.status === "Done" 
                    ? "text-green-500 bg-green-500/10" 
                    : "text-zinc-600 bg-zinc-950 border border-zinc-700 hover:border-blue-500 hover:text-blue-500"
                  }`}
                >
                  {task.status === "Done" ? <CheckCircle2 size={24} /> : <div className="w-6 h-6 rounded-full" />}
                </button>

                <div className="space-y-1">
                  <div className="flex items-center gap-3">
                    <h3 className={`font-semibold text-lg ${task.status === "Done" ? "line-through text-zinc-500" : "text-zinc-100"}`}>
                      {task.title}
                    </h3>
                  </div>
                  
                  <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-zinc-400">
                    <span className={`px-2.5 py-1 rounded-md border ${getPriorityStyle(task.priority)}`}>
                      {task.priority}
                    </span>
                    
                    <span className="flex items-center gap-1.5 bg-zinc-950/50 px-2.5 py-1 rounded-md border border-zinc-800">
                      <Calendar size={12} className="text-zinc-500"/> 
                      {task.dueDate}
                    </span>

                    {task.dueTime && (
                       <span className="flex items-center gap-1.5 bg-zinc-950/50 px-2.5 py-1 rounded-md border border-zinc-800">
                        <Clock size={12} /> {task.dueTime}
                      </span>
                    )}

                    {/* Loop through linked notes */}
                    {task.linkedNotes && task.linkedNotes.map((note) => (
                       <Link key={note.id} href={`/notes`} className="flex items-center gap-1.5 bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 px-2.5 py-1 rounded-md border border-blue-500/20 transition-colors">
                        <LinkIcon size={12} /> {note.title}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 mt-4 md:mt-0 w-full md:w-auto md:border-l border-zinc-800 md:pl-6">
                <button 
                  onClick={() => handleDelete(task.id)}
                  className="p-2 text-zinc-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all ml-auto md:ml-0"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}