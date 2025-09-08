import React from "react";
import { StickyNote, Plus } from "lucide-react";
import { Link } from "react-router";

export default function NotesNotFound() {
  return (
    <div className="flex items-center justify-center py-16 px-4 sm:px-6 lg:px-8">
      <div className="relative w-full max-w-md text-center">
        {/* Card container */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-xl p-10 sm:p-12">
          {/* Icon */}
          <div className="mx-auto mb-6 w-20 h-20 flex items-center justify-center rounded-full bg-indigo-50 dark:bg-indigo-900/30 shadow-inner">
            <StickyNote className="w-10 h-10 text-indigo-500" />
          </div>

          {/* Heading */}
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100 mb-3">
            No notes found
          </h2>

          {/* Description */}
          <p className="text-slate-600 dark:text-slate-400 mb-8">
            Looks like your notebook is empty. Start capturing your ideas, thoughts, and tasks.
          </p>

          {/* Button */}

            <Link to ="/create"
            className="inline-flex items-center gap-2 rounded-xl px-6 py-3 bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-medium shadow-lg hover:scale-[1.02] transform transition focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            <Plus className="w-5 h-5" />
            Create your first note
          </Link>
        </div>
      </div>
    </div>
  );
}