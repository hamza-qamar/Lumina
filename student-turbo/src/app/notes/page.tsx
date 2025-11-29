"use client";

import { useState } from "react";
// 1. HERE IS THE NEW IMPORT FOR THE BACKEND
import { uploadFile } from "@/app/actions/upload"; 

import {
  Folder,
  FileText,
  Upload,
  Youtube,
  Mic,
  PenTool,
  Plus,
  X,
  FileUp,
  ArrowRight,
  Loader2,
} from "lucide-react";

export default function NotesPage() {
  const [activeTab, setActiveTab] = useState("all");
  const [inputMode, setInputMode] = useState<string | null>(null);
  
  // 2. NEW STATES FOR UPLOAD STATUS
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<string>(""); 

  // 3. THIS IS THE NEW BACKEND CONNECTION FUNCTION
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;

    const file = e.target.files[0];
    const formData = new FormData();
    formData.append("file", file);

    setIsAnalyzing(true);
    setUploadStatus("Uploading...");

    try {
      // Call the Server Action
      const result = await uploadFile(formData);
      
      if (result.success) {
        setUploadStatus("Success! File saved locally.");
        // Close modal after 1.5 seconds on success
        setTimeout(() => {
            setInputMode(null);
            setIsAnalyzing(false);
            setUploadStatus("");
        }, 1500);
      } else {
        setUploadStatus("Error uploading file.");
        setIsAnalyzing(false);
      }
    } catch (error) {
      console.error(error);
      setUploadStatus("Network error.");
      setIsAnalyzing(false);
    }
  };

  // Mock function for other inputs (YouTube/Audio)
  const handleAnalyzeMock = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
      setInputMode(null);
    }, 2000);
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto p-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white">My Notes</h1>
          <p className="text-slate-300 mt-1">
            Manage, transcribe, and organize your study materials.
          </p>
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition shadow-lg shadow-blue-500/30">
          <Plus size={18} /> New Folder
        </button>
      </div>

      {/* Dynamic Input Section */}
      <div className="transition-all duration-300 ease-in-out">
        {!inputMode ? (
          /* Selection Cards */
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <ActionButton
              icon={<Upload size={24} />}
              label="Upload File"
              sub="PDF, PPT, DOC"
              color="text-blue-400"
              bg="bg-blue-500/10"
              border="hover:border-blue-400/50"
              onClick={() => setInputMode("upload")}
            />
            <ActionButton
              icon={<Youtube size={24} />}
              label="YouTube Link"
              sub="Summarize Video"
              color="text-red-400"
              bg="bg-red-500/10"
              border="hover:border-red-400/50"
              onClick={() => setInputMode("youtube")}
            />
            <ActionButton
              icon={<Mic size={24} />}
              label="Record Audio"
              sub="Transcribe Lecture"
              color="text-purple-400"
              bg="bg-purple-500/10"
              border="hover:border-purple-400/50"
              onClick={() => setInputMode("audio")}
            />
            <ActionButton
              icon={<PenTool size={24} />}
              label="Write Note"
              sub="Start from Scratch"
              color="text-emerald-400"
              bg="bg-emerald-500/10"
              border="hover:border-emerald-400/50"
              onClick={() => setInputMode("write")}
            />
          </div>
        ) : (
          /* Active Input Forms */
          <div className="bg-slate-800/50 backdrop-blur-md rounded-xl shadow-lg shadow-blue-500/10 border border-blue-500/30 p-6 relative animate-in fade-in slide-in-from-top-4 duration-300">
            <button
              onClick={() => {
                  setInputMode(null);
                  setUploadStatus("");
                  setIsAnalyzing(false);
              }}
              className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 hover:bg-slate-700 rounded-full transition z-20"
            >
              <X size={20} />
            </button>

            {/* 4. UPDATED UPLOAD FORM UI */}
            {inputMode === "upload" && (
              <div className="text-center space-y-4 py-8">
                <div className="w-16 h-16 bg-blue-500/10 text-blue-400 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FileUp size={32} />
                </div>
                <h3 className="text-xl font-semibold text-white">
                  Upload Documents
                </h3>
                <p className="text-slate-300 max-w-sm mx-auto">
                  Drag and drop your PDF, PPTX, or DOCX files here.
                </p>

                {/* The Interactive Upload Area */}
                <div className="relative border-2 border-dashed border-slate-600 rounded-xl p-8 mt-6 hover:border-blue-400/50 hover:bg-blue-500/5 transition group">
                  
                  {/* Invisible Input covering the area */}
                  <input 
                    type="file" 
                    accept=".pdf,.doc,.docx,.ppt,.pptx"
                    onChange={handleFileUpload}
                    disabled={isAnalyzing}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                  />

                  <div className="flex flex-col items-center gap-2">
                    {isAnalyzing ? (
                         <Loader2 className="animate-spin text-blue-400" size={32} />
                    ) : (
                        <Upload
                        className="text-slate-400 group-hover:text-blue-400 transition"
                        size={32}
                        />
                    )}
                    <span className="text-sm font-medium text-slate-300">
                      {isAnalyzing ? "Uploading..." : "Click to browse or drag file here"}
                    </span>
                    <span className="text-xs text-slate-500">
                      {uploadStatus || "Max file size 25MB"}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* YOUTUBE FORM (Unchanged) */}
            {inputMode === "youtube" && (
              <div className="max-w-2xl mx-auto py-6 space-y-6">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-red-500/10 text-red-400 rounded-lg flex items-center justify-center">
                    <Youtube size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">
                      YouTube Summarizer
                    </h3>
                    <p className="text-slate-300 text-sm">
                      Paste a link and we'll extract the key concepts.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <input
                    type="text"
                    placeholder="https://www.youtube.com/watch?v=..."
                    className="flex-1 bg-slate-900 border border-slate-600 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-red-500/50 focus:border-transparent transition text-white placeholder-slate-500"
                  />
                  <button
                    onClick={handleAnalyzeMock}
                    disabled={isAnalyzing}
                    className="bg-red-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-red-700 transition flex items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed shadow-lg shadow-red-500/30"
                  >
                    {isAnalyzing ? (
                      <Loader2 className="animate-spin" size={20} />
                    ) : (
                      <SparkleIcon />
                    )}
                    {isAnalyzing ? "Analyzing..." : "Generate Notes"}
                  </button>
                </div>
              </div>
            )}

            {/* AUDIO FORM (Unchanged) */}
            {inputMode === "audio" && (
              <div className="text-center py-10">
                <div className="w-20 h-20 bg-purple-500/10 text-purple-400 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
                  <Mic size={40} />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">
                  Listening...
                </h3>
                <p className="text-slate-300 mb-8">
                  Speak clearly. The AI is transcribing your lecture in real-time.
                </p>
                <div className="flex justify-center gap-4">
                  <button className="px-6 py-2 rounded-full border border-slate-600 hover:bg-slate-700 font-medium text-slate-300 transition">
                    Pause
                  </button>
                  <button className="px-6 py-2 rounded-full bg-red-600 hover:bg-red-700 text-white font-medium flex items-center gap-2 shadow-lg shadow-red-500/30 transition">
                    <div className="w-2 h-2 bg-white rounded-full"></div> Stop &
                    Save
                  </button>
                </div>
              </div>
            )}
            
            {/* WRITE FORM (Placeholder) */}
             {inputMode === "write" && (
                <div className="text-center text-white py-10">
                    Editor Coming Soon...
                </div>
             )}

          </div>
        )}
      </div>

      {/* Notes List Section */}
      <div className="bg-slate-800/50 backdrop-blur-md rounded-xl shadow-lg shadow-blue-500/10 border border-blue-500/30 overflow-hidden">
        <div className="border-b border-slate-700/50 px-6 py-4 flex gap-6 overflow-x-auto">
          {["All", "Folders", "Recent"].map((tab) => (
            <button
              key={tab}
              className={`text-sm font-medium pb-4 -mb-4 border-b-2 transition-colors whitespace-nowrap ${
                activeTab === tab.toLowerCase()
                  ? "border-blue-500 text-blue-400"
                  : "border-transparent text-slate-400 hover:text-white"
              }`}
              onClick={() => setActiveTab(tab.toLowerCase())}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <FolderCard name="Physics - Mechanics" count="12 notes" />
          <FolderCard name="Calculus II" count="8 notes" />
          <FileCard
            title="Thermodynamics Lecture 3"
            type="PDF"
            date="2 mins ago"
          />
          <FileCard
            title="Organic Chemistry Intro"
            type="Youtube"
            date="1 hour ago"
          />
          <FileCard
            title="History Audio Recording"
            type="Audio"
            date="Yesterday"
          />
          <FileCard title="Macroecon Notes" type="Text" date="2 days ago" />
        </div>
      </div>
    </div>
  );
}

// --- Sub Components ---

function ActionButton({ icon, label, sub, color, bg, border, onClick }: any) {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-start gap-4 p-6 rounded-xl border border-blue-500/30 bg-slate-800/50 backdrop-blur-md shadow-lg shadow-blue-500/10 hover:shadow-blue-500/20 transition-all group ${border}`}
    >
      <div
        className={`p-3 rounded-lg ${bg} ${color} group-hover:scale-110 transition-transform`}
      >
        {icon}
      </div>
      <div className="text-left">
        <span className="block text-lg font-bold text-white">{label}</span>
        <span className="text-sm text-slate-300">{sub}</span>
      </div>
    </button>
  );
}

function FolderCard({ name, count }: any) {
  return (
    <div className="p-4 bg-slate-900/50 rounded-lg border border-slate-700/50 flex items-center justify-between hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-500/10 transition cursor-pointer group">
      <div className="flex items-center gap-3">
        <Folder
          className="text-blue-400 group-hover:text-blue-300 transition-colors"
          size={24}
        />
        <div>
          <h4 className="font-medium text-white">{name}</h4>
          <p className="text-xs text-slate-400">{count}</p>
        </div>
      </div>
      <ArrowRight
        size={16}
        className="text-slate-500 group-hover:text-blue-400 transition-colors opacity-0 group-hover:opacity-100"
      />
    </div>
  );
}

function FileCard({ title, type, date }: any) {
  const icon =
    type === "PDF" ? (
      <FileText className="text-blue-400" />
    ) : type === "Youtube" ? (
      <Youtube className="text-red-400" />
    ) : type === "Audio" ? (
      <Mic className="text-purple-400" />
    ) : (
      <PenTool className="text-emerald-400" />
    );

  return (
    <div className="p-4 bg-slate-900/50 rounded-lg border border-slate-700/50 flex items-start justify-between hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-500/10 transition cursor-pointer group">
      <div className="flex items-start gap-3">
        <div className="mt-1 p-1.5 bg-slate-800 rounded-md group-hover:bg-slate-700 transition-colors">
          {icon}
        </div>
        <div>
          <h4 className="font-medium text-white line-clamp-1 group-hover:text-blue-300 transition-colors">
            {title}
          </h4>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-[10px] font-bold uppercase tracking-wider bg-slate-800 px-1.5 py-0.5 rounded text-slate-400">
              {type}
            </span>
            <span className="text-xs text-slate-500">{date}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function SparkleIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}