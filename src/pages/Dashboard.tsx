import React from 'react';
import {
  TrendingUp, Clock, Target, BookOpen, Flame,
  ChevronRight, Calendar, Star, Award, Zap, AlertCircle
} from 'lucide-react';
import { useApp, Page } from '../context/AppContext';
import { subjects, getLevel } from '../data/subjects';
import { ProgressBar, ProgressRing } from '../components/ProgressRing';
import { ExamCountdown } from '../components/ExamCountdown';

const motivationalQuotes = [
  '"Success is the sum of small efforts repeated day in and day out."',
  '"The secret of getting ahead is getting started."',
  '"Don\'t watch the clock; do what it does. Keep going."',
  '"Education is the passport to the future."',
  '"The more that you read, the more things you will know."',
];

export const Dashboard: React.FC = () => {
  const { theme, getSubjectProgress, setCurrentPage, examDate, studyStreak, totalStudyHours } = useApp();
  const isDark = theme === 'dark';
  const quote = motivationalQuotes[new Date().getDay() % motivationalQuotes.length];

  const subjectStats = subjects.map(s => ({
    ...s,
    progress: getSubjectProgress(s.id),
  }));

  const avgProgress = Math.round(subjectStats.reduce((acc, s) => acc + s.progress, 0) / subjectStats.length);
  const overallLevel = getLevel(avgProgress);

  const stats = [
    { label: 'Study Hours', value: totalStudyHours, unit: 'hrs', icon: <Clock size={20} />, color: 'from-blue-500 to-cyan-400', shadow: 'shadow-blue-500/20' },
    { label: 'Day Streak', value: studyStreak, unit: 'days', icon: <Flame size={20} />, color: 'from-orange-500 to-red-400', shadow: 'shadow-orange-500/20' },
    { label: 'Avg. Progress', value: avgProgress, unit: '%', icon: <TrendingUp size={20} />, color: 'from-emerald-500 to-teal-400', shadow: 'shadow-emerald-500/20' },
    { label: 'Exam Level', value: overallLevel.name.split(' ')[0], unit: '', icon: <Award size={20} />, color: 'from-amber-500 to-yellow-400', shadow: 'shadow-amber-500/20' },
  ];

  const quickActions = [
    { label: 'Math PYQs', page: 'pyq' as Page, color: 'bg-blue-500/20 text-blue-400 border-blue-500/30' },
    { label: 'Physics Notes', page: 'notes' as Page, color: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' },
    { label: 'AI Study Plan', page: 'ai-assistant' as Page, color: 'bg-violet-500/20 text-violet-400 border-violet-500/30' },
    { label: 'Analytics', page: 'analytics' as Page, color: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30' },
  ];

  return (
    <div className="space-y-6">
      {/* Hero section */}
      <div className={`relative overflow-hidden rounded-2xl p-6 ${isDark ? 'bg-gradient-to-br from-blue-900/40 via-gray-900/60 to-gray-900/80 border border-white/10' : 'bg-gradient-to-br from-blue-50 via-cyan-50 to-white border border-blue-100'}`}>
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-8 -right-8 w-48 h-48 rounded-full bg-blue-500/10 blur-3xl" />
          <div className="absolute -bottom-8 -left-8 w-32 h-32 rounded-full bg-cyan-500/10 blur-2xl" />
        </div>
        <div className="relative flex flex-col sm:flex-row items-start sm:items-center gap-4 justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-lg">{overallLevel.badge}</span>
              <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${isDark ? 'bg-white/10 text-gray-300' : 'bg-blue-100 text-blue-600'}`}>
                {overallLevel.name}
              </span>
            </div>
            <h2 className={`text-xl sm:text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-800'}`}>
              Welcome back, Scholar!
            </h2>
            <p className={`mt-1 text-sm italic ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{quote}</p>
          </div>
          <div className="flex flex-col items-center gap-1">
            <ProgressRing progress={avgProgress} size="lg" color="#3b82f6" />
            <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Overall</p>
          </div>
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <div key={i} className={`relative overflow-hidden rounded-2xl p-4 ${isDark ? 'bg-white/5 border border-white/10' : 'bg-white border border-gray-200 shadow-sm'} ${stat.shadow}`}>
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-white mb-3 shadow-lg`}>
              {stat.icon}
            </div>
            <p className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-800'}`}>{stat.value}</p>
            <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Exam countdown */}
      <div className={`rounded-2xl p-5 ${isDark ? 'bg-white/5 border border-white/10' : 'bg-white border border-gray-200 shadow-sm'}`}>
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-500 to-rose-400 flex items-center justify-center shadow-lg shadow-red-500/20">
              <Calendar size={20} className="text-white" />
            </div>
            <div>
              <p className={`font-semibold ${isDark ? 'text-white' : 'text-gray-800'}`}>End Semester Exam</p>
              <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Nov 15, 2026 • Start preparing now!</p>
            </div>
          </div>
          <ExamCountdown targetDate={examDate} />
        </div>
      </div>

      {/* Subject progress */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className={`font-semibold ${isDark ? 'text-white' : 'text-gray-800'}`}>Subject Progress</h3>
          <button className={`text-xs ${isDark ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-700'} flex items-center gap-1`} onClick={() => setCurrentPage('analytics')}>
            View all <ChevronRight size={14} />
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {subjectStats.map(subject => {
            const level = getLevel(subject.progress);
            return (
              <button
                key={subject.id}
                onClick={() => setCurrentPage(subject.id as Page)}
                className={`
                  group relative overflow-hidden rounded-2xl p-5 text-left transition-all duration-300
                  hover:scale-[1.02] hover:shadow-lg
                  ${isDark ? 'bg-white/5 border border-white/10 hover:bg-white/8 hover:border-white/20' : 'bg-white border border-gray-200 hover:shadow-md'}
                `}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${subject.bgGradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${subject.bgGradient} flex items-center justify-center text-white text-xl font-bold shadow-lg mb-2`} style={{ boxShadow: `0 4px 14px ${subject.color}40` }}>
                      {subject.icon}
                    </div>
                    <p className={`font-semibold text-sm ${isDark ? 'text-white' : 'text-gray-800'}`}>{subject.shortName}</p>
                    <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{subject.code}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold" style={{ color: subject.color }}>{subject.progress}%</p>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${isDark ? 'bg-white/10 text-gray-300' : 'bg-gray-100 text-gray-600'}`}>
                      {level.badge} {level.name}
                    </span>
                  </div>
                </div>
                <ProgressBar progress={subject.progress} color={subject.color} height="h-1.5" />
                <div className="flex items-center justify-between mt-2">
                  <p className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>{subject.units.length} units</p>
                  <ChevronRight size={14} className={`${isDark ? 'text-gray-500 group-hover:text-white' : 'text-gray-400 group-hover:text-gray-700'} transition-colors`} />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Quick actions */}
      <div>
        <h3 className={`font-semibold mb-3 ${isDark ? 'text-white' : 'text-gray-800'}`}>Quick Actions</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {quickActions.map(action => (
            <button
              key={action.label}
              onClick={() => setCurrentPage(action.page)}
              className={`p-3 rounded-xl border text-sm font-medium transition-all duration-200 hover:scale-105 ${action.color} ${isDark ? '' : 'border-opacity-50'}`}
            >
              {action.label}
            </button>
          ))}
        </div>
      </div>

      {/* Today's tasks */}
      <div className={`rounded-2xl p-5 ${isDark ? 'bg-white/5 border border-white/10' : 'bg-white border border-gray-200 shadow-sm'}`}>
        <div className="flex items-center gap-2 mb-4">
          <Zap size={18} className="text-yellow-400" />
          <h3 className={`font-semibold ${isDark ? 'text-white' : 'text-gray-800'}`}>Today's Focus Areas</h3>
        </div>
        <div className="space-y-2.5">
          {[
            { subject: 'Math-II', topic: 'Laplace Transform Applications', priority: 'High', color: 'text-blue-400', bgColor: isDark ? 'bg-blue-500/10' : 'bg-blue-50' },
            { subject: 'Physics', topic: 'Newton\'s Rings Derivation', priority: 'High', color: 'text-emerald-400', bgColor: isDark ? 'bg-emerald-500/10' : 'bg-emerald-50' },
            { subject: 'BME', topic: 'Carnot Cycle Efficiency', priority: 'Medium', color: 'text-amber-400', bgColor: isDark ? 'bg-amber-500/10' : 'bg-amber-50' },
            { subject: 'BCE', topic: 'SFD/BMD Practice Problems', priority: 'High', color: 'text-red-400', bgColor: isDark ? 'bg-red-500/10' : 'bg-red-50' },
          ].map((task, i) => (
            <div key={i} className={`flex items-center justify-between p-3 rounded-xl ${task.bgColor} transition-all`}>
              <div className="flex items-center gap-3">
                <Star size={14} className={task.color} />
                <div>
                  <p className={`text-sm font-medium ${isDark ? 'text-white' : 'text-gray-800'}`}>{task.topic}</p>
                  <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{task.subject}</p>
                </div>
              </div>
              <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${task.priority === 'High' ? 'bg-red-500/20 text-red-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                {task.priority}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
