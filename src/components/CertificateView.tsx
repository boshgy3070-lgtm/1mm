import React from 'react';
import { ArrowRight, Award, Printer } from 'lucide-react';
import { DEFAULT_SCHOOL_SETTINGS, type SchoolSettings, type SubmissionRecord } from '../types';

interface CertificateViewProps {
  submission: SubmissionRecord;
  settings: SchoolSettings;
  onBack?: () => void;
  backLabel?: string;
}

function getAppreciationLevel(percentage: number): string {
  if (percentage >= 90) return 'ممتازة مع مرتبة الشرف';
  if (percentage >= 80) return 'جيدة جداً متميزة';
  if (percentage >= 70) return 'جيدة ومتقدمة';
  if (percentage >= 60) return 'أداء طيب';
  return 'مشاركة مثابرة';
}

export const CertificateView: React.FC<CertificateViewProps> = ({
  submission,
  settings,
  onBack,
  backLabel = 'العودة',
}) => {
  const effectiveSettings = settings || DEFAULT_SCHOOL_SETTINGS;
  const percentage = Math.round((submission.correctCount / submission.totalQuestions) * 100);
  const completedDateObj = submission.completedAt?.toDate?.() || new Date();
  const formattedHijri = new Intl.DateTimeFormat('ar-SA-u-ca-islamic', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(completedDateObj);
  const formattedGregorian = new Intl.DateTimeFormat('ar-SA', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(completedDateObj);

  const participantPrefix = submission.participantType === 'group' ? 'المجموعة المتميزة' : 'الطالبة المتألقة';

  return (
    <div className="space-y-6 animate-stage-in">
      <div className="no-print flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white border border-slate-200 rounded-xl px-5 py-4">
        <div className="flex items-center gap-3">
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap"
            >
              <ArrowRight className="w-4 h-4" />
              {backLabel}
            </button>
          )}
          <div>
            <h2 className="text-lg font-bold text-slate-900">شهادة الإنجاز جاهزة للطباعة</h2>
            <p className="text-xs text-slate-600">
              اضغطي على زر الطباعة لحفظ الشهادة كملف PDF أو طباعتها مباشرةً باسم {submission.studentName}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#0F766E] text-white text-sm font-semibold hover:bg-[#115E59] transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <Printer className="w-4 h-4" />
          طباعة الشهادة
        </button>
      </div>

      {/* Printable Certificate Canvas */}
      <div className="print-only-certificate max-w-4xl mx-auto">
        <div className="certificate-sheet relative bg-white border-[3px] border-[#0F766E] p-3 rounded-xl shadow-sm">
          <div className="relative border border-[#B45309]/60 px-8 py-10 sm:px-14 sm:py-12 flex flex-col items-center text-center bg-gradient-to-b from-[#FCFDFD] via-white to-[#F6FAF9]">
            {/* Corner Geometric Ornaments */}
            <svg
              className="absolute top-3 right-3 w-12 h-12 text-[#0F766E]/40"
              viewBox="0 0 48 48"
              fill="none"
              aria-hidden="true"
            >
              <path d="M46 2H18M46 2V30M40 8H24M40 8V24" stroke="currentColor" strokeWidth="1.5" />
              <rect x="34" y="8" width="6" height="6" fill="#B45309" opacity="0.55" />
            </svg>
            <svg
              className="absolute top-3 left-3 w-12 h-12 text-[#0F766E]/40 -scale-x-100"
              viewBox="0 0 48 48"
              fill="none"
              aria-hidden="true"
            >
              <path d="M46 2H18M46 2V30M40 8H24M40 8V24" stroke="currentColor" strokeWidth="1.5" />
              <rect x="34" y="8" width="6" height="6" fill="#B45309" opacity="0.55" />
            </svg>
            <svg
              className="absolute bottom-3 right-3 w-12 h-12 text-[#0F766E]/40 -scale-y-100"
              viewBox="0 0 48 48"
              fill="none"
              aria-hidden="true"
            >
              <path d="M46 2H18M46 2V30M40 8H24M40 8V24" stroke="currentColor" strokeWidth="1.5" />
              <rect x="34" y="8" width="6" height="6" fill="#B45309" opacity="0.55" />
            </svg>
            <svg
              className="absolute bottom-3 left-3 w-12 h-12 text-[#0F766E]/40 scale-[-1]"
              viewBox="0 0 48 48"
              fill="none"
              aria-hidden="true"
            >
              <path d="M46 2H18M46 2V30M40 8H24M40 8V24" stroke="currentColor" strokeWidth="1.5" />
              <rect x="34" y="8" width="6" height="6" fill="#B45309" opacity="0.55" />
            </svg>

            {/* School Header */}
            <div className="text-sm font-semibold text-[#0F766E] mb-1">
              {effectiveSettings.schoolName}
            </div>
            <div className="text-xs text-slate-600 mb-6">
              مادة {effectiveSettings.subjectName} · {effectiveSettings.journeyTitle}
            </div>

            {/* Title */}
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-[#0F172A] mb-2">
              شهادة شكر وتقدير
            </h1>
            <div className="w-36 h-[2px] bg-[#B45309] mb-7" />

            {/* Recipient */}
            <p className="text-sm sm:text-base text-slate-600 mb-2">
              تتقدم {effectiveSettings.teacherTitle} بتكريم {participantPrefix}:
            </p>
            <div className="font-display text-2xl sm:text-4xl font-extrabold text-[#0F766E] px-8 py-2 border-b-2 border-[#0F766E]/25 mb-5">
              {submission.studentName}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-sm text-slate-700 mb-6">
              <span>
                الفصل: <strong className="text-slate-900">{submission.className}</strong>
              </span>
              <span aria-hidden="true">·</span>
              <span>
                المراحل المنجزة:{' '}
                <strong className="tabular-nums text-slate-900">
                  {submission.completedStages} / {submission.totalStages}
                </strong>
              </span>
              <span aria-hidden="true">·</span>
              <span>
                النتيجة:{' '}
                <strong className="tabular-nums text-slate-900">
                  {submission.score} / {submission.maxScore} ({percentage}%)
                </strong>
              </span>
              <span aria-hidden="true">·</span>
              <span>
                التقدير: <strong className="text-[#B45309]">{getAppreciationLevel(percentage)}</strong>
              </span>
            </div>

            <p className="max-w-2xl text-sm sm:text-base text-slate-700 leading-8 mb-10">
              {effectiveSettings.certificateMessage}
            </p>

            {/* Footer Signatures & Gold Seal */}
            <div className="w-full grid grid-cols-1 sm:grid-cols-3 items-end gap-8 pt-4 border-t border-slate-200/80">
              <div className="text-center">
                <div className="text-xs text-slate-500 mb-1">تاريخ الإصدار</div>
                <div className="text-sm font-semibold text-slate-900">{formattedHijri}</div>
                <div className="text-xs text-slate-500 mt-0.5 tabular-nums">{formattedGregorian}</div>
              </div>

              <div className="flex flex-col items-center justify-center">
                <div className="w-20 h-20 rounded-full border-2 border-[#B45309] bg-[#FEF3C7]/60 flex items-center justify-center mb-1">
                  <div className="w-16 h-16 rounded-full border border-dashed border-[#B45309] flex items-center justify-center">
                    <Award className="w-8 h-8 text-[#B45309]" />
                  </div>
                </div>
                <span className="text-[11px] font-semibold text-[#92400E]">ختم الإنجاز الرقمي</span>
              </div>

              <div className="text-center">
                <div className="text-xs text-slate-500 mb-1">{effectiveSettings.teacherTitle}</div>
                <div className="font-display text-lg font-bold text-[#0F172A]">
                  أ. {effectiveSettings.teacherName}
                </div>
                <div className="text-xs text-slate-600 mt-0.5">{effectiveSettings.schoolName}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
