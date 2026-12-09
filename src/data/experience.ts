import { Experience } from "@/types/experience";

export const experiences: Experience[] = [
  {
    id: "maxst",
    company: "비트맥스 (구 맥스트)",
    role: "프론트엔드 개발자 / 선임",
    period: "2021.10 – 2024.09 (3년)",
    employmentType: "full-time",
    current: false,
    description:
      "서비스의 첫 프론트엔드 구조를 설계하고, 제품의 출시부터 개발 조직의 성장까지 함께했습니다.",
    did: [
      "메타버스 서비스 '틀로나'의 프론트엔드 아키텍처 설계 및 출시 주도",
      "Three.js 기반 3D 아바타 커스터마이징 및 인터랙션 구현",
      "공통 UI 컴포넌트 설계 및 재사용 가능한 개발 구조 구축",
      "AR 네비게이션 관리자 서비스 리뉴얼 및 데이터 시각화",
      "웹 성능 최적화 및 사용자 경험 개선",
      "프론트엔드 팀 확장에 따른 개발 가이드 수립 및 코드 리뷰 문화 정착",
      "신규 합류자 3명의 온보딩을 주도해 한 달 만에 기능을 독립적으로 맡게 하고, 온보딩을 마친 구성원이 다음 합류자를 돕는 구조 정착",
    ],
  },
  {
    id: "stockfolio",
    company: "스톡폴리오",
    role: "프론트엔드 개발자 / 인턴",
    period: "2021.08 – 2021.09 (2개월)",
    employmentType: "internship",
    description:
      "기업과 지원자를 연결하는 웹 페이지를 개발하며 사용자 관점의 서비스 개선을 경험했습니다.",
    did: [
      "기업 랜딩 페이지 및 채용 페이지 개발",
      "지원자 편의를 고려한 단계별 지원 프로세스 제안",
      "중간 저장이 가능한 지원서 작성 인터페이스 구현",
    ],
  },
  {
    id: "stunitas",
    company: "에스티유니타스",
    role: "콘텐츠 기획자 / 사원(비개발)",
    period: "2019.03 – 2019.09 (6개월)",
    employmentType: "full-time",
    description:
      "콘텐츠 기획자로서 사용자에게 가치를 전달하는 서비스의 또 다른 영역을 경험했습니다.",
    did: ["교육 앱 '커넥츠'의 콘텐츠 기획", "서비스 콘텐츠 관리 및 운영"],
  },
];
