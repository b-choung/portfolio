# PORTFOLIO

## 프로젝트 개요

프론트엔드 개발자 b-choung의 개인 포트폴리오 웹사이트입니다.

실무 경험과 기술적 역량뿐 아니라 개발자로서의 호기심,
창의성, 실험적인 태도를 전달하는 것을 목표로 합니다.

GitHub, 기술 블로그 Wobble Doodle과 동일한 개인 브랜드
정체성을 공유합니다.

## 필수 참조 문서

작업을 시작하기 전 작업 범위에 해당하는 문서를 확인합니다.

- `docs/BRAND.md`
  - 브랜드 정체성, 슬로건, 핵심 가치, 카피라이팅 원칙
- `docs/DESIGN_SYSTEM.md`
  - 색상, 타이포그래피, 레이아웃, 컴포넌트, 모션, 접근성
- `docs/PAGE_GUIDE.md`
  - 페이지별 구성, 콘텐츠 우선순위, UX 원칙

각 문서는 해당 영역의 기준입니다. 이 파일에 문서 내용을 복사하지 않습니다.

요청이 문서의 결정과 충돌하면 바로 변경하지 않고,
충돌 내용을 설명한 뒤 확인을 받습니다.

## 기술 스택

- Next.js 15
- React 19
- Tailwind CSS 4
- shadcn/ui
- TypeScript
- react-icons

## 중요 규칙

- UI 컴포넌트는 shadcn/ui를 기반으로 통일합니다.
- shadcn/ui의 기본 스타일은 브랜드 디자인 시스템에 맞게 커스터마이징합니다.
- 클라이언트 데이터 저장이 필요한 경우 Local Storage만 사용합니다.
- 로그인 및 인증 기능은 구현하지 않습니다.
- 데이터베이스는 사용하지 않습니다.
- 단일 컴포넌트는 200줄을 초과하지 않습니다.
- 200줄 초과 시 책임과 역할에 따라 컴포넌트를 분리합니다.
- 기존 프로젝트 데이터 및 콘텐츠를 임의로 삭제하거나 변경하지 않습니다.
- 확인되지 않은 경력, 성과, 수치를 임의로 생성하지 않습니다.

## 필수 참조 문서

작업을 시작하기 전 작업 범위에 해당하는 문서를 확인합니다.

- `docs/BRAND.md`
  - 브랜드 정체성, 핵심 가치, 카피라이팅 원칙
- `docs/DESIGN_SYSTEM.md`
  - 색상, 타이포그래피, 레이아웃, 컴포넌트, 모션
- `docs/PAGE_GUIDE.md`
  - 페이지별 구성, 콘텐츠 우선순위, UX 원칙

디자인 관련 의사결정은 위 문서를 기준으로 합니다.

## 디자인 핵심 원칙

- Playful, but professional.
- Expressive, but not excessive.
- Imperfect details, intentional structure.
- Content first, decoration second.

정돈된 에디토리얼 레이아웃 위에 손그림과 비정형적인
시각 요소를 제한적으로 사용합니다.

장식보다 콘텐츠의 가독성과 사용성을 우선합니다.

기존 Modern Grotesque, Dark Terminal, Editorial Kinetic 컨셉은 폐기했습니다.
다시 도입하지 않으며, 금지 스타일은 `docs/DESIGN_SYSTEM.md`의 Anti-patterns를 따릅니다.

## 파일 구조

```
docs/
├── BRAND.md
├── DESIGN_SYSTEM.md
└── PAGE_GUIDE.md

src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│   └── [page]/
│       └── page.tsx
├── components/
│   ├── ui/
│   ├── common/
│   └── [page]/
├── data/
├── types/
└── lib/
```

## 개발 및 품질 원칙

- 시맨틱 HTML을 사용합니다.
- 모바일, 태블릿, 데스크톱 반응형을 지원합니다.
- 불필요한 외부 애니메이션 라이브러리를 추가하지 않습니다.
- SEO 및 웹 성능을 고려합니다.
- 공통 스타일은 CSS 변수 및 디자인 토큰으로 관리합니다.
- 기존 기능을 유지하면서 점진적으로 리팩토링합니다.
- 접근성과 모션 기준은 `docs/DESIGN_SYSTEM.md`를 따릅니다.

## 작업 원칙

- 구현 전에 관련 코드와 문서를 먼저 확인합니다.
- 큰 변경은 구현 전에 계획을 먼저 제안합니다.
- 요청하지 않은 리디자인, 기능 추가, 의존성 설치를 하지 않습니다.
- 실제로 실행한 검사만 통과했다고 보고합니다.
- 허락 없이 push, merge, 배포하지 않습니다.
