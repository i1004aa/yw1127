import type { SeniorProgramType, TemperamentGroup } from '../types/mbti';
import { CHEONAN_CLUB_INFO } from './cheonanUnits';

export const APP_IMAGES = {
  heroCafeMentor: '/src/assets/images/hero_senior_cafe_mentor_1795753700509.jpg',
  communityGuide: '/src/assets/images/career_community_guide_1795753700669.jpg',
  craftWorkshop: '/src/assets/images/career_craft_workshop_1795753701163.jpg',
  digitalMentoring: '/src/assets/images/career_digital_mentoring_1795753703710.jpg',
  childcareMentor: '/src/assets/images/cheonan_childcare_mentor_1795756928191.jpg',
  safetyInspection: '/src/assets/images/cheonan_safety_inspection_1795756929351.jpg',
  hodugwajaBakery: '/src/assets/images/cheonan_hodugwaja_bakery_1795756931323.jpg',
  badukSeminar: '/src/assets/images/cheonan_baduk_seminar_1795756932124.jpg',
} as const;

export interface TemperamentClusterInfo {
  group: TemperamentGroup;
  codeHint: string;
  title: string;
  subtitle: string;
  description: string;
  representativeJobs: string;
  image: string;
  imageAlt: string;
}

export const TEMPERAMENT_CLUSTERS: TemperamentClusterInfo[] = [
  {
    group: 'SJ',
    codeHint: 'ISTJ · ISFJ · ESTJ · ESFJ',
    title: '안정·실무형',
    subtitle: '규칙적인 리듬과 꼼꼼한 신뢰로 현장을 지키는 유형',
    description:
      '정해진 시간과 명확한 역할 속에서 성실함이 빛납니다. 도서관서포터즈, 어린이집돌봄이, 시니어안전지킴이, 공공의료서포터즈 사업단에서 높은 만족도를 보입니다.',
    representativeJobs: '도서관서포터즈 · 어린이집돌봄이 · 시니어안전지킴이 · 공공의료서포터즈',
    image: APP_IMAGES.safetyInspection,
    imageAlt: '천안시시니어클럽 안전지킴이가 점검표를 들고 밝게 미소 짓는 모습',
  },
  {
    group: 'SP',
    codeHint: 'ISTP · ISFP · ESTP · ESFP',
    title: '현장·기술형',
    subtitle: '손재주와 현장 감각으로 활기차게 움직이는 유형',
    description:
      '몸을 움직이며 즉각적인 결과를 보는 현장에 강합니다. 실버카페 남산의봄·버들의봄, Cafe 별무리, 별꽃공작소, 너두나두 호두과자, 가스안전관리원 사업단에 잘 맞습니다.',
    representativeJobs: 'Cafe 별무리 · 남산의봄 · 별꽃공작소 · 너두나두 호두과자',
    image: APP_IMAGES.hodugwajaBakery,
    imageAlt: '너두나두 호두과자 사업단에서 갓 구운 천안 호두과자를 들고 환하게 웃는 모습',
  },
  {
    group: 'NF',
    codeHint: 'INFJ · INFP · ENFJ · ENFP',
    title: '소통·나눔형',
    subtitle: '이야기와 공감으로 사람에게 온기를 전하는 유형',
    description:
      '사람의 이야기를 듣고 지혜와 정서를 나누는 활동에서 큰 보람을 얻습니다. 유아돌봄, 강사파견(보드게임·바둑), 발달장애인활동매니저, 힐링 족욕카페 까멜리아 사업단에 적합합니다.',
    representativeJobs: '유아돌봄 · 강사파견 · 발달장애인활동매니저 · 힐링 족욕카페 까멜리아',
    image: APP_IMAGES.childcareMentor,
    imageAlt: '어린이집·유치원에서 시니어 돌봄이가 아이들에게 동화책을 읽어주는 모습',
  },
  {
    group: 'NT',
    codeHint: 'INTJ · INTP · ENTJ · ENTP',
    title: '기획·전문형',
    subtitle: '축적된 전문성과 분석력으로 문제를 해결하는 유형',
    description:
      '오랜 직장·사업 경력을 살려 상담·교육·금융·운영 분야에 기여하는 일에 탁월합니다. 강사파견(바둑·보드게임), 시니어컨설턴트, 시니어금융서비스지원단, 취업알선형에 강점을 보입니다.',
    representativeJobs: '강사파견(바둑·보드게임) · 시니어컨설턴트 · 금융서비스지원단 · 취업알선형',
    image: APP_IMAGES.badukSeminar,
    imageAlt: '강사파견 사업단 시니어 강사가 바둑판을 두고 즐겁게 수업하는 모습',
  },
];

export interface SeniorProgramGuide {
  type: SeniorProgramType;
  officialName: string;
  eligibility: string;
  typicalSchedule: string;
  summary: string;
  examples: string[];
  whereToApply: string;
}

export const SENIOR_PROGRAM_GUIDES: SeniorProgramGuide[] = [
  {
    type: '노인공익활동',
    officialName: '노인공익활동사업 (6개 사업단)',
    eligibility: '천안시 거주 만 65세 이상 기초연금수급자',
    typicalSchedule: '월 30시간 내외 (주 2~3일 · 일 3시간)',
    summary:
      '지역사회 공익 증진을 위해 어르신들이 자발적으로 참여하는 봉사 성격의 일자리입니다. 무리 없는 체력 강도와 규칙적인 사회참여를 원하시는 분께 적합합니다.',
    examples: ['학교가꿈이', '급식돌봄이', '아동안전돌봄이', '마을사랑', '도시농부', '에코천안'],
    whereToApply: `${CHEONAN_CLUB_INFO.name} 내방 접수 (${CHEONAN_CLUB_INFO.mainPhone})`,
  },
  {
    type: '노인역량활용',
    officialName: '노인역량활용사업 (12개 사업단)',
    eligibility: '만 65세 이상 (일부 사업 만 60세 이상 가능)',
    typicalSchedule: '월 60시간 내외 (주 3~4일 · 일 3~4시간)',
    summary:
      '어르신의 경력과 숙련된 역량을 돌봄·안전·교육·금융·의료·공공행정 분야에 연결하는 사업입니다. 전문성을 살리면서 안정적인 활동을 이어갈 수 있습니다.',
    examples: [
      '가스안전관리원',
      '도서관서포터즈',
      '시니어컨설턴트',
      '시니어금융서비스지원단',
      '공공의료서포터즈',
      '강사파견',
    ],
    whereToApply: `${CHEONAN_CLUB_INFO.name} 내방 접수 (${CHEONAN_CLUB_INFO.mainPhone})`,
  },
  {
    type: '공동체사업단',
    officialName: '공동체사업단 (8개 매장·제조 사업단)',
    eligibility: '만 60세 이상 사업 특성 적합자',
    typicalSchedule: '사업단별 교대 근무 (주 2~4일 탄력 운영)',
    summary:
      '소규모 카페·식당·제조공방·편의점을 함께 운영하여 수익을 창출하는 시장형 사업단입니다. 손기술과 고객 응대에 자신 있는 활동적인 시니어에게 인기가 높습니다.',
    examples: [
      'Cafe 별무리 by The Bake',
      '남산의봄·버들의봄',
      '힐링 족욕카페 까멜리아',
      '너두나두 호두과자',
      '별꽃공작소',
      'GS25 시니어동행편의점',
    ],
    whereToApply: `${CHEONAN_CLUB_INFO.name} 내방 접수 (${CHEONAN_CLUB_INFO.mainPhone})`,
  },
  {
    type: '취업알선형',
    officialName: '취업알선형 (민간 구인처 맞춤형 연계)',
    eligibility: '만 60세 이상 취업을 희망하는 구직자',
    typicalSchedule: '구인처별 근로계약 (시간제 또는 전일제)',
    summary:
      '민간 기업 및 지역 구인처와 구직 어르신을 1:1 상담으로 연결해 드리는 사업입니다. 기존 경력과 자격증을 살려 민간 현장에서 일하고 싶은 분께 적합합니다.',
    examples: ['지역 기업 사무·관리직', '시설·보안 관리', '매장 판매·서비스직', '전문 경력 연계'],
    whereToApply: `${CHEONAN_CLUB_INFO.name} 구직상담 내방 접수 (${CHEONAN_CLUB_INFO.mainPhone})`,
  },
];
