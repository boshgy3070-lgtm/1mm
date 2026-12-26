import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Lock,
  Save,
  Send,
} from 'lucide-react';
import { evaluateAnswers, getStageItemIds, STAGES } from '../data/questions';
import {
  completeStudentJourney,
  saveStudentProgress,
} from '../services/firestoreService';
import type { SchoolSettings, SubmissionRecord } from '../types';
import { CertificateView } from './CertificateView';
import { InteractiveQuestionWidget } from './InteractiveQuestionWidgets';

interface StudentJourneyProps {
  submission: SubmissionRecord;
  settings: SchoolSettings;
  onSubmissionUpdate: (updated: SubmissionRecord) => void;
  onExitHome: () => void;
  onOpenLeaderboard: () => void;
}

export const StudentJourney: React.FC<StudentJourneyProps> = ({
  submission,
  settings,
  onSubmissionUpdate,
  onExitHome,
  onOpenLeaderboard,
}) => {
  const [answers, setAnswers] = useState<Record<string, string>>(submission.answers || {});
  const [stageIndex, setStageIndex] = useState<number>(submission.currentStage || 0);
  const [savingState, setSavingState] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');
  const [saveError, setSaveError] = useState<string>('');
  const [showConfirmFinish, setShowConfirmFinish] = useState(false);
  const [finishing, setFinishing] = useState(false);
  const [showCertificate, setShowCertificate] = useState(false);
  const [showReviewAnswers, setShowReviewAnswers] = useState(submission.status === 'completed');

  const isLocked = submission.status === 'completed';
  const currentStage = STAGES[stageIndex];
  const saveTimerRef = useRef<number | null>(null);
  const latestSubmissionRef = useRef(submission);
  latestSubmissionRef.current = submission;

  useEffect(() => {
    setAnswers(submission.answers || {});
    if (submission.status === 'completed') {
      setShowReviewAnswers(true);
    }
  }, [submission.id, submission.status]);

  useEffect(() => {
    return () => {
      if (saveTimerRef.current) window.clearTimeout(saveTimerRef.current);
    };
  }, []);

  const stats = useMemo(() => evaluateAnswers(answers), [answers]);

  const stageProgress = useMemo(
    () =>
      STAGES.map((stage) => {
        const ids = getStageItemIds(stage);
        const answered = ids.filter((id) => answers[id] !== undefined && answers[id] !== '').length;
        return {
          id: stage.id,
          total: ids.length,
          answered,
          complete: answered === ids.length && ids.length > 0,
        };
      }),
    [answers],
  );

  const persistProgress = async (nextStage: number, nextAnswers: Record<string, string>) => {
    if (latestSubmissionRef.current.status === 'completed') return;
    setSavingState('saving');
    setSaveError('');
    try {
      const updated = await saveStudentProgress(latestSubmissionRef.current, nextStage, nextAnswers);
      onSubmissionUpdate(updated);
      setSavingState('saved');
    } catch (err) {
      setSavingState('error');
      setSaveError(err instanceof Error ? err.message : 'تعذّر حفظ التقدم مؤقتاً.');
    }
  };

  const scheduleSave = (nextStage: number, nextAnswers: Record<string, string>) => {
    if (isLocked) return;
    if (saveTimerRef.current) window.clearTimeout(saveTimerRef.current);
    setSavingState('saving');
    saveTimerRef.current = window.setTimeout(() => {
      void persistProgress(nextStage, nextAnswers);
    }, 900);
  };

  const handleAnswerChange = (itemId: string, value: string) => {
    if (isLocked) return;
    const nextAnswers = { ...answers, [itemId]: value };
    setAnswers(nextAnswers);
    scheduleSave(stageIndex, nextAnswers);
  };

  const handleStageSwitch = async (nextIndex: number) => {
    if (nextIndex < 0 || nextIndex >= STAGES.length) return;
    if (saveTimerRef.current) {
      window.clearTimeout(saveTimerRef.current);
      saveTimerRef.current = null;
    }
    setStageIndex(nextIndex);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (!isLocked) {
      await persistProgress(nextIndex, answers);
    }
  };

  const handleFinishJourney = async () => {
    if (isLocked || finishing) return;
    if (saveTimerRef.current) {
      window.clearTimeout(saveTimerRef.current);
      saveTimerRef.current = null;
    }
    setFinishing(true);
    setSaveError('');
    try {
      const completed = await completeStudentJourney(latestSubmissionRef.current, stageIndex, answers);
      onSubmissionUpdate(completed);
      setShowConfirmFinish(false);
      setShowReviewAnswers(true);
      setShowCertificate(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setSaveError(err instanceof Error ? err.message : 'تعذّر إكمال الرحلة. حاولي مرة أخرى.');
    } finally {
      setFinishing(false);
    }
  };

  if (showCertificate && isLocked) {
    return (
      <CertificateView
        submission={submission}
        settings={settings}
        onBack={() => setShowCertificate(false)}
        backLabel="مراجعة إجاباتي"
      />
    );
  }

  return (
    <div className="space-y-6 animate-stage-in">
      {/* Compact Session Header */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-600 mb-1">
            <span>{submission.participantType === 'group' ? 'مجموعة' : 'طالبة'}</span>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-[#0F766E]">{submission.className}</span>
            <span aria-hidden="true">·</span>
            <span>{settings.schoolName}</span>
          </div>
          <h1 className="font-display text-xl sm:text-2xl font-bold text-slate-900 truncate">
            {submission.studentName}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="text-sm text-slate-700 tabular-nums">
            <span className="text-slate-500 ml-1">الأسئلة المجابة:</span>
            <strong className="text-slate-900">
              {stats.answeredCount} / {submission.totalQuestions}
            </strong>
          </div>

          {!isLocked && (
            <div className="text-xs text-slate-500 flex items-center gap-1.5">
              <Save className="w-3.5 h-3.5 text-[#0F766E]" />
              {savingState === 'saving' && <span>جارٍ الحفظ...</span>}
              {savingState === 'saved' && <span>تم الحفظ تلقائياً</span>}
              {savingState === 'error' && <span className="text-rose-600">تعذّر الحفظ</span>}
              {savingState === 'idle' && <span>الحفظ التلقائي مفعل</span>}
            </div>
          )}

          {isLocked && (
            <button
              type="button"
              onClick={() => setShowCertificate(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#B45309] text-white text-sm font-semibold hover:bg-[#92400E] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Award className="w-4 h-4" />
              شهادة الإنجاز
            </button>
          )}
        </div>
      </div>

      {/* Completed Lock Banner */}
      {isLocked && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Lock className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
            <div>
              <h2 className="text-base font-bold text-emerald-950">
                تم إكمال الرحلة وإقفال الإجابات نهائياً
              </h2>
              <p className="text-sm text-emerald-900/80 mt-0.5">
                وصلت إجاباتك إلى المعلمة ({settings.teacherName}) ولا يمكن التعديل عليها بعد الإكمال. حصلتِ على{' '}
                <strong className="tabular-nums">
                  {submission.score} / {submission.maxScore} ({stats.percentage}%)
                </strong>
                .
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0 flex-wrap">
            <button
              type="button"
              onClick={onOpenLeaderboard}
              className="px-4 py-2 rounded-lg border border-emerald-300 bg-white text-emerald-900 text-sm font-semibold hover:bg-emerald-100/60 transition-colors cursor-pointer whitespace-nowrap"
            >
              لوحة الصدارة
            </button>
            <button
              type="button"
              onClick={() => setShowCertificate(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0F766E] text-white text-sm font-semibold hover:bg-[#115E59] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Award className="w-4 h-4" />
              طباعة الشهادة
            </button>
          </div>
        </div>
      )}

      {/* Stage Stepper */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
        {STAGES.map((stage, idx) => {
          const prog = stageProgress[idx];
          const active = idx === stageIndex;
          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => void handleStageSwitch(idx)}
              className={`text-right p-3 rounded-xl border transition-colors cursor-pointer ${
                active
                  ? 'bg-[#0F766E] text-white border-[#0F766E]'
                  : prog.complete
                    ? 'bg-emerald-50 text-emerald-950 border-emerald-200 hover:bg-emerald-100/60'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center justify-between gap-1 text-xs mb-1">
                <span className={`font-semibold tabular-nums ${active ? 'text-teal-100' : 'text-slate-500'}`}>
                  المرحلة {idx + 1}
                </span>
                {prog.complete && (
                  <CheckCircle2 className={`w-4 h-4 ${active ? 'text-white' : 'text-emerald-600'}`} />
                )}
              </div>
              <div className="text-sm font-bold truncate">{stage.shortTitle}</div>
              <div className={`text-xs mt-1 tabular-nums ${active ? 'text-teal-100' : 'text-slate-500'}`}>
                {prog.answered} / {prog.total}
              </div>
            </button>
          );
        })}
      </div>

      {/* Stage Content */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-8 space-y-8">
        <div className="border-b border-slate-200 pb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <div className="text-xs text-slate-500 mb-1">
              {currentStage.pages} · إجمالي فقرات المرحلة:{' '}
              <span className="tabular-nums">{currentStage.totalItems}</span>
            </div>
            <h2 className="font-display text-2xl font-extrabold text-slate-900">
              {currentStage.title}
            </h2>
            <p className="text-sm text-slate-600 mt-1">{currentStage.subtitle}</p>
          </div>
          {isLocked && (
            <div className="text-sm font-bold text-[#0F766E] tabular-nums shrink-0">
              درجة هذه المرحلة: {submission.stageScores?.[currentStage.id] ?? 0} / {currentStage.totalItems}
            </div>
          )}
        </div>

        {saveError && (
          <div className="flex items-center gap-2 text-sm text-rose-700 bg-rose-50 border border-rose-200 rounded-lg px-4 py-3">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{saveError}</span>
          </div>
        )}

        <div className="space-y-10">
          {currentStage.questions.map((question) => (
            <section key={question.id} className="space-y-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <span className="text-xs font-semibold text-[#0F766E]">
                    {question.questionNumber} · {question.pageRef}
                  </span>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900 mt-0.5">
                    {question.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-1">{question.instructions}</p>
                </div>
              </div>
              <InteractiveQuestionWidget
                question={question}
                answers={answers}
                locked={isLocked}
                showCorrections={showReviewAnswers && isLocked}
                onChange={handleAnswerChange}
              />
            </section>
          ))}
        </div>

        {/* Stage Footer Navigation */}
        <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={stageIndex === 0}
              onClick={() => void handleStageSwitch(stageIndex - 1)}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-700 text-sm font-semibold hover:bg-slate-50 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap"
            >
              <ArrowRight className="w-4 h-4" />
              المرحلة السابقة
            </button>
            <button
              type="button"
              onClick={onExitHome}
              className="px-4 py-2.5 rounded-lg text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer whitespace-nowrap"
            >
              العودة للرئيسية
            </button>
          </div>

          <div className="flex items-center gap-2">
            {stageIndex < STAGES.length - 1 ? (
              <button
                type="button"
                onClick={() => void handleStageSwitch(stageIndex + 1)}
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-6 py-2.5 rounded-lg bg-[#0F766E] text-white text-sm font-semibold hover:bg-[#115E59] transition-colors cursor-pointer whitespace-nowrap"
              >
                المرحلة التالية
                <ArrowLeft className="w-4 h-4" />
              </button>
            ) : !isLocked ? (
              <button
                type="button"
                onClick={() => setShowConfirmFinish(true)}
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-[#0F766E] text-white text-sm font-semibold hover:bg-[#115E59] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Send className="w-4 h-4" />
                إنهاء الرحلة وإرسال الإجابات
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setShowCertificate(true)}
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-[#B45309] text-white text-sm font-semibold hover:bg-[#92400E] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Award className="w-4 h-4" />
                عرض شهادة الإنجاز
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Confirm Final Submission Modal */}
      {showConfirmFinish && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-[2px] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white border border-slate-200 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-xl">
            <div className="flex items-start gap-3">
              <Lock className="w-6 h-6 text-[#0F766E] shrink-0 mt-0.5" />
              <div>
                <h3 className="font-display text-lg font-bold text-slate-900">
                  تأكيد إنهاء الرحلة وإقفال الإجابات
                </h3>
                <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                  أجبتِ حتى الآن على{' '}
                  <strong className="tabular-nums text-slate-900">
                    {stats.answeredCount} من أصل {submission.totalQuestions}
                  </strong>{' '}
                  فقرة. بعد الإرسال النهائي <strong>لن تتمكني من تعديل إجاباتك</strong> وستظهر نتيجتك مباشرةً لدى المعلمة مع إمكانية طباعة شهادة الإنجاز باسمك.
                </p>
              </div>
            </div>

            {stats.answeredCount < submission.totalQuestions && (
              <div className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3.5 py-2.5">
                تنبيه: توجد{' '}
                <strong className="tabular-nums">{submission.totalQuestions - stats.answeredCount}</strong>{' '}
                فقرات غير مجابة بعد، يمكنكِ العودة لإكمالها أو الإرسال الآن.
              </div>
            )}

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                disabled={finishing}
                onClick={() => setShowConfirmFinish(false)}
                className="px-4 py-2 rounded-lg border border-slate-300 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                مراجعة الأسئلة
              </button>
              <button
                type="button"
                disabled={finishing}
                onClick={() => void handleFinishJourney()}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-[#0F766E] text-white text-sm font-semibold hover:bg-[#115E59] transition-colors cursor-pointer disabled:opacity-60"
              >
                <CheckCircle2 className="w-4 h-4" />
                {finishing ? 'جارٍ الإرسال...' : 'تأكيد وإصدار الشهادة'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
