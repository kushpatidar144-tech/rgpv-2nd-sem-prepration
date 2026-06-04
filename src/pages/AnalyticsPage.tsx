import React from 'react';
import { BarChart2, TrendingUp, Clock, Target, Award, CheckCircle2, Circle, Zap, BookOpen, Calendar } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { subjects, getLevel } from '../data/subjects';
import { ProgressRing, ProgressBar } from '../components/ProgressRing';

export const AnalyticsPage: React.FC = () => {
  const { theme, getSubjectProgress, progress, totalStudyHours, studyStreak, examDate } = useApp();
  const isDark = theme === 'dark';

  const subjectStats = subjects.map(s => {
    const pct = getSubjectProgress(s.id);
    const subj = progress[s.id] || {};
    let total = 0, done = 0;
    s.units.forEach(u => {
      const unitProgress = subj[u.id] || [];
      total += u.topics.length;
      done += unitProgress.filter(Boolean).length;
    });
    return { ...s, progress: pct, completedTopics: done, totalTopics: total };
  });

  const avgProgress = Math.round(subjectStats.reduce((acc, s) => acc + s.progress, 0) / subjectStats.length);
  const totalTopics = subjectStats.reduce((a, s) => a + s.totalTopics, 0);
  const completedTopics = subjectStats.reduce((a, s) => a + s.completedTopics, 0);
  const pendingTopics = totalTopics - completedTopics;
  const overallLevel = getLevel(avgProgress);

  const daysUntilExam = Math.max(0, Math.floor((examDate.getTime() - Date.now()) / 86400000));
  const examReadinessScore = Math.min(100, Math.round((avgProgress * 0.6) + (studyStreak * 2) + (Math.min(totalStudyHours, 50) * 0.5)));

  const weeklyData = [
    { day: 'Mon', hours: 3.5 },
    { day: 'Tue', hours: 2 },
    { day: 'Wed', hours: 4 },
    { day: 'Thu', hours: 1.5 },
    { day: 'Fri', hours: 3 },
    { day: 'Sat', hours: 5 },
    { day: 'Sun', hours: 2.5 },
  ];

  const maxHours = Math.max(...weeklyData.map(d => d.hours));

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="rounded-2xl p-5 bg-gradient-to-br from-cyan-600 to-blue-500 shadow-lg shadow-cyan-500/20">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
            <BarChart2 size={22} className="text-white" />
          </div>
          <div>
            <h2 className="text-white font-bold text-xl">Study Analytics</h2>
            <p className="text-white/70 text-sm">Your complete performance overview</p>
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: 'Study Hours', value: totalStudyHours },
            { label: 'Day Streak', value: studyStreak },
            { label: 'Topics Done', value: completedTopics },
            { label: 'Days Left', value: daysUntilExam },
          ].map((stat, i) => (
            <div key={i} className="bg-white/10 rounded-xl p-3 text-center">
              <p className="text-white font-bold text-2xl">{stat.value}</p>
              <p className="text-white/70 text-xs">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Exam readiness */}
      <div className={`rounded-2xl p-5 ${isDark ? 'bg-white/5 border border-white/10' : 'bg-white border border-gray-200 shadow-sm'}`}>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Zap size={18} className="text-yellow-400" />
            <p className={`font-semibold ${isDark ? 'text-white' : 'text-gray-800'}`}>Exam Readiness Score</p>
          </div>
          <span className={`text-xs px-2 py-0.5 rounded-full ${isDark ? 'bg-white/10 text-gray-300' : 'bg-gray-100 text-gray-600'}`}>
            {overallLevel.badge} {overallLevel.name}
          </span>
        </div>
        <div className="flex items-center gap-6">
          <ProgressRing progress={examReadinessScore} size="lg" color="#f59e0b" />
          <div className="flex-1 space-y-3">
            {[
              { label: 'Syllabus Coverage', value: avgProgress, color: '#3b82f6' },
              { label: 'Topic Completion', value: totalTopics > 0 ? Math.round((completedTopics / totalTopics) * 100) : 0, color: '#10b981' },
              { label: 'Consistency Score', value: Math.min(100, studyStreak * 12), color: '#f59e0b' },
              { label: 'Hours Invested', value: Math.min(100, totalStudyHours * 2), color: '#ef4444' },
            ].map((item, i) => (
              <div key={i}>
                <div className="flex justify-between text-xs mb-1">
                  <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>{item.label}</span>
                  <span className="font-semibold" style={{ color: item.color }}>{item.value}%</span>
                </div>
                <ProgressBar progress={item.value} color={item.color} height="h-1.5" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Subject breakdown */}
      <div className={`rounded-2xl p-5 ${isDark ? 'bg-white/5 border border-white/10' : 'bg-white border border-gray-200 shadow-sm'}`}>
        <div className="flex items-center gap-2 mb-4">
          <Target size={18} className="text-blue-400" />
          <p className={`font-semibold ${isDark ? 'text-white' : 'text-gray-800'}`}>Subject Breakdown</p>
        </div>
        <div className="space-y-4">
          {subjectStats.map(s => (
            <div key={s.id}>
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium" style={{ color: s.color }}>{s.icon}</span>
                  <span className={`text-sm font-medium ${isDark ? 'text-white' : 'text-gray-800'}`}>{s.shortName}</span>
                  <span className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>({s.completedTopics}/{s.totalTopics} topics)</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs">{getLevel(s.progress).badge}</span>
                  <span className="text-sm font-bold" style={{ color: s.color }}>{s.progress}%</span>
                </div>
              </div>
              <ProgressBar progress={s.progress} color={s.color} height="h-2" />
            </div>
          ))}
        </div>
      </div>

      {/* Weekly study chart */}
      <div className={`rounded-2xl p-5 ${isDark ? 'bg-white/5 border border-white/10' : 'bg-white border border-gray-200 shadow-sm'}`}>
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp size={18} className="text-emerald-400" />
          <p className={`font-semibold ${isDark ? 'text-white' : 'text-gray-800'}`}>This Week's Study Hours</p>
        </div>
        <div className="flex items-end gap-2 h-36">
          {weeklyData.map((day, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-2">
              <span className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{day.hours}h</span>
              <div
                className="w-full rounded-t-lg bg-gradient-to-t from-blue-600 to-cyan-400 transition-all duration-700"
                style={{ height: `${(day.hours / maxHours) * 100}%`, minHeight: '4px' }}
              />
              <span className={`text-xs font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{day.day}</span>
            </div>
          ))}
        </div>
        <p className={`text-xs text-center mt-2 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
          Total this week: {weeklyData.reduce((a, d) => a + d.hours, 0)}h
        </p>
      </div>

      {/* Topic status */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className={`rounded-2xl p-5 ${isDark ? 'bg-emerald-500/10 border border-emerald-500/20' : 'bg-emerald-50 border border-emerald-200'}`}>
          <div className="flex items-center gap-2 mb-3">
            <CheckCircle2 size={18} className="text-emerald-400" />
            <p className={`font-semibold text-sm ${isDark ? 'text-emerald-300' : 'text-emerald-700'}`}>Completed Topics</p>
          </div>
          <p className={`text-4xl font-bold ${isDark ? 'text-emerald-400' : 'text-emerald-600'}`}>{completedTopics}</p>
          <p className={`text-xs mt-1 ${isDark ? 'text-emerald-400/70' : 'text-emerald-600/70'}`}>of {totalTopics} total topics</p>
        </div>
        <div className={`rounded-2xl p-5 ${isDark ? 'bg-red-500/10 border border-red-500/20' : 'bg-red-50 border border-red-200'}`}>
          <div className="flex items-center gap-2 mb-3">
            <Circle size={18} className="text-red-400" />
            <p className={`font-semibold text-sm ${isDark ? 'text-red-300' : 'text-red-700'}`}>Pending Topics</p>
          </div>
          <p className={`text-4xl font-bold ${isDark ? 'text-red-400' : 'text-red-600'}`}>{pendingTopics}</p>
          <p className={`text-xs mt-1 ${isDark ? 'text-red-400/70' : 'text-red-600/70'}`}>topics left to cover</p>
        </div>
      </div>

      {/* Recommendations */}
      <div className={`rounded-2xl p-5 ${isDark ? 'bg-white/5 border border-white/10' : 'bg-white border border-gray-200 shadow-sm'}`}>
        <div className="flex items-center gap-2 mb-3">
          <Award size={18} className="text-yellow-400" />
          <p className={`font-semibold ${isDark ? 'text-white' : 'text-gray-800'}`}>Smart Recommendations</p>
        </div>
        <div className="space-y-2">
          {[
            subjectStats.sort((a, b) => a.progress - b.progress)[0] && {
              text: `Focus on ${subjectStats.sort((a, b) => a.progress - b.progress)[0].shortName} — it needs the most attention`,
              color: 'text-red-400',
              bg: isDark ? 'bg-red-500/10' : 'bg-red-50',
            },
            { text: `Study ${Math.ceil(pendingTopics / Math.max(daysUntilExam, 1))} topics daily to cover syllabus before exam`, color: 'text-blue-400', bg: isDark ? 'bg-blue-500/10' : 'bg-blue-50' },
            { text: 'Revise PYQs from last 3 years for each subject to maximize marks', color: 'text-amber-400', bg: isDark ? 'bg-amber-500/10' : 'bg-amber-50' },
            { text: `Maintain ${studyStreak + 1}+ day streak for better retention`, color: 'text-emerald-400', bg: isDark ? 'bg-emerald-500/10' : 'bg-emerald-50' },
          ].filter(Boolean).map((rec: any, i) => (
            <div key={i} className={`flex items-start gap-3 p-3 rounded-xl ${rec.bg}`}>
              <span className={`text-sm flex-shrink-0 ${rec.color}`}>→</span>
              <p className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>{rec.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
