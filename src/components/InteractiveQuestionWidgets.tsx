import React from 'react';
import { Check, CheckCircle2, HelpCircle, X, XCircle } from 'lucide-react';
import type { ExcelIconItem, MatchPair, QuestionBlock } from '../types';

interface WidgetProps {
  question: QuestionBlock;
  answers: Record<string, string>;
  locked: boolean;
  showCorrections?: boolean;
  onChange: (itemId: string, value: string) => void;
}

function StatusFeedback({
  isCorrect,
  correctLabel,
}: {
  isCorrect: boolean;
  correctLabel: string;
}) {
  return (
    <div
      className={`mt-2 inline-flex items-center gap-1.5 text-xs font-medium ${
        isCorrect ? 'text-emerald-700' : 'text-rose-700'
      }`}
    >
      {isCorrect ? (
        <>
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>إجابة صحيحة</span>
        </>
      ) : (
        <>
          <XCircle className="w-4 h-4 shrink-0" />
          <span>الإجابة الصحيحة: {correctLabel}</span>
        </>
      )}
    </div>
  );
}

function ExcelRibbonSvg({ iconKey }: { iconKey: ExcelIconItem['iconKey'] }) {
  return (
    <div className="w-16 h-12 rounded-lg bg-slate-50 border border-slate-300 flex items-center justify-center shrink-0 text-slate-800">
      {iconKey === 'comma' && <span className="font-mono text-2xl font-bold leading-none">,</span>}
      {iconKey === 'percent' && <span className="font-mono text-xl font-bold leading-none">%</span>}
      {iconKey === 'currency' && (
        <svg viewBox="0 0 36 28" className="w-9 h-7" fill="none" aria-hidden="true">
          <rect x="3" y="6" width="24" height="14" rx="2" fill="#FEF3C7" stroke="#92400E" strokeWidth="1.5" />
          <circle cx="15" cy="13" r="3" fill="#F59E0B" />
          <circle cx="25" cy="18" r="6" fill="#FDE68A" stroke="#92400E" strokeWidth="1.5" />
          <text x="25" y="21" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#78350F">
            ر
          </text>
        </svg>
      )}
      {iconKey === 'increase_dec' && (
        <svg viewBox="0 0 40 28" className="w-10 h-7" fill="none" aria-hidden="true">
          <text x="20" y="13" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0F172A" fontFamily="IBM Plex Mono">
            .00
          </text>
          <path d="M10 19H27M10 19L14 16M10 19L14 22" stroke="#0284C7" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <text x="31" y="22" textAnchor="middle" fontSize="8" fontWeight="700" fill="#0284C7" fontFamily="IBM Plex Mono">
            .0
          </text>
        </svg>
      )}
      {iconKey === 'decrease_dec' && (
        <svg viewBox="0 0 40 28" className="w-10 h-7" fill="none" aria-hidden="true">
          <text x="20" y="13" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0F172A" fontFamily="IBM Plex Mono">
            .00
          </text>
          <path d="M29 19H12M29 19L25 16M29 19L25 22" stroke="#0F766E" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <text x="8" y="22" textAnchor="middle" fontSize="8" fontWeight="700" fill="#0F766E" fontFamily="IBM Plex Mono">
            0
          </text>
        </svg>
      )}
    </div>
  );
}

function FlowchartShapeSvg({ shape }: { shape: MatchPair['shape'] }) {
  if (shape === 'parallelogram') {
    return (
      <svg viewBox="0 0 120 48" className="w-28 h-11 shrink-0" aria-hidden="true">
        <polygon points="22,6 112,6 98,42 8,42" fill="#D1E7C5" stroke="#4D7C0F" strokeWidth="1.8" />
      </svg>
    );
  }
  if (shape === 'diamond') {
    return (
      <svg viewBox="0 0 120 56" className="w-28 h-12 shrink-0" aria-hidden="true">
        <polygon points="60,4 110,28 60,52 10,28" fill="#C7DDF6" stroke="#1D4ED8" strokeWidth="1.8" />
      </svg>
    );
  }
  if (shape === 'oval') {
    return (
      <svg viewBox="0 0 120 48" className="w-28 h-11 shrink-0" aria-hidden="true">
        <rect x="12" y="8" width="96" height="32" rx="16" fill="#DDD6E5" stroke="#6D28D9" strokeWidth="1.8" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 120 48" className="w-28 h-11 shrink-0" aria-hidden="true">
      <rect x="12" y="8" width="96" height="32" rx="3" fill="#FAD4B4" stroke="#C2410C" strokeWidth="1.8" />
    </svg>
  );
}

function TurtleSmileyPreview({ answers }: { answers: Record<string, string> }) {
  const faceColor = answers['q14_2'] || answers['q14_1'] || '';
  const faceFill = faceColor === 'green' ? '#15803D' : faceColor === 'black' ? '#0F172A' : faceColor === 'red' ? '#DC2626' : faceColor === 'blue' ? '#2563EB' : faceColor === 'yellow' ? '#EAB308' : '#E2E8F0';
  const leftEyeReady = answers['q14_3'] === 'black' && answers['q14_4'] === 'fill';
  const leftEyeColor = answers['q14_3'] === 'black' ? '#0F172A' : answers['q14_3'] === 'green' ? '#15803D' : answers['q14_3'] === 'red' ? '#DC2626' : answers['q14_3'] === 'white' ? '#FFFFFF' : '#94A3B8';
  const rightEyeReady = answers['q14_8'] === 'black' && answers['q14_10'] === 'end_';
  const rightEyeColor = answers['q14_8'] === 'black' ? '#0F172A' : answers['q14_8'] === 'green' ? '#15803D' : answers['q14_8'] === 'red' ? '#DC2626' : answers['q14_8'] === 'blue' ? '#2563EB' : '#94A3B8';
  const smilePenDown = answers['q14_11'] === 'pendown';
  const smileWidthRaw = Number(answers['q14_12']);
  const smileWidth = smileWidthRaw === 10 ? 8 : smileWidthRaw === 1 ? 1.5 : smileWidthRaw === 2 ? 2.5 : smileWidthRaw === 100 ? 18 : 4;
  const hiddenTurtle = answers['q14_13'] === 'hideturtle()';

  return (
    <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 flex flex-col items-center justify-center">
      <div className="text-xs font-medium text-slate-600 mb-3">معاينة نتيجة رسم السلحفاة (Turtle)</div>
      <svg viewBox="0 0 220 220" className="w-44 h-44" role="img" aria-label="معاينة الوجه المبتسم الأخضر">
        <circle
          cx="110"
          cy="110"
          r="84"
          fill={faceFill}
          stroke={faceColor === 'white' ? '#94A3B8' : 'none'}
          strokeWidth="2"
          className="transition-colors duration-200"
        />
        <circle
          cx="76"
          cy="86"
          r={leftEyeReady ? 14 : 11}
          fill={leftEyeReady ? leftEyeColor : 'rgba(255,255,255,0.28)'}
          stroke={!leftEyeReady ? '#475569' : 'none'}
          strokeDasharray={!leftEyeReady ? '3 3' : undefined}
          strokeWidth="1.5"
        />
        <circle
          cx="144"
          cy="86"
          r={rightEyeReady ? 14 : 11}
          fill={rightEyeReady ? rightEyeColor : 'rgba(255,255,255,0.28)'}
          stroke={!rightEyeReady ? '#475569' : 'none'}
          strokeDasharray={!rightEyeReady ? '3 3' : undefined}
          strokeWidth="1.5"
        />
        <path
          d="M72 132 A40 40 0 0 0 148 132"
          fill="none"
          stroke={smilePenDown ? '#0F172A' : 'rgba(255,255,255,0.4)'}
          strokeWidth={smileWidth}
          strokeLinecap="round"
          strokeDasharray={!smilePenDown ? '5 5' : undefined}
        />
        {!hiddenTurtle && (
          <polygon points="154,132 146,126 149,138" fill="#FDE047" stroke="#0F172A" strokeWidth="1" />
        )}
      </svg>
      <div className="mt-3 text-xs text-slate-600 text-center">
        {faceColor === 'green' && leftEyeReady && rightEyeReady && smilePenDown && smileWidthRaw === 10 && hiddenTurtle
          ? 'اكتمل رسم الوجه المبتسم الأخضر بنجاح'
          : 'أكملي الفراغات لتتضح ملامح الوجه المبتسم'}
      </div>
    </div>
  );
}

export const InteractiveQuestionWidget: React.FC<WidgetProps> = ({
  question,
  answers,
  locked,
  showCorrections = false,
  onChange,
}) => {
  if (question.type === 'true_false') {
    return (
      <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden bg-white">
        {question.items.map((item) => {
          const val = answers[item.id] || '';
          const isCorrect = val === item.correct;
          return (
            <div
              key={item.id}
              className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/60 transition-colors"
            >
              <div className="flex-1 min-w-0">
                <p className="text-sm sm:text-[15px] text-slate-900 leading-relaxed">
                  <span className="font-semibold text-[#0F766E] tabular-nums ml-2">{item.number}.</span>
                  {item.statement}
                </p>
                {showCorrections && (
                  <StatusFeedback
                    isCorrect={isCorrect}
                    correctLabel={item.correct === 'true' ? 'صحيحة' : 'خطأ'}
                  />
                )}
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  disabled={locked}
                  onClick={() => onChange(item.id, 'true')}
                  className={`inline-flex items-center justify-center gap-1.5 min-w-[92px] py-2 px-3 rounded-lg text-sm font-semibold border transition-colors cursor-pointer disabled:cursor-not-allowed whitespace-nowrap ${
                    val === 'true'
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : 'bg-white text-slate-700 border-slate-300 hover:border-emerald-500 hover:text-emerald-700'
                  } ${locked && val !== 'true' ? 'opacity-50' : ''}`}
                >
                  <Check className="w-4 h-4" />
                  صحيحة
                </button>
                <button
                  type="button"
                  disabled={locked}
                  onClick={() => onChange(item.id, 'false')}
                  className={`inline-flex items-center justify-center gap-1.5 min-w-[92px] py-2 px-3 rounded-lg text-sm font-semibold border transition-colors cursor-pointer disabled:cursor-not-allowed whitespace-nowrap ${
                    val === 'false'
                      ? 'bg-rose-600 text-white border-rose-600'
                      : 'bg-white text-slate-700 border-slate-300 hover:border-rose-500 hover:text-rose-700'
                  } ${locked && val !== 'false' ? 'opacity-50' : ''}`}
                >
                  <X className="w-4 h-4" />
                  خطأ
                </button>
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  if (question.type === 'mcq') {
    return (
      <div className="space-y-4">
        {question.items.map((item) => {
          const val = answers[item.id] || '';
          const isCorrect = val === item.correct;
          const correctOpt = item.options.find((o) => o.value === item.correct);
          return (
            <div key={item.id} className="border border-slate-200 rounded-xl p-5 bg-white">
              <p className="text-[15px] font-semibold text-slate-900 mb-3 leading-relaxed">
                <span className="text-[#0F766E] tabular-nums ml-2">{item.number}.</span>
                {item.prompt}
              </p>
              {item.code && (
                <pre className="code-ltr text-left text-sm bg-slate-900 text-slate-100 rounded-lg p-4 mb-4 overflow-x-auto leading-relaxed">
                  <code>{item.code}</code>
                </pre>
              )}
              <div className="grid grid-cols-1 gap-2.5">
                {item.options.map((opt) => {
                  const selected = val === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      disabled={locked}
                      onClick={() => onChange(item.id, opt.value)}
                      className={`w-full text-right px-4 py-3 rounded-lg border text-sm transition-colors flex items-center gap-3 cursor-pointer disabled:cursor-not-allowed ${
                        selected
                          ? 'bg-[#F0FDFA] border-[#0F766E] text-[#0F172A] font-semibold'
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300'
                      }`}
                    >
                      <span
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                          selected ? 'border-[#0F766E] bg-[#0F766E]' : 'border-slate-300'
                        }`}
                      >
                        {selected && <span className="w-2 h-2 rounded-full bg-white" />}
                      </span>
                      <span className={opt.isCode ? 'code-ltr text-left flex-1' : 'flex-1 leading-relaxed'}>
                        {opt.label}
                      </span>
                    </button>
                  );
                })}
              </div>
              {showCorrections && (
                <StatusFeedback isCorrect={isCorrect} correctLabel={correctOpt?.label || item.correct} />
              )}
            </div>
          );
        })}
      </div>
    );
  }

  if (question.type === 'concept_map') {
    const wordText = (val: string) => question.wordBank.find((w) => w.value === val)?.text || '';
    const slotPreview = (id: string) => {
      const val = answers[id];
      return val ? `${val}. ${wordText(val)}` : '.........';
    };

    return (
      <div className="space-y-5">
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
          <div className="text-xs font-semibold text-slate-600 mb-3">بنك الكلمات المساعدة:</div>
          <div className="flex flex-wrap gap-2">
            {question.wordBank.map((w) => {
              const used = Object.values(answers).some(
                (v, i) => Object.keys(answers)[i]?.startsWith('q3_') && v === w.value,
              );
              return (
                <span
                  key={w.value}
                  className={`px-3 py-1.5 rounded-lg text-sm border tabular-nums ${
                    used
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-800 line-through opacity-75'
                      : 'bg-white border-slate-300 text-slate-800 font-medium'
                  }`}
                >
                  {w.value}. {w.text}
                </span>
              );
            })}
          </div>
        </div>

        {/* Visual Map Hierarchy Preview */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 overflow-x-auto">
          <div className="min-w-[600px] flex flex-col items-center gap-3 text-xs sm:text-sm">
            <div className="px-5 py-2 rounded-lg bg-[#0F766E] text-white font-bold">الجهاز الحاسب</div>
            <div className="text-slate-500">↓ يتكون من ↓</div>
            <div className="grid grid-cols-2 gap-8 w-full max-w-xl text-center">
              <div className="flex flex-col items-center gap-2">
                <div className="w-full px-3 py-2 rounded-lg border border-dashed border-[#0F766E] bg-[#F0FDFA] text-slate-900 font-semibold">
                  (1) {slotPreview('q3_1')}
                </div>
                <div className="text-slate-500 text-xs">↑ تتحكم فيها ↑</div>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="w-full px-3 py-2 rounded-lg border border-dashed border-[#0F766E] bg-[#F0FDFA] text-slate-900 font-semibold">
                  (2) {slotPreview('q3_2')}
                </div>
                <div className="text-slate-500 text-xs">↓ تتضمن ↓</div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6 w-full max-w-2xl text-center pt-1">
              <div className="border border-slate-200 rounded-xl p-3 bg-slate-50 space-y-2">
                <div className="font-bold text-slate-900">أنظمة التشغيل</div>
                <div className="text-xs text-slate-600">
                  (4) <span className="font-semibold text-[#0F766E]">{slotPreview('q3_4')}</span> ← واجهة المستخدم الرسومية (GUI) ← (5){' '}
                  <span className="font-semibold text-[#0F766E]">{slotPreview('q3_5')}</span> ← المستخدم
                </div>
                <div className="text-xs text-slate-600 border-t border-slate-200 pt-2">
                  (6) <span className="font-semibold text-[#0F766E]">{slotPreview('q3_6')}</span> ← مقدار الذاكرة + وقت وحدة المعالجة المركزية ← (7){' '}
                  <span className="font-semibold text-[#0F766E]">{slotPreview('q3_7')}</span>
                </div>
              </div>
              <div className="border border-slate-200 rounded-xl p-3 bg-slate-50 flex flex-col justify-center gap-2">
                <div className="font-bold text-slate-900">التطبيقات</div>
                <div className="text-xs text-slate-500">مثل</div>
                <div className="flex flex-col gap-1.5">
                  <span className="px-2.5 py-1 rounded bg-white border border-slate-200 text-slate-800">لعبة كرة القدم</span>
                  <span className="px-2.5 py-1 rounded border border-dashed border-[#0F766E] bg-[#F0FDFA] text-slate-900 font-semibold">
                    (3) {slotPreview('q3_3')}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Selectors for each blank */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {question.blanks.map((blank, idx) => {
            const val = answers[blank.id] || '';
            const correctWord = question.wordBank.find((w) => w.value === blank.correct);
            return (
              <div key={blank.id} className="bg-white border border-slate-200 rounded-xl p-4">
                <label
                  htmlFor={blank.id}
                  className="block text-sm font-semibold text-slate-800 mb-2"
                >
                  <span className="text-[#0F766E] tabular-nums ml-1">({idx + 1})</span>
                  {blank.label}
                </label>
                <select
                  id={blank.id}
                  disabled={locked}
                  value={val}
                  onChange={(e) => onChange(blank.id, e.target.value)}
                  className="w-full px-3 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F766E]/30 focus:border-[#0F766E] disabled:bg-slate-100 disabled:cursor-not-allowed"
                >
                  <option value="">-- اختاري الكلمة المناسبة --</option>
                  {question.wordBank.map((w) => (
                    <option key={w.value} value={w.value}>
                      {w.value}. {w.text}
                    </option>
                  ))}
                </select>
                {showCorrections && (
                  <StatusFeedback
                    isCorrect={val === blank.correct}
                    correctLabel={correctWord ? `${correctWord.value}. ${correctWord.text}` : blank.correct}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (question.type === 'excel_icons') {
    return (
      <div className="space-y-4">
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-1.5 text-sm text-slate-700">
          <div className="font-semibold text-slate-900 mb-2">قائمة التنسيقات المتاحة:</div>
          {question.descriptions.map((d) => (
            <div key={d.value}>{d.text}</div>
          ))}
        </div>

        <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl bg-white overflow-hidden">
          {question.items.map((item) => {
            const val = answers[item.id] || '';
            const correctDesc = question.descriptions.find((d) => d.value === item.correct);
            return (
              <div key={item.id} className="p-4 flex flex-col md:flex-row md:items-center gap-4">
                <div className="flex items-center gap-3 md:w-56 shrink-0">
                  <ExcelRibbonSvg iconKey={item.iconKey} />
                  <span className="text-sm font-semibold text-slate-900">{item.shortLabel}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <select
                    disabled={locked}
                    value={val}
                    onChange={(e) => onChange(item.id, e.target.value)}
                    className="w-full px-3 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F766E]/30 focus:border-[#0F766E] disabled:bg-slate-100 disabled:cursor-not-allowed"
                  >
                    <option value="">-- اختاري الوظيفة المناسبة للزر --</option>
                    {question.descriptions.map((d) => (
                      <option key={d.value} value={d.value}>
                        {d.text}
                      </option>
                    ))}
                  </select>
                  {showCorrections && (
                    <StatusFeedback
                      isCorrect={val === item.correct}
                      correctLabel={correctDesc?.text || item.correct}
                    />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (question.type === 'flowchart_match') {
    return (
      <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl bg-white overflow-hidden">
        {question.items.map((item) => {
          const val = answers[item.id] || '';
          const correctTarget = question.targets.find((t) => t.value === item.correct);
          return (
            <div key={item.id} className="p-4 flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="flex items-center gap-3 sm:w-64 shrink-0">
                <FlowchartShapeSvg shape={item.shape} />
                <span className="text-xs text-slate-600 leading-snug">{item.shapeName}</span>
              </div>
              <div className="flex-1 min-w-0">
                <select
                  disabled={locked}
                  value={val}
                  onChange={(e) => onChange(item.id, e.target.value)}
                  className="w-full px-3 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F766E]/30 focus:border-[#0F766E] disabled:bg-slate-100 disabled:cursor-not-allowed"
                >
                  <option value="">-- اختاري ما يمثّله هذا الشكل --</option>
                  {question.targets.map((t) => (
                    <option key={t.value} value={t.value}>
                      {t.text}
                    </option>
                  ))}
                </select>
                {showCorrections && (
                  <StatusFeedback
                    isCorrect={val === item.correct}
                    correctLabel={correctTarget?.text || item.correct}
                  />
                )}
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  if (question.type === 'sequence_order') {
    return (
      <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl bg-white overflow-hidden">
        {question.items.map((item) => {
          const val = answers[item.id] || '';
          return (
            <div key={item.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex-1 min-w-0">
                <p className="text-sm sm:text-[15px] text-slate-900 leading-relaxed">{item.stepText}</p>
                {showCorrections && (
                  <StatusFeedback
                    isCorrect={val === item.correctOrder}
                    correctLabel={`الترتيب رقم ${item.correctOrder}`}
                  />
                )}
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                {['1', '2', '3', '4'].map((num) => (
                  <button
                    key={num}
                    type="button"
                    disabled={locked}
                    onClick={() => onChange(item.id, num)}
                    className={`w-10 h-10 rounded-lg border text-sm font-bold tabular-nums transition-colors cursor-pointer disabled:cursor-not-allowed ${
                      val === num
                        ? 'bg-[#0F766E] text-white border-[#0F766E]'
                        : 'bg-white text-slate-700 border-slate-300 hover:border-[#0F766E] hover:text-[#0F766E]'
                    }`}
                  >
                    {num}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  if (question.type === 'python_types') {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {question.types.map((t) => (
            <div key={t.value} className="bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-sm font-semibold text-slate-800 text-center">
              {t.text}
            </div>
          ))}
        </div>
        <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl bg-white overflow-hidden">
          {question.items.map((item) => {
            const val = answers[item.id] || '';
            const correctType = question.types.find((t) => t.value === item.correct);
            return (
              <div key={item.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex-1">
                  <span className="code-ltr inline-block bg-slate-900 text-emerald-300 px-4 py-1.5 rounded-lg text-sm font-semibold">
                    {item.valueText}
                  </span>
                  {showCorrections && (
                    <div className="mt-1">
                      <StatusFeedback
                        isCorrect={val === item.correct}
                        correctLabel={correctType?.text || item.correct}
                      />
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-2 shrink-0 flex-wrap">
                  {question.types.map((t) => (
                    <button
                      key={t.value}
                      type="button"
                      disabled={locked}
                      onClick={() => onChange(item.id, t.value)}
                      className={`px-3 py-2 rounded-lg border text-xs sm:text-sm font-semibold transition-colors cursor-pointer disabled:cursor-not-allowed whitespace-nowrap ${
                        val === t.value
                          ? 'bg-[#0F766E] text-white border-[#0F766E]'
                          : 'bg-white text-slate-700 border-slate-300 hover:border-[#0F766E]'
                      }`}
                    >
                      {t.value}. {t.value === '1' ? 'integer' : t.value === '2' ? 'float' : 'string'}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // turtle_code
  const blankSelect = (id: string) => {
    const b = question.blanks.find((x) => x.id === id);
    if (!b) return null;
    const val = answers[id] || '';
    const isCorrect = val === b.correct;
    return (
      <span className="inline-flex items-center gap-1 mx-0.5 align-middle">
        <select
          aria-label={`فراغ ${b.number}: ${b.label}`}
          disabled={locked}
          value={val}
          onChange={(e) => onChange(id, e.target.value)}
          className={`code-ltr text-xs sm:text-sm px-2 py-0.5 rounded border font-semibold focus:outline-none focus:ring-2 focus:ring-teal-400 disabled:opacity-90 disabled:cursor-not-allowed ${
            showCorrections
              ? isCorrect
                ? 'bg-emerald-900/70 border-emerald-400 text-emerald-100'
                : 'bg-rose-900/70 border-rose-400 text-rose-100'
              : val
                ? 'bg-teal-900/80 border-teal-400 text-teal-100'
                : 'bg-slate-800 border-slate-500 text-amber-300'
          }`}
        >
          <option value="">({b.number})</option>
          {b.options.map((opt) => (
            <option key={opt} value={opt} className="bg-slate-900 text-white">
              {opt}
            </option>
          ))}
        </select>
      </span>
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <div className="lg:col-span-8 bg-slate-900 text-slate-100 rounded-xl p-5 overflow-x-auto">
        <div className="text-xs text-slate-400 mb-3 flex items-center gap-1.5 justify-end">
          <HelpCircle className="w-3.5 h-3.5" />
          <span>اختاري الكلمة المناسبة داخل كل قائمة في الكود أدناه</span>
        </div>
        <div className="code-ltr text-left text-xs sm:text-sm leading-8 space-y-0.5 min-w-[300px]">
          <div className="text-emerald-300">from turtle import *</div>
          <div>t = Turtle()</div>
          <div>t.shapesize(2)</div>
          <div className="h-2" />
          <div>t.color(&quot;{blankSelect('q14_1')}&quot;)</div>
          <div>t.begin_fill()</div>
          <div>t.circle(100)</div>
          <div>t.fillcolor(&quot;{blankSelect('q14_2')}&quot;)</div>
          <div>t.end_fill()</div>
          <div>t.penup()</div>
          <div className="h-2" />
          <div>t.goto(-40, 100)</div>
          <div>t.color(&quot;{blankSelect('q14_3')}&quot;)</div>
          <div>t.begin_{blankSelect('q14_4')}()</div>
          <div>t.circle(15)</div>
          <div>t.color(&quot;{blankSelect('q14_5')}&quot;)</div>
          <div>t.end_fill()</div>
          <div>t.{blankSelect('q14_6')}()</div>
          <div className="h-2" />
          <div>t.goto(40, 100)</div>
          <div>t.{blankSelect('q14_7')}()</div>
          <div>t.color(&quot;{blankSelect('q14_8')}&quot;)</div>
          <div>t.begin_fill()</div>
          <div>t.circle(15)</div>
          <div>t.color(&quot;{blankSelect('q14_9')}&quot;)</div>
          <div>t.{blankSelect('q14_10')}fill()</div>
          <div>t.penup()</div>
          <div className="h-2" />
          <div>t.goto(-40, 60)</div>
          <div>t.{blankSelect('q14_11')}()</div>
          <div>t.pensize({blankSelect('q14_12')})</div>
          <div>t.right(90)</div>
          <div>t.circle(40, 180)</div>
          <div>t.penup()</div>
          <div>t.{blankSelect('q14_13')}</div>
        </div>
      </div>

      <div className="lg:col-span-4 space-y-4">
        <TurtleSmileyPreview answers={answers} />
        {showCorrections && (
          <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-1.5 text-xs">
            <div className="font-bold text-slate-900 mb-2">الإجابات الصحيحة للفراغات:</div>
            {question.blanks.map((b) => {
              const ok = answers[b.id] === b.correct;
              return (
                <div key={b.id} className="flex items-center justify-between gap-2">
                  <span className="text-slate-600">
                    ({b.number}) {b.label}
                  </span>
                  <span className={`code-ltr font-semibold ${ok ? 'text-emerald-700' : 'text-rose-700'}`}>
                    {b.correct}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
