# Design System — Playful Editorial

## 1. Design Concept

Playful Editorial

정돈된 에디토리얼 디자인과 자유로운 손그림 표현의 결합.

디지털 노트, 크리에이티브 스튜디오, 독립 출판물에서
느껴지는 따뜻함과 개성을 웹 인터페이스에 적용합니다.

### Design Principles

1. Clean structure, playful details.
2. Typography before decoration.
3. Whitespace is part of the design.
4. Asymmetry with intention.
5. Motion with purpose.
6. Content always comes first.

기본적으로 정돈된 화면을 만들고 일부 요소에서만
의도적으로 규칙을 벗어나는 표현을 사용합니다.

## 2. Theme

- 라이트 모드를 기본이자 유일한 테마로 사용합니다.
- 테마 전환 토글을 구현하지 않습니다.
- 전체 배경은 따뜻한 크림색을 사용합니다.
- 텍스트는 순수한 검정 대신 차콜을 사용합니다.
- 네온 컬러, 다크 네이비 배경, 강한 글로우를 사용하지 않습니다.
- 시스템 다크모드 설정에 따라 테마가 자동 변경되지 않도록 합니다.

## 3. Color System

### Brand Palette

| Token    | Hex     | Usage                      |
| -------- | ------- | -------------------------- |
| paper    | #F5F1E8 | 기본 배경                  |
| ink      | #292722 | 기본 텍스트, 주요 버튼     |
| butter   | #F7E8A6 | 하이라이트, 강조 영역      |
| lavender | #CDBBFA | 보조 강조색, 프로젝트 커버 |
| lime     | #C8E8A4 | 작은 장식, 상태 강조       |
| peach    | #F4B9B2 | 보조 포인트                |
| muted    | #6E6A62 | 보조 텍스트                |
| line     | #D8D2C7 | 구분선, 테두리             |
| surface  | #FBF8F1 | 카드 및 콘텐츠 표면        |

### Color Rules

- Paper와 Ink가 전체 화면의 중심이 됩니다.
- 파스텔 컬러는 배경, 하이라이트, 작은 장식에 사용합니다.
- 파스텔 컬러 위에는 Ink 텍스트를 사용합니다.
- 밝은 파스텔을 작은 텍스트 색상으로 사용하지 않습니다.
- 한 섹션에서 사용하는 강조색은 가급적 1~2개로 제한합니다.
- 모든 카드에 서로 다른 파스텔 색상을 적용하지 않습니다.
- 색상만으로 상태나 의미를 구분하지 않습니다.

### Recommended Color Ratio

- Neutral colors: 80%
- Pastel accents: 15%
- Decorative details: 5%

위 비율은 디자인 판단을 위한 가이드이며
픽셀 단위로 강제하지 않습니다.

### CSS Variables

```css
:root {
  --paper: #f5f1e8;
  --ink: #292722;
  --butter: #f7e8a6;
  --lavender: #cdbbfa;
  --lime: #c8e8a4;
  --peach: #f4b9b2;
  --line: #d8d2c7;

  --background: var(--paper);
  --foreground: var(--ink);

  --card: #fbf8f1;
  --card-foreground: var(--ink);

  --popover: #fbf8f1;
  --popover-foreground: var(--ink);

  --primary: var(--ink);
  --primary-foreground: var(--paper);

  --secondary: var(--lavender);
  --secondary-foreground: var(--ink);

  --accent: var(--butter);
  --accent-foreground: var(--ink);

  --muted: #ebe6dc;
  --muted-foreground: #6e6a62;

  --destructive: #a63d40;
  --destructive-foreground: #ffffff;

  --border: var(--line);
  --input: #b5aea2;
  --ring: #7154a8;

  --radius: 0.75rem;
}
```

기존 shadcn/ui 및 Tailwind CSS 4의 토큰 매핑 구조를
확인한 후 적용합니다.

기존 CSS 변수를 무조건 중복 선언하지 않습니다.

## 4. Typography

### Font Families

- Headline: Space Grotesk
- Body: Inter
- Korean: Pretendard
- Monospace: JetBrains Mono
- Handwritten Accent: Caveat

### Font Usage

Space Grotesk:

- Hero
- 페이지 제목
- 섹션 제목
- 프로젝트 제목

Inter / Pretendard:

- 본문
- 버튼
- 내비게이션
- 프로젝트 설명

JetBrains Mono:

- 섹션 인덱스
- 날짜
- 프로젝트 메타데이터
- 작은 캡션

Caveat:

- 짧은 손글씨 메모
- 장식용 주석
- 보조적인 브랜드 표현

Caveat는 필수 폰트가 아니며 손글씨 표현이 필요한
영역에서만 제한적으로 사용합니다.

### Type Scale

| Role          | Desktop | Mobile  |
| ------------- | ------- | ------- |
| Hero          | 64–88px | 36–48px |
| Page Title    | 48–64px | 32–40px |
| Section Title | 32–48px | 26–32px |
| Card Title    | 20–24px | 18–22px |
| Body          | 16–18px | 15–16px |
| Caption       | 12–13px | 12–13px |

- Hero 크기는 clamp() 등을 사용해 유동적으로 조정합니다.
- 본문 line-height는 1.6~1.8을 권장합니다.
- 헤드라인은 타이트한 자간을 허용합니다.
- 본문에 과도한 음수 자간을 적용하지 않습니다.
- 이탤릭체는 짧은 강조 문구에만 허용합니다.
- 손글씨 폰트로 긴 본문을 작성하지 않습니다.
- 폰트 로딩 실패 시 적절한 fallback을 제공합니다.

## 5. Layout

### Container

- 전체 콘텐츠 max-width: 1200px
- 읽기 중심 본문 max-width: 760px
- Desktop horizontal padding: 48–64px
- Tablet horizontal padding: 32px
- Mobile horizontal padding: 20px

### Spacing

4px 또는 8px 기반의 spacing scale을 사용합니다.

- Section gap: 96–128px
- Mobile section gap: 64–80px
- Card gap: 24–32px
- Content gap: 12–24px

### Grid

- Desktop: 12-column grid
- Tablet: 8-column grid
- Mobile: 4-column grid

필요한 경우 비대칭 그리드를 사용하되,
콘텐츠의 읽기 순서와 반응형 레이아웃을 유지합니다.

모든 콘텐츠를 카드 안에 넣지 않습니다.
텍스트 중심 영역과 이미지 중심 영역을 적절히 조합합니다.

### Navigation

- 상단의 간결한 NavBar를 유지합니다.
- 로고는 b-choung 또는 b-choung. 텍스트를 사용합니다.
- 주요 메뉴는 짧고 명확하게 표현합니다.
- 고정 또는 sticky 방식은 콘텐츠를 가리지 않도록 구현합니다.
- 강한 backdrop blur 및 glassmorphism은 사용하지 않습니다.

## 6. Surface & Texture

### Background

기본 배경은 Paper 단색을 사용합니다.

다음 표현을 제한적으로 허용합니다.

- 작은 도트 패턴
- 옅은 종이 질감
- 얇은 손그림 구분선
- 부분적인 파스텔 배경

패턴과 질감은 Hero 또는 일부 장식 영역에만 적용합니다.
전체 페이지의 가독성을 저해하지 않도록 합니다.

### Border & Radius

- 일반 카드: 12–16px
- 버튼: 8–12px
- Badge: pill 또는 작은 radius
- 장식용 도형: 비정형 border-radius 허용

모든 요소를 동일한 둥근 카드로 구성하지 않습니다.

### Shadow

기본적으로 테두리와 여백으로 영역을 구분합니다.

필요한 경우 매우 약한 그림자만 사용합니다.

강한 drop shadow, neon glow, glass effect는 금지합니다.

## 7. Doodle System

### Allowed Elements

- Hand-drawn underline
- Highlighter stroke
- Wobbly arrow
- Four-point star
- Asterisk
- Irregular geometric shape
- Small code symbol
- Hand-drawn circle
- Scribble line

### Implementation

- SVG 또는 CSS로 구현합니다.
- 재사용 가능한 공통 컴포넌트로 분리합니다.
- SVG의 색상은 디자인 토큰을 참조합니다.
- 장식용 SVG에는 aria-hidden="true"를 적용합니다.
- 장식이 클릭 영역을 방해하지 않도록 합니다.
- 장식용 요소는 pointer-events: none을 기본으로 합니다.

### Usage Rules

- 한 섹션당 0~2개의 주요 장식 요소를 권장합니다.
- Hero는 예외적으로 조금 더 풍부한 표현을 허용합니다.
- 제목, 버튼, 카드마다 장식을 반복하지 않습니다.
- 본문 텍스트 위에 장식을 겹치지 않습니다.
- 실제 UI 컴포넌트의 형태와 장식의 형태를 구분합니다.
- 모든 요소를 비정형으로 만들지 않습니다.
- 캐릭터와 마스코트를 기본 장식으로 사용하지 않습니다.
- 이모지를 주요 디자인 요소로 사용하지 않습니다.

### Suggested Components

- Doodle
- HighlightText
- ScribbleUnderline
- HandDrawnArrow
- SectionLabel

필요한 컴포넌트만 구현합니다.
사용되지 않는 장식 컴포넌트를 미리 생성하지 않습니다.

### Implemented Doodle Components (Work Page Bottom Section)

Home 하단 섹션(More than just code. / Scribbles & Notes / Let's make
something. / Footer) 리디자인에서 추가된 공통 컴포넌트입니다.
`src/components/common/`에 위치합니다.

- `DoodleAccentMarks` — 3개의 짧은 손그림 강조선 묶음(stroke-width 4).
  `rotate` prop으로 방향을 바꿔 여러 위치(하이라이트 옆, 제목 옆, CTA 옆)에
  재사용합니다. path/굵기는 승인된 `public/doodles/doodle-accent.svg`
  에셋과 동일합니다.
- `DoodleSparkle` — 작은 네 꼭짓점 반짝임 장식.
- `DoodleHeart` — 손그림 하트 (Peach, "always happy to chat" 옆 전용).
- `DoodleUnderline` — `preserveAspectRatio="none"`으로 늘어나는 물결
  밑줄(stroke-width 6). 제목 너비에 맞춰 자동으로 늘어납니다
  (`doodle-wave.svg`와 동일한 path, IrregularHighlight와 동일한 스트레치
  기법).
- `DoodleWaveDivider` — Footer의 손그림 구분선. 역시 폭에 맞춰 늘어납니다.
- `DoodleBrushHighlight` — 형광펜 브러시 강조. 둥근 선 3개를 살짝 다른
  높이/곡률로 겹쳐 그려 "자연스럽게 겹쳐 칠한" 유기적 형태를 냅니다
  (`doodle-highlight-butter.svg`/`-lime.svg`와 동일한 path, stroke-width
  18). 같은 역할의 `IrregularHighlight`(단일 fill 블롭)는 Hero/About
  Toolbox에서도 쓰이므로 건드리지 않고 별도 컴포넌트로 분리했습니다.
- `DoodleCurvedArrow` — About CTA를 가리키는 곡선 화살표
  (`doodle-arrow.svg`와 동일한 path). 같은 역할을 하는 `Doodle`의
  `variant="arrow"`는 About 페이지 Experience 섹션에서도 쓰이므로 역시
  건드리지 않고 분리했습니다.
- `DoodleCapsuleLink` — 손그림 느낌의 비정형 캡슐 CTA 버튼
  (About CTA / Visit CTA에서 공용, 패딩·글자 크기는 `contentClassName`으로
  콜사이트마다 다르게). `isolate` 필수 — 배경 SVG가 `-z-10`이라 새 stacking
  context 없이는 엉뚱한 요소 뒤로 밀릴 수 있습니다.

Notebook/Laptop & Coffee 일러스트는 더 이상 직접 그린 SVG가 아니라 승인된
PNG 에셋(`public/doodles/doodle-notebook.png`,
`public/doodles/doodle-laptop-coffee.png`)을 `next/image`로 그대로
사용합니다 — 장식용이라 `alt=""`.

## 8. UI Components

### Buttons

Primary:

- Ink background
- Paper text
- 명확한 클릭 영역

Secondary:

- 투명 또는 Paper background
- Ink border
- Ink text

Text Link:

- Ink text
- underline 또는 작은 화살표
- hover 시 강조색을 제한적으로 사용

버튼은 실제 기능을 명확히 전달해야 합니다.
과도하게 장식적인 버튼은 사용하지 않습니다.

### Project Cards

- 실제 프로젝트 스크린샷을 우선 사용합니다.
- 이미지와 프로젝트 정보를 분리합니다.
- 프로젝트명, 설명, 역할, 기술 정보를 명확히 표현합니다.
- 파스텔 컬러는 커버 배경이나 작은 배지에 사용합니다.
- hover 시 작은 이동 또는 테두리 변화를 허용합니다.
- 모든 카드에 기울기나 손그림 테두리를 적용하지 않습니다.

### Badges

- 기술 스택과 프로젝트 유형에 사용합니다.
- 작은 크기와 일관된 스타일을 유지합니다.
- 기본적으로 중립적인 색상을 사용합니다.
- 강조가 필요한 경우에만 파스텔을 사용합니다.

### Dividers

- 얇은 실선
- 넓은 여백
- 제한적인 손그림 구분선

모든 섹션을 반드시 선으로 구분할 필요는 없습니다.

## 9. Motion & Interaction

### Motion Concept

Subtle, tactile, playful.

빠르고 화려한 효과보다는 사용자의 행동에
자연스럽게 반응하는 인터랙션을 지향합니다.

### Motion Tokens

- Fast: 120–180ms
- Normal: 200–300ms
- Slow: 400–600ms

기본 easing:
cubic-bezier(0.22, 1, 0.36, 1)

### Allowed Motion

- Fade-in
- Small translate reveal
- Underline drawing
- Highlighter reveal
- Subtle card lift
- Small doodle rotation
- Gentle hover response
- Page transition

### Existing Motion Components

Reveal:

- 유지
- 이동 거리와 지연 시간을 줄여 자연스럽게 조정
- 콘텐츠를 과도하게 늦게 노출하지 않음

KineticText:

- Hero에서만 제한적으로 사용
- 과도한 글자 단위 분해 및 반복 모션 제거
- 하이라이트 또는 밑줄 등장 모션으로 대체 가능

ViewTransitionLink / BackButton:

- 기존 기능 유지
- 짧고 자연스러운 페이지 전환 적용
- 미지원 환경에서도 기본 내비게이션 보장

Magnetic:

- 필요한 CTA에서만 제한적으로 사용
- 버튼의 실제 클릭 영역을 불안정하게 만들지 않음

CustomCursor:

- 기본적으로 제거
- 시스템 커서를 유지
- 장식적인 커서 효과가 사용성을 저해하지 않도록 함

GlowBlob:

- 제거
- 필요 시 정적인 파스텔 도형으로 대체

### Motion Restrictions

- 무한 반복되는 장식 모션을 기본으로 사용하지 않습니다.
- 스크롤을 강제로 제어하지 않습니다.
- 콘텐츠 읽기를 방해하는 패럴랙스를 사용하지 않습니다.
- 모바일에서 hover 효과에 의존하지 않습니다.
- prefers-reduced-motion 환경에서는 비필수 모션을 제거합니다.
- 모션이 비활성화되어도 콘텐츠는 정상적으로 표시되어야 합니다.

## 10. Accessibility & Performance

- WCAG AA 수준의 명도 대비를 목표로 합니다.
- 일반 텍스트 대비는 4.5:1 이상을 기준으로 합니다.
- 큰 텍스트 및 주요 UI 경계는 3:1 이상을 고려합니다.
- 키보드 포커스를 명확하게 표시합니다.
- 터치 영역은 가능한 44px 이상 확보합니다.
- 장식 이미지와 의미 있는 이미지를 구분합니다.
- 이미지 크기를 명시해 레이아웃 이동을 방지합니다.
- Next.js Image를 적절히 사용합니다.
- 폰트 종류와 weight 로딩을 최소화합니다.
- CSS 및 SVG 기반 표현을 우선합니다.
- 불필요한 Client Component를 생성하지 않습니다.

## 11. Anti-patterns

다음 스타일을 사용하지 않습니다.

- Dark navy / terminal theme
- Neon glow
- Glassmorphism
- Gradient text
- Oversized decorative numbers
- Marquee ticker
- Excessive kinetic typography
- Heavy parallax
- Full-page scrapbook collage
- Excessive sticker decoration
- Randomly rotated UI elements
- Mascot-heavy layout
- Pastel colors with poor contrast
- Generic AI-generated SaaS layout

Playful은 난잡함을 의미하지 않습니다.
Editorial은 과도한 타이포그래피를 의미하지 않습니다.
Whimsy는 유아적인 디자인을 의미하지 않습니다.

## 12. Editorial Composition Rules

### Default to Open Layout

모든 콘텐츠를 카드로 감싸지 않습니다.

새로운 컴포넌트를 구현할 때 다음 순서로 판단합니다.

1. 일반 텍스트와 여백만으로 표현할 수 있는가?
2. 얇은 구분선으로 충분히 구분할 수 있는가?
3. 이미지와 텍스트의 배치만으로 구조를 전달할 수 있는가?
4. 독립적인 카드 컨테이너가 반드시 필요한가?

카드는 마지막 선택지입니다.

### Section Heading Variation

모든 섹션에 동일한 제목 레이아웃을 사용하지 않습니다.

콘텐츠의 역할에 따라 다음 표현을 선택합니다.

- Plain typography
- Highlighted typography
- Editorial split layout
- Scribble underline
- Handwritten annotation

모든 제목에 장식을 적용하지 않습니다.

### Structural Redesign

디자인 변경은 색상, 그림자, border-radius의
변경만으로 완료되지 않습니다.

필요한 경우 다음 요소를 함께 변경합니다.

- JSX structure
- Content hierarchy
- Layout composition
- Typography scale
- Spacing rhythm
- Component boundaries

### Legacy Design Prevention

기존 Modern Grotesque의 구조에
새로운 파스텔 팔레트만 적용하는 것을 금지합니다.

다음 패턴을 기본 디자인으로 사용하지 않습니다.

- Repetitive SaaS cards
- Uniform section headers
- Excessive rounded containers
- Badge-heavy layouts
- Repetitive bento grids
- Nested cards
- Identical hover animations

### Design Philosophy

Less UI, more editorial.

Whimsy in the details,
professionalism in the structure.
