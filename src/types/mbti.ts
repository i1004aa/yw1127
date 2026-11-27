export type MBTIAxis = 'EI' | 'SN' | 'TF' | 'JP';
export type MBTIPole = 'E' | 'I' | 'S' | 'N' | 'T' | 'F' | 'J' | 'P';
export type TemperamentGroup = 'SJ' | 'SP' | 'NF' | 'NT';

export type MBTITypeCode =
  | 'ISTJ'
  | 'ISFJ'
  | 'INFJ'
  | 'INTJ'
  | 'ISTP'
  | 'ISFP'
  | 'INFP'
  | 'INTP'
  | 'ESTP'
  | 'ESFP'
  | 'ENFP'
  | 'ENTP'
  | 'ESTJ'
  | 'ESFJ'
  | 'ENFJ'
  | 'ENTJ';

export type SeniorProgramType =
  | '노인공익활동'
  | '노인역량활용'
  | '공동체사업단'
  | '취업알선형';

export interface QuizChoice {
  label: 'A' | 'B';
  text: string;
  detail: string;
  pole: MBTIPole;
}

export interface QuizQuestion {
  id: number;
  axis: MBTIAxis;
  axisLabel: string;
  situation: string;
  question: string;
  choices: [QuizChoice, QuizChoice];
}

export interface CheonanBusinessUnit {
  id: string;
  name: string;
  programType: SeniorProgramType;
  location: string;
  eligibility: string;
  schedule: string;
  environment: string;
  activitySummary: string;
  matchedTypes: MBTITypeCode[];
  homepageUrl: string;
}

export interface SeniorJobRecommendation {
  id: string;
  unitId: string;
  title: string;
  programType: SeniorProgramType;
  location: string;
  eligibility: string;
  schedule: string;
  environment: string;
  fitReason: string;
  applyChannel: string;
  homepageUrl: string;
}

export interface WorkRhythmProfile {
  scheduleStyle: string;
  teamBalance: string;
  physicalLevel: string;
  environmentNote: string;
}

export interface MBTIProfile {
  code: MBTITypeCode;
  group: TemperamentGroup;
  groupLabel: string;
  personaTitle: string;
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  imageCaption: string;
  workStrengths: [string, string, string];
  idealRhythm: WorkRhythmProfile;
  cautionNote: string;
  partnerCode: MBTITypeCode;
  partnerReason: string;
  defaultAxisSplit: {
    E: number;
    S: number;
    T: number;
    J: number;
  };
  jobs: SeniorJobRecommendation[];
}

export interface AxisBreakdown {
  axis: MBTIAxis;
  axisTitle: string;
  leftPole: MBTIPole;
  leftLabel: string;
  leftPercent: number;
  rightPole: MBTIPole;
  rightLabel: string;
  rightPercent: number;
  dominantPole: MBTIPole;
  summary: string;
}

export interface TestResultRecord {
  code: MBTITypeCode;
  completedAt: string;
  answers: Record<number, MBTIPole>;
  axisBreakdowns: AxisBreakdown[];
  isFromQuiz: boolean;
}

export type AppView = 'home' | 'quiz' | 'result' | 'directory' | 'programs';
export type TextSizeMode = 'normal' | 'large';
