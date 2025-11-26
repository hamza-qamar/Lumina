"use client";
import { Sparkles, Upload, FileText } from "lucide-react";

export default function QuizPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center space-y-2 mb-12">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
          AI Quiz Generator
        </h1>
        <p className="text-zinc-400">Turn your study materials into unlimited practice questions instantly.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Source: Select Note */}
        <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-2xl hover:border-blue-500 transition-colors cursor-pointer group">
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="p-4 bg-blue-500/10 rounded-full text-blue-400 group-hover:scale-110 transition-transform">
              <FileText size={32} />
            </div>
            <h3 className="text-xl font-bold">Select from Notes</h3>
            <p className="text-sm text-zinc-500">Choose from your existing notes library to generate specific questions.</p>
          </div>
        </div>

        {/* Source: Upload New */}
        <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-2xl hover:border-purple-500 transition-colors cursor-pointer group">
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="p-4 bg-purple-500/10 rounded-full text-purple-400 group-hover:scale-110 transition-transform">
              <Upload size={32} />
            </div>
            <h3 className="text-xl font-bold">Upload Material</h3>
            <p className="text-sm text-zinc-500">Upload a PDF, PPT, or Doc directly to start a quiz without saving notes.</p>
          </div>
        </div>

      </div>

      {/* Configuration */}
      <div className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-2xl mt-8">
        <h3 className="text-lg font-semibold mb-4">Quick Config</h3>
        <div className="flex gap-4 flex-wrap">
          <select className="bg-zinc-950 border border-zinc-700 text-zinc-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500">
            <option>Multiple Choice</option>
            <option>True/False</option>
            <option>Short Answer</option>
          </select>
          <select className="bg-zinc-950 border border-zinc-700 text-zinc-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500">
            <option>10 Questions</option>
            <option>20 Questions</option>
            <option>50 Questions</option>
          </select>
          <button className="ml-auto bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white px-8 py-2 rounded-lg font-medium flex items-center gap-2">
            <Sparkles size={18} /> Generate Quiz
          </button>
        </div>
      </div>
    </div>
  );
}