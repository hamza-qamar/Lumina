"use client";

import { useState, useRef, useMemo } from "react";
import { 
  Plus, FileText, Mic, Youtube, Upload, Sparkles, 
  MoreVertical, StopCircle, Folder, FolderPlus, 
  ChevronRight, Search, Hash, Layout, Settings2, Loader2, X 
} from "lucide-react";
import TipTapEditor from "@/components/TipTapEditor";

// --- Types ---
interface FolderType {
  id: string;
  name: string;
  color: string; // Tailwind color class (e.g., "bg-blue-500")
}

interface Note {
  id: string;
  title: string;
  content: string; // HTML string
  date: string;
  folderId: string;
}

// --- Mock Data ---
const INITIAL_FOLDERS: FolderType[] = [
  { id: "all", name: "All Notes", color: "bg-zinc-500" },
  { id: "f1", name: "Physics", color: "bg-blue-500" },
  { id: "f2", name: "History", color: "bg-orange-500" },
  { id: "f3", name: "Literature", color: "bg-purple-500" },
];

const INITIAL_NOTES: Note[] = [
  { id: "1", title: "Thermodynamics Intro", content: "<h2>The Laws of Heat</h2><p>Energy cannot be created or destroyed...</p>", date: "2 hours ago", folderId: "f1" },
  { id: "2", title: "Hamlet Character Study", content: "<h2>Hamlet's Madness</h2><p>Was it real or feigned?</p>", date: "Yesterday", folderId: "f3" },
];

export default function NotesPage() {
  // --- State ---
  const [folders, setFolders] = useState<FolderType[]>(INITIAL_FOLDERS);
  const [notes, setNotes] = useState<Note[]>(INITIAL_NOTES);
  const [activeFolderId, setActiveFolderId] = useState<string>("all");
  const [activeNoteId, setActiveNoteId] = useState<string | null>(null);
  
  // Interaction State
  const [isRecording, setIsRecording] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showUrlInput, setShowUrlInput] = useState(false);
  const [urlInput, setUrlInput] = useState("");
  const [isNewFolderInputOpen, setIsNewFolderInputOpen] = useState(false);
  const [newFolderName, setNewFolderName] = useState("");

  // Refs
  const recognitionRef = useRef<any>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // --- Derived State (Optimized) ---
  const filteredNotes = useMemo(() => {
    return notes.filter(note => {
      const matchesFolder = activeFolderId === "all" || note.folderId === activeFolderId;
      const matchesSearch = note.title.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesFolder && matchesSearch;
    });
  }, [notes, activeFolderId, searchQuery]);

  const activeNote = useMemo(() => 
    notes.find(n => n.id === activeNoteId), 
  [notes, activeNoteId]);

  // --- Actions ---

  const handleCreateFolder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFolderName.trim()) return;
    const newFolder: FolderType = {
      id: Date.now().toString(),
      name: newFolderName,
      color: "bg-green-500" // Default color
    };
    setFolders([...folders, newFolder]);
    setNewFolderName("");
    setIsNewFolderInputOpen(false);
  };

  const createNewNote = () => {
    const newNote: Note = {
      id: Date.now().toString(),
      title: "Untitled Note",
      content: "",
      date: "Just now",
      folderId: activeFolderId === "all" ? "f1" : activeFolderId
    };
    setNotes([newNote, ...notes]);
    setActiveNoteId(newNote.id);
  };

  const updateNoteContent = (content: string) => {
    if (!activeNoteId) return;
    setNotes(prev => prev.map(n => n.id === activeNoteId ? { ...n, content } : n));
  };

  const updateNoteTitle = (title: string) => {
    if (!activeNoteId) return;
    setNotes(prev => prev.map(n => n.id === activeNoteId ? { ...n, title } : n));
  };

  // --- AI & Upload Logic ---

  const generateFromAI = async (content: string, type: "summarize" | "youtube") => {
    if (!activeNoteId) createNewNote();
    setIsGenerating(true);
    
    // Simulate API delay
    setTimeout(() => {
      const mockContent = `
        <h2>AI Analysis: ${type === 'youtube' ? 'Video Summary' : 'Document Insight'}</h2>
        <p>Here is the breakdown of the content you provided...</p>
        <ul>
          <li><strong>Key Concept 1:</strong> Important detail extracted from the source.</li>
          <li><strong>Key Concept 2:</strong> Another crucial point.</li>
        </ul>
        <blockquote>"This is a highlighted quote from the material."</blockquote>
      `;
      
      if (activeNote) {
        updateNoteContent(activeNote.content + mockContent);
      } else {
        // If created new, we need to find it (simplified for demo)
        const id = notes[0]?.id; // Simplification
      }
      setIsGenerating(false);
      setShowUrlInput(false);
    }, 2000);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      generateFromAI(file.name, "summarize");
    }
  };

  const toggleRecording = () => {
    if (isRecording) {
      setIsRecording(false);
      // Stop logic would go here
    } else {
      setIsRecording(true);
      // Start logic would go here
    }
  };

  return (
    <div className="flex h-[calc(100vh-6rem)] gap-6 animate-in fade-in duration-500">
      
      {/* --- LEFT PANEL: Folders & List --- */}
      <div className="w-80 shrink-0 flex flex-col gap-4">
        
        {/* Header / Search */}
        <div className="relative group">
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
            <Search size={16} className="text-zinc-500 group-focus-within:text-blue-500 transition-colors" />
          </div>
          <input 
            type="text" 
            placeholder="Search notes..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-zinc-900/50 border border-zinc-800 rounded-xl pl-10 pr-4 py-3 text-sm text-zinc-300 outline-none focus:border-blue-500/50 focus:bg-zinc-900 transition-all shadow-inner"
          />
        </div>

        {/* Folders Section */}
        <div className="space-y-1">
          <div className="flex items-center justify-between px-2 text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2">
            <span>Library</span>
            <button 
              onClick={() => setIsNewFolderInputOpen(true)}
              className="hover:text-white hover:bg-zinc-800 p-1 rounded transition-colors"
            >
              <FolderPlus size={14} />
            </button>
          </div>

          {/* New Folder Input */}
          {isNewFolderInputOpen && (
            <form onSubmit={handleCreateFolder} className="flex gap-2 px-2 mb-2 animate-in slide-in-from-top-2">
              <input 
                autoFocus
                value={newFolderName}
                onChange={(e) => setNewFolderName(e.target.value)}
                placeholder="Name..."
                className="w-full bg-zinc-950 border border-zinc-700 rounded px-2 py-1 text-xs text-white outline-none"
              />
              <button type="submit" className="text-green-500 hover:text-green-400"><Plus size={14}/></button>
              <button type="button" onClick={() => setIsNewFolderInputOpen(false)} className="text-red-500 hover:text-red-400"><X size={14}/></button>
            </form>
          )}

          <div className="max-h-40 overflow-y-auto space-y-1 pr-1 custom-scrollbar">
            {folders.map(folder => (
              <button
                key={folder.id}
                onClick={() => setActiveFolderId(folder.id)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeFolderId === folder.id 
                  ? "bg-zinc-800 text-white shadow-[0_0_15px_rgba(0,0,0,0.3)] border border-zinc-700/50" 
                  : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200"
                }`}
              >
                {folder.id === "all" ? (
                  <Layout size={16} className={activeFolderId === "all" ? "text-blue-400" : "text-zinc-500"} />
                ) : (
                  <div className={`w-2 h-2 rounded-full ${folder.color} shadow-[0_0_8px_currentColor]`} />
                )}
                {folder.name}
                {activeFolderId === folder.id && <ChevronRight size={14} className="ml-auto text-zinc-600" />}
              </button>
            ))}
          </div>
        </div>

        {/* Notes List */}
        <div className="flex-1 overflow-y-auto pr-1 space-y-3 custom-scrollbar">
          <div className="flex justify-between items-center px-2">
             <span className="text-xs font-bold text-zinc-500 uppercase tracking-wider">
               {activeFolderId === 'all' ? 'Recent Notes' : folders.find(f => f.id === activeFolderId)?.name}
             </span>
             <span className="text-xs bg-zinc-800 text-zinc-400 px-2 py-0.5 rounded-full">{filteredNotes.length}</span>
          </div>

          <button 
            onClick={createNewNote}
            className="w-full py-3 border-2 border-dashed border-zinc-800 rounded-xl text-zinc-500 text-sm font-medium hover:border-blue-500/50 hover:text-blue-400 hover:bg-blue-500/5 transition-all flex items-center justify-center gap-2 group"
          >
            <Plus size={16} className="group-hover:scale-110 transition-transform"/> Create Note
          </button>

          {filteredNotes.map((note) => (
            <div 
              key={note.id}
              onClick={() => setActiveNoteId(note.id)}
              className={`p-4 rounded-xl cursor-pointer border transition-all duration-300 group relative overflow-hidden ${
                activeNoteId === note.id 
                  ? "bg-gradient-to-br from-zinc-800 to-zinc-900 border-zinc-600 shadow-[0_0_20px_rgba(59,130,246,0.15)]" 
                  : "bg-zinc-900/40 border-zinc-800/50 hover:bg-zinc-900 hover:border-zinc-700"
              }`}
            >
              {activeNoteId === note.id && (
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-500 shadow-[0_0_10px_#3b82f6]"></div>
              )}
              <h4 className={`font-semibold text-sm truncate pr-4 ${activeNoteId === note.id ? "text-white" : "text-zinc-300"}`}>{note.title}</h4>
              <div className="flex items-center gap-2 mt-3">
                 <span className={`text-[10px] px-1.5 py-0.5 rounded border border-white/5 ${folders.find(f => f.id === note.folderId)?.color.replace('bg-', 'text-')} bg-white/5`}>
                    {folders.find(f => f.id === note.folderId)?.name}
                 </span>
                 <span className="text-[10px] text-zinc-500">{note.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* --- MAIN EDITOR AREA --- */}
      <div className="flex-1 flex flex-col bg-zinc-950 border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl relative">
        
        {activeNote ? (
          <>
            {/* Top Bar: Title & AI Tools */}
            <div className="h-20 border-b border-zinc-800 bg-zinc-900/30 backdrop-blur-md flex items-center justify-between px-8 z-10">
              <div className="flex-1 mr-8">
                 <input 
                  value={activeNote.title}
                  onChange={(e) => updateNoteTitle(e.target.value)}
                  className="bg-transparent text-2xl font-bold text-white outline-none placeholder-zinc-700 w-full"
                  placeholder="Untitled Note..."
                />
                <div className="flex items-center gap-2 mt-1 text-xs text-zinc-500">
                  <Hash size={12} />
                  <span>{folders.find(f => f.id === activeNote.folderId)?.name}</span>
                  <span className="w-1 h-1 rounded-full bg-zinc-700"></span>
                  <span>Last edited {activeNote.date}</span>
                </div>
              </div>

              {/* Action Toolbar */}
              <div className="flex items-center gap-2">
                 {/* Upload Button */}
                 <div className="relative group">
                    <input type="file" ref={fileInputRef} className="hidden" onChange={handleFileUpload} />
                    <button 
                      onClick={() => fileInputRef.current?.click()}
                      className="flex items-center gap-2 bg-gradient-to-r from-blue-600/10 to-purple-600/10 border border-blue-500/20 text-blue-400 px-4 py-2 rounded-xl hover:bg-blue-600 hover:text-white transition-all hover:shadow-[0_0_20px_rgba(37,99,235,0.4)]"
                    >
                      <Upload size={16} />
                      <span className="text-sm font-medium">Add Doc</span>
                    </button>
                    {/* Tooltip */}
                    <div className="absolute top-full mt-2 right-0 w-48 bg-zinc-900 text-xs text-zinc-400 p-2 rounded-lg border border-zinc-800 shadow-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
                      Upload PDF/PPT to generate notes
                    </div>
                 </div>
                 
                 <button onClick={() => setShowUrlInput(!showUrlInput)} className="p-2.5 rounded-xl hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors">
                    <Youtube size={20} />
                 </button>
                 
                 <button 
                  onClick={toggleRecording} 
                  className={`p-2.5 rounded-xl transition-all ${isRecording ? 'bg-red-500/10 text-red-500 shadow-[0_0_15px_rgba(239,68,68,0.4)] animate-pulse' : 'hover:bg-zinc-800 text-zinc-400 hover:text-white'}`}
                >
                    {isRecording ? <StopCircle size={20} /> : <Mic size={20} />}
                 </button>

                 <div className="w-px h-6 bg-zinc-800 mx-2"></div>
                 <button className="p-2.5 rounded-xl hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors"><Settings2 size={20} /></button>
              </div>
            </div>

            {/* AI Generation Loader */}
            {isGenerating && (
               <div className="absolute top-20 left-0 right-0 h-1 bg-zinc-800 overflow-hidden">
                 <div className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-blue-500 w-1/3 animate-[slide_1.5s_ease-in-out_infinite]"></div>
               </div>
            )}

            {/* URL Input Dropdown */}
            {showUrlInput && (
              <div className="bg-zinc-900 border-b border-zinc-800 p-4 flex gap-3 animate-in slide-in-from-top-2">
                 <div className="flex-1 bg-zinc-950 border border-zinc-800 rounded-xl flex items-center px-3 focus-within:border-blue-500 transition-colors">
                    <Youtube size={16} className="text-zinc-500" />
                    <input 
                      value={urlInput}
                      onChange={(e) => setUrlInput(e.target.value)}
                      className="flex-1 bg-transparent p-2 text-sm text-white outline-none"
                      placeholder="Paste YouTube link to extract notes..."
                    />
                 </div>
                 <button onClick={() => generateFromAI(urlInput, "youtube")} className="bg-white text-black px-4 py-2 rounded-xl text-sm font-bold hover:bg-zinc-200 transition-colors">
                   Generate
                 </button>
              </div>
            )}

            {/* Editor Container */}
            <div className="flex-1 overflow-y-auto p-8 lg:p-12" onClick={() => {}}>
               <TipTapEditor 
                 content={activeNote.content} 
                 onChange={updateNoteContent} 
               />
               
               {/* Bottom spacing */}
               <div className="h-20"></div> 
            </div>

          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-zinc-500">
             <div className="w-16 h-16 bg-zinc-900 rounded-2xl flex items-center justify-center mb-4 border border-zinc-800 shadow-2xl">
                <FileText size={32} className="text-zinc-600" />
             </div>
             <h3 className="text-lg font-medium text-zinc-300">No note selected</h3>
             <p className="text-sm mt-1">Select a note from the library or create a new one.</p>
             <button onClick={createNewNote} className="mt-6 bg-blue-600 hover:bg-blue-500 text-white px-6 py-2 rounded-xl font-medium transition-colors">
                Create First Note
             </button>
          </div>
        )}
        
      </div>

      <style jsx global>{`
        @keyframes slide {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(300%); }
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #3f3f46;
          border-radius: 4px;
        }
      `}</style>
    </div>
  );
}