# b-choung — Portfolio

![b-choung — A developer who builds, explores, and doodles.](./public/images/banner.png)

🔗 [https://bchoung.netlify.app](https://bchoung.netlify.app)

프론트엔드 개발자 **b-choung**의 개인 포트폴리오입니다.

실무 경험과 기술적 역량뿐 아니라 개발자로서의 호기심, 창의성, 실험적인 태도를
전달하는 것을 목표로 합니다. GitHub, 기술 블로그 [Wobble
Doodle](https://wobble-doodle.vercel.app)과 동일한 개인 브랜드 정체성을
공유합니다.

**Design Concept**: Playful Editorial — 정돈된 에디토리얼 레이아웃 위에
손그림과 비정형적인 시각 요소를 제한적으로 사용합니다. 장식보다 콘텐츠의
가독성과 사용성을 우선합니다.

> Professionally curious. Occasionally wobbly.
> A little bit of code, a little bit of whimsy.

## 기술 스택

- Next.js 16 (App Router, Turbopack) · React 19 · TypeScript
- Tailwind CSS 4
- shadcn/ui 기반 (base-ui, class-variance-authority)
- react-icons

## 시작하기

```bash
npm install
npm run dev
```

[http://localhost:3000](http://localhost:3000) 접속.

## 스크립트

| 명령            | 설명           |
| --------------- | -------------- |
| `npm run dev`   | 개발 서버 실행 |
| `npm run build` | 프로덕션 빌드  |
| `npm run start` | 빌드 결과 실행 |
| `npm run lint`  | ESLint 검사    |

## 구조

```
docs/
├── BRAND.md           # 브랜드 정체성, 핵심 가치, 카피라이팅 원칙
├── DESIGN_SYSTEM.md    # 색상, 타이포그래피, 레이아웃, 컴포넌트, 모션
├── PAGE_GUIDE.md        # 페이지별 구성, 콘텐츠 우선순위, UX 원칙
└── references/           # 디자인 시안·레퍼런스 에셋

src/
├── app/
│   ├── page.tsx                  # Home (Hero / Selected Work / Playground / About / Notes / Résumé / Contact)
│   ├── about/page.tsx             # About
│   └── projects/[id]/page.tsx     # 프로젝트 상세 (큐레이션 케이스 스터디 또는 공용 레이아웃)
├── components/
│   ├── ui/        # shadcn/ui 기반 컴포넌트 (필요한 것만 추가)
│   ├── common/    # 페이지 전반에서 재사용되는 doodle·섹션 래퍼 등
│   ├── home/      # Home 섹션별 컴포넌트 (hero / work / playground / about-preview / notes / resume / contact / footer)
│   ├── about/     # About 페이지 전용 컴포넌트
│   └── projects/  # 프로젝트 상세 공용 컴포넌트 + case-studies/
├── data/    # 개인정보·프로젝트·경력·학력·스킬·이력서 경로 등 콘텐츠
├── types/
└── lib/
```

콘텐츠 수정은 대부분 `src/data/` 파일 편집만으로 가능합니다.
이력서를 교체할 때는 `public/attachments/resume/`의 PDF를 바꾸고 `src/data/resume.ts`의 경로와 파일명을 함께 수정합니다.

## 작업 전 참고 문서

디자인·콘텐츠 관련 의사결정 전에 `docs/` 아래 문서를 먼저 확인합니다.

- `docs/BRAND.md` — 브랜드 정체성, 슬로건, 톤앤매너
- `docs/DESIGN_SYSTEM.md` — 컬러 토큰, 타이포그래피, 레이아웃, doodle 컴포넌트 목록
- `docs/PAGE_GUIDE.md` — 페이지별 콘텐츠 구조와 우선순위

## 규칙

- UI 컴포넌트는 shadcn/ui 기반으로 통일하고 브랜드 디자인 시스템에 맞게 커스터마이징합니다.
- 로그인·인증·데이터베이스를 사용하지 않습니다. 클라이언트 저장이 필요하면 LocalStorage만 사용합니다.
- 단일 컴포넌트는 200줄을 넘지 않도록 책임에 따라 분리합니다.
- 기존 프로젝트 데이터·콘텐츠를 임의로 삭제하거나 변경하지 않습니다.
- 확인되지 않은 경력·성과·수치를 임의로 생성하지 않습니다.

자세한 디자인/코딩 컨벤션은 [CLAUDE.md](./CLAUDE.md) 참고.
