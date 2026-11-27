import { CHEONAN_CLUB_INFO } from '../data/cheonanUnits';
import { QUIZ_QUESTIONS } from '../data/questions';
import type {
  AxisBreakdown,
  MBTIAxis,
  MBTIPole,
  MBTIProfile,
  MBTITypeCode,
  TestResultRecord,
} from '../types/mbti';

const HISTORY_STORAGE_KEY = 'senior_job_mbti_last_result_v1';
const BOOKMARKS_STORAGE_KEY = 'senior_job_mbti_saved_jobs_v2';

const AXIS_META: Record<
  MBTIAxis,
  {
    axisTitle: string;
    leftPole: MBTIPole;
    leftLabel: string;
    rightPole: MBTIPole;
    rightLabel: string;
    leftSummary: string;
    rightSummary: string;
  }
> = {
  EI: {
    axisTitle: '사람과 에너지',
    leftPole: 'E',
    leftLabel: '소통·외향형 (E)',
    rightPole: 'I',
    rightLabel: '집중·내향형 (I)',
    leftSummary: '사람을 만나고 대화할 때 활력이 살아나는 편입니다.',
    rightSummary: '차분한 환경에서 내 역할에 몰입할 때 에너지가 유지됩니다.',
  },
  SN: {
    axisTitle: '업무 방식과 시선',
    leftPole: 'S',
    leftLabel: '현실·실무형 (S)',
    rightPole: 'N',
    rightLabel: '의미·탐구형 (N)',
    leftSummary: '검증된 절차와 눈에 보이는 실질적 결과를 선호합니다.',
    rightSummary: '일의 의미와 새로운 아이디어, 지식 나눔에 흥미를 느낍니다.',
  },
  TF: {
    axisTitle: '소통과 판단 기준',
    leftPole: 'T',
    leftLabel: '원칙·합리형 (T)',
    rightPole: 'F',
    rightLabel: '공감·배려형 (F)',
    leftSummary: '명확한 기준과 공정한 역할 분담 속에서 실력을 발휘합니다.',
    rightSummary: '따뜻한 관계와 이웃에게 도움이 되는 정서적 보람을 중시합니다.',
  },
  JP: {
    axisTitle: '일정과 활동 리듬',
    leftPole: 'J',
    leftLabel: '규칙·계획형 (J)',
    rightPole: 'P',
    rightLabel: '유연·자율형 (P)',
    leftSummary: '정해진 요일과 시간에 안정적으로 일하는 리듬이 잘 맞습니다.',
    rightSummary: '상황에 맞춰 탄력적으로 움직이는 자유로운 환경이 편합니다.',
  },
};

export function calculateTestResult(answers: Record<number, MBTIPole>): TestResultRecord {
  const counts: Record<MBTIPole, number> = {
    E: 0,
    I: 0,
    S: 0,
    N: 0,
    T: 0,
    F: 0,
    J: 0,
    P: 0,
  };

  for (const question of QUIZ_QUESTIONS) {
    const selected = answers[question.id];
    if (selected) {
      counts[selected] += 1;
    }
  }

  const axes: MBTIAxis[] = ['EI', 'SN', 'TF', 'JP'];
  const letters: MBTIPole[] = [];
  const axisBreakdowns: AxisBreakdown[] = [];

  for (const axis of axes) {
    const meta = AXIS_META[axis];
    const leftCount = counts[meta.leftPole];
    const rightCount = counts[meta.rightPole];
    const total = leftCount + rightCount || 1;
    const leftPercent = Math.round((leftCount / total) * 100);
    const rightPercent = 100 - leftPercent;
    const dominantPole = leftCount >= rightCount ? meta.leftPole : meta.rightPole;

    letters.push(dominantPole);
    axisBreakdowns.push({
      axis,
      axisTitle: meta.axisTitle,
      leftPole: meta.leftPole,
      leftLabel: meta.leftLabel,
      leftPercent,
      rightPole: meta.rightPole,
      rightLabel: meta.rightLabel,
      rightPercent,
      dominantPole,
      summary: dominantPole === meta.leftPole ? meta.leftSummary : meta.rightSummary,
    });
  }

  const code = letters.join('') as MBTITypeCode;

  return {
    code,
    completedAt: new Date().toISOString(),
    answers,
    axisBreakdowns,
    isFromQuiz: true,
  };
}

export function createProfilePreviewRecord(profile: MBTIProfile): TestResultRecord {
  const splits = profile.defaultAxisSplit;
  const axes: Array<{ axis: MBTIAxis; leftPercent: number }> = [
    { axis: 'EI', leftPercent: splits.E },
    { axis: 'SN', leftPercent: splits.S },
    { axis: 'TF', leftPercent: splits.T },
    { axis: 'JP', leftPercent: splits.J },
  ];

  const axisBreakdowns: AxisBreakdown[] = axes.map(({ axis, leftPercent }) => {
    const meta = AXIS_META[axis];
    const rightPercent = 100 - leftPercent;
    const dominantPole = leftPercent >= 50 ? meta.leftPole : meta.rightPole;
    return {
      axis,
      axisTitle: meta.axisTitle,
      leftPole: meta.leftPole,
      leftLabel: meta.leftLabel,
      leftPercent,
      rightPole: meta.rightPole,
      rightLabel: meta.rightLabel,
      rightPercent,
      dominantPole,
      summary: dominantPole === meta.leftPole ? meta.leftSummary : meta.rightSummary,
    };
  });

  return {
    code: profile.code,
    completedAt: new Date().toISOString(),
    answers: {},
    axisBreakdowns,
    isFromQuiz: false,
  };
}

export function saveLastResult(record: TestResultRecord): void {
  try {
    if (!record.isFromQuiz) return;
    localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(record));
  } catch {
    // Ignore storage quota or private mode errors
  }
}

export function loadLastResult(): TestResultRecord | null {
  try {
    const raw = localStorage.getItem(HISTORY_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as TestResultRecord;
    if (!parsed || typeof parsed.code !== 'string' || !Array.isArray(parsed.axisBreakdowns)) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function loadSavedJobIds(): string[] {
  try {
    const raw = localStorage.getItem(BOOKMARKS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === 'string') : [];
  } catch {
    return [];
  }
}

export function saveJobIds(ids: string[]): void {
  try {
    localStorage.setItem(BOOKMARKS_STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // Ignore storage errors
  }
}

export function buildShareSummaryText(profile: MBTIProfile, savedJobIds: string[]): string {
  const recommendedTitles = profile.jobs
    .map((job, idx) => `${idx + 1}. ${job.title} (${job.programType} · ${job.location})`)
    .join('\n');
  const savedJobs = profile.jobs.filter((job) => savedJobIds.includes(job.unitId));
  const savedNote =
    savedJobs.length > 0
      ? `\n\n[내가 담은 관심 사업단]\n${savedJobs.map((j) => `- ${j.title} (${j.programType})`).join('\n')}`
      : '';

  return [
    `[천안시시니어클럽 연계 · 시니어 일자리 MBTI 성향 테스트 결과]`,
    `나의 유형: ${profile.code} · ${profile.personaTitle}`,
    `한 줄 요약: ${profile.tagline}`,
    ``,
    `[천안시시니어클럽 맞춤 추천사업단]`,
    recommendedTitles,
    ``,
    `잘 맞는 근무 리듬: ${profile.idealRhythm.scheduleStyle}`,
    `환상의 동료 유형: ${profile.partnerCode}`,
    ``,
    `[참여 상담 및 홈페이지 안내]`,
    `기관명: ${CHEONAN_CLUB_INFO.name}`,
    `홈페이지: ${CHEONAN_CLUB_INFO.homepageUrl}`,
    `대표전화: ${CHEONAN_CLUB_INFO.mainPhone}`,
    `위치: ${CHEONAN_CLUB_INFO.mainAddress}`,
    savedNote,
  ]
    .filter((line) => line !== undefined)
    .join('\n')
    .trim();
}
