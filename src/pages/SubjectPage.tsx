import React, { useState } from 'react';
import {
  BookOpen, Video, FileQuestion, Star, Bookmark, BookmarkCheck,
  CheckCircle2, Circle, ChevronDown, ChevronUp, Play, Search,
  Target, Award, Lightbulb, List, FileText, AlertCircle, Repeat
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Subject, getLevel } from '../data/subjects';
import { ProgressBar, ProgressRing } from '../components/ProgressRing';

type TabId = 'syllabus' | 'notes' | 'formulas' | 'pyq' | 'videos' | 'checklist';

interface Props {
  subject: Subject;
}

export const SubjectPage: React.FC<Props> = ({ subject }) => {
  const { theme, progress, toggleTopicComplete, getSubjectProgress, bookmarks, addBookmark, removeBookmark, isBookmarked } = useApp();
  const isDark = theme === 'dark';

  const [activeTab, setActiveTab] = useState<TabId>('syllabus');
  const [expandedUnit, setExpandedUnit] = useState<string | null>(subject.units[0]?.id || null);
  const [pyqFilter, setPyqFilter] = useState<'all' | 'mid' | 'end'>('all');
  const [videoSearch, setVideoSearch] = useState('');
  const [checklist, setChecklist] = useState<Record<string, boolean>>(() => {
    const saved = localStorage.getItem(`checklist-${subject.id}`);
    return saved ? JSON.parse(saved) : {};
  });

  const subjectProgress = getSubjectProgress(subject.id);
  const level = getLevel(subjectProgress);

  const toggleChecklist = (key: string) => {
    setChecklist(prev => {
      const updated = { ...prev, [key]: !prev[key] };
      localStorage.setItem(`checklist-${subject.id}`, JSON.stringify(updated));
      return updated;
    });
  };

  const tabs: { id: TabId; label: string; icon: React.ReactNode }[] = [
    { id: 'syllabus', label: 'Syllabus', icon: <List size={16} /> },
    { id: 'notes', label: 'Notes', icon: <FileText size={16} /> },
    { id: 'formulas', label: 'Formulas', icon: <Target size={16} /> },
    { id: 'pyq', label: 'PYQ', icon: <FileQuestion size={16} /> },
    { id: 'videos', label: 'Videos', icon: <Video size={16} /> },
    { id: 'checklist', label: 'Checklist', icon: <CheckCircle2 size={16} /> },
  ];

  const filteredPyqs = subject.pyqs.filter(q => pyqFilter === 'all' || q.type === pyqFilter);

  return (
    <div className="space-y-5">
      {/* Subject header */}
      <div className={`relative overflow-hidden rounded-2xl p-6 bg-gradient-to-br ${subject.bgGradient}`} style={{ boxShadow: `0 8px 32px ${subject.color}30` }}>
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_80%_20%,white,transparent)]" />
        <div className="relative flex items-start justify-between gap-4">
          <div>
            <p className="text-white/70 text-sm font-medium">{subject.code}</p>
            <h2 className="text-white text-xl sm:text-2xl font-bold mt-1">{subject.name}</h2>
            <p className="text-white/70 text-sm mt-2 max-w-md">{subject.description}</p>
            <div className="flex items-center gap-3 mt-4">
              <span className="text-white/90 text-sm font-medium">{level.badge} {level.name}</span>
              <div className="w-32">
                <ProgressBar progress={subjectProgress} color="rgba(255,255,255,0.8)" height="h-1.5" />
              </div>
              <span className="text-white font-bold">{subjectProgress}%</span>
            </div>
          </div>
          <ProgressRing progress={subjectProgress} size="lg" color="rgba(255,255,255,0.9)" />
        </div>
      </div>

      {/* Tabs */}
      <div className={`flex gap-1 p-1 rounded-xl overflow-x-auto scrollbar-none ${isDark ? 'bg-white/5' : 'bg-gray-100'}`}>
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`
              flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all duration-200 flex-shrink-0
              ${activeTab === tab.id
                ? `bg-gradient-to-br ${subject.bgGradient} text-white shadow-lg`
                : isDark ? 'text-gray-400 hover:text-white hover:bg-white/10' : 'text-gray-500 hover:bg-white hover:text-gray-700'
              }
            `}
          >
            {tab.icon}
            <span className="hidden sm:inline">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Syllabus Tab */}
      {activeTab === 'syllabus' && (
        <div className="space-y-3">
          <div className={`flex items-center gap-2 p-3 rounded-xl ${isDark ? 'bg-amber-500/10 border border-amber-500/20' : 'bg-amber-50 border border-amber-200'}`}>
            <AlertCircle size={16} className="text-amber-400 flex-shrink-0" />
            <p className={`text-xs ${isDark ? 'text-amber-300' : 'text-amber-600'}`}>
              Track your progress by checking off completed topics!
            </p>
          </div>

          {subject.units.map(unit => {
            const unitProgress = progress[subject.id]?.[unit.id] || [];
            const completedCount = unitProgress.filter(Boolean).length;
            const totalCount = unit.topics.length;
            const unitPct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
            const isExpanded = expandedUnit === unit.id;

            return (
              <div key={unit.id} className={`rounded-2xl overflow-hidden ${isDark ? 'bg-white/5 border border-white/10' : 'bg-white border border-gray-200 shadow-sm'}`}>
                <button
                  onClick={() => setExpandedUnit(isExpanded ? null : unit.id)}
                  className={`w-full flex items-center gap-4 p-4 text-left transition-colors ${isDark ? 'hover:bg-white/5' : 'hover:bg-gray-50'}`}
                >
                  <div className="flex-1 min-w-0">
                    <p className={`font-semibold text-sm ${isDark ? 'text-white' : 'text-gray-800'}`}>{unit.title}</p>
                    <div className="flex items-center gap-3 mt-2">
                      <div className="flex-1 max-w-32">
                        <ProgressBar progress={unitPct} color={subject.color} height="h-1" />
                      </div>
                      <span className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{completedCount}/{totalCount}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold" style={{ color: subject.color }}>{unitPct}%</span>
                    {isExpanded ? <ChevronUp size={16} className={isDark ? 'text-gray-400' : 'text-gray-500'} /> : <ChevronDown size={16} className={isDark ? 'text-gray-400' : 'text-gray-500'} />}
                  </div>
                </button>

                {isExpanded && (
                  <div className={`px-4 pb-4 border-t ${isDark ? 'border-white/10' : 'border-gray-100'}`}>
                    <div className="pt-3 space-y-2">
                      {unit.topics.map((topic, idx) => {
                        const isDone = progress[subject.id]?.[unit.id]?.[idx] || false;
                        const bmKey = `${subject.id}-${topic}`;
                        const bookmarked = isBookmarked(subject.id, topic);

                        return (
                          <div key={idx} className={`flex items-center gap-3 p-2.5 rounded-xl group transition-colors ${isDark ? 'hover:bg-white/5' : 'hover:bg-gray-50'}`}>
                            <button
                              onClick={() => toggleTopicComplete(subject.id, unit.id, idx)}
                              className={`flex-shrink-0 transition-all ${isDone ? 'text-emerald-400 scale-110' : isDark ? 'text-gray-600 hover:text-gray-400' : 'text-gray-300 hover:text-gray-500'}`}
                            >
                              {isDone ? <CheckCircle2 size={18} /> : <Circle size={18} />}
                            </button>
                            <span className={`flex-1 text-sm ${isDone ? isDark ? 'line-through text-gray-500' : 'line-through text-gray-400' : isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                              {topic}
                            </span>
                            <button
                              onClick={() => bookmarked
                                ? removeBookmark(bookmarks.find(b => b.subject === subject.id && b.topic === topic)?.id || '')
                                : addBookmark({ subject: subject.id, topic, unit: unit.title })
                              }
                              className={`opacity-0 group-hover:opacity-100 flex-shrink-0 transition-all ${bookmarked ? 'text-yellow-400 opacity-100' : isDark ? 'text-gray-600 hover:text-yellow-400' : 'text-gray-300 hover:text-yellow-500'}`}
                            >
                              {bookmarked ? <BookmarkCheck size={16} /> : <Bookmark size={16} />}
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Notes Tab */}
      {activeTab === 'notes' && (
        <div className="space-y-4">
          {subject.notes.map((note, i) => (
            <div key={i} className={`rounded-2xl overflow-hidden ${isDark ? 'bg-white/5 border border-white/10' : 'bg-white border border-gray-200 shadow-sm'}`}>
              <div className={`px-5 py-3 border-b ${isDark ? 'border-white/10' : 'border-gray-100'} flex items-center justify-between`}>
                <div>
                  <p className={`font-semibold text-sm ${isDark ? 'text-white' : 'text-gray-800'}`}>{note.title}</p>
                  <p className={`text-xs mt-0.5 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>{note.unit}</p>
                </div>
                <BookOpen size={16} className={isDark ? 'text-gray-500' : 'text-gray-400'} />
              </div>
              <div className="px-5 py-4">
                <pre className={`text-sm whitespace-pre-wrap font-sans leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  {note.content}
                </pre>
              </div>
            </div>
          ))}
          <div className={`rounded-2xl p-5 ${isDark ? 'bg-white/5 border border-white/10' : 'bg-white border border-gray-200 shadow-sm'}`}>
            <div className="flex items-center gap-2 mb-3">
              <Lightbulb size={16} className="text-yellow-400" />
              <p className={`font-semibold text-sm ${isDark ? 'text-white' : 'text-gray-800'}`}>Study Tips</p>
            </div>
            {subject.studyTips.map((tip, i) => (
              <div key={i} className="flex items-start gap-2 py-1.5">
                <Star size={12} className="text-yellow-400 mt-1 flex-shrink-0" />
                <p className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>{tip}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Formulas Tab */}
      {activeTab === 'formulas' && (
        <div className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {subject.formulas.map((formula, i) => (
              <div key={i} className={`rounded-2xl p-4 ${isDark ? 'bg-white/5 border border-white/10' : 'bg-white border border-gray-200 shadow-sm'}`}>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <p className={`font-semibold text-sm ${isDark ? 'text-white' : 'text-gray-800'}`}>{formula.name}</p>
                  <span className={`text-xs px-2 py-0.5 rounded-full flex-shrink-0 ${isDark ? 'bg-white/10 text-gray-400' : 'bg-gray-100 text-gray-500'}`}>
                    {formula.unit}
                  </span>
                </div>
                <div className={`px-3 py-2 rounded-xl text-center font-mono text-sm mb-2 ${isDark ? 'bg-white/10 text-blue-300' : 'bg-blue-50 text-blue-700'}`}>
                  {formula.formula}
                </div>
                <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{formula.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* PYQ Tab */}
      {activeTab === 'pyq' && (
        <div className="space-y-4">
          <div className="flex gap-2">
            {(['all', 'mid', 'end'] as const).map(f => (
              <button
                key={f}
                onClick={() => setPyqFilter(f)}
                className={`px-4 py-2 rounded-xl text-sm font-medium capitalize transition-all ${pyqFilter === f ? `bg-gradient-to-r ${subject.bgGradient} text-white` : isDark ? 'bg-white/10 text-gray-400 hover:bg-white/20' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
              >
                {f === 'all' ? 'All' : f === 'mid' ? 'Mid-Sem' : 'End-Sem'}
              </button>
            ))}
          </div>

          {/* Important sections */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className={`rounded-2xl p-4 ${isDark ? 'bg-amber-500/10 border border-amber-500/20' : 'bg-amber-50 border border-amber-200'}`}>
              <div className="flex items-center gap-2 mb-3">
                <Target size={16} className="text-amber-400" />
                <p className={`font-semibold text-sm ${isDark ? 'text-amber-300' : 'text-amber-700'}`}>Mid-Sem Important</p>
              </div>
              {subject.midSemImportant.slice(0, 4).map((q, i) => (
                <p key={i} className={`text-xs py-1 flex items-start gap-1.5 ${isDark ? 'text-amber-300/80' : 'text-amber-700'}`}>
                  <span className="font-bold flex-shrink-0">{i + 1}.</span> {q}
                </p>
              ))}
            </div>
            <div className={`rounded-2xl p-4 ${isDark ? 'bg-blue-500/10 border border-blue-500/20' : 'bg-blue-50 border border-blue-200'}`}>
              <div className="flex items-center gap-2 mb-3">
                <Award size={16} className="text-blue-400" />
                <p className={`font-semibold text-sm ${isDark ? 'text-blue-300' : 'text-blue-700'}`}>End-Sem Important</p>
              </div>
              {subject.endSemImportant.slice(0, 4).map((q, i) => (
                <p key={i} className={`text-xs py-1 flex items-start gap-1.5 ${isDark ? 'text-blue-300/80' : 'text-blue-700'}`}>
                  <span className="font-bold flex-shrink-0">{i + 1}.</span> {q}
                </p>
              ))}
            </div>
          </div>

          <div className={`rounded-2xl p-4 ${isDark ? 'bg-emerald-500/10 border border-emerald-500/20' : 'bg-emerald-50 border border-emerald-200'}`}>
            <div className="flex items-center gap-2 mb-3">
              <Repeat size={16} className="text-emerald-400" />
              <p className={`font-semibold text-sm ${isDark ? 'text-emerald-300' : 'text-emerald-700'}`}>Frequently Repeated</p>
            </div>
            <div className="space-y-1">
              {subject.frequentlyRepeated.map((q, i) => (
                <p key={i} className={`text-xs py-0.5 flex items-start gap-1.5 ${isDark ? 'text-emerald-300/80' : 'text-emerald-700'}`}>
                  <span>🔥</span> {q}
                </p>
              ))}
            </div>
          </div>

          {/* PYQ list */}
          <div className="space-y-3">
            <h4 className={`font-semibold text-sm ${isDark ? 'text-white' : 'text-gray-800'}`}>Previous Year Questions</h4>
            {filteredPyqs.map((pyq, i) => (
              <div key={i} className={`rounded-2xl p-4 ${isDark ? 'bg-white/5 border border-white/10' : 'bg-white border border-gray-200 shadow-sm'}`}>
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${isDark ? 'bg-white/10 text-gray-300' : 'bg-gray-100 text-gray-600'}`}>
                      {pyq.year}
                    </span>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${pyq.type === 'mid' ? 'bg-amber-500/20 text-amber-400' : 'bg-blue-500/20 text-blue-400'}`}>
                      {pyq.type === 'mid' ? 'Mid-Sem' : 'End-Sem'}
                    </span>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${isDark ? 'bg-white/5 text-gray-400' : 'bg-gray-50 text-gray-500'}`}>
                      {pyq.unit}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 flex-shrink-0">
                    {'🔥'.repeat(Math.min(pyq.frequency, 5))}
                  </div>
                </div>
                <p className={`text-sm ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>{pyq.question}</p>
                <div className="flex items-center justify-between mt-2">
                  <span className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>Marks: {pyq.marks}</span>
                  <span className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>Frequency: {pyq.frequency}/5 years</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Videos Tab */}
      {activeTab === 'videos' && (
        <div className="space-y-4">
          <div className={`flex items-center gap-2 px-3 py-2.5 rounded-xl ${isDark ? 'bg-white/10' : 'bg-gray-100'}`}>
            <Search size={16} className={isDark ? 'text-gray-400' : 'text-gray-500'} />
            <input
              value={videoSearch}
              onChange={e => setVideoSearch(e.target.value)}
              placeholder="Search units..."
              className={`flex-1 bg-transparent text-sm outline-none ${isDark ? 'text-white placeholder-gray-500' : 'text-gray-800 placeholder-gray-400'}`}
            />
          </div>

          {subject.units
            .filter(u => !videoSearch || u.title.toLowerCase().includes(videoSearch.toLowerCase()))
            .map(unit => (
              <div key={unit.id} className={`rounded-2xl overflow-hidden ${isDark ? 'bg-white/5 border border-white/10' : 'bg-white border border-gray-200 shadow-sm'}`}>
                <div className="px-4 py-3">
                  <p className={`font-semibold text-sm ${isDark ? 'text-white' : 'text-gray-800'}`}>{unit.title}</p>
                </div>
                <div className="px-4 pb-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {(unit.videoIds || []).map((vid, i) => (
                    <div key={i} className="relative rounded-xl overflow-hidden group cursor-pointer" style={{ paddingBottom: '56.25%' }}>
                      <iframe
                        src={`https://www.youtube.com/embed/${vid}`}
                        title={`${unit.title} - Video ${i + 1}`}
                        className="absolute inset-0 w-full h-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        loading="lazy"
                      />
                    </div>
                  ))}
                  {(!unit.videoIds || unit.videoIds.length === 0) && (
                    <p className={`text-sm col-span-2 text-center py-4 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                      Videos coming soon for this unit
                    </p>
                  )}
                </div>
              </div>
            ))}
        </div>
      )}

      {/* Checklist Tab */}
      {activeTab === 'checklist' && (
        <div className="space-y-4">
          <div className={`p-4 rounded-2xl ${isDark ? 'bg-white/5 border border-white/10' : 'bg-white border border-gray-200 shadow-sm'}`}>
            <div className="flex items-center gap-2 mb-1">
              <Target size={16} style={{ color: subject.color }} />
              <p className={`font-semibold text-sm ${isDark ? 'text-white' : 'text-gray-800'}`}>Mid-Sem Prep Checklist</p>
            </div>
            <p className={`text-xs mb-3 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>Check off topics as you prepare</p>
            {subject.midSemImportant.map((item, i) => {
              const key = `mid-${i}`;
              const done = checklist[key];
              return (
                <button
                  key={key}
                  onClick={() => toggleChecklist(key)}
                  className={`w-full flex items-center gap-3 p-2.5 rounded-xl mb-1.5 text-left transition-all ${isDark ? 'hover:bg-white/5' : 'hover:bg-gray-50'}`}
                >
                  {done ? <CheckCircle2 size={18} className="text-emerald-400 flex-shrink-0" /> : <Circle size={18} className={`flex-shrink-0 ${isDark ? 'text-gray-600' : 'text-gray-300'}`} />}
                  <span className={`text-sm ${done ? 'line-through ' + (isDark ? 'text-gray-500' : 'text-gray-400') : isDark ? 'text-gray-300' : 'text-gray-700'}`}>{item}</span>
                </button>
              );
            })}
          </div>
          <div className={`p-4 rounded-2xl ${isDark ? 'bg-white/5 border border-white/10' : 'bg-white border border-gray-200 shadow-sm'}`}>
            <div className="flex items-center gap-2 mb-1">
              <Award size={16} style={{ color: subject.color }} />
              <p className={`font-semibold text-sm ${isDark ? 'text-white' : 'text-gray-800'}`}>End-Sem Prep Checklist</p>
            </div>
            <p className={`text-xs mb-3 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>Complete end-sem preparation</p>
            {subject.endSemImportant.map((item, i) => {
              const key = `end-${i}`;
              const done = checklist[key];
              return (
                <button
                  key={key}
                  onClick={() => toggleChecklist(key)}
                  className={`w-full flex items-center gap-3 p-2.5 rounded-xl mb-1.5 text-left transition-all ${isDark ? 'hover:bg-white/5' : 'hover:bg-gray-50'}`}
                >
                  {done ? <CheckCircle2 size={18} className="text-emerald-400 flex-shrink-0" /> : <Circle size={18} className={`flex-shrink-0 ${isDark ? 'text-gray-600' : 'text-gray-300'}`} />}
                  <span className={`text-sm ${done ? 'line-through ' + (isDark ? 'text-gray-500' : 'text-gray-400') : isDark ? 'text-gray-300' : 'text-gray-700'}`}>{item}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
