import React, { useState } from 'react';
import { FileQuestion, Search, Filter, Flame } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { subjects } from '../data/subjects';

export const PYQPage: React.FC = () => {
  const { theme } = useApp();
  const isDark = theme === 'dark';
  const [subjectFilter, setSubjectFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState<'all' | 'mid' | 'end'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [yearFilter, setYearFilter] = useState('all');

  const allPyqs = subjects.flatMap(s => s.pyqs.map(q => ({ ...q, subjectName: s.shortName, subjectColor: s.color, subjectGradient: s.bgGradient, subjectId: s.id })));
  const years = [...new Set(allPyqs.map(q => q.year))].sort().reverse();

  const filtered = allPyqs.filter(q => {
    if (subjectFilter !== 'all' && q.subjectId !== subjectFilter) return false;
    if (typeFilter !== 'all' && q.type !== typeFilter) return false;
    if (yearFilter !== 'all' && q.year !== yearFilter) return false;
    if (searchQuery && !q.question.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const highFreq = allPyqs.filter(q => q.frequency >= 4).sort((a, b) => b.frequency - a.frequency);

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className={`rounded-2xl p-5 bg-gradient-to-br from-yellow-600 to-amber-500 shadow-lg shadow-amber-500/20`}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
            <FileQuestion size={22} className="text-white" />
          </div>
          <div>
            <h2 className="text-white font-bold text-xl">PYQ Question Bank</h2>
            <p className="text-white/70 text-sm">RGPV 2nd Semester Previous Year Questions</p>
          </div>
        </div>
        <div className="flex items-center gap-4 mt-4">
          <div className="text-center">
            <p className="text-white font-bold text-2xl">{allPyqs.length}</p>
            <p className="text-white/70 text-xs">Total Questions</p>
          </div>
          <div className="text-center">
            <p className="text-white font-bold text-2xl">{highFreq.length}</p>
            <p className="text-white/70 text-xs">High Frequency</p>
          </div>
          <div className="text-center">
            <p className="text-white font-bold text-2xl">{years.length}</p>
            <p className="text-white/70 text-xs">Years Covered</p>
          </div>
        </div>
      </div>

      {/* High Frequency Questions */}
      <div className={`rounded-2xl p-5 ${isDark ? 'bg-red-500/10 border border-red-500/20' : 'bg-red-50 border border-red-200'}`}>
        <div className="flex items-center gap-2 mb-3">
          <Flame size={18} className="text-red-400" />
          <p className={`font-semibold text-sm ${isDark ? 'text-red-300' : 'text-red-700'}`}>Most Frequently Repeated (4+ times)</p>
        </div>
        <div className="space-y-2">
          {highFreq.slice(0, 5).map((q, i) => (
            <div key={i} className="flex items-start gap-3">
              <span className={`text-xs px-2 py-0.5 rounded-full font-bold flex-shrink-0 mt-0.5 ${isDark ? 'bg-white/10 text-gray-300' : 'bg-white text-gray-600 shadow-sm'}`}>
                {q.subjectName}
              </span>
              <p className={`text-xs flex-1 ${isDark ? 'text-red-300/80' : 'text-red-700'}`}>{q.question}</p>
              <span className="flex-shrink-0 text-xs">{'🔥'.repeat(q.frequency)}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Filters */}
      <div className={`rounded-2xl p-4 ${isDark ? 'bg-white/5 border border-white/10' : 'bg-white border border-gray-200 shadow-sm'}`}>
        <div className="flex items-center gap-2 mb-3">
          <Filter size={16} className={isDark ? 'text-gray-400' : 'text-gray-500'} />
          <p className={`font-semibold text-sm ${isDark ? 'text-white' : 'text-gray-800'}`}>Filters</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className={`flex items-center gap-2 px-3 py-2 rounded-xl ${isDark ? 'bg-white/10' : 'bg-gray-100'}`}>
            <Search size={14} className={isDark ? 'text-gray-400' : 'text-gray-500'} />
            <input
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search..."
              className={`flex-1 bg-transparent text-sm outline-none ${isDark ? 'text-white placeholder-gray-500' : 'text-gray-800 placeholder-gray-400'}`}
            />
          </div>
          <select
            value={subjectFilter}
            onChange={e => setSubjectFilter(e.target.value)}
            className={`px-3 py-2 rounded-xl text-sm outline-none ${isDark ? 'bg-white/10 text-white' : 'bg-gray-100 text-gray-800'}`}
          >
            <option value="all">All Subjects</option>
            {subjects.map(s => <option key={s.id} value={s.id}>{s.shortName}</option>)}
          </select>
          <select
            value={typeFilter}
            onChange={e => setTypeFilter(e.target.value as 'all' | 'mid' | 'end')}
            className={`px-3 py-2 rounded-xl text-sm outline-none ${isDark ? 'bg-white/10 text-white' : 'bg-gray-100 text-gray-800'}`}
          >
            <option value="all">All Types</option>
            <option value="mid">Mid-Sem</option>
            <option value="end">End-Sem</option>
          </select>
          <select
            value={yearFilter}
            onChange={e => setYearFilter(e.target.value)}
            className={`px-3 py-2 rounded-xl text-sm outline-none ${isDark ? 'bg-white/10 text-white' : 'bg-gray-100 text-gray-800'}`}
          >
            <option value="all">All Years</option>
            {years.map(y => <option key={y} value={y}>{y}</option>)}
          </select>
        </div>
      </div>

      {/* Questions list */}
      <div className="space-y-3">
        <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{filtered.length} questions found</p>
        {filtered.map((q, i) => (
          <div key={i} className={`rounded-2xl p-4 ${isDark ? 'bg-white/5 border border-white/10' : 'bg-white border border-gray-200 shadow-sm'}`}>
            <div className="flex items-start gap-3 mb-2 flex-wrap">
              <span className={`text-xs px-2 py-1 rounded-lg font-medium bg-gradient-to-r ${q.subjectGradient} text-white`}>{q.subjectName}</span>
              <span className={`text-xs px-2 py-0.5 rounded-full ${isDark ? 'bg-white/10 text-gray-300' : 'bg-gray-100 text-gray-600'}`}>{q.year}</span>
              <span className={`text-xs px-2 py-0.5 rounded-full ${q.type === 'mid' ? 'bg-amber-500/20 text-amber-400' : 'bg-blue-500/20 text-blue-400'}`}>
                {q.type === 'mid' ? 'Mid-Sem' : 'End-Sem'}
              </span>
              <span className={`text-xs px-2 py-0.5 rounded-full ${isDark ? 'bg-white/5 text-gray-500' : 'bg-gray-50 text-gray-500'}`}>{q.unit}</span>
              <span className="ml-auto text-xs flex-shrink-0">{'🔥'.repeat(Math.min(q.frequency, 5))}</span>
            </div>
            <p className={`text-sm ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>{q.question}</p>
            <div className="flex items-center gap-4 mt-2">
              <span className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>{q.marks} marks</span>
              <span className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>Repeated {q.frequency}x</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
