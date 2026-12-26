import React, { useEffect, useMemo, useState } from 'react';
import { signInWithPopup, signOut, type User } from 'firebase/auth';
import {
  AlertCircle,
  ArrowLeftRight,
  Award,
  CheckCircle2,
  Download,
  Eye,
  LogOut,
  Save,
  Search,
  Settings,
  ShieldCheck,
  Trash2,
  Users,
  X,
  XCircle,
} from 'lucide-react';
import { ALL_ITEMS, getAnswerDisplayLabel, STAGES } from '../data/questions';
import { auth, googleProvider } from '../firebase';
import {
  deleteMultipleSubmissions,
  deleteStudentWithAnswers,
  saveSchoolSettings,
  subscribeAllSubmissions,
  transferStudentClass,
  updateTeacherNote,
} from '../services/firestoreService';
import {
  ALLOWED_CLASSES,
  type ClassName,
  type LeaderboardEntry,
  type SchoolSettings,
  type SubmissionRecord,
} from '../types';
import { CertificateView } from './CertificateView';
import { LeaderboardView } from './LeaderboardView';

const ADMIN_EMAIL = 'asab333asab@gmail.com';

interface TeacherDashboardProps {
  user: User | null;
  settings: SchoolSettings;
  leaderboard: LeaderboardEntry[];
  leaderboardLoading: boolean;
  onSettingsUpdated: (next: SchoolSettings) => void;
}

type TeacherTab = 'students' | 'leaderboard' | 'settings';

function normalizeGroupName(name: string): string {
  return name.trim().replace(/\s+/g, ' ').toLowerCase();
}

export const TeacherDashboard: React.FC<TeacherDashboardProps> = ({
  user,
  settings,
  leaderboard,
  leaderboardLoading,
  onSettingsUpdated,
}) => {
  const [teacherNameInput, setTeacherNameInput] = useState(settings.teacherName);
  const [selectedLoginClass, setSelectedLoginClass] = useState<'all' | ClassName>('all');
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState('');

  const [activeTab, setActiveTab] = useState<TeacherTab>('students');
  const [submissions, setSubmissions] = useState<SubmissionRecord[]>([]);
  const [loadingSubmissions, setLoadingSubmissions] = useState(false);
  const [dataError, setDataError] = useState('');

  const [classFilter, setClassFilter] = useState<'all' | ClassName>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'completed' | 'in_progress'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const [inspectedSubmission, setInspectedSubmission] = useState<SubmissionRecord | null>(null);
  const [noteDraft, setNoteDraft] = useState('');
  const [savingNote, setSavingNote] = useState(false);

  const [certificateSubmission, setCertificateSubmission] = useState<SubmissionRecord | null>(null);
  const [pendingDelete, setPendingDelete] = useState<SubmissionRecord | null>(null);
  const [pendingTransfer, setPendingTransfer] = useState<{
    record: SubmissionRecord;
    targetClass: ClassName;
  } | null>(null);
  const [showDuplicateModal, setShowDuplicateModal] = useState(false);
  const [actionBusy, setActionBusy] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  const [settingsForm, setSettingsForm] = useState<SchoolSettings>(settings);
  const [savingSettings, setSavingSettings] = useState(false);

  const isAuthorizedTeacher =
    Boolean(user) && user?.emailVerified === true && user?.email === ADMIN_EMAIL;

  useEffect(() => {
    setTeacherNameInput(settings.teacherName);
    setSettingsForm(settings);
  }, [settings]);

  useEffect(() => {
    if (!isAuthorizedTeacher) {
      setSubmissions([]);
      return;
    }
    setLoadingSubmissions(true);
    setDataError('');
    const unsub = subscribeAllSubmissions(
      (rows) => {
        setSubmissions(rows);
        setLoadingSubmissions(false);
      },
      (err) => {
        setDataError(err.message || 'تعذّر تحميل بيانات الطالبات.');
        setLoadingSubmissions(false);
      },
    );
    return unsub;
  }, [isAuthorizedTeacher]);

  const showNotice = (msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => setToastMsg(''), 3500);
  };

  const handleTeacherSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!teacherNameInput.trim()) {
      setAuthError('يرجى كتابة اسم المعلمة أولاً.');
      return;
    }
    setAuthError('');
    setAuthLoading(true);
    try {
      setClassFilter(selectedLoginClass);
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      const msg = err instanceof Error ? err.message : '';
      if (!msg.includes('popup-closed-by-user')) {
        setAuthError('تعذّر تسجيل الدخول بحساب Google. يرجى المحاولة مجدداً.');
      }
    } finally {
      setAuthLoading(false);
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
  };

  // Detect duplicate names/groups across all submissions
  const duplicateInfo = useMemo(() => {
    const groups = new Map<string, SubmissionRecord[]>();
    for (const sub of submissions) {
      const key = `${normalizeGroupName(sub.studentName)}`;
      const arr = groups.get(key) || [];
      arr.push(sub);
      groups.set(key, arr);
    }
    const duplicates: { name: string; records: SubmissionRecord[]; deleteIds: string[]; keepId: string }[] = [];
    const allDeleteIds: string[] = [];

    for (const [, recs] of groups.entries()) {
      if (recs.length > 1) {
        const sorted = [...recs].sort((a, b) => {
          if (b.score !== a.score) return b.score - a.score;
          if (a.status !== b.status) return a.status === 'completed' ? -1 : 1;
          const aTime = a.updatedAt?.toMillis?.() ?? 0;
          const bTime = b.updatedAt?.toMillis?.() ?? 0;
          return bTime - aTime;
        });
        const keep = sorted[0];
        const delIds = sorted.slice(1).map((r) => r.id);
        duplicates.push({ name: keep.studentName, records: sorted, keepId: keep.id, deleteIds: delIds });
        allDeleteIds.push(...delIds);
      }
    }

    return { duplicates, allDeleteIds };
  }, [submissions]);

  const filteredSubmissions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return submissions.filter((s) => {
      if (classFilter !== 'all' && s.className !== classFilter) return false;
      if (statusFilter !== 'all' && s.status !== statusFilter) return false;
      if (q && !s.studentName.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [submissions, classFilter, statusFilter, searchQuery]);

  const kpis = useMemo(() => {
    const scope = classFilter === 'all' ? submissions : submissions.filter((s) => s.className === classFilter);
    const completed = scope.filter((s) => s.status === 'completed').length;
    const inProgress = scope.length - completed;
    const avgPct =
      scope.length > 0
        ? Math.round(
            scope.reduce((acc, s) => acc + (s.correctCount / s.totalQuestions) * 100, 0) / scope.length,
          )
        : 0;
    return {
      total: scope.length,
      completed,
      inProgress,
      avgPct,
    };
  }, [submissions, classFilter]);

  const handleConfirmDelete = async () => {
    if (!pendingDelete) return;
    setActionBusy(true);
    try {
      await deleteStudentWithAnswers(pendingDelete.id);
      if (inspectedSubmission?.id === pendingDelete.id) setInspectedSubmission(null);
      showNotice(`تم حذف سجل «${pendingDelete.studentName}» وجميع إجاباتها.`);
      setPendingDelete(null);
    } catch {
      setDataError('تعذّر حذف السجل. يرجى المحاولة مرة أخرى.');
    } finally {
      setActionBusy(false);
    }
  };

  const handleConfirmTransfer = async () => {
    if (!pendingTransfer) return;
    setActionBusy(true);
    try {
      await transferStudentClass(pendingTransfer.record.id, pendingTransfer.targetClass);
      showNotice(
        `تم نقل «${pendingTransfer.record.studentName}» إلى فصل ${pendingTransfer.targetClass}.`,
      );
      setPendingTransfer(null);
    } catch {
      setDataError('تعذّر نقل الطالبة. يرجى المحاولة مرة أخرى.');
    } finally {
      setActionBusy(false);
    }
  };

  const handleDeleteAllDuplicates = async () => {
    if (duplicateInfo.allDeleteIds.length === 0) return;
    setActionBusy(true);
    try {
      await deleteMultipleSubmissions(duplicateInfo.allDeleteIds);
      showNotice(`تم حذف ${duplicateInfo.allDeleteIds.length} سجلات مكررة مع الاحتفاظ بالأعلى درجة.`);
      setShowDuplicateModal(false);
    } catch {
      setDataError('تعذّر حذف الأسماء المكررة. يرجى المحاولة مرة أخرى.');
    } finally {
      setActionBusy(false);
    }
  };

  const handleSaveNote = async () => {
    if (!inspectedSubmission) return;
    setSavingNote(true);
    try {
      await updateTeacherNote(inspectedSubmission.id, noteDraft);
      setInspectedSubmission({ ...inspectedSubmission, teacherNote: noteDraft });
      showNotice('تم حفظ ملاحظة المعلمة بنجاح.');
    } catch {
      setDataError('تعذّر حفظ الملاحظة.');
    } finally {
      setSavingNote(false);
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingSettings(true);
    try {
      await saveSchoolSettings(settingsForm);
      onSettingsUpdated(settingsForm);
      showNotice('تم حفظ إعدادات المعلمة والمدرسة بنجاح.');
    } catch {
      setDataError('تعذّر حفظ الإعدادات.');
    } finally {
      setSavingSettings(false);
    }
  };

  const handleExportCsv = () => {
    const header = [
      'الاسم / المجموعة',
      'النوع',
      'الفصل',
      'الحالة',
      'المراحل المنجزة',
      'الدرجة الصحيحة',
      'من أصل',
      'النسبة المئوية',
      'ملاحظة المعلمة',
    ];
    const rows = filteredSubmissions.map((s) => [
      s.studentName,
      s.participantType === 'group' ? 'مجموعة' : 'طالبة',
      s.className,
      s.status === 'completed' ? 'مكتملة' : 'قيد التنفيذ',
      `${s.completedStages}/${s.totalStages}`,
      String(s.score),
      String(s.maxScore),
      `${Math.round((s.correctCount / s.totalQuestions) * 100)}%`,
      s.teacherNote || '',
    ]);
    const csv = [header, ...rows]
      .map((line) => line.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `نتائج_المهارات_الرقمية_${settings.schoolName.replace(/\s+/g, '_')}.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  if (certificateSubmission) {
    return (
      <CertificateView
        submission={certificateSubmission}
        settings={settings}
        onBack={() => setCertificateSubmission(null)}
        backLabel="العودة للوحة المعلمة"
      />
    );
  }

  // Unauthenticated / Non-authorized view
  if (!isAuthorizedTeacher) {
    return (
      <div className="max-w-lg mx-auto py-8 animate-stage-in">
        <div className="bg-white border border-slate-200 rounded-2xl p-7 sm:p-8 space-y-6">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F766E]">
              <ShieldCheck className="w-4 h-4" />
              <span>{settings.schoolName} · {settings.teacherTitle}</span>
            </div>
            <h1 className="font-display text-2xl font-extrabold text-slate-900">
              دخول صفحة المعلمة
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              أدخلي اسمك واختاري الفصل المراد متابعته ثم سجّلي الدخول بحساب Google المعتمد لحماية بيانات الطالبات وإجاباتهن.
            </p>
          </div>

          {user && !isAuthorizedTeacher && (
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-900 space-y-3">
              <div className="flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-700" />
                <div>
                  الحساب الحالي (<strong>{user.email}</strong>) لا يملك صلاحيات لوحة المعلمة. يرجى تسجيل الدخول بحساب المعلمة المعتمد.
                </div>
              </div>
              <button
                type="button"
                onClick={() => void handleSignOut()}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-amber-300 bg-white text-xs font-semibold text-amber-900 hover:bg-amber-100/60 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                تسجيل الخروج وتبديل الحساب
              </button>
            </div>
          )}

          <form onSubmit={(e) => void handleTeacherSignIn(e)} className="space-y-4">
            <div>
              <label htmlFor="teacher-login-name" className="block text-sm font-semibold text-slate-800 mb-1.5">
                اسم المعلمة
              </label>
              <input
                id="teacher-login-name"
                type="text"
                value={teacherNameInput}
                onChange={(e) => setTeacherNameInput(e.target.value)}
                placeholder="أسماء قيسي"
                className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F766E]/30 focus:border-[#0F766E]"
                required
              />
            </div>

            <div>
              <label htmlFor="teacher-login-class" className="block text-sm font-semibold text-slate-800 mb-1.5">
                اختيار الفصل
              </label>
              <select
                id="teacher-login-class"
                value={selectedLoginClass}
                onChange={(e) => setSelectedLoginClass(e.target.value as 'all' | ClassName)}
                className="w-full px-4 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F766E]/30 focus:border-[#0F766E]"
              >
                <option value="all">جميع الفصول (1م / أ و 1م / ب)</option>
                {ALLOWED_CLASSES.map((cls) => (
                  <option key={cls} value={cls}>
                    {cls}
                  </option>
                ))}
              </select>
            </div>

            {authError && (
              <div className="flex items-center gap-2 text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-lg px-3.5 py-2.5">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{authError}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={authLoading}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#0F766E] text-white text-sm font-bold hover:bg-[#115E59] transition-colors cursor-pointer disabled:opacity-60"
            >
              <ShieldCheck className="w-4 h-4" />
              {authLoading ? 'جارٍ تسجيل الدخول...' : 'الدخول إلى لوحة المعلمة بحساب Google'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-stage-in">
      {/* Header */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="text-xs text-slate-500 mb-1">
            {settings.schoolName} · {settings.teacherTitle}
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
            مرحباً أ. {settings.teacherName}
          </h1>
          <p className="text-sm text-slate-600 mt-0.5">
            متابعة مراحل تقدم الطالبات وإجاباتهن، وإدارة الفصول والأسماء المكررة والشهادات.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handleExportCsv}
            disabled={filteredSubmissions.length === 0}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-300 bg-white text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer disabled:opacity-40 whitespace-nowrap"
          >
            <Download className="w-4 h-4" />
            تصدير CSV
          </button>
          <button
            type="button"
            onClick={() => void handleSignOut()}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-200 text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer whitespace-nowrap"
          >
            <LogOut className="w-4 h-4" />
            خروج
          </button>
        </div>
      </div>

      {toastMsg && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3 text-sm font-semibold text-emerald-900 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}

      {dataError && (
        <div className="bg-rose-50 border border-rose-200 rounded-xl px-4 py-3 text-sm text-rose-800 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{dataError}</span>
          </div>
          <button type="button" onClick={() => setDataError('')} className="cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-xl w-fit">
        <button
          type="button"
          onClick={() => setActiveTab('students')}
          className={`px-4 py-2 text-sm font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
            activeTab === 'students' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          متابعة الطالبات والإجابات
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('leaderboard')}
          className={`px-4 py-2 text-sm font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
            activeTab === 'leaderboard' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          لوحة الصدارة
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('settings')}
          className={`inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
            activeTab === 'settings' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Settings className="w-4 h-4" />
          إعدادات المعلمة
        </button>
      </div>

      {activeTab === 'students' && (
        <div className="space-y-5">
          {/* KPI Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <div className="text-xs text-slate-500">إجمالي الطالبات والمجموعات</div>
              <div className="font-display text-3xl font-extrabold text-slate-900 mt-1 tabular-nums">
                {kpis.total}
              </div>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <div className="text-xs text-slate-500">أكملن الرحلة (مقفلة)</div>
              <div className="font-display text-3xl font-extrabold text-emerald-700 mt-1 tabular-nums">
                {kpis.completed}
              </div>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <div className="text-xs text-slate-500">قيد التنفيذ</div>
              <div className="font-display text-3xl font-extrabold text-amber-700 mt-1 tabular-nums">
                {kpis.inProgress}
              </div>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <div className="text-xs text-slate-500">متوسط الحل الصحيح</div>
              <div className="font-display text-3xl font-extrabold text-[#0F766E] mt-1 tabular-nums">
                {kpis.avgPct}%
              </div>
            </div>
          </div>

          {/* Duplicate Group/Student Alert */}
          {duplicateInfo.allDeleteIds.length > 0 && (
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start gap-2.5 text-sm text-amber-950">
                <AlertCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                <div>
                  تم اكتشاف{' '}
                  <strong className="tabular-nums">{duplicateInfo.duplicates.length}</strong> أسماء
                  مكررة بإجمالي{' '}
                  <strong className="tabular-nums">{duplicateInfo.allDeleteIds.length}</strong> سجل
                  زائد. يمكنك حذف المكررة مع الاحتفاظ بالسجل الأعلى درجة تلقائياً.
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowDuplicateModal(true)}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-amber-700 text-white text-xs font-bold hover:bg-amber-800 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Trash2 className="w-3.5 h-3.5" />
                حذف الأسماء المكررة
              </button>
            </div>
          )}

          {/* Filters */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-sm">
              <Search className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ابحثي باسم الطالبة أو المجموعة..."
                className="w-full pr-9 pl-3 py-2 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F766E]/30 focus:border-[#0F766E]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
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
                    { id: 'completed', label: 'مكتملة' },
                    { id: 'in_progress', label: 'قيد الحل' },
                  ] as const
                ).map((st) => (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setStatusFilter(st.id)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                      statusFilter === st.id
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {st.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            {loadingSubmissions ? (
              <div className="p-12 text-center text-sm text-slate-500">جارٍ تحميل السجلات...</div>
            ) : filteredSubmissions.length === 0 ? (
              <div className="p-12 text-center">
                <Users className="w-9 h-9 text-slate-300 mx-auto mb-3" />
                <p className="text-base font-semibold text-slate-800">لا توجد نتائج مطابقة</p>
                <p className="text-sm text-slate-500 mt-1">
                  شاركي رابط الموقع مع طالبات {classFilter === 'all' ? '1م / أ و 1م / ب' : classFilter} لتصل إجاباتهن فوراً.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-right">
                  <thead className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                    <tr>
                      <th className="py-3.5 px-4">الاسم / المجموعة</th>
                      <th className="py-3.5 px-4">الفصل</th>
                      <th className="py-3.5 px-4">التقدم</th>
                      <th className="py-3.5 px-4">الحالة</th>
                      <th className="py-3.5 px-4">الدرجة</th>
                      <th className="py-3.5 px-4">إجراءات المعلمة</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {filteredSubmissions.map((record) => {
                      const pct = Math.round((record.correctCount / record.totalQuestions) * 100);
                      const targetClass: ClassName = record.className === '1م / أ' ? '1م / ب' : '1م / أ';
                      return (
                        <tr key={record.id} className="hover:bg-slate-50/70 transition-colors">
                          <td className="py-3.5 px-4">
                            <div className="font-semibold text-slate-900">{record.studentName}</div>
                            <div className="text-xs text-slate-500">
                              {record.participantType === 'group' ? 'مجموعة' : 'طالبة'} ·{' '}
                              <span className="tabular-nums">
                                أجابت على {record.answeredCount}/{record.totalQuestions}
                              </span>
                            </div>
                          </td>
                          <td className="py-3.5 px-4 font-semibold text-slate-700 whitespace-nowrap">
                            {record.className}
                          </td>
                          <td className="py-3.5 px-4">
                            <div className="flex items-center gap-2 min-w-[110px]">
                              <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                                <div
                                  className="h-full bg-[#0F766E] rounded-full"
                                  style={{
                                    width: `${Math.round((record.completedStages / record.totalStages) * 100)}%`,
                                  }}
                                />
                              </div>
                              <span className="text-xs text-slate-600 tabular-nums whitespace-nowrap">
                                {record.completedStages}/{record.totalStages}
                              </span>
                            </div>
                          </td>
                          <td className="py-3.5 px-4 text-xs font-semibold whitespace-nowrap">
                            {record.status === 'completed' ? (
                              <span className="text-emerald-700">مكتملة ومقفلة</span>
                            ) : (
                              <span className="text-amber-700">قيد التنفيذ</span>
                            )}
                          </td>
                          <td className="py-3.5 px-4 tabular-nums whitespace-nowrap">
                            <span className="font-bold text-slate-900">
                              {record.score} / {record.maxScore}
                            </span>
                            <span className="text-xs text-[#0F766E] font-semibold mr-1.5">
                              ({pct}%)
                            </span>
                          </td>
                          <td className="py-3.5 px-4">
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <button
                                type="button"
                                onClick={() => {
                                  setInspectedSubmission(record);
                                  setNoteDraft(record.teacherNote || '');
                                }}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer whitespace-nowrap"
                              >
                                <Eye className="w-3.5 h-3.5" />
                                الإجابات
                              </button>
                              <button
                                type="button"
                                onClick={() => setPendingTransfer({ record, targetClass })}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-teal-200 bg-teal-50 text-xs font-semibold text-[#0F766E] hover:bg-teal-100 cursor-pointer whitespace-nowrap"
                              >
                                <ArrowLeftRight className="w-3.5 h-3.5" />
                                نقل لـ {targetClass}
                              </button>
                              <button
                                type="button"
                                onClick={() => setCertificateSubmission(record)}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-amber-200 bg-amber-50 text-xs font-semibold text-[#92400E] hover:bg-amber-100 cursor-pointer whitespace-nowrap"
                              >
                                <Award className="w-3.5 h-3.5" />
                                الشهادة
                              </button>
                              <button
                                type="button"
                                onClick={() => setPendingDelete(record)}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-rose-200 bg-rose-50 text-xs font-semibold text-rose-700 hover:bg-rose-100 cursor-pointer whitespace-nowrap"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                حذف
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'leaderboard' && (
        <LeaderboardView
          entries={leaderboard}
          loading={leaderboardLoading}
          defaultClass={classFilter}
          compact
        />
      )}

      {activeTab === 'settings' && (
        <form
          onSubmit={(e) => void handleSaveSettings(e)}
          className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 max-w-2xl space-y-5"
        >
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900">
              إعداد معلمة المهارات الرقمية والمدرسة
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              تظهر هذه البيانات تلقائياً في الصفحة الرئيسية وفي شهادات الإنجاز القابلة للطباعة.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="set-teacher" className="block text-sm font-semibold text-slate-800 mb-1.5">
                اسم المعلمة
              </label>
              <input
                id="set-teacher"
                type="text"
                maxLength={80}
                value={settingsForm.teacherName}
                onChange={(e) => setSettingsForm({ ...settingsForm, teacherName: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0F766E]/30 focus:border-[#0F766E]"
                required
              />
            </div>
            <div>
              <label htmlFor="set-title" className="block text-sm font-semibold text-slate-800 mb-1.5">
                المسمى الوظيفي
              </label>
              <input
                id="set-title"
                type="text"
                maxLength={100}
                value={settingsForm.teacherTitle}
                onChange={(e) => setSettingsForm({ ...settingsForm, teacherTitle: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0F766E]/30 focus:border-[#0F766E]"
                required
              />
            </div>
            <div>
              <label htmlFor="set-school" className="block text-sm font-semibold text-slate-800 mb-1.5">
                اسم المدرسة
              </label>
              <input
                id="set-school"
                type="text"
                maxLength={100}
                value={settingsForm.schoolName}
                onChange={(e) => setSettingsForm({ ...settingsForm, schoolName: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0F766E]/30 focus:border-[#0F766E]"
                required
              />
            </div>
            <div>
              <label htmlFor="set-subject" className="block text-sm font-semibold text-slate-800 mb-1.5">
                المادة الدراسية
              </label>
              <input
                id="set-subject"
                type="text"
                maxLength={80}
                value={settingsForm.subjectName}
                onChange={(e) => setSettingsForm({ ...settingsForm, subjectName: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0F766E]/30 focus:border-[#0F766E]"
                required
              />
            </div>
          </div>

          <div>
            <label htmlFor="set-journey" className="block text-sm font-semibold text-slate-800 mb-1.5">
              عنوان الرحلة التعليمية
            </label>
            <input
              id="set-journey"
              type="text"
              maxLength={120}
              value={settingsForm.journeyTitle}
              onChange={(e) => setSettingsForm({ ...settingsForm, journeyTitle: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0F766E]/30 focus:border-[#0F766E]"
              required
            />
          </div>

          <div>
            <label htmlFor="set-cert-msg" className="block text-sm font-semibold text-slate-800 mb-1.5">
              عبارة التقدير في الشهادة
            </label>
            <textarea
              id="set-cert-msg"
              rows={3}
              maxLength={260}
              value={settingsForm.certificateMessage}
              onChange={(e) => setSettingsForm({ ...settingsForm, certificateMessage: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0F766E]/30 focus:border-[#0F766E]"
            />
          </div>

          <button
            type="submit"
            disabled={savingSettings}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#0F766E] text-white text-sm font-semibold hover:bg-[#115E59] transition-colors cursor-pointer disabled:opacity-60"
          >
            <Save className="w-4 h-4" />
            {savingSettings ? 'جارٍ الحفظ...' : 'حفظ الإعدادات'}
          </button>
        </form>
      )}

      {/* Inspect Answers Modal */}
      {inspectedSubmission && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-[2px] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white rounded-2xl border border-slate-200 max-w-4xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-xl">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-lg font-bold text-slate-900">
                  إجابات {inspectedSubmission.studentName}
                </h3>
                <div className="text-xs text-slate-600 mt-0.5">
                  {inspectedSubmission.className} · الدرجة:{' '}
                  <strong className="tabular-nums text-[#0F766E]">
                    {inspectedSubmission.score} / {inspectedSubmission.maxScore}
                  </strong>{' '}
                  · الحالة: {inspectedSubmission.status === 'completed' ? 'مكتملة ومقفلة' : 'قيد التنفيذ'}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setInspectedSubmission(null)}
                className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
                aria-label="إغلاق"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-6 flex-1">
              {/* Teacher Note */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2.5">
                <label htmlFor="teacher-note-input" className="block text-sm font-semibold text-slate-900">
                  ملاحظة المعلمة للطالبة / المجموعة
                </label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    id="teacher-note-input"
                    type="text"
                    maxLength={300}
                    value={noteDraft}
                    onChange={(e) => setNoteDraft(e.target.value)}
                    placeholder="مثال: أحسنتِ يا بطلة، عمل رائع ومنظم!"
                    className="flex-1 px-3.5 py-2 rounded-lg border border-slate-300 bg-white text-sm"
                  />
                  <button
                    type="button"
                    disabled={savingNote}
                    onClick={() => void handleSaveNote()}
                    className="px-4 py-2 rounded-lg bg-[#0F766E] text-white text-sm font-semibold hover:bg-[#115E59] cursor-pointer whitespace-nowrap disabled:opacity-60"
                  >
                    {savingNote ? 'جارٍ الحفظ...' : 'حفظ الملاحظة'}
                  </button>
                </div>
              </div>

              {/* Answers by stage */}
              {STAGES.map((stage) => {
                const stageItems = ALL_ITEMS.filter((i) => i.stageId === stage.id);
                return (
                  <div key={stage.id} className="space-y-2">
                    <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                      <h4 className="font-bold text-slate-900 text-sm">{stage.title}</h4>
                      <span className="text-xs font-bold text-[#0F766E] tabular-nums">
                        {inspectedSubmission.stageScores?.[stage.id] ?? 0} / {stage.totalItems}
                      </span>
                    </div>
                    <div className="divide-y divide-slate-100">
                      {stageItems.map((item) => {
                        const studentVal = inspectedSubmission.answers?.[item.id] || '';
                        const isCorrect = studentVal === item.correctValue;
                        const qBlock = stage.questions.find((q) => q.questionNumber === item.questionNumber);
                        const studentLabel = qBlock
                          ? getAnswerDisplayLabel(qBlock, item.id, studentVal)
                          : studentVal || 'لم تُجب';
                        return (
                          <div
                            key={item.id}
                            className="py-2.5 flex flex-col sm:flex-row sm:items-start justify-between gap-2 text-xs sm:text-sm"
                          >
                            <div className="text-slate-800 flex-1">
                              <span className="text-slate-400 ml-1">{item.questionNumber}:</span>
                              {item.label}
                            </div>
                            <div className="flex items-center gap-2 shrink-0 sm:max-w-[45%] justify-end">
                              {studentVal === '' ? (
                                <span className="text-slate-400">لم تُجب</span>
                              ) : isCorrect ? (
                                <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                                  {studentLabel}
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1 text-rose-700 font-semibold">
                                  <XCircle className="w-4 h-4 shrink-0" />
                                  <span>
                                    {studentLabel} (الصحيح: {item.correctLabel})
                                  </span>
                                </span>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Confirm Delete Single Student */}
      {pendingDelete && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-[2px] flex items-center justify-center p-4" role="dialog" aria-modal="true">
          <div className="bg-white border border-slate-200 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-xl">
            <h3 className="font-display text-lg font-bold text-slate-900">تأكيد حذف الطالبة</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              هل أنتِ متأكدة من حذف <strong>{pendingDelete.studentName}</strong> ({pendingDelete.className}) مع جميع إجاباتها ودرجتها من لوحة الصدارة؟ لا يمكن التراجع عن هذا الإجراء.
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                disabled={actionBusy}
                onClick={() => setPendingDelete(null)}
                className="px-4 py-2 rounded-lg border border-slate-300 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                إلغاء
              </button>
              <button
                type="button"
                disabled={actionBusy}
                onClick={() => void handleConfirmDelete()}
                className="px-4 py-2 rounded-lg bg-rose-600 text-white text-sm font-semibold hover:bg-rose-700 cursor-pointer disabled:opacity-60"
              >
                {actionBusy ? 'جارٍ الحذف...' : 'حذف نهائياً'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Confirm Class Transfer */}
      {pendingTransfer && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-[2px] flex items-center justify-center p-4" role="dialog" aria-modal="true">
          <div className="bg-white border border-slate-200 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-xl">
            <h3 className="font-display text-lg font-bold text-slate-900">نقل الطالبة بين الفصول</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              سيتم نقل <strong>{pendingTransfer.record.studentName}</strong> من فصل{' '}
              <strong>{pendingTransfer.record.className}</strong> إلى فصل{' '}
              <strong className="text-[#0F766E]">{pendingTransfer.targetClass}</strong> مع الاحتفاظ بجميع إجاباتها ودرجاتها وتحديث لوحة الصدارة فوراً.
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                disabled={actionBusy}
                onClick={() => setPendingTransfer(null)}
                className="px-4 py-2 rounded-lg border border-slate-300 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                إلغاء
              </button>
              <button
                type="button"
                disabled={actionBusy}
                onClick={() => void handleConfirmTransfer()}
                className="px-4 py-2 rounded-lg bg-[#0F766E] text-white text-sm font-semibold hover:bg-[#115E59] cursor-pointer disabled:opacity-60"
              >
                {actionBusy ? 'جارٍ النقل...' : `تأكيد النقل إلى ${pendingTransfer.targetClass}`}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Duplicate Cleanup Modal */}
      {showDuplicateModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-[2px] flex items-center justify-center p-4" role="dialog" aria-modal="true">
          <div className="bg-white border border-slate-200 rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-xl">
            <h3 className="font-display text-lg font-bold text-slate-900">
              حذف أسماء المجموعات والطالبات المكررة
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              سيتم الاحتفاظ تلقائياً بالسجل الأعلى درجة (أو الأحدث) وحذف السجلات المكررة التالية مع إجاباتها:
            </p>
            <div className="max-h-60 overflow-y-auto divide-y divide-slate-200 border border-slate-200 rounded-xl">
              {duplicateInfo.duplicates.map((dup) => (
                <div key={dup.name} className="p-3 text-sm flex items-center justify-between gap-3">
                  <div>
                    <div className="font-semibold text-slate-900">{dup.name}</div>
                    <div className="text-xs text-slate-500 tabular-nums">
                      عدد السجلات: {dup.records.length} · سيتم حذف {dup.deleteIds.length} سجل مكرر
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-emerald-700 whitespace-nowrap">
                    إبقاء الأعلى درجة ({dup.records[0].score})
                  </span>
                </div>
              ))}
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                disabled={actionBusy}
                onClick={() => setShowDuplicateModal(false)}
                className="px-4 py-2 rounded-lg border border-slate-300 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                إلغاء
              </button>
              <button
                type="button"
                disabled={actionBusy}
                onClick={() => void handleDeleteAllDuplicates()}
                className="px-4 py-2 rounded-lg bg-amber-700 text-white text-sm font-semibold hover:bg-amber-800 cursor-pointer disabled:opacity-60"
              >
                {actionBusy ? 'جارٍ التنظيف...' : `حذف ${duplicateInfo.allDeleteIds.length} سجلات مكررة`}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
