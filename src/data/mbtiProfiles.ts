import type { MBTIProfile, MBTITypeCode, SeniorJobRecommendation } from '../types/mbti';
import { CHEONAN_BUSINESS_UNITS, CHEONAN_CLUB_INFO } from './cheonanUnits';
import { APP_IMAGES } from './jobPrograms';

const UNIT_MAP = new Map(CHEONAN_BUSINESS_UNITS.map((unit) => [unit.id, unit]));

function buildUnitRecommendation(
  id: string,
  unitId: string,
  fitReason: string
): SeniorJobRecommendation {
  const unit = UNIT_MAP.get(unitId);
  if (!unit) {
    throw new Error(`Unknown Cheonan business unit id: ${unitId}`);
  }
  return {
    id,
    unitId: unit.id,
    title: unit.name,
    programType: unit.programType,
    location: unit.location,
    eligibility: unit.eligibility,
    schedule: unit.schedule,
    environment: unit.environment,
    fitReason,
    applyChannel: `${CHEONAN_CLUB_INFO.name} 내방 접수 (${CHEONAN_CLUB_INFO.mainPhone})`,
    homepageUrl: unit.homepageUrl,
  };
}

export const MBTI_PROFILES: Record<MBTITypeCode, MBTIProfile> = {
  ISTJ: {
    code: 'ISTJ',
    group: 'SJ',
    groupLabel: '안정·실무형',
    personaTitle: '빈틈없는 신뢰의 기록 지킴이',
    tagline: '약속과 기준을 지키며 현장의 질서를 단단하게 세우는 실무 전문가',
    description:
      '평생 쌓아온 성실함과 꼼꼼한 일 처리 능력이 가장 큰 자산입니다. 갑작스러운 변수보다는 정해진 매뉴얼과 규칙적인 출퇴근 속에서 흔들림 없이 일할 때 깊은 보람과 주변의 신뢰를 동시에 얻습니다.',
    image: APP_IMAGES.digitalMentoring,
    imageAlt: '도서관과 공공기관에서 차분하게 자료와 이용 안내를 돕는 시니어 모습',
    imageCaption: '도서관서포터즈 · 시니어공공서비스지원단 대표 활동 이미지',
    workStrengths: [
      '시간 약속과 점검 목록을 철저히 지켜 오류를 거의 만들지 않습니다.',
      '도서 분류, 가스·시설 안전점검, 행정 보조처럼 정확도가 중요한 사업단에 강합니다.',
      '조용하지만 묵직한 책임감으로 기관 담당자들이 가장 믿고 맡기는 유형입니다.',
    ],
    idealRhythm: {
      scheduleStyle: '주 3~4일 고정 요일 · 오전 중심 규칙적 근무',
      teamBalance: '명확한 개인 담당 구역이 정해진 독립·소규모 협업',
      physicalLevel: '가벼운 이동과 실내 실무 중심',
      environmentNote: '업무 기준과 절차가 분명하게 정리된 도서관·공공기관·안전점검 현장',
    },
    cautionNote:
      '즉흥적으로 규칙이 자주 바뀌거나 역할 경계가 모호한 현장에서는 피로도가 빠르게 높아질 수 있습니다.',
    partnerCode: 'ESFP',
    partnerReason: '현장의 활기를 불어넣는 ESFP 동료와 함께하면 꼼꼼한 관리와 친근한 응대가 균형을 이룹니다.',
    defaultAxisSplit: { E: 25, S: 78, T: 74, J: 82 },
    jobs: [
      buildUnitRecommendation(
        'istj-1',
        'unit-library-supporters',
        '초등학교 도서관에서 도서 분류 번호에 맞춰 서가를 정돈하고 대출·반납을 정확히 지원하는 차분한 활동이 딱 맞습니다.'
      ),
      buildUnitRecommendation(
        'istj-2',
        'unit-gas-safety',
        '점검표에 따라 LPG 가스 사용 가구의 안전 상태와 실태를 빠짐없이 확인·기록하는 꼼꼼함이 크게 빛납니다.'
      ),
      buildUnitRecommendation(
        'istj-3',
        'unit-public-service',
        '공공기관에서 정해진 절차에 맞춰 행정 보조와 문서 정리를 책임감 있게 수행하는 역할에 최적입니다.'
      ),
      buildUnitRecommendation(
        'istj-4',
        'unit-school-care',
        '관내 학교 실내외 환경을 정해진 구역과 기준대로 말끔하게 가꾸며 규칙적인 일과를 유지할 수 있습니다.'
      ),
    ],
  },

  ISFJ: {
    code: 'ISFJ',
    group: 'SJ',
    groupLabel: '안정·실무형',
    personaTitle: '든든한 동네 돌봄 지킴이',
    tagline: '세심한 배려와 꾸준한 손길로 이웃의 일상을 보살피는 온기 있는 조력자',
    description:
      '남들이 지나치기 쉬운 작은 불편까지 먼저 알아채고 정성껏 챙겨주는 따뜻한 실무가입니다. 앞에 나서서 주도하기보다 곁에서 묵묵히 돕고 보살필 때 가장 자연스럽고 오래 지속할 수 있는 보람을 느낍니다.',
    image: APP_IMAGES.childcareMentor,
    imageAlt: '어린이집과 유치원에서 아이들에게 다정하게 그림책을 읽어주는 시니어 돌봄이 모습',
    imageCaption: '어린이집돌봄이 · 유아돌봄 대표 활동 이미지',
    workStrengths: [
      '아이, 어르신, 방문객의 표정과 컨디션을 세심하게 살피는 관찰력이 뛰어납니다.',
      '맡은 역할을 끝까지 성실하게 챙겨 동료와 이용자 모두에게 안정감을 줍니다.',
      '갈등을 부드럽게 감싸고 현장을 단정하게 유지하는 힘이 있습니다.',
    ],
    idealRhythm: {
      scheduleStyle: '주 3~4일 내외 · 무리 없는 고정 시간대',
      teamBalance: '따뜻한 분위기의 2~4인 소규모 팀 또는 돌봄 현장',
      physicalLevel: '과격하지 않은 생활 활동 수준',
      environmentNote: '서로 존중하고 고마움을 주고받는 보육·유치원·복지센터 현장',
    },
    cautionNote:
      '성과 경쟁이 치열하거나 거절하기 어려운 과도한 업무가 몰리는 곳에서는 스스로 지칠 수 있으니 적정 시간을 지키는 것이 중요합니다.',
    partnerCode: 'ESTP',
    partnerReason: '결단력 있게 상황을 여는 ESTP 동료와 함께하면 든든한 현장 대응과 세심한 마무리가 조화를 이룹니다.',
    defaultAxisSplit: { E: 28, S: 76, T: 24, J: 78 },
    jobs: [
      buildUnitRecommendation(
        'isfj-1',
        'unit-daycare-care',
        '어린이집과 아동보육기관에서 아이들의 급식·돌봄·환경을 가족 같은 다정함과 성실함으로 챙기는 데 최적입니다.'
      ),
      buildUnitRecommendation(
        'isfj-2',
        'unit-kindergarten-care',
        '유치원 아이들의 일상을 가까이서 살피고 안전하게 보살피며 따뜻한 정서적 보람을 느낄 수 있습니다.'
      ),
      buildUnitRecommendation(
        'isfj-3',
        'unit-meal-care',
        '초등학교 식생활관 정리와 중식 배식을 위생적이고 정성스럽게 도우며 규칙적인 사회활동을 이어갑니다.'
      ),
      buildUnitRecommendation(
        'isfj-4',
        'unit-namsan-center',
        '어르신일자리복지센터를 찾는 동년배 어르신들을 차분히 안내하고 공간을 단정하게 돌보는 역할이 잘 맞습니다.'
      ),
    ],
  },

  INFJ: {
    code: 'INFJ',
    group: 'NF',
    groupLabel: '소통·나눔형',
    personaTitle: '삶의 지혜를 전하는 깊은 경청가',
    tagline: '사람의 마음을 읽고 의미 있는 돌봄과 소통으로 세대를 잇는 차분한 조언자',
    description:
      '단순히 시간을 채우는 일보다 사회적 가치와 사람 사이의 깊은 울림이 있는 활동에서 진정한 활력을 얻습니다. 인생의 굴곡을 이해하는 통찰력과 온화한 말투 덕분에 상담, 동행, 도서관, 힐링 현장에서 깊은 신뢰를 받습니다.',
    image: APP_IMAGES.heroCafeMentor,
    imageAlt: '차분한 힐링 카페 공간에서 정성스럽게 음료를 준비하는 시니어 모습',
    imageCaption: '힐링 족욕카페 까멜리아 · 시니어컨설턴트 대표 활동 이미지',
    workStrengths: [
      '상대의 말 이면에 담긴 고민을 차분히 듣고 정리해 주는 공감력이 탁월합니다.',
      '사람의 정서와 환경을 세심하게 배려해 편안한 치유의 분위기를 만듭니다.',
      '준비성이 철저해 맡은 프로그램이나 상담을 깊이 있게 이끌어 갑니다.',
    ],
    idealRhythm: {
      scheduleStyle: '주 2~3일 · 준비와 휴식이 균형 잡힌 일정',
      teamBalance: '깊이 있는 1:1 만남 또는 소규모 그룹 진행',
      physicalLevel: '정적인 실내 활동 및 차분한 동행',
      environmentNote: '조용한 품격과 의미가 살아 있는 도서관·상담실·힐링 공간',
    },
    cautionNote:
      '소음이 심하고 기계적으로 빠르게 손님을 쳐내야 하는 단순 반복 현장에서는 금세 에너지가 소진됩니다.',
    partnerCode: 'ENFP',
    partnerReason: '밝은 에너지로 분위기를 여는 ENFP와 함께하면 깊이 있는 진심이 더 많은 사람에게 즐겁게 전달됩니다.',
    defaultAxisSplit: { E: 26, S: 24, T: 26, J: 76 },
    jobs: [
      buildUnitRecommendation(
        'infj-1',
        'unit-developmental-manager',
        '발달장애인 활동 프로그램에서 참여자의 마음을 깊이 헤아리며 안전과 성장을 돕는 뜻깊은 사업단입니다.'
      ),
      buildUnitRecommendation(
        'infj-2',
        'unit-senior-consultant',
        '일자리를 찾는 동년배 어르신의 사정과 강점을 차분히 경청하고 진심 어린 조언을 건네는 역할이 빛납니다.'
      ),
      buildUnitRecommendation(
        'infj-3',
        'unit-camellia-footspa',
        '힐링 족욕카페 까멜리아에서 따뜻한 차와 족욕 체험을 안내하며 방문객에게 편안한 쉼을 전할 수 있습니다.'
      ),
      buildUnitRecommendation(
        'infj-4',
        'unit-library-supporters',
        '책과 아이들이 어우러진 초등학교 도서관에서 차분한 독서 환경을 가꾸며 깊은 만족감을 얻습니다.'
      ),
    ],
  },

  INTJ: {
    code: 'INTJ',
    group: 'NT',
    groupLabel: '기획·전문형',
    personaTitle: '경험을 체계로 빚는 전략 설계가',
    tagline: '오랜 연륜과 분석력으로 복잡한 문제를 명쾌하게 정리하는 독립 전문가',
    description:
      '평생 쌓아온 직무 전문성과 사물의 구조를 꿰뚫어 보는 눈을 지녔습니다. 불필요한 잡담이나 관성적인 방식보다, 합리적인 기준을 제시하고 독립적으로 완성도 높은 결과를 낼 때 큰 성취감을 느낍니다.',
    image: APP_IMAGES.digitalMentoring,
    imageAlt: '태블릿과 노트를 보며 체계적으로 일자리 상담과 금융 정보를 안내하는 시니어 모습',
    imageCaption: '시니어금융서비스지원단 · 시니어컨설턴트 대표 활동 이미지',
    workStrengths: [
      '복잡한 제도나 현장 문제를 핵심 위주로 간결하게 구조화하는 능력이 뛰어납니다.',
      '스스로 계획을 세우고 마감까지 독립적으로 완수하는 자기 관리력이 강합니다.',
      '금융, 안전, 행정, 취업 상담 등 전문 지식이 요구되는 사업단에 빠르게 적응합니다.',
    ],
    idealRhythm: {
      scheduleStyle: '주 3~4일 · 목적이 명확한 전문 역량활용 또는 취업 연계 일정',
      teamBalance: '자율성이 보장되는 독립 수행 또는 소수 전문가 협업',
      physicalLevel: '실내 상담·행정·점검 중심',
      environmentNote: '전문성을 존중받고 조용히 집중할 수 있는 기관·금융·상담 현장',
    },
    cautionNote:
      '목적 없이 자리만 지키거나 비효율적인 단순 반복만 강요하는 일자리에서는 흥미를 빠르게 잃을 수 있습니다.',
    partnerCode: 'ENFP',
    partnerReason: '유연한 소통으로 현장을 연결하는 ENFP 동료가 있으면 정교한 판단이 현장에 부드럽게 안착합니다.',
    defaultAxisSplit: { E: 22, S: 26, T: 80, J: 78 },
    jobs: [
      buildUnitRecommendation(
        'intj-1',
        'unit-financial-support',
        '금융기관 업무 지원과 보이스피싱 예방 홍보에서 논리적이고 정확한 정보 전달 능력이 탁월하게 발휘됩니다.'
      ),
      buildUnitRecommendation(
        'intj-2',
        'unit-senior-consultant',
        '구직 어르신의 경력과 조건을 객관적으로 분석해 가장 적합한 일자리를 연결해 주는 전문 상담에 잘 맞습니다.'
      ),
      buildUnitRecommendation(
        'intj-3',
        'unit-gas-safety',
        '체계적인 안전 점검과 실태조사 결과를 정확하게 정리·보고하는 독립 현장 전문 업무에 강합니다.'
      ),
      buildUnitRecommendation(
        'intj-4',
        'unit-job-placement',
        '오랜 직장·전문 경력을 바탕으로 천안 지역 구인처의 관리·사무·자문 직무로 연계받기에 적합합니다.'
      ),
    ],
  },

  ISTP: {
    code: 'ISTP',
    group: 'SP',
    groupLabel: '현장·기술형',
    personaTitle: '손끝으로 해결하는 생활 기술 장인',
    tagline: '말보다 실력으로 점검하고 다듬으며 현장의 문제를 척척 풀어내는 기술가',
    description:
      '도구를 다루거나 시설·설비를 살피는 데 남다른 감각을 지닌 실용주의자입니다. 장황한 회의나 감정적인 응대보다, 내 손기술과 현장 감각으로 눈앞의 일을 깔끔하게 마무리할 때 가장 큰 만족을 얻습니다.',
    image: APP_IMAGES.safetyInspection,
    imageAlt: '점검표를 들고 현장 안전 상태를 꼼꼼히 살피는 시니어 기술 활동가 모습',
    imageCaption: '가스안전관리원 · 시니어안전지킴이 대표 활동 이미지',
    workStrengths: [
      '가스·전기 점검, 공예 제작, 텃밭 관리 등 손으로 직접 다루는 실무를 빠르게 익힙니다.',
      '돌발 상황에서도 당황하지 않고 침착하게 원인을 찾아 해결합니다.',
      '군더더기 없이 담백하고 효율적으로 일을 마무리합니다.',
    ],
    idealRhythm: {
      scheduleStyle: '주 3일 내외 · 몸과 손을 쓰는 실용적 현장 일정',
      teamBalance: '간섭이 적은 독립 작업 또는 기술자 2인 1조',
      physicalLevel: '적당한 몸 움직임과 손 작업이 있는 활동',
      environmentNote: '실용적인 기술과 숙련도가 바로 쓰이는 점검·공방·현장',
    },
    cautionNote:
      '종일 미소를 지으며 불특정 다수를 응대해야 하는 감정노동형 서비스직은 스트레스가 클 수 있습니다.',
    partnerCode: 'ESFJ',
    partnerReason: '고객 소통과 일정 조율을 맡아주는 ESFJ 동료와 함께하면 현장 실무에만 온전히 집중할 수 있습니다.',
    defaultAxisSplit: { E: 25, S: 78, T: 76, J: 24 },
    jobs: [
      buildUnitRecommendation(
        'istp-1',
        'unit-gas-safety',
        'LPG 가스 시설을 직접 점검하고 위험 요소를 정확히 진단하는 현장 기술형 사업단과 찰떡궁합입니다.'
      ),
      buildUnitRecommendation(
        'istp-2',
        'unit-senior-safety',
        '경로당 시설과 전기 안전 상태를 꼼꼼히 살피고 문제를 예방하는 실용적인 현장 활동이 잘 맞습니다.'
      ),
      buildUnitRecommendation(
        'istp-3',
        'unit-byeolkkot-craft',
        '별꽃공작소에서 손재주를 발휘해 정교한 수공예품을 직접 제작·완성하는 몰입의 즐거움이 큽니다.'
      ),
      buildUnitRecommendation(
        'istp-4',
        'unit-bapsang-pizza',
        '조리 공정을 손에 익혀 피자를 깔끔하게 구워내고 배달·매장 운영까지 실질적으로 움직이는 현장에 강합니다.'
      ),
    ],
  },

  ISFP: {
    code: 'ISFP',
    group: 'SP',
    groupLabel: '현장·기술형',
    personaTitle: '계절과 감성을 가꾸는 온화한 손길',
    tagline: '자연과 공방, 카페 곁에서 서두르지 않고 정성스러운 아름다움을 빚는 활동가',
    description:
      '경쟁하거나 누군가를 지시하는 일보다, 자신의 리듬에 맞춰 정성스럽게 무언가를 가꾸고 만드는 시간에 행복을 느낍니다. 부드러운 미감과 따뜻한 성품 덕분에 공예 공방, 실버카페, 텃밭, 힐링 공간에서 편안한 분위기를 만들어냅니다.',
    image: APP_IMAGES.craftWorkshop,
    imageAlt: '햇살이 드는 공방에서 정성스럽게 원예 화분과 공예품을 가꾸는 시니어 모습',
    imageCaption: '별꽃공작소 · 도시농부 대표 활동 이미지',
    workStrengths: [
      '색감, 정돈, 손끝의 섬세함이 살아 있는 공예·음료 제조에서 높은 완성도를 보입니다.',
      '누구에게나 부담을 주지 않는 온화한 태도로 공간의 분위기를 편안하게 만듭니다.',
      '자연, 식물, 이웃과 함께하는 순간에 진심 어린 정성을 쏟습니다.',
    ],
    idealRhythm: {
      scheduleStyle: '주 2~3일 · 여유로운 교대 또는 탄력 시간제',
      teamBalance: '서로 존중하는 소규모 공방·카페·텃밭 팀',
      physicalLevel: '가벼운 야외 활동 및 손 작업 중심',
      environmentNote: '재촉하지 않고 감성과 정성이 존중받는 쾌적한 공간',
    },
    cautionNote:
      '실적 압박이 강하거나 상하 위계가 엄격하고 딱딱한 조직에서는 본래의 장점이 위축될 수 있습니다.',
    partnerCode: 'ESTJ',
    partnerReason: '운영과 일정 관리를 깔끔히 정리해 주는 ESTJ 동료가 있으면 작업 자체의 정성에 더 몰입할 수 있습니다.',
    defaultAxisSplit: { E: 28, S: 72, T: 24, J: 26 },
    jobs: [
      buildUnitRecommendation(
        'isfp-1',
        'unit-byeolkkot-craft',
        '별꽃공작소에서 타고난 미감과 섬세한 손끝으로 아름다운 수공예품을 만들고 체험을 돕는 활동에 최적입니다.'
      ),
      buildUnitRecommendation(
        'isfp-2',
        'unit-silver-cafe',
        '남산의봄·버들의봄 실버카페에서 정성껏 커피와 음료를 내리며 따뜻하고 차분한 공간을 가꿀 수 있습니다.'
      ),
      buildUnitRecommendation(
        'isfp-3',
        'unit-urban-farmer',
        '도시농부 사업단에서 계절에 맞춰 텃밭 작물을 정성스레 키우고 이웃과 나누는 치유형 공익활동입니다.'
      ),
      buildUnitRecommendation(
        'isfp-4',
        'unit-camellia-footspa',
        '힐링 족욕카페 까멜리아의 온화한 분위기 속에서 방문객에게 편안한 휴식을 전하는 역할이 잘 어울립니다.'
      ),
    ],
  },

  INFP: {
    code: 'INFP',
    group: 'NF',
    groupLabel: '소통·나눔형',
    personaTitle: '마음을 어루만지는 따뜻한 이야기꾼',
    tagline: '진심 어린 공감과 섬세한 감성으로 사람과 공간에 숨결을 불어넣는 사람',
    description:
      '겉으로 드러나는 직함보다 ‘이 일이 누군가에게 진심으로 도움이 되는가’를 가장 소중히 여깁니다. 풍부한 감수성과 편견 없는 따뜻한 시선 덕분에 도서관, 공예, 유아돌봄, 텃밭 나눔 사업단에서 깊은 온기를 전합니다.',
    image: APP_IMAGES.craftWorkshop,
    imageAlt: '조용한 공방에서 마음을 담아 수공예와 식물을 손질하는 시니어 모습',
    imageCaption: '별꽃공작소 · 도서관서포터즈 · 도시농부 대표 활동 이미지',
    workStrengths: [
      '어린아이부터 어르신까지 누구의 이야기도 진심으로 귀 기울여 들어줍니다.',
      '공예, 책, 자연처럼 정성과 감성이 깃든 활동에서 꾸준한 기쁨을 찾습니다.',
      '진정성이 느껴지는 태도로 주변 사람들에게 편안한 위로를 건넵니다.',
    ],
    idealRhythm: {
      scheduleStyle: '주 2~3일 · 혼자 숨 고를 여유가 보장되는 일정',
      teamBalance: '개인의 자율성과 진심이 존중되는 소규모 활동',
      physicalLevel: '정적인 실내·공방 및 가벼운 야외 활동',
      environmentNote: '비판보다 격려가 오가고 가치 있는 목표를 공유하는 현장',
    },
    cautionNote:
      '매출 실적만 따지거나 냉정하게 사람을 평가·단속해야 하는 업무는 정서적 부담이 매우 큽니다.',
    partnerCode: 'ENFJ',
    partnerReason: '대외 진행과 팀 조율을 맡아주는 ENFJ 동료와 함께하면 따뜻한 아이디어가 현실로 잘 이어집니다.',
    defaultAxisSplit: { E: 24, S: 24, T: 22, J: 24 },
    jobs: [
      buildUnitRecommendation(
        'infp-1',
        'unit-library-supporters',
        '책 향기가 흐르는 초등학교 도서관에서 아이들이 책과 친해지도록 돕는 차분하고 뜻깊은 사업단입니다.'
      ),
      buildUnitRecommendation(
        'infp-2',
        'unit-byeolkkot-craft',
        '별꽃공작소에서 자신만의 감성을 담은 수공예 작품을 정성껏 만들고 체험객과 따뜻한 시간을 나눕니다.'
      ),
      buildUnitRecommendation(
        'infp-3',
        'unit-kindergarten-care',
        '유치원 아이들의 순수한 마음을 존중하며 곁에서 다정하게 돌보는 유아돌봄 활동에서 큰 보람을 얻습니다.'
      ),
      buildUnitRecommendation(
        'infp-4',
        'unit-urban-farmer',
        '직접 가꾼 텃밭 작물을 지역 취약계층과 나누는 도시농부 사업단의 따뜻한 가치가 성향과 꼭 맞습니다.'
      ),
    ],
  },

  INTP: {
    code: 'INTP',
    group: 'NT',
    groupLabel: '기획·전문형',
    personaTitle: '호기심으로 배우고 탐구하는 지식 연구가',
    tagline: '끊임없는 지적 호기심으로 원리를 파악하고 지식을 나누는 사색가',
    description:
      '나이가 들어도 ‘왜 그럴까?’라는 탐구심이 살아 있는 유형입니다. 틀에 박힌 규칙을 단순 반복하기보다, 보드게임·바둑 같은 두뇌 활동이나 도서관 정리, 금융 정보 안내, 행정 지원에서 차분히 실력을 발휘합니다.',
    image: APP_IMAGES.badukSeminar,
    imageAlt: '바둑판을 두고 전략과 원리를 즐겁게 설명하는 시니어 강사 모습',
    imageCaption: '강사파견(보드게임·바둑) · 도서관서포터즈 대표 활동 이미지',
    workStrengths: [
      '보드게임·바둑 규칙이나 금융·행정 시스템의 원리를 빠르고 정확하게 파악합니다.',
      '감정에 치우치지 않고 객관적 시각으로 문제를 점검하고 정리합니다.',
      '혼자서 자료를 정리하거나 집중해야 하는 업무에서 높은 완성도를 보입니다.',
    ],
    idealRhythm: {
      scheduleStyle: '주 2~4일 · 집중과 자율성이 보장되는 일정',
      teamBalance: '불필요한 간섭이 없는 독립 업무 또는 소규모 수업',
      physicalLevel: '실내 지적 활동 중심',
      environmentNote: '배움과 논리가 살아 있는 도서관·교육·금융·공공기관 현장',
    },
    cautionNote:
      '형식적인 의전이나 똑같은 멘트를 하루 종일 반복해야 하는 단순 안내 업무는 쉽게 지루해질 수 있습니다.',
    partnerCode: 'ENTJ',
    partnerReason: '실행 일정과 대외 협의를 추진하는 ENTJ와 함께하면 깊이 있는 지식이 실제 성과로 연결됩니다.',
    defaultAxisSplit: { E: 22, S: 22, T: 78, J: 24 },
    jobs: [
      buildUnitRecommendation(
        'intp-1',
        'unit-instructor-dispatch',
        '바둑·보드게임처럼 전략과 사고력을 키우는 강사파견 사업단에서 논리적인 설명력과 지적 즐거움이 빛납니다.'
      ),
      buildUnitRecommendation(
        'intp-2',
        'unit-library-supporters',
        '조용한 도서관에서 도서 체계를 정돈하고 필요한 자료를 관리하는 차분한 실내 환경이 매우 편안합니다.'
      ),
      buildUnitRecommendation(
        'intp-3',
        'unit-financial-support',
        '보이스피싱 수법과 금융 안전 원리를 알기 쉽게 정리해 전달하는 시니어금융서비스지원단에 강합니다.'
      ),
      buildUnitRecommendation(
        'intp-4',
        'unit-public-service',
        '공공기관 행정 보조에서 서류와 정보를 정확하게 분류·정리하는 분석적 강점을 살릴 수 있습니다.'
      ),
    ],
  },

  ESTP: {
    code: 'ESTP',
    group: 'SP',
    groupLabel: '현장·기술형',
    personaTitle: '활력 넘치는 현장 해결사',
    tagline: '빠른 눈치와 넘치는 기동력으로 현장의 일을 시원시원하게 풀어내는 행동파',
    description:
      '책상 앞에 가만히 앉아 있는 것보다 직접 발로 뛰고 사람들과 부딪히며 현장을 움직일 때 생기가 도는 유형입니다. 상황 판단이 빠르고 임기응변에 능해 편의점, 배달·외식 매장, 지역 안전 모니터링 현장에서 돋보입니다.',
    image: APP_IMAGES.hodugwajaBakery,
    imageAlt: '활기찬 공동체사업단 매장에서 갓 만든 먹거리를 들고 웃는 시니어 활동가 모습',
    imageCaption: 'GS25 시니어동행편의점 · 밥상피자 · 고기밥상 대표 활동 이미지',
    workStrengths: [
      '처음 보는 사람과도 금세 친해지고 현장의 분위기를 활기차게 끌어올립니다.',
      '예상치 못한 돌발 상황이 생겨도 당황하지 않고 즉각 대처합니다.',
      '실질적인 성과와 활동량이 눈에 보이는 공동체사업단에서 높은 몰입도를 보입니다.',
    ],
    idealRhythm: {
      scheduleStyle: '주 3~5일 · 움직임과 변화가 있는 현장 교대 일정',
      teamBalance: '시원시원하게 호흡을 맞추는 현장 팀',
      physicalLevel: '적극적인 보행·이동·매장 활동 가능',
      environmentNote: '사람의 흐름이 활발하고 즉각적인 피드백이 오가는 매장·현장',
    },
    cautionNote:
      '종일 좁은 사무실에서 서류만 검토하거나 변화 없는 정적인 대기 업무는 답답하게 느껴질 수 있습니다.',
    partnerCode: 'ISFJ',
    partnerReason: '꼼꼼한 뒷정리와 세심한 기록을 챙겨주는 ISFJ와 짝을 이루면 현장 효율이 배가됩니다.',
    defaultAxisSplit: { E: 78, S: 76, T: 74, J: 25 },
    jobs: [
      buildUnitRecommendation(
        'estp-1',
        'unit-gs25-store',
        'GS25 시니어동행편의점에서 빠른 손놀림과 시원한 고객 응대로 매장을 활기차게 운영하는 역할이 딱 맞습니다.'
      ),
      buildUnitRecommendation(
        'estp-2',
        'unit-bapsang-pizza',
        '밥상피자 제조·판매부터 배달까지 역동적으로 움직이며 즉각적인 보람을 느낄 수 있는 사업단입니다.'
      ),
      buildUnitRecommendation(
        'estp-3',
        'unit-meat-table',
        '고기밥상(남산점)의 활기찬 식사 시간대에 빠른 눈썰미와 추진력으로 매장을 든든히 이끌어 갑니다.'
      ),
      buildUnitRecommendation(
        'estp-4',
        'unit-village-love',
        '천안 곳곳의 정류장·공원·하천을 직접 발로 뛰며 살피는 마을사랑 사업단에서 건강한 기동력이 빛납니다.'
      ),
    ],
  },

  ESFP: {
    code: 'ESFP',
    group: 'SP',
    groupLabel: '현장·기술형',
    personaTitle: '웃음을 나누는 동네 분위기 메이커',
    tagline: '밝은 인사와 유쾌한 에너지로 만나는 사람마다 기분 좋게 만드는 소통가',
    description:
      '어디에 가든 자연스럽게 웃음꽃을 피우고 사람들의 마음을 여는 타고난 친화력을 지녔습니다. 딱딱한 서류 작업보다 손님과 눈을 맞추고, 커피와 호두과자를 건네며, 즐거운 매장을 함께 만드는 공동체사업단에서 큰 활력을 얻습니다.',
    image: APP_IMAGES.heroCafeMentor,
    imageAlt: '실버카페에서 환하게 웃으며 드립 커피를 내리는 시니어 바리스타 모습',
    imageCaption: "독립기념관 'Cafe 별무리' · 실버카페 남산의봄 대표 활동 이미지",
    workStrengths: [
      '밝은 표정과 친근한 말투로 처음 방문한 손님도 금세 단골로 만듭니다.',
      '현장의 분위기를 즉각 파악해 즐겁고 활기찬 에너지로 이끌어 갑니다.',
      '카페, 특산품 체험, 매장 응대처럼 오감과 소통이 어우러진 활동에 강합니다.',
    ],
    idealRhythm: {
      scheduleStyle: '주 3일 내외 · 사람 왕래가 활발한 낮 시간대 교대 근무',
      teamBalance: '유쾌하게 대화하며 호흡을 맞추는 팀 활동',
      physicalLevel: '가벼운 서 있기·이동·체험 진행',
      environmentNote: '웃음과 대화가 자유롭게 오가는 카페·체험 매장·복지센터',
    },
    cautionNote:
      '종일 혼자 말없이 앉아 있어야 하는 고립된 실내 작업은 의욕이 급격히 떨어질 수 있습니다.',
    partnerCode: 'ISTJ',
    partnerReason: '정산과 재고 관리를 정확히 챙겨주는 ISTJ와 함께하면 최고의 환대와 안정적인 운영이 완성됩니다.',
    defaultAxisSplit: { E: 80, S: 74, T: 24, J: 24 },
    jobs: [
      buildUnitRecommendation(
        'esfp-1',
        'unit-cafe-byeolmuri',
        '독립기념관 Cafe 별무리에서 전국에서 찾아오는 방문객에게 환한 웃음과 커피를 전하는 시니어 바리스타에 제격입니다.'
      ),
      buildUnitRecommendation(
        'esfp-2',
        'unit-walnut-cake',
        '너두나두 호두과자 매장에서 천안 특산품을 판매하고 호두과자 만들기 체험을 유쾌하게 이끄는 재능이 빛납니다.'
      ),
      buildUnitRecommendation(
        'esfp-3',
        'unit-silver-cafe',
        '남산의봄·버들의봄 실버카페에서 이웃 주민과 반갑게 안부를 나누며 동네 사랑방 분위기를 만듭니다.'
      ),
      buildUnitRecommendation(
        'esfp-4',
        'unit-meat-table',
        '고기밥상(남산점)에서 정겨운 인사와 활기찬 응대로 손님들의 식사 시간을 즐겁게 만들어 줍니다.'
      ),
    ],
  },

  ENFP: {
    code: 'ENFP',
    group: 'NF',
    groupLabel: '소통·나눔형',
    personaTitle: '영감을 불어넣는 다정한 문화 안내자',
    tagline: '풍부한 호기심과 따뜻한 열정으로 사람과 체험을 연결하는 활력 소통가',
    description:
      '새로운 사람과 새로운 경험 앞에서 여전히 가슴이 뛰는 유연한 마음의 소유자입니다. 정형화된 틀을 반복하기보다 아이들과 보드게임을 즐기거나, 체험 프로그램·친환경 캠페인·카페에서 생동감을 불어넣을 때 가장 빛납니다.',
    image: APP_IMAGES.hodugwajaBakery,
    imageAlt: '너두나두 호두과자 공방에서 천안 특산품 호두과자를 환하게 소개하는 시니어 모습',
    imageCaption: '너두나두 호두과자 체험 · 강사파견 · 에코천안 대표 활동 이미지',
    workStrengths: [
      '아이부터 청년, 어르신까지 세대를 가리지 않고 자연스럽게 공감대를 형성합니다.',
      '생생한 표현력과 다정한 리액션으로 체험·교육 현장의 몰입도를 높입니다.',
      '환경 캠페인, 특산품 체험 등 지역사회의 새로운 활동에 열린 마음으로 참여합니다.',
    ],
    idealRhythm: {
      scheduleStyle: '주 2~3일 · 다양한 사람과 만나는 탄력적 일정',
      teamBalance: '아이디어를 자유롭게 나누는 활기찬 협업',
      physicalLevel: '적당한 야외 이동과 실내 소통의 조화',
      environmentNote: '개성과 따뜻한 소통이 환영받는 체험·교육·캠페인 현장',
    },
    cautionNote:
      '매일 똑같은 단순 작업이나 꼼꼼한 숫자 정산만 계속해야 하는 업무는 쉽게 지칠 수 있습니다.',
    partnerCode: 'INTJ',
    partnerReason: '체계와 세부 계획을 다져주는 INTJ 동료와 함께하면 반짝이는 아이디어가 탄탄한 운영으로 완성됩니다.',
    defaultAxisSplit: { E: 78, S: 24, T: 25, J: 24 },
    jobs: [
      buildUnitRecommendation(
        'enfp-1',
        'unit-walnut-cake',
        '너두나두 호두과자 만들기 체험 프로그램에서 방문객과 즐겁게 소통하며 천안의 맛과 이야기를 전합니다.'
      ),
      buildUnitRecommendation(
        'enfp-2',
        'unit-instructor-dispatch',
        '보드게임·바둑 강사파견 사업단에서 아이들과 눈을 맞추며 재미있고 따뜻한 수업을 이끄는 데 최적입니다.'
      ),
      buildUnitRecommendation(
        'enfp-3',
        'unit-eco-cheonan',
        '에코천안 사업단에서 종이팩 자원순환과 친환경 ESG 캠페인을 열정적으로 알리며 보람을 느낍니다.'
      ),
      buildUnitRecommendation(
        'enfp-4',
        'unit-cafe-byeolmuri',
        '독립기념관 Cafe 별무리에서 다양한 세대의 여행객을 반갑게 맞이하며 활기찬 하루를 보낼 수 있습니다.'
      ),
    ],
  },

  ENTP: {
    code: 'ENTP',
    group: 'NT',
    groupLabel: '기획·전문형',
    personaTitle: '새 길을 여는 유쾌한 아이디어 개척자',
    tagline: '재치 있는 언변과 열린 사고로 변화의 현장에 새 활로를 여는 혁신가',
    description:
      '‘원래 하던 대로’보다 ‘이렇게 바꾸면 더 좋지 않을까?’를 자연스럽게 떠올리는 유연한 전략가입니다. 사람들과 소통하며 새로운 금융·환경 캠페인을 펼치거나, 보드게임 교육·매장 운영·취업알선에서 아이디어를 발휘합니다.',
    image: APP_IMAGES.hodugwajaBakery,
    imageAlt: '밝은 표정으로 지역 공동체사업단 체험과 홍보를 이끄는 시니어 활동가 모습',
    imageCaption: '시니어금융서비스지원단 · 강사파견 · 에코천안 대표 활동 이미지',
    workStrengths: [
      '어려운 주제도 재치 있고 설득력 있게 설명해 듣는 사람의 집중을 끌어냅니다.',
      '새로운 사업 모델, 체험 프로그램, 디지털·금융 안내에 빠르게 적응합니다.',
      '고정관념에 얽매이지 않아 공동체사업단 운영에 신선한 활력을 보탭니다.',
    ],
    idealRhythm: {
      scheduleStyle: '주 2~4일 · 다양한 사람과 과제가 어우러지는 유연한 일정',
      teamBalance: '수평적으로 의견을 주고받는 프로젝트형·팀 협업',
      physicalLevel: '현장 소통과 실내 교육·운영의 혼합',
      environmentNote: '새로운 시도와 활발한 소통이 환영받는 열린 현장',
    },
    cautionNote:
      '세세한 규정대로 단순 반복만 요구하거나 의견 개진이 막힌 경직된 환경에서는 답답함을 크게 느낍니다.',
    partnerCode: 'INFJ',
    partnerReason: '차분하게 본질을 짚어주고 마무리를 돕는 INFJ와 함께하면 참신한 기획에 깊은 진정성이 더해집니다.',
    defaultAxisSplit: { E: 76, S: 22, T: 76, J: 24 },
    jobs: [
      buildUnitRecommendation(
        'entp-1',
        'unit-financial-support',
        '시니어금융서비스지원단에서 보이스피싱 예방 수칙을 재치 있고 명쾌하게 홍보하며 설득력을 발휘합니다.'
      ),
      buildUnitRecommendation(
        'entp-2',
        'unit-instructor-dispatch',
        '보드게임·바둑 강사파견에서 전략적 재미를 유쾌하게 풀어내며 아이들의 호기심을 이끌어 냅니다.'
      ),
      buildUnitRecommendation(
        'entp-3',
        'unit-eco-cheonan',
        '에코천안 ESG 환경 캠페인에 참신한 아이디어를 더해 지역 주민의 참여를 끌어올리는 활동이 즐겁습니다.'
      ),
      buildUnitRecommendation(
        'entp-4',
        'unit-job-placement',
        '천안시시니어클럽 취업알선형 상담을 통해 기존 경력을 살린 민간 영업·홍보·자문 일자리로 도전해 보세요.'
      ),
    ],
  },

  ESTJ: {
    code: 'ESTJ',
    group: 'SJ',
    groupLabel: '안정·실무형',
    personaTitle: '현장을 반듯하게 이끄는 실무 반장',
    tagline: '분명한 기준과 든든한 추진력으로 팀의 질서와 성과를 지켜내는 관리자',
    description:
      '평생 조직과 가정을 단단하게 이끌어 온 실행력과 책임감이 몸에 배어 있습니다. 모호한 상황을 명확하게 정리하고, 정해진 목표와 안전 수칙에 맞춰 현장을 빈틈없이 챙길 때 가장 큰 자신감과 보람을 느낍니다.',
    image: APP_IMAGES.safetyInspection,
    imageAlt: '안전 조끼를 입고 점검표를 들고 있는 든든한 시니어 안전지킴이 모습',
    imageCaption: '시니어안전지킴이 · 아동안전돌봄이 대표 활동 이미지',
    workStrengths: [
      '인원 배치, 안전 수칙 준수, 매장 정산 등 현장 운영을 체계적으로 이끕니다.',
      '명확하고 시원한 의사소통으로 혼선을 줄이고 일의 속도를 높입니다.',
      '약속한 목표를 끝까지 책임지는 강한 신뢰감을 줍니다.',
    ],
    idealRhythm: {
      scheduleStyle: '주 3~5일 · 정해진 출퇴근과 명확한 역할이 있는 일정',
      teamBalance: '현장 질서를 이끌거나 팀의 중심을 잡는 역할',
      physicalLevel: '실내외 현장 순회 및 관리 활동',
      environmentNote: '역할과 책임, 기준이 분명한 안전·공공·매장 운영 현장',
    },
    cautionNote:
      '체계 없이 주먹구구식으로 운영되거나 기준이 수시로 흔들리는 현장에서는 답답함을 느끼기 쉽습니다.',
    partnerCode: 'ISFP',
    partnerReason: '부드러운 감성으로 현장의 긴장을 풀어주는 ISFP와 함께하면 탄탄한 운영과 온화한 분위기가 공존합니다.',
    defaultAxisSplit: { E: 76, S: 78, T: 78, J: 82 },
    jobs: [
      buildUnitRecommendation(
        'estj-1',
        'unit-senior-safety',
        '치안센터 민원 보조와 경로당 시설·전기 안전점검을 빈틈없이 책임지는 시니어안전지킴이에 최적화되어 있습니다.'
      ),
      buildUnitRecommendation(
        'estj-2',
        'unit-child-safety',
        '아동안전돌봄이 사업단에서 분명한 안전 기준과 든든한 리더십으로 초등학생 통학로를 지킵니다.'
      ),
      buildUnitRecommendation(
        'estj-3',
        'unit-gs25-store',
        'GS25 시니어동행편의점에서 재고·진열·매출 관리까지 반듯하게 챙기는 실무 리더 역량이 발휘됩니다.'
      ),
      buildUnitRecommendation(
        'estj-4',
        'unit-public-service',
        '공공기관 행정 현장에서 질서 있고 신속하게 업무를 지원하며 높은 신뢰를 받습니다.'
      ),
    ],
  },

  ESFJ: {
    code: 'ESFJ',
    group: 'SJ',
    groupLabel: '안정·실무형',
    personaTitle: '이웃을 하나로 묶는 다정한 살림 리더',
    tagline: '정감 있는 인사와 알뜰한 배려로 공동체에 온기를 채우는 마당발 조력자',
    description:
      '사람 챙기는 일을 가장 자연스럽게 해내며, 주변 이웃의 대소사를 따뜻하게 보살피는 공동체의 중심 인물입니다. 규칙적인 일과 속에서 여러 사람과 어울리고, 누군가에게 직접적인 도움을 건네며 고마움을 나눌 때 하루가 충만해집니다.',
    image: APP_IMAGES.hodugwajaBakery,
    imageAlt: '이웃에게 반갑게 웃으며 따뜻한 먹거리와 정을 나누는 시니어 활동가 모습',
    imageCaption: '공공의료서포터즈 · 남산센터돌봄이 · 급식돌봄이 대표 활동 이미지',
    workStrengths: [
      '처음 온 사람도 소외되지 않도록 먼저 다가와 챙기는 포용력이 뛰어납니다.',
      '현장의 세세한 필요(동선 안내, 식사, 준비물)를 미리 파악해 알뜰하게 준비합니다.',
      '동료들과 화목하게 호흡을 맞추며 오래 꾸준히 일하는 지구력이 강합니다.',
    ],
    idealRhythm: {
      scheduleStyle: '주 3~4일 · 규칙적으로 이웃과 만나는 고정 일정',
      teamBalance: '화기애애하게 협력하는 팀 활동',
      physicalLevel: '가벼운 실내외 대면 서비스',
      environmentNote: '사람 사이의 정과 배려가 살아 있는 의료원·복지센터·학교·식당',
    },
    cautionNote:
      '서로 대화 없이 각자 일만 하거나 갈등이 잦고 차가운 분위기의 현장에서는 즐거움을 잃기 쉽습니다.',
    partnerCode: 'ISTP',
    partnerReason: '실용적인 기술로 현장을 받쳐주는 ISTP와 함께하면 따뜻한 고객 응대와 깔끔한 실무가 조화를 이룹니다.',
    defaultAxisSplit: { E: 80, S: 76, T: 22, J: 78 },
    jobs: [
      buildUnitRecommendation(
        'esfj-1',
        'unit-public-medical',
        '천안의료원 등 공공의료서포터즈로 활약하며 낯선 병원 동선을 가족처럼 살갑게 안내해 큰 감사를 받습니다.'
      ),
      buildUnitRecommendation(
        'esfj-2',
        'unit-daycare-care',
        '참사랑·아이사랑·어린이집돌봄이에서 아이들과 선생님 모두에게 든든하고 다정한 버팀목이 되어줍니다.'
      ),
      buildUnitRecommendation(
        'esfj-3',
        'unit-namsan-center',
        '남산센터돌봄이로서 어르신일자리복지센터를 찾는 시민들에게 반갑게 인사하고 쾌적한 공간을 가꿉니다.'
      ),
      buildUnitRecommendation(
        'esfj-4',
        'unit-meal-care',
        '급식돌봄이 사업단에서 초등학생들의 점심 배식과 정리정돈을 알뜰하고 정겹게 챙길 수 있습니다.'
      ),
    ],
  },

  ENFJ: {
    code: 'ENFJ',
    group: 'NF',
    groupLabel: '소통·나눔형',
    personaTitle: '세대를 잇는 따뜻한 인생 멘토',
    tagline: '진심 어린 격려와 품격 있는 소통으로 사람들의 성장을 돕는 공동체 리더',
    description:
      '상대의 가능성을 먼저 알아보고 진심으로 응원해 주는 타고난 멘토형 시니어입니다. 여러 사람의 마음을 하나로 모으고, 자신의 인생 경험이 다음 세대나 동년배 어르신에게 용기가 될 때 무엇과도 바꿀 수 없는 보람을 느낍니다.',
    image: APP_IMAGES.communityGuide,
    imageAlt: '품격 있고 따뜻한 표정으로 방문객과 참여자들에게 안내하는 시니어 멘토 모습',
    imageCaption: '시니어컨설턴트 · 강사파견 · 발달장애인활동매니저 대표 활동 이미지',
    workStrengths: [
      '아이들부터 어르신까지 상대 눈높이에 맞춰 설득력 있고 따뜻하게 이야기합니다.',
      '서로 다른 성향의 사람들을 부드럽게 조율해 하나의 팀으로 묶어냅니다.',
      '상담, 교육, 활동 지원처럼 사람을 성장시키고 격려하는 사업단에서 깊은 존경을 받습니다.',
    ],
    idealRhythm: {
      scheduleStyle: '주 3~4일 · 상담·강의·안내 일정이 미리 정해진 리듬',
      teamBalance: '소통과 협력이 활발한 교육·상담·복지 팀',
      physicalLevel: '실내 상담·교육 및 가벼운 현장 안내',
      environmentNote: '사람의 변화와 웃음이 눈앞에서 느껴지는 교육·상담·의료 현장',
    },
    cautionNote:
      '사람들의 사정을 모두 떠안으려다 무리하기 쉬우므로, 활동 시간과 개인 휴식의 경계를 분명히 두는 것이 좋습니다.',
    partnerCode: 'INFP',
    partnerReason: '섬세한 진정성으로 활동의 깊이를 더해주는 INFP와 함께하면 울림이 큰 나눔 활동이 완성됩니다.',
    defaultAxisSplit: { E: 80, S: 26, T: 22, J: 76 },
    jobs: [
      buildUnitRecommendation(
        'enfj-1',
        'unit-senior-consultant',
        '시니어컨설턴트로서 일자리를 찾는 동년배의 강점을 함께 찾아주고 다시 시작할 용기를 북돋아 줍니다.'
      ),
      buildUnitRecommendation(
        'enfj-2',
        'unit-instructor-dispatch',
        '강사파견(보드게임·바둑) 사업단에서 아이들을 따뜻하게 격려하며 세대 소통의 즐거움을 이끌어 냅니다.'
      ),
      buildUnitRecommendation(
        'enfj-3',
        'unit-developmental-manager',
        '발달장애인활동매니저로 참여해 진심 어린 공감과 책임감으로 활동 프로그램을 안전하게 이끕니다.'
      ),
      buildUnitRecommendation(
        'enfj-4',
        'unit-public-medical',
        '천안의료원 공공의료서포터즈에서 몸이 불편하거나 긴장한 내원객의 마음을 먼저 다독이며 안내합니다.'
      ),
    ],
  },

  ENTJ: {
    code: 'ENTJ',
    group: 'NT',
    groupLabel: '기획·전문형',
    personaTitle: '경험으로 이끄는 현장 총괄 리더',
    tagline: '명쾌한 비전과 단단한 실행력으로 조직과 사업에 성과를 만드는 지휘관',
    description:
      '평생 쌓아온 경영·관리·전문 직무의 노하우를 은퇴 후에도 적극적으로 펼치고 싶은 도전적 리더입니다. 단순 보조보다 분명한 목표와 전문성을 발휘해 상담·금융·매장 운영·민간 취업 분야에서 실질적 성과를 만들 때 가장 큰 에너지를 얻습니다.',
    image: APP_IMAGES.communityGuide,
    imageAlt: '자신감 있고 신뢰감 있는 태도로 현장을 이끄는 시니어 리더 모습',
    imageCaption: '시니어컨설턴트 · 시니어금융서비스지원단 · 취업알선형 대표 활동 이미지',
    workStrengths: [
      '문제의 핵심과 우선순위를 빠르게 파악해 실행 가능한 계획으로 옮깁니다.',
      '대외 협의, 상담, 매장 운영 관리에서 흔들림 없는 추진력을 발휘합니다.',
      '축적된 전문 경력을 바탕으로 사업단과 구인처의 신뢰를 단숨에 얻습니다.',
    ],
    idealRhythm: {
      scheduleStyle: '주 3~5일 · 목표와 역할이 분명한 전문·관리 일정',
      teamBalance: '상담·전문 지원·매장 관리 등 주도적 역할',
      physicalLevel: '상담·현장 점검·운영이 어우러진 활동',
      environmentNote: '경력과 판단력을 존중하고 실질적 역할을 부여하는 전문 현장',
    },
    cautionNote:
      '의사결정 권한 없이 단순 반복만 따르는 보조 업무에서는 답답함을 느낄 수 있으니, 노인역량활용·취업알선형을 우선 상담해 보세요.',
    partnerCode: 'INTP',
    partnerReason: '세밀한 정보 검토와 대안을 제시해 주는 INTP와 함께하면 빈틈없는 전략과 빠른 실행이 완성됩니다.',
    defaultAxisSplit: { E: 78, S: 26, T: 82, J: 82 },
    jobs: [
      buildUnitRecommendation(
        'entj-1',
        'unit-senior-consultant',
        '시니어컨설턴트 사업단에서 오랜 사회 경력과 명쾌한 판단력으로 구직 어르신에게 실질적 진로를 제시합니다.'
      ),
      buildUnitRecommendation(
        'entj-2',
        'unit-financial-support',
        '시니어금융서비스지원단에서 전문적이고 신뢰감 있는 설명으로 금융 업무 지원과 예방 홍보를 주도합니다.'
      ),
      buildUnitRecommendation(
        'entj-3',
        'unit-gs25-store',
        'GS25 시니어동행편의점의 상품 회전, 진열, 고객 응대를 체계적으로 끌어올리는 운영 감각이 빛납니다.'
      ),
      buildUnitRecommendation(
        'entj-4',
        'unit-job-placement',
        '천안시시니어클럽 취업알선형을 통해 경력과 관리 능력을 인정받는 천안 지역 민간 기업·시설로 연계받으세요.'
      ),
    ],
  },
};

export const MBTI_TYPE_LIST: MBTIProfile[] = [
  MBTI_PROFILES.ISTJ,
  MBTI_PROFILES.ISFJ,
  MBTI_PROFILES.ESTJ,
  MBTI_PROFILES.ESFJ,
  MBTI_PROFILES.ISTP,
  MBTI_PROFILES.ISFP,
  MBTI_PROFILES.ESTP,
  MBTI_PROFILES.ESFP,
  MBTI_PROFILES.INFJ,
  MBTI_PROFILES.INFP,
  MBTI_PROFILES.ENFJ,
  MBTI_PROFILES.ENFP,
  MBTI_PROFILES.INTJ,
  MBTI_PROFILES.INTP,
  MBTI_PROFILES.ENTJ,
  MBTI_PROFILES.ENTP,
];
