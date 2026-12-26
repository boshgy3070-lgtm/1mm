import {
  collection,
  doc,
  getDoc,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  where,
  writeBatch,
  type Unsubscribe,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { evaluateAnswers } from '../data/questions';
import {
  ALLOWED_CLASSES,
  DEFAULT_SCHOOL_SETTINGS,
  MAX_SCORE,
  TOTAL_QUESTIONS,
  TOTAL_STAGES,
  type ClassName,
  type LeaderboardEntry,
  type ParticipantType,
  type SchoolSettings,
  type SubmissionRecord,
} from '../types';

function generateSafeId(): string {
  const bytes = new Uint8Array(12);
  crypto.getRandomValues(bytes);
  const hex = Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
  return `stu_${Date.now().toString(36)}_${hex}`;
}

export function sanitizeName(raw: string): string {
  return raw.trim().replace(/\s+/g, ' ').slice(0, 80);
}

export async function createStudentSession(
  studentNameRaw: string,
  className: ClassName,
  participantType: ParticipantType,
): Promise<SubmissionRecord> {
  const studentName = sanitizeName(studentNameRaw);
  if (studentName.length < 2) {
    throw new Error('يرجى كتابة الاسم (حرفين على الأقل).');
  }
  if (!ALLOWED_CLASSES.includes(className)) {
    throw new Error('يرجى اختيار فصل صحيح (1م / أ أو 1م / ب).');
  }

  const id = generateSafeId();
  const subRef = doc(db, 'submissions', id);
  const lbRef = doc(db, 'leaderboard', id);

  try {
    const batch = writeBatch(db);
    const now = serverTimestamp();

    batch.set(subRef, {
      studentName,
      className,
      participantType,
      status: 'in_progress',
      currentStage: 0,
      completedStages: 0,
      totalStages: TOTAL_STAGES,
      score: 0,
      maxScore: MAX_SCORE,
      correctCount: 0,
      answeredCount: 0,
      totalQuestions: TOTAL_QUESTIONS,
      answers: {},
      stageScores: { s1: 0, s2: 0, s3: 0, s4: 0, s5: 0 },
      createdAt: now,
      updatedAt: now,
    });

    batch.set(lbRef, {
      studentName,
      className,
      participantType,
      status: 'in_progress',
      completedStages: 0,
      totalStages: TOTAL_STAGES,
      score: 0,
      maxScore: MAX_SCORE,
      correctCount: 0,
      totalQuestions: TOTAL_QUESTIONS,
      percentage: 0,
      createdAt: now,
      updatedAt: now,
    });

    await batch.commit();

    return {
      id,
      studentName,
      className,
      participantType,
      status: 'in_progress',
      currentStage: 0,
      completedStages: 0,
      totalStages: TOTAL_STAGES,
      score: 0,
      maxScore: MAX_SCORE,
      correctCount: 0,
      answeredCount: 0,
      totalQuestions: TOTAL_QUESTIONS,
      answers: {},
      stageScores: { s1: 0, s2: 0, s3: 0, s4: 0, s5: 0 },
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `submissions/${id}`);
  }
}

export async function getSubmissionById(id: string): Promise<SubmissionRecord | null> {
  if (!id || !/^[a-zA-Z0-9_-]{1,128}$/.test(id)) return null;
  try {
    const snap = await getDoc(doc(db, 'submissions', id));
    if (!snap.exists()) return null;
    return { id: snap.id, ...(snap.data() as Omit<SubmissionRecord, 'id'>) };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, `submissions/${id}`);
  }
}

export async function saveStudentProgress(
  submission: SubmissionRecord,
  currentStage: number,
  answers: Record<string, string>,
): Promise<SubmissionRecord> {
  if (submission.status === 'completed') {
    throw new Error('تم إكمال الرحلة مسبقاً ولا يمكن تعديل الإجابات.');
  }

  const evalResult = evaluateAnswers(answers);
  const clampedStage = Math.max(0, Math.min(TOTAL_STAGES - 1, currentStage));
  const subRef = doc(db, 'submissions', submission.id);
  const lbRef = doc(db, 'leaderboard', submission.id);

  try {
    const batch = writeBatch(db);
    const now = serverTimestamp();

    batch.update(subRef, {
      currentStage: clampedStage,
      completedStages: evalResult.completedStages,
      score: evalResult.score,
      correctCount: evalResult.correctCount,
      answeredCount: evalResult.answeredCount,
      answers,
      stageScores: evalResult.stageScores,
      updatedAt: now,
    });

    batch.update(lbRef, {
      completedStages: evalResult.completedStages,
      score: evalResult.score,
      correctCount: evalResult.correctCount,
      percentage: evalResult.percentage,
      updatedAt: now,
    });

    await batch.commit();

    return {
      ...submission,
      currentStage: clampedStage,
      completedStages: evalResult.completedStages,
      score: evalResult.score,
      correctCount: evalResult.correctCount,
      answeredCount: evalResult.answeredCount,
      answers,
      stageScores: evalResult.stageScores,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `submissions/${submission.id}`);
  }
}

export async function completeStudentJourney(
  submission: SubmissionRecord,
  currentStage: number,
  answers: Record<string, string>,
): Promise<SubmissionRecord> {
  if (submission.status === 'completed') {
    return submission;
  }

  const evalResult = evaluateAnswers(answers);
  const clampedStage = Math.max(0, Math.min(TOTAL_STAGES - 1, currentStage));
  const subRef = doc(db, 'submissions', submission.id);
  const lbRef = doc(db, 'leaderboard', submission.id);

  try {
    const batch = writeBatch(db);
    const now = serverTimestamp();

    batch.update(subRef, {
      status: 'completed',
      currentStage: clampedStage,
      completedStages: evalResult.completedStages,
      score: evalResult.score,
      correctCount: evalResult.correctCount,
      answeredCount: evalResult.answeredCount,
      answers,
      stageScores: evalResult.stageScores,
      updatedAt: now,
      completedAt: now,
    });

    batch.update(lbRef, {
      status: 'completed',
      completedStages: evalResult.completedStages,
      score: evalResult.score,
      correctCount: evalResult.correctCount,
      percentage: evalResult.percentage,
      updatedAt: now,
      completedAt: now,
    });

    await batch.commit();

    return {
      ...submission,
      status: 'completed',
      currentStage: clampedStage,
      completedStages: evalResult.completedStages,
      score: evalResult.score,
      correctCount: evalResult.correctCount,
      answeredCount: evalResult.answeredCount,
      answers,
      stageScores: evalResult.stageScores,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `submissions/${submission.id}`);
  }
}

export function sortLeaderboard(entries: LeaderboardEntry[]): LeaderboardEntry[] {
  return [...entries].sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    if (b.completedStages !== a.completedStages) return b.completedStages - a.completedStages;
    if (a.status !== b.status) return a.status === 'completed' ? -1 : 1;
    const aTime = a.completedAt?.toMillis?.() ?? a.updatedAt?.toMillis?.() ?? Number.MAX_SAFE_INTEGER;
    const bTime = b.completedAt?.toMillis?.() ?? b.updatedAt?.toMillis?.() ?? Number.MAX_SAFE_INTEGER;
    return aTime - bTime;
  });
}

export function subscribeLeaderboard(
  onData: (entries: LeaderboardEntry[]) => void,
  onError?: (err: Error) => void,
): Unsubscribe {
  const q = query(
    collection(db, 'leaderboard'),
    where('className', 'in', ALLOWED_CLASSES),
    limit(200),
  );
  return onSnapshot(
    q,
    (snapshot) => {
      const items: LeaderboardEntry[] = snapshot.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<LeaderboardEntry, 'id'>),
      }));
      onData(sortLeaderboard(items));
    },
    (error) => {
      if (onError) onError(error);
      else handleFirestoreError(error, OperationType.LIST, 'leaderboard');
    },
  );
}

export function subscribeAllSubmissions(
  onData: (entries: SubmissionRecord[]) => void,
  onError?: (err: Error) => void,
): Unsubscribe {
  const q = query(collection(db, 'submissions'), limit(300));
  return onSnapshot(
    q,
    (snapshot) => {
      const items: SubmissionRecord[] = snapshot.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<SubmissionRecord, 'id'>),
      }));
      items.sort((a, b) => {
        if (b.score !== a.score) return b.score - a.score;
        const aTime = a.updatedAt?.toMillis?.() ?? 0;
        const bTime = b.updatedAt?.toMillis?.() ?? 0;
        return bTime - aTime;
      });
      onData(items);
    },
    (error) => {
      if (onError) onError(error);
      else handleFirestoreError(error, OperationType.LIST, 'submissions');
    },
  );
}

export async function transferStudentClass(id: string, newClassName: ClassName): Promise<void> {
  if (!ALLOWED_CLASSES.includes(newClassName)) {
    throw new Error('فصل غير صالح.');
  }
  try {
    const batch = writeBatch(db);
    const now = serverTimestamp();
    batch.update(doc(db, 'submissions', id), {
      className: newClassName,
      updatedAt: now,
    });
    batch.update(doc(db, 'leaderboard', id), {
      className: newClassName,
      updatedAt: now,
    });
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `submissions/${id}`);
  }
}

export async function deleteStudentWithAnswers(id: string): Promise<void> {
  try {
    const batch = writeBatch(db);
    batch.delete(doc(db, 'submissions', id));
    batch.delete(doc(db, 'leaderboard', id));
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `submissions/${id}`);
  }
}

export async function deleteMultipleSubmissions(ids: string[]): Promise<void> {
  if (ids.length === 0) return;
  try {
    const batch = writeBatch(db);
    for (const id of ids) {
      batch.delete(doc(db, 'submissions', id));
      batch.delete(doc(db, 'leaderboard', id));
    }
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, 'submissions');
  }
}

export async function updateTeacherNote(id: string, teacherNote: string): Promise<void> {
  const safeNote = teacherNote.trim().slice(0, 300);
  try {
    const batch = writeBatch(db);
    batch.update(doc(db, 'submissions', id), {
      teacherNote: safeNote,
      updatedAt: serverTimestamp(),
    });
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `submissions/${id}`);
  }
}

export async function getSchoolSettings(): Promise<SchoolSettings> {
  try {
    const snap = await getDoc(doc(db, 'settings', 'school'));
    if (!snap.exists()) return DEFAULT_SCHOOL_SETTINGS;
    return { ...DEFAULT_SCHOOL_SETTINGS, ...(snap.data() as Partial<SchoolSettings>) };
  } catch {
    return DEFAULT_SCHOOL_SETTINGS;
  }
}

export async function saveSchoolSettings(settings: SchoolSettings): Promise<void> {
  try {
    await setDoc(doc(db, 'settings', 'school'), {
      teacherName: settings.teacherName.trim().slice(0, 80) || DEFAULT_SCHOOL_SETTINGS.teacherName,
      teacherTitle: settings.teacherTitle.trim().slice(0, 100) || DEFAULT_SCHOOL_SETTINGS.teacherTitle,
      schoolName: settings.schoolName.trim().slice(0, 100) || DEFAULT_SCHOOL_SETTINGS.schoolName,
      subjectName: settings.subjectName.trim().slice(0, 80) || DEFAULT_SCHOOL_SETTINGS.subjectName,
      journeyTitle: settings.journeyTitle.trim().slice(0, 120) || DEFAULT_SCHOOL_SETTINGS.journeyTitle,
      certificateMessage:
        settings.certificateMessage.trim().slice(0, 260) || DEFAULT_SCHOOL_SETTINGS.certificateMessage,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'settings/school');
  }
}
