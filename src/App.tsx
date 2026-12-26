import React, { useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import {
  AlertCircle,
  ArrowLeft,
  Award,
  BookOpen,
  CheckCircle2,
  Lock,
  Play,
  Trophy,
  User as UserIcon,
  Users,
} from 'lucide-react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { LeaderboardView } from './components/LeaderboardView';
import { StudentJourney } from './components/StudentJourney';
import { TeacherDashboard } from './components/TeacherDashboard';
import { STAGES } from './data/questions';
import { auth } from './firebase';
import {
  createStudentSession,
  getSchoolSettings,
  getSubmissionById,
  sanitizeName,
  subscribeLeaderboard,
} from './services/firestoreService';
import {
  ALLOWED_CLASSES,
  DEFAULT_SCHOOL_SETTINGS,
  type ClassName,
  type LeaderboardEntry,
  type ParticipantType,
  type SchoolSettings,
  type SubmissionRecord,
} from './types';

type ViewMode = 'home' | 'journey' | 'leaderboard' | 'teacher';

const ACTIVE_SESSION_STORAGE_KEY = 'digital_skills_active_submission_id';

function DigitalSkillsApp() {
  const [view, setView] = useState<ViewMode>('home');
  const [authUser, setAuthUser] = useState<User | null>(null);
  const [settings, setSettings] = useState<SchoolSettings>(DEFAULT_SCHOOL_SETTINGS);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [leaderboardLoading, setLeaderboardLoading] = useState(true);

  const [activeSubmission, setActiveSubmission] = useState<SubmissionRecord | null>(null);
  const [restoringSession, setRestoringSession] = useState(true);

  // Entry form state
  const [participantType, setParticipantType] = useState<ParticipantType>('student');
  const [studentName, setStudentName] = useState('');
  const [className, setClassName] = useState<ClassName>('1م / أ');
  const [starting, setStarting] = useState(false);
  const [formError, setFormError] = useState('');

  useEffect(() => {
    const unsubAuth = onAuthStateChanged(auth, (u) => {
      setAuthUser(u);
    });
    return unsubAuth;
  }, []);

  useEffect(() => {
    void getSchoolSettings().then((s) => setSettings(s));
  }, []);

  useEffect(() => {
    const unsub = subscribeLeaderboard(
      (rows) => {
        setLeaderboard(rows);
        setLeaderboardLoading(false);
      },
      () => {
        setLeaderboardLoading(false);
      },
    );
    return unsub;
  }, []);

  useEffect(() => {
    const savedId = window.localStorage.getItem(ACTIVE_SESSION_STORAGE_KEY);
    if (!savedId) {
      setRestoringSession(false);
      return;
    }
    void getSubmissionById(savedId)
      .then((rec) => {
        if (rec) {
          setActiveSubmission(rec);
        } else {
          window.localStorage.removeItem(ACTIVE_SESSION_STORAGE_KEY);
        }
      })
      .catch(() => {
        window.localStorage.removeItem(ACTIVE_SESSION_STORAGE_KEY);
      })
      .finally(() => {
        setRestoringSession(false);
      });
  }, []);

  const duplicateWarning = useMemo(() => {
    const cleaned = sanitizeName(studentName).toLowerCase();
    if (cleaned.length < 2) return null;
    return leaderboard.find(
      (entry) =>
        entry.studentName.trim().replace(/\s+/g, ' ').toLowerCase() === cleaned &&
        entry.className === className,
    );
  }, [studentName, className, leaderboard]);

  const handleStartJourney = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = sanitizeName(studentName);
    if (cleaned.length < 2) {
      setFormError('يرجى كتابة اسم الطالبة أو المجموعة (حرفين على الأقل).');
      return;
    }
    setFormError('');
    setStarting(true);
    try {
      const created = await createStudentSession(cleaned, className, participantType);
      setActiveSubmission(created);
      window.localStorage.setItem(ACTIVE_SESSION_STORAGE_KEY, created.id);
      setView('journey');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'تعذّر بدء الرحلة. يرجى المحاولة مجدداً.');
    } finally {
      setStarting(false);
    }
  };

  const handleSubmissionUpdate = (updated: SubmissionRecord) => {
    setActiveSubmission(updated);
    window.localStorage.setItem(ACTIVE_SESSION_STORAGE_KEY, updated.id);
  };

  const handlePrimaryCta = () => {
    if (activeSubmission) {
      setView('journey');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setView('home');
      window.setTimeout(() => {
        document.getElementById('student-name-input')?.focus();
      }, 60);
    }
  };

  const completedCount = useMemo(
    () => leaderboard.filter((e) => e.status === 'completed').length,
    [leaderboard],
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F8FB] text-[#0F172A]" dir="rtl">
      {/* Top Bar Contract: Single-row 3-zone header */}
      <header className="no-print sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Single text brand wordmark */}
          <button
            type="button"
            onClick={() => setView('home')}
            className="font-display text-lg font-extrabold text-slate-900 hover:text-[#0F766E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {settings.journeyTitle}
          </button>

          {/* Zone 2: Concise single-line navigation links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <button
              type="button"
              onClick={() => setView('home')}
              className={`hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                view === 'home' ? 'text-[#0F766E] font-bold' : ''
              }`}
            >
              الرئيسية
            </button>
            <button
              type="button"
              onClick={() => setView('leaderboard')}
              className={`hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                view === 'leaderboard' ? 'text-[#0F766E] font-bold' : ''
              }`}
            >
              لوحة الصدارة
            </button>
            <button
              type="button"
              onClick={() => setView('teacher')}
              className={`hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                view === 'teacher' ? 'text-[#0F766E] font-bold' : ''
              }`}
            >
              بوابة المعلمة
            </button>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handlePrimaryCta}
              className="px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#0F766E] rounded-lg hover:bg-[#115E59] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {activeSubmission
                ? activeSubmission.status === 'completed'
                  ? 'عرض شهادتي'
                  : 'متابعة رحلتي'
                : 'ابدئي الرحلة'}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
        {/* Compact mobile navigation row inside page body (never clutters top bar) */}
        <div className="no-print flex md:hidden items-center gap-2 mb-6 overflow-x-auto pb-1">
          {(
            [
              { id: 'home', label: 'الرئيسية' },
              { id: 'leaderboard', label: 'لوحة الصدارة' },
              { id: 'teacher', label: 'بوابة المعلمة' },
            ] as const
          ).map((nav) => (
            <button
              key={nav.id}
              type="button"
              onClick={() => setView(nav.id)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer border ${
                view === nav.id
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-700 border-slate-200'
              }`}
            >
              {nav.label}
            </button>
          ))}
        </div>

        {view === 'home' && (
          <div className="space-y-12 animate-stage-in">
            {/* Balanced Hero Split */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
                <div className="text-sm font-semibold text-[#0F766E]">
                  {settings.schoolName} · {settings.teacherTitle} / أ. {settings.teacherName}
                </div>

                <h1
                  className="font-display font-extrabold text-slate-900 leading-[1.22]"
                  style={{ fontSize: 'clamp(2rem, 3.8vw, 3.25rem)', textWrap: 'balance' }}
                >
                  رحلة تعليمية تفاعلية في مادة {settings.subjectName}
                </h1>

                <p className="text-base sm:text-lg text-slate-600 leading-8 max-w-2xl">
                  اختبري فهمكِ لدروس الصف الأول المتوسط عبر خمس مراحل تفاعلية شائقة تغطي جميع أسئلة «اختبر نفسك». تُرسل إجاباتكِ مباشرةً إلى المعلمة، وعند إكمال الرحلة تُقفل الإجابات وتحصلين فوراً على شهادة إنجاز قابلة للطباعة باسمكِ.
                </p>

                <div className="grid grid-cols-3 gap-4 max-w-lg pt-2 border-t border-slate-200">
                  <div>
                    <div className="font-display text-2xl font-extrabold text-slate-900 tabular-nums">5</div>
                    <div className="text-xs text-slate-600 mt-0.5">مراحل تفاعلية</div>
                  </div>
                  <div>
                    <div className="font-display text-2xl font-extrabold text-slate-900 tabular-nums">14</div>
                    <div className="text-xs text-slate-600 mt-0.5">سؤالاً من الكتاب</div>
                  </div>
                  <div>
                    <div className="font-display text-2xl font-extrabold text-[#0F766E] tabular-nums">
                      {completedCount}
                    </div>
                    <div className="text-xs text-slate-600 mt-0.5">رحلة مكتملة</div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => setView('leaderboard')}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm font-semibold text-slate-800 hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    <Trophy className="w-4 h-4 text-[#B45309]" />
                    استعراض لوحة الصدارة
                  </button>
                  <button
                    type="button"
                    onClick={() => setView('teacher')}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-slate-700 hover:text-[#0F766E] transition-colors cursor-pointer"
                  >
                    الدخول لبوابة المعلمة
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Entry Card */}
              <div className="lg:col-span-5 flex flex-col gap-4">
                {!restoringSession && activeSubmission && (
                  <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5 space-y-3">
                    <div className="flex items-start gap-2.5">
                      {activeSubmission.status === 'completed' ? (
                        <Award className="w-5 h-5 text-[#B45309] shrink-0 mt-0.5" />
                      ) : (
                        <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                      )}
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-emerald-800">
                          {activeSubmission.status === 'completed' ? 'رحلتكِ مكتملة ومقفلة' : 'لديكِ رحلة قيد الحل'}
                        </div>
                        <div className="font-bold text-slate-900 truncate mt-0.5">
                          {activeSubmission.studentName} · {activeSubmission.className}
                        </div>
                        <div className="text-xs text-slate-600 mt-0.5 tabular-nums">
                          {activeSubmission.completedStages}/{activeSubmission.totalStages} مراحل · الدرجة الحالية{' '}
                          {activeSubmission.score}/{activeSubmission.maxScore}
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setView('journey')}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800 transition-colors cursor-pointer"
                    >
                      {activeSubmission.status === 'completed' ? (
                        <>
                          <Award className="w-4 h-4" />
                          مراجعة الإجابات وطباعة الشهادة
                        </>
                      ) : (
                        <>
                          <Play className="w-4 h-4" />
                          متابعة الرحلة من حيث توقفتِ
                        </>
                      )}
                    </button>
                  </div>
                )}

                <form
                  onSubmit={(e) => void handleStartJourney(e)}
                  className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 space-y-5 flex-1 flex flex-col justify-between"
                >
                  <div className="space-y-5">
                    <div>
                      <h2 className="font-display text-xl font-extrabold text-slate-900">
                        تسجيل دخول الطالبة أو المجموعة
                      </h2>
                      <p className="text-xs text-slate-600 mt-1">
                        اكتبي اسمكِ الثلاثي أو اسم المجموعة واختاري فصلكِ للبدء فوراً.
                      </p>
                    </div>

                    {/* Individual / Group segmented control */}
                    <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg">
                      <button
                        type="button"
                        onClick={() => setParticipantType('student')}
                        className={`inline-flex items-center justify-center gap-1.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors cursor-pointer ${
                          participantType === 'student'
                            ? 'bg-white text-slate-900 shadow-sm'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        <UserIcon className="w-4 h-4" />
                        طالبة
                      </button>
                      <button
                        type="button"
                        onClick={() => setParticipantType('group')}
                        className={`inline-flex items-center justify-center gap-1.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors cursor-pointer ${
                          participantType === 'group'
                            ? 'bg-white text-slate-900 shadow-sm'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        <Users className="w-4 h-4" />
                        مجموعة
                      </button>
                    </div>

                    <div>
                      <label htmlFor="student-name-input" className="block text-sm font-semibold text-slate-800 mb-1.5">
                        {participantType === 'group' ? 'اسم المجموعة' : 'اسم الطالبة'}
                      </label>
                      <input
                        id="student-name-input"
                        type="text"
                        maxLength={80}
                        value={studentName}
                        onChange={(e) => setStudentName(e.target.value)}
                        placeholder={
                          participantType === 'group' ? 'مثال: مجموعة النجوم' : 'مثال: سارة العتيبي'
                        }
                        className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F766E]/30 focus:border-[#0F766E]"
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="student-class-select" className="block text-sm font-semibold text-slate-800 mb-1.5">
                        اختيار الفصل
                      </label>
                      <select
                        id="student-class-select"
                        value={className}
                        onChange={(e) => setClassName(e.target.value as ClassName)}
                        className="w-full px-4 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F766E]/30 focus:border-[#0F766E]"
                      >
                        {ALLOWED_CLASSES.map((cls) => (
                          <option key={cls} value={cls}>
                            {cls}
                          </option>
                        ))}
                      </select>
                    </div>

                    {duplicateWarning && (
                      <div className="flex items-start gap-2 text-xs text-amber-900 bg-amber-50 border border-amber-200 rounded-lg px-3.5 py-2.5 leading-relaxed">
                        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-700" />
                        <span>
                          الاسم <strong>{duplicateWarning.studentName}</strong> مسجل مسبقاً في فصل{' '}
                          <strong>{duplicateWarning.className}</strong>. يمكنكِ إضافة اسم مميز لتفادي التكرار.
                        </span>
                      </div>
                    )}

                    {formError && (
                      <div className="flex items-center gap-2 text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-lg px-3.5 py-2.5">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{formError}</span>
                      </div>
                    )}
                  </div>

                  <div className="pt-4 space-y-2.5">
                    <button
                      type="submit"
                      disabled={starting}
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#0F766E] text-white text-sm font-bold hover:bg-[#115E59] transition-colors cursor-pointer disabled:opacity-60"
                    >
                      <Play className="w-4 h-4" />
                      {starting ? 'جارٍ إنشاء رحلتكِ...' : 'بدء الرحلة التعليمية'}
                    </button>
                    <p className="text-[11px] text-slate-500 flex items-center justify-center gap-1">
                      <Lock className="w-3 h-3" />
                      <span>تُقفل الإجابات تلقائياً فور إكمال الرحلة وإصدار الشهادة</span>
                    </p>
                  </div>
                </form>
              </div>
            </section>

            {/* 5-Stage Curriculum Overview */}
            <section className="space-y-4">
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-[#0F766E]" />
                <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900">
                  مراحل الرحلة التعليمية
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                {STAGES.map((stage, idx) => (
                  <div
                    key={stage.id}
                    className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between"
                  >
                    <div>
                      <div className="text-xs font-bold text-[#0F766E] tabular-nums mb-1.5">
                        المرحلة {idx + 1} · {stage.pages}
                      </div>
                      <h3 className="font-display text-base font-bold text-slate-900 leading-snug">
                        {stage.shortTitle}
                      </h3>
                      <p className="text-xs text-slate-600 mt-2 leading-relaxed">{stage.subtitle}</p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-500 tabular-nums">
                      {stage.questions.length} أسئلة · {stage.totalItems} فقرة
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {view === 'journey' && activeSubmission && (
          <StudentJourney
            submission={activeSubmission}
            settings={settings}
            onSubmissionUpdate={handleSubmissionUpdate}
            onExitHome={() => setView('home')}
            onOpenLeaderboard={() => setView('leaderboard')}
          />
        )}

        {view === 'journey' && !activeSubmission && (
          <div className="bg-white border border-slate-200 rounded-xl p-10 text-center max-w-md mx-auto">
            <p className="text-base font-semibold text-slate-900 mb-3">
              لم تسجّلي اسمكِ لبدء الرحلة بعد
            </p>
            <button
              type="button"
              onClick={() => setView('home')}
              className="px-5 py-2.5 rounded-lg bg-[#0F766E] text-white text-sm font-semibold hover:bg-[#115E59] cursor-pointer"
            >
              العودة لتسجيل الاسم
            </button>
          </div>
        )}

        {view === 'leaderboard' && (
          <LeaderboardView entries={leaderboard} loading={leaderboardLoading} />
        )}

        {view === 'teacher' && (
          <TeacherDashboard
            user={authUser}
            settings={settings}
            leaderboard={leaderboard}
            leaderboardLoading={leaderboardLoading}
            onSettingsUpdated={setSettings}
          />
        )}
      </main>

      {/* Quiet Footer */}
      <footer className="no-print border-t border-slate-200 bg-white mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-600">
          <span>
            {settings.schoolName} · إعداد {settings.teacherTitle} / أ. {settings.teacherName}
          </span>
          <span>
            {settings.journeyTitle} · الصف الأول المتوسط (1م / أ · 1م / ب)
          </span>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <DigitalSkillsApp />
    </ErrorBoundary>
  );
}
