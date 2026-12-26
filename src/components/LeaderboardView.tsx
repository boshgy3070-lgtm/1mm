import React, { useMemo, useState } from 'react';
import { Award, Medal, Trophy, Users } from 'lucide-react';
import { ALLOWED_CLASSES, type ClassName, type LeaderboardEntry, type ParticipantType } from '../types';

interface LeaderboardViewProps {
  entries: LeaderboardEntry[];
  loading: boolean;
  defaultClass?: 'all' | ClassName;
  compact?: boolean;
}

export const LeaderboardView: React.FC<LeaderboardViewProps> = ({
  entries,
  loading,
  defaultClass = 'all',
  compact = false,
}) => {
  const [classFilter, setClassFilter] = useState<'all' | ClassName>(defaultClass);
  const [typeFilter, setTypeFilter] = useState<'all' | ParticipantType>('all');

  const filtered = useMemo(() => {
    return entries.filter((item) => {
      if (classFilter !== 'all' && item.className !== classFilter) return false;
      if (typeFilter !== 'all' && item.participantType !== typeFilter) return false;
      return true;
    });
  }, [entries, classFilter, typeFilter]);

  const topThree = filtered.slice(0, 3);

  return (
    <div className="space-y-6 animate-stage-in">
      {!compact && (
        <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
              لوحة الصدارة
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              ترتيب الطالبات والمجموعات تلقائياً حسب الإنجاز والحل الصحيح للأسئلة ثم أسرع وقت إكمال.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
              {(['all', ...ALLOWED_CLASSES] as const).map((cls) => (
                <button
                  key={cls}
                  type="button"
                  onClick={() => setClassFilter(cls)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    classFilter === cls
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {cls === 'all' ? 'جميع الفصول' : cls}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
              {(
                [
                  { id: 'all', label: 'الكل' },
                  { id: 'student', label: 'طالبات' },
                  { id: 'group', label: 'مجموعات' },
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTypeFilter(t.id)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    typeFilter === t.id
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {compact && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
            {(['all', ...ALLOWED_CLASSES] as const).map((cls) => (
              <button
                key={cls}
                type="button"
                onClick={() => setClassFilter(cls)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  classFilter === cls
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cls === 'all' ? 'جميع الفصول' : cls}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
            {(
              [
                { id: 'all', label: 'الكل' },
                { id: 'student', label: 'طالبات' },
                { id: 'group', label: 'مجموعات' },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTypeFilter(t.id)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  typeFilter === t.id
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {loading ? (
        <div className="bg-white border border-slate-200 rounded-xl p-12 text-center text-sm text-slate-500">
          جارٍ تحميل لوحة الصدارة...
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-12 text-center">
          <Users className="w-9 h-9 text-slate-300 mx-auto mb-3" />
          <p className="text-base font-semibold text-slate-800">لا توجد مشاركات في هذا التصنيف بعد</p>
          <p className="text-sm text-slate-500 mt-1">
            ستظهر الطالبات والمجموعات هنا تلقائياً فور بدء حل الرحلة التعليمية.
          </p>
        </div>
      ) : (
        <>
          {/* Top 3 Highlight */}
          {topThree.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {topThree.map((entry, idx) => {
                const isFirst = idx === 0;
                const Icon = idx === 0 ? Trophy : idx === 1 ? Award : Medal;
                const accent =
                  idx === 0
                    ? 'border-[#B45309]/40 bg-[#FFFBEB]'
                    : idx === 1
                      ? 'border-slate-300 bg-slate-50'
                      : 'border-amber-200 bg-white';
                const iconColor =
                  idx === 0 ? 'text-[#B45309]' : idx === 1 ? 'text-slate-600' : 'text-amber-700';

                return (
                  <div
                    key={entry.id}
                    className={`rounded-xl border p-5 flex flex-col justify-between ${accent}`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-bold text-slate-700 tabular-nums">
                        المركز {idx + 1}
                      </span>
                      <Icon className={`w-5 h-5 ${iconColor}`} />
                    </div>
                    <div>
                      <div
                        className={`font-display font-extrabold text-slate-900 truncate ${
                          isFirst ? 'text-xl' : 'text-lg'
                        }`}
                      >
                        {entry.studentName}
                      </div>
                      <div className="text-xs text-slate-600 mt-1">
                        {entry.className} · {entry.participantType === 'group' ? 'مجموعة' : 'طالبة'} ·{' '}
                        {entry.status === 'completed' ? 'مكتملة' : 'قيد التنفيذ'}
                      </div>
                    </div>
                    <div className="mt-4 pt-3 border-t border-slate-200/80 flex items-baseline justify-between">
                      <span className="text-xs text-slate-600 tabular-nums">
                        {entry.completedStages} / {entry.totalStages} مراحل
                      </span>
                      <span className="text-lg font-extrabold text-[#0F766E] tabular-nums">
                        {entry.score} / {entry.maxScore}{' '}
                        <span className="text-xs font-semibold text-slate-500">({entry.percentage}%)</span>
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Full Ranking Table */}
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-right">
                <thead className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                  <tr>
                    <th className="py-3.5 px-4 w-16">الترتيب</th>
                    <th className="py-3.5 px-4">الاسم / المجموعة</th>
                    <th className="py-3.5 px-4">الفصل</th>
                    <th className="py-3.5 px-4">التقدم</th>
                    <th className="py-3.5 px-4">الحالة</th>
                    <th className="py-3.5 px-4">الإجابات الصحيحة</th>
                    <th className="py-3.5 px-4">النسبة</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {filtered.map((entry, idx) => (
                    <tr key={entry.id} className="hover:bg-slate-50/70 transition-colors">
                      <td className="py-3.5 px-4 font-bold tabular-nums text-slate-800">{idx + 1}</td>
                      <td className="py-3.5 px-4">
                        <div className="font-semibold text-slate-900">{entry.studentName}</div>
                        <div className="text-xs text-slate-500">
                          {entry.participantType === 'group' ? 'مجموعة' : 'طالبة'}
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-slate-700 whitespace-nowrap">{entry.className}</td>
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-2 min-w-[120px]">
                          <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-[#0F766E] rounded-full"
                              style={{
                                width: `${Math.round((entry.completedStages / entry.totalStages) * 100)}%`,
                              }}
                            />
                          </div>
                          <span className="text-xs text-slate-600 tabular-nums whitespace-nowrap">
                            {entry.completedStages}/{entry.totalStages}
                          </span>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-xs font-medium whitespace-nowrap">
                        {entry.status === 'completed' ? (
                          <span className="text-emerald-700">مكتملة</span>
                        ) : (
                          <span className="text-amber-700">قيد الحل</span>
                        )}
                      </td>
                      <td className="py-3.5 px-4 font-bold text-slate-900 tabular-nums whitespace-nowrap">
                        {entry.score} / {entry.maxScore}
                      </td>
                      <td className="py-3.5 px-4 font-semibold text-[#0F766E] tabular-nums whitespace-nowrap">
                        {entry.percentage}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
