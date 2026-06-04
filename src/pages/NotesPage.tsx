import React, { useState } from 'react';
import { BookOpen, Search, Bookmark, BookmarkCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { subjects } from '../data/subjects';

export const NotesPage: React.FC = () => {
  const { theme, bookmarks, addBookmark, removeBookmark, isBookmarked } = useApp();
  const isDark = theme === 'dark';
  const [subjectFilter, setSubjectFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const allNotes = subjects.flatMap(s => s.notes.map(n => ({ ...n, subjectId: s.id, subjectName: s.shortName, subjectColor: s.color, subjectGradient: s.bgGradient })));
  const allTips = subjects.flatMap(s => s.studyTips.map(t => ({ tip: t, subjectName: s.shortName, subjectColor: s.color, subjectGradient: s.bgGradient })));

  const filtered = allNotes.filter(n => {
    if (subjectFilter !== 'all' && n.subjectId !== subjectFilter) return false;
    if (searchQuery && !n.title.toLowerCase().includes(searchQuery.toLowerCase()) && !n.content.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="rounded-2xl p-5 bg-gradient-to-br from-pink-600 to-rose-500 shadow-lg shadow-pink-500/20">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
            <BookOpen size={22} className="text-white" />
          </div>
          <div>
            <h2 className="text-white font-bold text-xl">Study Notes</h2>
            <p className="text-white/70 text-sm">Curated notes for all 4 subjects</p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className={`flex items-center gap-2 px-3 py-2.5 rounded-xl flex-1 ${isDark ? 'bg-white/10' : 'bg-white border border-gray-200'}`}>
          <Search size={16} className={isDark ? 'text-gray-400' : 'text-gray-500'} />
          <input
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search notes..."
            className={`flex-1 bg-transparent text-sm outline-none ${isDark ? 'text-white placeholder-gray-500' : 'text-gray-800 placeholder-gray-400'}`}
          />
        </div>
        <select
          value={subjectFilter}
          onChange={e => setSubjectFilter(e.target.value)}
          className={`px-3 py-2.5 rounded-xl text-sm outline-none ${isDark ? 'bg-white/10 text-white' : 'bg-white border border-gray-200 text-gray-800'}`}
        >
          <option value="all">All Subjects</option>
          {subjects.map(s => <option key={s.id} value={s.id}>{s.shortName}</option>)}
        </select>
      </div>

      {/* Bookmarked notes */}
      {bookmarks.length > 0 && (
        <div className={`rounded-2xl p-5 ${isDark ? 'bg-yellow-500/10 border border-yellow-500/20' : 'bg-yellow-50 border border-yellow-200'}`}>
          <div className="flex items-center gap-2 mb-3">
            <BookmarkCheck size={18} className="text-yellow-400" />
            <p className={`font-semibold text-sm ${isDark ? 'text-yellow-300' : 'text-yellow-700'}`}>Bookmarked Topics ({bookmarks.length})</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {bookmarks.map(bm => (
              <div key={bm.id} className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs ${isDark ? 'bg-white/10 text-gray-300' : 'bg-white text-gray-700 shadow-sm'}`}>
                <span>{bm.topic}</span>
                <button onClick={() => removeBookmark(bm.id)} className="text-gray-400 hover:text-red-400 transition-colors">×</button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Notes */}
      <div className="space-y-4">
        {filtered.map((note, i) => (
          <div key={i} className={`rounded-2xl overflow-hidden ${isDark ? 'bg-white/5 border border-white/10' : 'bg-white border border-gray-200 shadow-sm'}`}>
            <div className={`px-5 py-3 border-b flex items-center gap-3 ${isDark ? 'border-white/10' : 'border-gray-100'}`}>
              <div className={`w-7 h-7 rounded-lg bg-gradient-to-br ${note.subjectGradient} flex items-center justify-center`}>
                <BookOpen size={14} className="text-white" />
              </div>
              <div className="flex-1">
                <p className={`font-semibold text-sm ${isDark ? 'text-white' : 'text-gray-800'}`}>{note.title}</p>
                <p className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>{note.subjectName} • {note.unit}</p>
              </div>
            </div>
            <div className="px-5 py-4">
              <pre className={`text-sm whitespace-pre-wrap font-sans leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                {note.content}
              </pre>
            </div>
          </div>
        ))}
      </div>

      {/* Study tips */}
      <div>
        <h3 className={`font-semibold mb-3 ${isDark ? 'text-white' : 'text-gray-800'}`}>Study Tips from All Subjects</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {allTips.map((tip, i) => (
            <div key={i} className={`flex items-start gap-3 p-3 rounded-xl ${isDark ? 'bg-white/5 border border-white/10' : 'bg-white border border-gray-200 shadow-sm'}`}>
              <div className={`w-6 h-6 rounded-lg bg-gradient-to-br ${tip.subjectGradient} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                <span className="text-white text-xs font-bold">★</span>
              </div>
              <div>
                <p className={`text-xs font-medium mb-0.5 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{tip.subjectName}</p>
                <p className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>{tip.tip}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
