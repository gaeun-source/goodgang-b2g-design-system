# GoodGang B2G · AI 통합 명세

명세 버전: `2fc4105deef3dfdf`

이 파일은 원본 명세에서 자동 생성됩니다. 직접 편집하지 마세요. 사이트 링크만 전달받았다면 이 파일의 마지막 END 표시까지 읽고, 작업 대상의 규칙을 확인한 뒤 구현하세요. 한 번에 읽기 제한이 있으면 섹션 단위로 이어 읽고 미확인 범위를 밝히세요.

## 읽기와 적용 절차

1. 전체 가이드와 구조화된 규칙을 읽고 confirmed / proposal / undecided를 구분합니다.
2. 최신 사용자 지시 → 승인된 프로젝트 예외 → confirmed 규칙 순서로 적용합니다. proposal과 실제 미리보기 값을 확정값으로 승격하지 않습니다.
3. 작업 대상의 Size·Layout·Variant·State·Width, 글꼴·행간·굵기·자간, 아이콘 프레임·획, 간격·반경·역할색·터치 영역을 확인합니다. 없는 값은 추측하지 않습니다.
4. Hug·Fill·의도된 고정 치수를 구분합니다. 화면에서 측정된 너비를 공통 토큰으로 만들지 않습니다.
5. 구현 전 아래 확인 양식을 채웁니다. 읽지 않았거나 구현 후 검수하지 않았다면 완료했다고 말하지 않습니다.

### 구현 전 확인 양식

- 읽은 명세 버전: 2fc4105deef3dfdf
- 작업 대상 컴포넌트와 상태:
- 적용할 규칙 키와 역할/컴포넌트 토큰:
- 확정된 수치와 프로젝트 예외:
- 충돌·미정·읽지 못한 범위:

### 구현 후 보고

원본값 → 적용값과 변경 이유, 실제 computed style·크기·정렬·잘림·상태별 렌더 검증 결과 및 미검증 범위를 보고합니다. 수치 하나만 맞추고 전체 디자인 시스템을 적용했다고 보고하지 않습니다.

## 목차

1. guide.md
2. design-system.json
3. tokens.json
4. project-theme.json
5. library.json
6. character-images.md
7. og-images.md

원본 간 충돌은 이 파일이 자동으로 해결하지 않습니다. 해당 출처와 status를 확인하고 보고합니다. tokens.json은 현재 구현값이며 그 자체로 모든 값의 공통 확정을 뜻하지 않습니다. 프로젝트별 저장된 브라우저 편집값은 이 문서에 포함되지 않습니다.

---

## 원본: guide.md

# 굳갱랩스 B2G 디자인 시스템 AI 가이드

## 문서 수정 권한

이 문서의 수정 권한은 조가은 디자이너와 조가은이 사용하는 에이전트에게만 있습니다. 그 외의 사람과 에이전트는 문서를 열람·참고할 수 있으나 원문, 디자인 규칙, 토큰, 코드 예시를 수정할 수 없습니다. 변경 제안은 원문을 수정하지 않고 별도로 전달해야 합니다.

상태 판정은 design-system.json을 먼저 확인한다. confirmed만 확정 규칙이며 proposal은 검토안, undecided는 미정이다. 문서 웹 CSS와 미리보기 코드는 제품 토큰이 아니다.

프로젝트마다 재사용할 수 있는 UI 규칙이다. 간격·타이포그래피·컬러·반응형과 AI의 수정 범위를 정의한다. 특정 화면이나 기존 컴포넌트의 디자인 명세는 포함하지 않는다.

## AI가 반드시 지킬 작업 규칙

1. 요청 범위 밖의 UI를 수정하지 않는다. 색상 변경 요청으로 간격·크기·타이포까지 변경하지 않는다.
2. 사용자의 최신 명시적 지시 → 해당 프로젝트의 승인된 예외 → 이 가이드의 명세 순으로 적용한다. 충돌을 숨기지 않는다.
3. 기존 컴포넌트와 역할 토큰을 재사용한다. 프레임워크 기본값으로 대체하지 않는다.
4. ‘업계 표준’, ‘더 깔끔함’, ‘8배수’만을 이유로 수치를 바꾸지 않는다. 아래 체계는 프로젝트 선택이다.
5. 누락된 규칙은 기존의 가장 가까운 역할을 먼저 확인한다. 새 컴포넌트가 필요하면 사용한 임시값과 이유를 밝힌다. 기존 UI를 재설계할 근거로 삼지 않는다.
6. 구현 완료 시 바뀐 속성·원본값·적용값·이유를 보고한다. 실제 검증 환경을 명시한다.
7. 원본의 소수점 측정값을 그대로 고정 치수로 복사하지 않는다. 내용 맞춤, 비율, 가변 레이아웃을 먼저 구분한다.

## 공통 규칙과 프로젝트 설정

공통은 역할과 관계를 정의한다. 프로젝트 설정은 팔레트, 폰트, 화면 여백과 컨테이너 조건을 명시적으로 교체한다. 이 문서의 이름과 값은 SEED 공식 토큰이 아니다.

토큰은 기본값 → 역할 → 컴포넌트의 참조 구조로 관리한다. 예: `space/16` → `layout/screen/gutter` → `header/padding-inline`. 같은 숫자라도 역할이 다르면 전역 수정의 영향을 구분한다.

승인된 프로젝트 예외 [확정]: 반달이 푸터의 AI 고지 문구와 링크는 10/16을 쓴다. 이 프로젝트의 이 문구에만 적용한다.

푸터 AI 고지 [확정]: 문구 「AI 답변은 부정확할 수 있으니 {링크 이름}을(를) 확인해 주세요.」는 모든 프로젝트 공통이다. 링크 주소와 링크 이름은 프로젝트마다 정하며 `project-theme.json`의 `aiNotice`에 적는다. 조사 을/를은 링크 이름의 받침에 맞춘다. 반달이의 링크 이름은 「공식 안내」다.

## 토큰 이름표 [proposal]

토큰은 3단계로 관리한다. 화면은 2단계와 3단계를 참조한다. 3단계는 역할 토큰과 값이나 관리 이유가 다를 때만 만든다. 디폴트 화면에 적용한 초안이며, 값은 반달이 현재 값이다.

| 단계 | 이름 규칙 | 예시 |
|---|---|---|
| 1. 기본값 | `gray/*`, `main/*`, `space/*`, `size/*`, `radius/*`, `font/size/*`, `font/line/*`, `font/weight/*`, `stroke-width/*` | `gray/900`, `space/16` |
| 2. 역할 | 색 `bg/*`, `fg/*`, `stroke/*`, 글자 `text/*`, 배치 `layout/*`, 포커스 `focus/*`, 숨김 `sr-only/*` | `fg/neutral`, `text/body/default`, `layout/sheet/padding` |
| 3. 컴포넌트 | `컴포넌트/종류/속성` | `button/large/height`, `bubble/avatar/bg`, `sheet/radius` |

키보드 포커스 외곽선(:focus-visible)과 요소 사이 간격은 역할 토큰 `focus/outline/offset`(`--focus-outline-offset` → `space/4`)을 쓴다 [가은 11/04]. 터치·마우스에서는 보이지 않으며 접근성(WCAG 2.4.7)을 위해 둔다.

1px 상자는 기본값(`size/1`) 없이 역할 토큰에서 바로 정한다 [가은 11/04]. 대체텍스트(화면 읽기 전용 글자)·숨김 입력은 `sr-only/size`(`--sr-only-size`), 안전 영역 띠의 최소 높이는 `layout/edge/min-height`(`--layout-edge-min-height`). `space/*`·`size/*` 스케일 값으로 대신하지 않으며 토큰 정리 대상이 아니다.

색 이름은 확정 규칙의 `bg/fg/stroke`를 쓰고, 예시 표의 `surface/text/action`은 쓰지 않는다. `text/`는 글자 스타일에만 쓴다. CSS 표기는 슬래시를 하이픈으로 바꾼다. 예: `bg/page/top` → `--bg-page-top`.

미정: 화면 좌우 여백 18과 20, 기본 선 색, `gray/950`의 팔레트 단계, `fg/muted`·`bg/page/top`·경고 색의 팔레트 연결.

## 간격 규칙

기본 간격: **0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 24, 28, 32, 36, 40, 48, 56, 64**.

일반 배치는 4px 단위를 먼저 고려하고, 작은 조정에는 2px 단위를 사용한다. 모든 간격을 8배수로 강제하지 않는다. 이 수치 체계는 프로젝트에서 선택한 기준이며 업계 공통 의무 규칙이 아니다.

**특정 요소에 특정 간격을 일괄 배정하지 않는다.** ‘아이콘과 글자는 항상 4px’, ‘섹션 사이는 항상 24px’ 같은 고정 조건은 정의하지 않는다. 요소의 크기, 글자 크기, 정보 관계와 화면 밀도에 따라 적절한 값이 달라진다.

간격 선택 시 다음을 판단한다.

- 한 묶음으로 읽혀야 하는 요소 사이보다, 서로 다른 묶음 사이를 더 넓게 둔다.
- 같은 역할과 같은 맥락에는 같은 간격 토큰을 반복한다. 다른 맥락까지 같은 값으로 강제하지 않는다.
- 내부 패딩과 요소 사이 gap을 구분한다. 둘을 중복 적용해 의도치 않게 여백을 늘리지 않는다.
- 새 간격은 허용 수치 중에서 선택하고, 선택한 값과 역할을 프로젝트 명세에 기록한다. 선택이 끝난 값은 AI가 매번 다시 판단하지 않는다.
- 이미 승인된 값은 위 원칙을 이유로 임의 변경하지 않는다. 명세가 없고 결과 차이가 큰 경우, 선택 이유와 대안을 제시한다.

이 기준은 판단을 돕는 원칙이며, 특정 역할에 대한 px 배정은 프로젝트에서 결정한다. 화면 좌우 여백도 공통 고정값으로 선언하지 않는다.

패딩 조정으로 콘텐츠가 잘리면 고정 높이를 억지로 유지하지 않는다. 최소 높이와 내용 맞춤을 적용하고 변화량을 보고한다. ‘테두리 포함’ 계산과 CSS `border-box`의 차이를 확인하여 바깥 크기·선·콘텐츠 영역을 동시에 검증한다. 1px 테두리를 패딩에 자동 가산하지 않는다.

## 타이포그래피

타이포그래피 기본 스케일 [최신 확정]: 크기 12/13/14/16/18/20/24/28px, 대응 행간 16/18/20/22/26/28/34/40px (1.4배에 가까운 짝수). 기본 자간 -2%=CSS -0.02em. 기존 자간 미지정 규칙은 대체한다. 컴포넌트 전용 행간은 우선 유지; 말풍선 14/22/-0.4px 유지. 역할 매핑은 별도 결정.

폰트 굵기는 Regular 400, Medium 500, Bold 700만 사용한다. 기존 600은 500으로 변경한다. 모든 액션 버튼의 라벨 굵기는 500이다. 이 규칙은 검토 중인 스타일 표보다 우선한다.

사용자의 디바이스 환경을 고려하여, 대부분의 경우 각 플랫폼의 시스템 폰트를 사용합니다. 다양한 국가와 문화권의 기기 및 운영 체제에서 익숙한 읽기 경험과 가독성을 제공하기 위한 선택입니다. Windows에서는 Pretendard를 사용합니다. 글꼴에 따라 글자 폭과 줄바꿈이 달라질 수 있으므로, 주요 환경에서 레이아웃을 확인합니다.

상태: 검토 중. 아래 스타일 표는 확정되지 않았다.

글꼴은 **iOS·Android·macOS: 시스템 기본 글꼴 / Windows: Pretendard**로 적용한다. Windows에서는 Pretendard Variable 웹폰트 파일을 사용한다. 프로젝트별 폰트 교체 시 같은 크기라도 줄바꿈과 높이를 재검증한다. fontWeight는 스타일명보다 실제 `wght` 값을 우선 확인한다.

| 역할 토큰 | 크기 | 행간 | 굵기 |
|---|---:|---:|---:|
| text/title/screen | 24 | 34 | 700 |
| text/title/section | 18 | 26 | 500 |
| text/action/large | 18 | 28 | 500 |
| text/body/default | 16 | 24 | 400 |
| text/body/compact | 14 | 22 | 400 |
| text/body/tight-tracking | 14 | 22 | 400 |
| text/label/default | 14 | 22 | 500 |
| text/title/item | 14 | 22 | 700 |
| text/meta | 13 | 20 | 400 |
| text/label/strong-small | 13 | 20 | 700 |
| text/caption | 12 | 18 | 400 |
| text/label/small | 12 | 18 | 500 |

위 표는 재사용을 위한 기본 스타일 구성안이다. 프로젝트에 적용한 뒤 역할과 값을 확정하고, AI는 크기·행간·굵기 묶음을 함께 사용한다. 13px 폰트는 간격 13px과 다르므로 유지한다. 행간은 정수로 지정한다. 기본 자간은 글자 크기의 −2%로 지정한다(CSS: letter-spacing: -0.02em). Figma 텍스트 스타일에 −2%를 직접 입력하며 숫자 변수에 연결하거나 −2px로 해석하지 않는다. 말풍선은 명시된 예외 −0.4px를 유지한다.

본문은 자연 줄바꿈과 높이 증가를 허용한다. 제목·버튼의 줄 제한은 컴포넌트에서 정한다. 넘침을 숨기거나 폰트를 임의 축소하지 않는다. rem 사용 시 위 px는 기본 16px 루트 기준의 대응값이다. rem 소수점 표기와 기준 UI 치수의 소수점은 다르다. 확대 접근성을 막기 위해 루트 크기를 강제로 잠그지 않는다.

## 컬러와 테마

팔레트 키는 `gray/50,100,200,300,400,500,600,700,800,900`, `main/50…900`, `sub/50…900`이다. 50은 밝은 쪽, 900은 어두운 쪽으로 구성한다. 실제 HEX는 프로젝트 설정에서 채운다. white, black, transparent와 success, warning, danger, info는 별도 의미 색상이다. 브랜드 컬러 변경이 경고 의미를 바꾸지 않게 한다.

의미 색 [가은 11/04]: `yellow/50·300·800`(주의, 옐로카드)과 `red/50·200·700`(위험, 레드카드, 더 중요한 경고)은 고정 값이며 프로젝트 설정에 넣지 않는다. 역할은 `bg/caution/weak`·`fg/caution`·`stroke/caution/weak`(yellow 50·800·300), `bg/danger/weak`·`bg/danger/solid`·`fg/danger`·`stroke/danger/weak`(red 50·700·700·200). 경고 안내(Callout)와 뱃지는 톤에 맞는 역할을 쓴다.

컴포넌트는 팔레트 HEX 대신 아래 역할을 참조한다. 다음 연결은 **밝은 테마의 초기 설정 예시**이며, 실제 색이 들어오면 대비를 확인한 뒤 확정한다. 숫자만으로 대비가 보장되지 않는다.

| 역할 | 초기 참조 예시 |
|---|---|
| surface/page | gray/50 |
| surface/default | white |
| surface/subtle | gray/100 |
| text/primary | gray/900 |
| text/secondary | gray/600 |
| text/disabled | gray/400 |
| border/default | gray/200 |
| border/strong | gray/400 |
| action/primary/background | main/600 |
| action/primary/foreground | white 또는 검증된 대비색 |
| action/primary/pressed | main/700 |
| selection/background | main/50 |
| selection/border | main/600 |
| accent/background | sub/100 |
| accent/foreground | sub/800 |

추가 필수 역할: focus/ring, feedback/error, feedback/success, feedback/warning, feedback/info, overlay/scrim, surface/top-edge, surface/bottom-edge. 미설정은 미설정으로 보고하며 AI가 임의 HEX로 확정하지 않는다. 다크 모드는 팔레트 역순 변환 대신 별도 역할 매핑을 만든다.

### 컬러 참고 스케일과 프로젝트별 설정

메인 컬러는 프로젝트마다 다르며 반달이의 Forest 팔레트는 예시일 뿐 공통 기본값이 아니다. 뉴트럴은 참고 Stone 스케일의 단계별 채도(S)·밝기(B) 구조를 출발점으로 삼되, 색상(H)은 프로젝트별로 변경할 수 있다. 참고 HEX와 H는 전 프로젝트의 확정 색상이 아니다. HSB의 B는 지각적 밝기나 명암 대비가 아니므로 H를 바꾼 뒤 텍스트·배경·테두리의 실제 대비와 시각적 균형을 다시 확인한다. 대비·가독성에 필요한 S·B 조정은 프로젝트별 예외로 기록한다.

| 단계 | 참고 HEX | H | S % | B % |
|---|---|---|---|---|
| 50 | #F7F9F7 | 120.0 | 0.8 | 97.6 |
| 100 | #EEF2EF | 135.0 | 1.7 | 94.9 |
| 200 | #DDE4DE | 128.6 | 3.1 | 89.4 |
| 300 | #C4CEC6 | 132.0 | 4.9 | 80.8 |
| 400 | #9DAAA0 | 133.8 | 7.6 | 66.7 |
| 500 | #728077 | 141.4 | 10.9 | 50.2 |
| 600 | #546359 | 140.0 | 15.2 | 38.8 |
| 700 | #3A4A40 | 142.5 | 21.6 | 29.0 |
| 800 | #283A2F | 143.3 | 31.0 | 22.7 |
| 900 | #1B2A21 | 144.0 | 35.7 | 16.5 |

### Main과 Sub 스케일 편집

Main·Sub는 프로젝트별 편집 가능한 50~900 초안 스케일이다. Main의 기준 브랜드색은 500에 연결한다. Sub 추천은 현재 Main 500과 편집된 Neutral을 고려한 보색·유사색·분할보색 휴리스틱이며, 생성된 S·B와 색상은 공통 확정 토큰이 아니다. 후보 적용 후 개별 HSB를 조정하고 실제 역할별 대비를 검증한다. 추천 대비 표시는 후보 Sub 500과 Neutral 50·900만 비교하며 전체 팔레트의 접근성을 보장하지 않는다. 편집은 브라우저 로컬에 저장되고 공통 가이드를 변경하지 않는다.

Neutral 기본 B(%) — 50·100·200·300·400·500·600·700·800·900 순서: 97.5·95·90·82·70·55·42·32·23·16. H/S는 프로젝트별 편집 가능.

Neutral 기본 S(%) — 50·100·200·300·400·500·600·700·800·900 순서: 0.8·1.6·3·4.5·6·9·14·20·28·36. 기존 B값 유지.

Neutral H는 프로젝트별 설정이며 절대값 172~196은 예시다. 500 기준 편차 -16,-12,-8,-4,-2,0,+2,+4,+6,+8°는 참고용이며 강제하지 않는다. HEX는 선택된 H/S/B에서 계산한다.

Main 기준(50~900): S%=3,10,18,30,55,90,96,80,65,50 / B%=99,98,94,88,80,68,58,44,32,24. H는 프로젝트별 설정이며 500 대비 편차 -70,-50,-30,-15,-7,0,+7,+15,+20,+22도는 참고값이다. HEX 고정 금지.

### 대비와 Neutral 연결

텍스트 대비 [확정]: 일반 텍스트(버튼 라벨 포함)와 실제 배경색의 대비를 최소 4.5:1로 확보한다. 채도나 단계 번호로 대비 충족을 판단하지 않는다. 출처: https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html

Neutral H [확정]: 기준 H는 Main 500 H를 참조한다. Neutral 500은 같은 H, 나머지는 기존 단계별 H 편차를 적용한다. Neutral S·B는 유지한다. Main 변경 시 갱신하며 수동 H 실험값은 다시 연결값으로 대체한다.

### 페이지 배경

페이지 배경 [확정]: 세로 그라데이션, 최소 3개 색상 지점. bg/page/top·middle·bottom 및 gradient 정의. 브랜드 팔레트에서 배경용 채도·밝기를 별도 조정한다. 상단바·상단 Safari 가장자리는 top, 하단 영역·body·하단 안전 영역은 bottom을 공유한다. 12/32/64%는 참고 예시. Safari는 실제 불투명 가장자리 요소와 viewport-fit=cover를 유지하며 안전 영역 중복 금지. 실제 기기에서 상하단·뒤로 가기 검증 전에는 검증 완료 주장 금지.

배경 Bottom [확정]: bg/page/bottom → color.gray.50. HEX 복제 없이 Neutral 50을 참조하며 편집 시 하단 연결 영역에 함께 반영한다.

페이지 배경: Top → Main 100 [확정]. Middle은 Top·Bottom 단순 혼합 금지 [확정]; 브랜드와 조화로운 별도의 밝은 색감으로 구성한다. Main 100의 H를 -22도 이동하고 S·B를 유지하는 미리보기 공식은 실험 제안이며 공통 확정값이 아니다. 디자이너 직접 지정 허용. Bottom → Neutral 50 유지.

## 크기와 반응형

화면 너비는 부모 가용 공간에 대응하고, 긴 문구·다국어·확대 글자에 맞춰 콘텐츠 높이를 늘린다. 화면 전체를 비례 축소하거나 페이지 높이를 고정하지 않는다.

컴포넌트 크기는 프로젝트에서 역할별로 정의한다. 내용 맞춤, 가용 영역 채움, 지정 크기를 구분한다. 텍스트와 비율 계산으로 나온 소수점 크기를 불필요한 고정 치수로 복사하지 않는다. 이미지의 가로세로를 각각 반올림해서 비율을 바꾸지 않는다.

## 반경과 선

반경 허용값은 4, 8, 12, 16, 20, 24, 9999px이다. 아이콘 경로 모서리(0·1·2px)는 아이콘 규칙을 따르며 이 목록과 별개다. 9999px은 Pill·원형용이다. 원형에도 50%를 쓰지 않고 9999px(`radius/full`)을 쓴다(가은 11/03). SEED 토큰명은 사용하지 않고 수치로 식별한다.

반경은 컨테이너·컨트롤·원형 요소 등 역할별로 프로젝트에서 지정한다. 모든 컴포넌트에 같은 반경이나 하나의 계산식을 강제하지 않는다. 한 번 확정한 역할별 반경은 토큰으로 재사용한다.

일반 테두리 1px, 강조 테두리 2px을 기본 후보로 사용한다. 선택 상태에서 선 두께가 바뀌어도 바깥 크기와 콘텐츠 위치가 흔들리지 않게 한다. 아이콘 획은 테두리와 별도 체계로 관리하며, 광학 보정이 필요한 경우 소수점 사용 이유를 기록한다. 그림자와 아이콘 획을 간격 정수화 규칙으로 일괄 변경하지 않는다.

### 중첩 요소의 모서리 반경

카드 안 버튼·입력창처럼 같은 모서리 근처에 중첩된 요소는 각각의 반경만 보지 않고 두 곡선 사이 여백의 균형을 확인합니다. 가까운 간격에서는 바깥·안쪽 곡선의 중심이 맞는 동심원 관계를 제작 기준으로 사용합니다.

계산 출발점은 안쪽 반경 = 바깥 반경 − 두 외곽 경계 사이 거리입니다. CSS에서 부모 테두리 안쪽부터 padding을 주는 구조라면 거리는 부모 border 두께 + padding입니다. 예: 바깥 12px − 테두리 1px − 패딩 4px = 안쪽 7px. Figma에서는 실제 경계 간 거리를 확인하고, 이미 거리에 포함된 테두리를 다시 빼지 않습니다.

이 계산을 넓은 간격까지 기계적으로 적용하지 않습니다. 릴스는 안쪽 반경이 바깥 반경의 절반보다 작아지는 구간에서 절반 수준으로 완충하고, 더 멀어지면 내부 컨트롤 자체 반경으로 돌아가는 광학 보정을 설명합니다. 이는 참고 방식이며 모든 요소에 적용하는 표준 공식이나 새 토큰이 아닙니다.

우리 시스템에서는 기존 컴포넌트의 확정 반경을 우선합니다. 새 중첩 구성을 설계할 때만 위 관계를 검토하고 허용된 반경 토큰에서 선택합니다. 계산 예시 7px·절반값 6px을 공통 토큰으로 추가하거나 기존 버튼 반경을 화면별로 덮어쓰지 않습니다. 충돌하면 부모 반경·안쪽 간격·컴포넌트 조합을 검토하고 필요한 예외를 기록합니다.

Pill·원형, 비대칭 여백, 서로 크기가 다른 모서리, 이미지 마스크에는 같은 식을 일괄 강제하지 않습니다. 검수는 실제 크기에서 좁은·넓은 간격, 테두리 유무, 선택·포커스 상태를 비교하고 곡선 주변 여백과 잘림을 확인합니다.

참고: [Ariakit · 중첩 모서리 반경 릴스](https://www.instagram.com/reel/DgVq7kDSK1N/). 위 계산은 참고 설명이며 우리 프로젝트 적용 조건과 구분한다.

## 아이콘 제작과 사용

아이콘은 24×24px 프레임을 기본 제작 기준으로 사용합니다. 프레임 가장자리에는 기본 2px의 내부 여유를 두고, 안쪽 20×20px을 기본 그림 영역으로 사용합니다. 이 영역은 제작 출발점이며 모든 모양을 20×20px에 꽉 채우거나 정확히 같은 외곽 크기로 맞추라는 뜻은 아닙니다. 16·20px로 비례 축소할 때 내부 여유도 함께 축소합니다. 시각적 굵기·정렬·디테일의 일관성을 우선하며, 같은 숫자의 획이나 동일한 외곽 크기를 모든 모양에 기계적으로 강제하지 않습니다. 사용 시 16·20·24px로 비례 조절하고, 원본 SVG의 비율과 획을 유지합니다. 작은 크기에서도 의미와 선 사이의 틈이 읽히는지 확인합니다. 필요한 광학 보정은 아이콘 원본에 기록하며, 화면마다 획을 임의로 덮어쓰지 않습니다.

### 아이콘 선 끝점

선형 아이콘의 선 끝점은 라운드로 처리한다. SVG 제작 시 stroke-linecap="round"를 사용한다. 선이 꺾이는 연결부도 라운드로 처리하며 SVG에서 stroke-linejoin="round"를 사용한다. 면으로 변환된 아이콘은 원본 윤곽에서 둥근 끝점을 구현한다.

### 새 아이콘 제작의 모서리 반경

새 아이콘 제작 시 24×24px 원본 기준으로 경로 모서리 반경은 0·1·2px 중에서 선택한다. AI가 Figma에 없는 아이콘을 추가할 때도 이 범위를 따른다. 모양과 의미에 적합한 값을 선택하되 세트의 시각적 일관성을 유지하고 선택값을 기록한다. 정확한 경로 반경은 SVG 경로 형상에 구현하며 stroke-linejoin="round"를 1px 또는 2px 반경 지정으로 해석하지 않는다. SVG를 비례 조절하면 경로 반경도 함께 조절한다. 선 끝점 Round 규칙은 유지하며 버튼·카드의 반경 체계와는 별개다.

## 상단바

상단바의 기본 높이는 **56px**이며 iPhone Safari를 포함한 모든 브라우저에 동일하게 적용한다. 

토큰: `navigation/bar/height/default = 56px`.

56px은 상단바 자체 높이이며 상태바와 상단 안전 영역은 포함하지 않는다. 필요한 안전 영역은 별도로 한 번만 확보하고, fixed 요소와 본문의 보정 역할을 구분한다. 제목과 좌우 액션은 세로 중앙 정렬한다. 글자 확대 등으로 공간이 부족하면 콘텐츠가 잘리지 않도록 대응한다.

## 액션 버튼

Action Button은 Label을 감싸고 있는 Container로 구성되며, Prefix Icon과 Suffix Icon을 가질 수 있다. Prefix Icon은 Label 앞, Suffix Icon은 Label 뒤에 배치한다. Icon Only 레이아웃에서는 Label 대신 아이콘만 표시하고, 접근 가능한 이름을 별도로 제공한다.

액션 버튼은 Size, Layout, Variant, State, Width 속성을 조합해 정의한다. 아이콘만 있는 버튼도 Layout의 Icon Only로 포함한다. 각 속성의 세부 옵션은 확정된 항목부터 기록하며, AI가 임의로 추가하지 않는다.

### Size

크기는 **XSmall, Small, Medium, Large** 네 단계로 구성한다.

| Size | 사용 기준 |
|---|---|
| XSmall | 작은 공간에서 효율적으로 사용할 수 있는 Pill 형태 |
| Small | 화면 중앙에서 범용적으로 사용 |
| Medium | 화면 중앙에서 범용적으로 사용 |
| Large | 주로 CTA 역할로 사용 |

단계별 확정 수치는 아래 액션 버튼 확정 수치 표를 따른다. 터치 영역은 별도로 정의한다.

### 확정 수치

OS별 지정 글꼴, weight 500. 너비는 Hug. 단위 px.

| Size | 높이 | 상하/좌우 패딩 | gap | 아이콘 | 글자/행간 | 반경 |
|---|---|---|---|---|---|---|---|
| XSmall | 24 | 4/10 | 2 | 16 | 12/14 | 9999 |
| Small | 32 | 8/12 | 4 | 16 | 13/16 | 8 |
| Medium | 40 | 10/14 | 4 | 20 | 14/18 | 8 |
| Large | 48 | 12/16 | 6 | 24 | 16/20 | 12 |

### Variant

Action Button [확정]: Variant=Neutral Solid, Brand Solid, Critical Solid, Neutral Weak, Brand Outline, Neutral Outline. 두 Outline의 선 색상은 Neutral(gray) 300. Pressed·Disabled·Loading 색상 및 기타 Variant 색상 매핑은 검토용이며 미확정. #button-matrix에 전체 조합 시각 예시 제공.

### 상태별 색상

Neutral Solid Action Button 배경 [확정]: Default→gray/900, Pressed→gray/700. 밝기 필터 없이 정확한 토큰값 적용. 그 외 미정 상태는 검토용 유지.

Neutral Solid Loading 배경 [확정]: Pressed와 동일한 gray/700.

Neutral Solid 상태 배경 [최신 확정]: Default gray/900, Pressed·Loading gray/700.

Brand Solid fg [확정]: White와 gray/900을 실제 Default·Pressed·Loading 배경과 비교해 모두 4.5:1을 통과하는 후보를 fg/on-brand-solid로 연결. 둘 다 통과하면 상태 전체 최소 대비가 높은 쪽. 라벨·아이콘·로딩 공통, Disabled 별도. 둘 다 실패하면 배경 조정 필요 표시.

Outline Pressed 배경 [확정]: Neutral Outline·Brand Outline 공통 gray/50 (bg/neutral-weak). Hug·Fill 공통, 밝기 필터 없이 정확한 토큰색 적용.

Solid Disabled [확정]: Brand Solid·Neutral Solid 배경 gray/100 (bg/disabled), 전경 gray/500 (fg/disabled). Outline Disabled [확정]: Brand Outline·Neutral Outline 배경 transparent, 테두리 없음, 전경 gray/500 (fg/disabled). 전체 opacity 대신 전경 토큰 사용.

### 버튼 조합과 배치

Action Button 배치 [확정]: Neutral Weak 보조(Dismiss/초기화) + 주요 Solid의 가로 조합은 gap 제외 3:7. 긴 라벨·좁은 폭에서는 세로 Fill 전환. 모든 조합에 강제하지 않는다. Prefix·Suffix 동시 사용 금지. Text Only, Icon+Text, Text+Icon, Icon Only 4 Layout만 사용.

Action Button 배치 [확정]: 두 동작이 똑같이 중요하면 가용 너비를 5:5로 나눈다. 어느 쪽이 주요 동작인지가 비율을 정한다.

## 말풍선

버블 색상 [확정]: palette.white=#FFFFFF (Neutral 50과 별개). bg/bubble/avatar→main/700, fg/bubble/avatar→white, bg/bubble/user→white, fg/bubble/user→gray/900. 컴포넌트는 역할 토큰 사용. 프로젝트 팔레트 변경 후 텍스트 대비 4.5:1 검수, AI의 임의 연결값 변경 금지.

말풍선 타이포그래피 [확정]: 아바타·유저 버블 공통 글자 14px, 행간 22px, 자간 -0.4px. 말풍선 전용 자간으로 다른 텍스트에 일괄 적용하지 않는다.

말풍선 내부 [확정]: 텍스트 상자는 하나. 줄바꿈에 margin·gap을 추가하지 않으며 행간 22px만 적용한다. 10px gap은 말풍선 사이에만 적용한다.

말풍선 사이 간격 [확정]: 인접한 말풍선 사이 세로 gap 10px.

아바타 프로필 [확정, 가은 11/03]: 아바타 말풍선의 프로필 이미지는 프로젝트마다 다르며 `project-theme.json`의 `bubbleAvatar.image`에 적는다. 크기·모양 같은 말풍선 규칙은 공통이다. 이 사이트의 예시 이미지는 반달이다.

## 컴포넌트와 상태

명세는 root와 label, icon, content, action 같은 슬롯을 나누고 상태별 바뀌는 속성을 기록한다. default, selected, disabled, expanded, empty, filled 등 필요한 상태를 명시한다. 선택 상태를 표현하려고 전체 크기나 텍스트 위치를 움직이지 않는다.

hover, focus, pressed, loading, error가 명세에 없으면 새로 정의할 상태로 표시한다. 상태 이름이 불명확할 때 동작을 추측하지 않는다. 그림자·애니메이션도 존재하지 않는 값을 자동으로 추가하지 않는다. 버튼 의미·키보드 조작·포커스를 구현한다. 시각적 아이콘 크기와 터치 영역은 분리하고 플랫폼 접근성 기준을 확인한다.

### 신규 컴포넌트 초안

신규 컴포넌트 초안 [proposal]: Badge, Callout, Page Banner, Bottom Sheet, Dialog, Menu Sheet, Segmented Control, Select Box, Progress Circle, Skeleton, Scroll Fog. 웹 #component-{slug}에 구조·동작 예시 제공. 신규 치수·색상·상태는 확정 규칙이 아니며 제품 구현 기준으로 임의 사용 금지.

### 프로젝트 제안

프로젝트 제안 [proposal]: 반달이 적용값. 확정 토큰이 아니며 웹 #project-proposals에서 검토한다.

- Suggestion Chip: h36 · 패딩 8/14 · 14/20 · 500 · 전체 반경 · 안쪽 1px 선 · 터치 영역 44
- Source Link: Action Button XSmall · h24 · 4/10 · gap 2 · 아이콘 16 · 12/14 · 500 · 전체 반경 · 터치 영역 44
- Toggle: 40×24 · 손잡이 20 · 안쪽 2px · 전체 반경 · 켬 brand · 끔 gray/300 · 행 전체가 스위치
- List Row: 최소 높이 60
- Text Link: 12/16 · 패딩 0/12 · 밑줄 offset 2 · 터치 영역 44 · 흐린 글자색
- Progress Bar: 높이 4 · 전체 반경 · 트랙 white · 채움 brand
- Bottom Sheet: 최대 너비 430 · 위 반경 20 · 배경 gray/50 · 선 1 · 패딩 위 24 · 옆 24 · 아래 24 · 제목 아래 20 · 제목 16/22 · 500 · ✕ 38 · 손잡이 없음 · 선택 행 main/50 배경 + main/700 선 · main/100·200 사용 안 함
- Dialog: 너비 화면 − 40 (최대 430) · 반경 20 · 패딩은 Bottom Sheet와 같음 · 설명 14/20 · 설명 아래 16 · 버튼 Large 48 · 5:5 · gap 10 · ✕ 없음
- Callout 경고 톤: 패딩 8/12·반경 12·선 1·아이콘 20·12/16·제목 700·bg #FFF4EB·fg #8A452E·선 #E5BCA6

### 실사용 컴포넌트

사이트의 실사용 컴포넌트는 앱 화면의 실제 마크업과 CSS를 그대로 보여 준다. 값은 `tokens.json`을 따르므로 스튜디오에서 적용하면 함께 바뀐다. main·sub·gray 팔레트와 페이지 배경(위 main/100, 중간, 아래 gray/50, 위치)은 컬러 섹션에서 편집 중인 값을 실시간으로 따르며, 이 편집은 브라우저에만 저장되고 스튜디오 미리보기도 같은 값을 쓴다. 항목마다 앱처럼 동작하는 「직접 해 보기」 하나(입력하면 보내기 버튼, 마이크 켜고 끄기, 평가·의견 보내기, 토글·선택, 시트 닫기)와, 반응하지 않는 상태별 고정 화면을 함께 둔다. 맨 위 「전체 컴포넌트 미리보기」는 대기 화면, 문자 대화, 음성 대화, 언어 선택 시트를 393×660 화면 틀에 앱 그대로 보여 주며, 같은 토큰을 따르고 직접 조작할 수 있다. 디자인 스튜디오와는 별개다. 목록은 `library.json`이 기준이다.

| 컴포넌트 | 묶음 | 상태 | 설명 |
|---|---|---|---|
| 시작 버튼 | 입력과 버튼 | 제안 | 대기 화면의 대화 시작 버튼. |
| 텍스트 입력창 | 입력과 버튼 | 제안 | 문자 대화의 입력창, 보내기, 아바타 화면 전환, 답변 중 멈추기. |
| 음성 버튼 | 입력과 버튼 | 제안 | 스피커, 마이크, 대화 전환. 녹음 중 음량 테두리. |
| 추천 칩 | 입력과 버튼 | 제안 | 질문을 바로 고르는 칩. |
| 상단바 | 입력과 버튼 | 확정 | 뒤로, 제목, 언어, 더보기. 높이 56. |
| 말풍선 | 대화 | 확정 | 아바타와 사용자 말풍선. 14/22. 아바타 프로필 이미지는 프로젝트마다 다름(예시는 반달이). |
| 출처 링크 | 대화 | 제안 | 답변 아래 공식 안내 링크. Action Button XSmall. |
| 답변 평가 | 대화 | 제안 | 도움 여부를 묻는 행. |
| 평가 의견 | 대화 | 제안 | 도움이 안 됐을 때 여는 바텀시트. 「선택」은 Badge 초안(Weak). |
| BETA 뱃지 | 대화 | 제안 | 서비스 시험 표시. 대기 화면 이름 오른쪽 끝에서 10px(space-10). |
| 경고 안내 | 대화 | 제안 | 호우 특보 같은 안전 경고. |
| 바텀시트 | 시트와 목록 | 제안 | 언어 선택. 선택 상태는 브랜드 선. |
| 옵션 행 | 시트와 목록 | 제안 | 바텀시트 안의 선택 행. |
| 목록 행 | 시트와 목록 | 제안 | 더보기의 이동 행. |
| 토글 행 | 시트와 목록 | 제안 | 켜고 끄는 설정. |
| 라디오 칩 | 시트와 목록 | 제안 | 의견 종류 선택. |
| 의견 양식 | 시트와 목록 | 제안 | 입력칸과 보내기. |
| 다이얼로그 | 시트와 목록 | 제안 | 되돌리기 어려운 확인. 버튼 쌍은 3:7, 둘 다 중요하면 5:5. |

「제안」은 반달이에 쓰는 값으로, 공통 규칙으로 확정되지 않았다.

### 텍스트 입력창 포커스

포커스 외곽선 [확정, 가은 11/03]: 입력창에 포커스가 있으면 테두리만 `stroke/brand` 1px로 바뀐다. 탭과 키보드 모두 같고, 바깥 링(outline)을 따로 그리지 않는다.

답변 중 [확정, 가은 11/03]: 질문을 보내면 보내기 버튼이든 키보드 보내기 키든 입력창 포커스를 푼다. 답변 중 입력창은 회색 선(`stroke/subtle`)이고, 아바타 화면 전환 버튼 자리에 「답변 멈추기」 버튼(■)이 온다. 모양은 보내기 버튼(48, `bg/brand/solid`)에 음성 정지와 같은 ■(16, 반경 2, `bg/surface`)를 넣은 것이다. 누르면 답변 작성을 멈추고, 답변이 끝나거나 멈추면 전환 버튼으로 돌아간다. 답변 중에도 입력할 수 있고, 입력하면 보내기 버튼이 된다.

### 음성 버튼 음량 테두리

마이크 버튼은 녹음 중에만 음량에 따라 테두리가 굵어진다 [제안, 반달이 동작]. 음량 0~1을 테두리 0~`voice/mic/ring/max`(8px)로 바꾸며 조용하면 0이다. 굵기는 0.08초 linear로 바뀐다. 마이크 대기·답변 중(■ 정지)·꺼짐 상태에는 테두리가 없다.

테두리 색 [확정, 가은 11/03, 25%로 조정]: `voice/mic/ring/color` = main/200 25% (`color-mix(in srgb, var(--main-200) 25%, transparent)`). 구현은 음량 비율을 `--mic-level`(0~1)로 넘기고 `border-width: calc(var(--mic-level) * var(--voice-mic-ring-max))`로 그린다.


## 캐릭터 이미지 [확정, 가은 11/04]

프로젝트 캐릭터의 3D 이미지 4장(서 있기, 인사, 프로필, 대기 화면 배경)은 [character-images.md](character-images.md)의 순서와 프롬프트로 만든다. 스타일 참조 그림(반달이·도리)은 이 사이트의 `character/refs/`에 있으며 항상 함께 넣는다. 서 있기 1장을 먼저 만들어 사용자 확정을 받고, 그 이미지를 원본으로 나머지 3장을 만든다. 파일 경로는 `project-theme.json`의 `bubbleAvatar.image`(프로필)와 `characterImages`에 적는다.

## OG 이미지 [확정, 가은 11/04]

링크 미리보기 이미지 3장(1200×630, 1200×675, 800×400)은 [og-images.md](og-images.md)의 순서로 만든다. 수치는 Figma OG 페이지(815:47189)를 옮긴 [og/template.html](og/template.html)에 있고, `og/render.mjs`가 config JSON으로 세 장을 렌더한다. 캐릭터는 캐릭터 이미지의 인사 그림을 쓰고, 배경만 새로 만든다. 문구가 넘치면 글자를 줄이지 않고 문구를 줄인다.

## 안전 영역 배치 [확정]

현재 브라우저 env(safe-area-inset-*) 네 방향 값을 사용하며 기기별 상수를 고정하지 않는다. 배경은 끝까지, 의미 있는 콘텐츠·고정 조작은 안전 영역 안에 배치한다. 기본 패딩은 안전 영역 경계부터 잰다. 각 inset의 담당 컨테이너를 지정하고 중복 적용 금지. 관련 콘텐츠는 같은 안전 영역 기준 정렬. 스크롤 영역은 화면 끝까지 확장하되 첫·마지막 항목을 기본 여백과 함께 온전히 볼 수 있어야 한다. fixed 하단바는 실제 겹침 높이를 한 번만 확보하며 inset 중복 금지. 일반 흐름 하단바에 같은 높이 추가 금지. safe-area는 주소창·툴바·키보드 높이와 같지 않다. Safari edge 색상 확장은 별도 규칙. 세로·양방향 가로·스크롤 끝·키보드·뒤로 가기 실제 기기 검증. 참고: https://seed-design.io/patterns/safe-area

## 모바일 Safari

`viewport-fit=cover`와 반응형 viewport를 유지한다. 상단과 하단 색이 다르면 body 하단 배경만으로 양쪽 브라우저 크롬을 해결하지 않는다. 상단색의 실제 불투명 fixed 요소 또는 sticky 헤더를 둔다. 상단 요소는 safe-area와 콘텐츠 여백을 함께 계산한다. 24px은 기존 기기에서 확인한 사례이며 모든 기기의 고정 규칙은 아니다. 화면 전환 시 양쪽 edge 역할색도 갱신한다. 페이지 높이 고정·콘텐츠 잘라내기로 해결하지 않는다. 실제 iPhone에서 상단·하단·뒤로 가기까지 확인한 경우에만 기기 검증이라고 보고한다.

## 화면 테스트 기준

화면 테스트는 iPhone 16을 기준으로 하며, 브라우저 자체 UI가 차지하는 높이를 고려해 콘텐츠 테스트 뷰포트를 393×660 CSS px로 설정한다. 이는 이 프로젝트의 테스트 기준이며 기기의 전체 화면 해상도나 모든 브라우저 상태에서의 실제 가용 높이를 뜻하지 않는다. 테스트용 뷰포트에 맞추려고 서비스 페이지 높이를 660px로 고정하거나 콘텐츠를 잘라내지 않는다. 실제 기기에서는 브라우저 UI 펼침·접힘, 상단·하단 안전 영역과 뒤로 가기 후 화면을 함께 확인한다. 데스크톱에서 393×660으로 확인한 결과를 실제 iPhone 검증으로 보고하지 않는다.

## 구현 검수와 사용 방법

AI에게 이 파일과 해당 프로젝트의 확정 설정을 함께 전달한다. 작업 지시에 ‘이 가이드와 프로젝트 설정을 적용하고 요청 범위 외 디자인 변경을 금지한다’를 포함한다.

검수: 실제 토큰값, 패딩, gap, 크기 정책, 타이포 묶음, 상태별 레이아웃, 텍스트 넘침, 테마 대비를 확인한다. 변경 전후의 의도된 차이는 변경 내역으로 추적한다. 사용자 승인 없이 ‘개선’ 범위를 넓히지 않는다. 이 가이드의 기본 스타일은 화면별 시각 검수를 마친 결과가 아니므로 적용 화면에서 겹침·줄바꿈을 확인한다.

## 공식 참고와 이 가이드의 관계

SEED의 기본값과 의미 토큰 분리, 텍스트 스타일 묶음, 슬롯과 상태별 명세 구조를 참고했다. SEED 수치 전체를 복사하거나 여러 버전의 값을 혼합하지 않는다. 이 가이드의 간격 체계와 타이포그래피 구성은 재사용을 위한 자체 기준이다.

- [SEED Design Token](https://seed-design.io/foundations/design-token)
- [SEED Text](https://seed-design.io/react/components/typography/text)
- [SEED Field 명세](https://seed-design.io/components/field)
- [SEED List 명세](https://seed-design.io/components/list)
- [Design Tokens Format 2025.10](https://www.designtokens.org/tr/2025.10/format/): 토큰 교환 형식 참고. 보편적 UI 수치 표준이 아니다.

### 애니메이션·인터랙션 참고

- [Motion Brew · 애니메이션·인터랙션 교과서](https://motion-brew.com/mcp) — 상태 전환, 로딩 피드백, 제스처 및 사용자 입력에 대한 반응은 애니메이션·인터랙션 구현 예시로 참고한다. 화면 디자인은 요소의 배치와 정보 구조 등 와이어프레임 수준까지만 참고한다. 색상·타이포그래피·여백·크기·반경 등 시각 디테일은 B2G 토큰과 컴포넌트 명세를 따른다. 타이밍과 이징은 프로젝트 맥락에 맞추고, 모션 감소 설정에서는 불필요한 움직임을 줄인다.

## 디자인 참고 기준

다섯 자료를 공식 참고 기준으로 사용한다. Material Design은 Google의 디자인 시스템이며 MUI는 별도 조직의 구현 라이브러리다. 서로 다른 시스템의 수치를 무조건 혼합하지 않고, 프로젝트에 맞는 일관된 규칙을 선택해 근거를 기록한다. 사용자가 확정한 수치와 규칙은 참고 자료보다 우선한다.

- [SEED](https://seed-design.io/) — 토큰·컴포넌트·상태
- [Apple HIG](https://developer.apple.com/design/human-interface-guidelines) — 플랫폼 관례·안전 영역·터치·접근성
- [KRDS](https://www.krds.go.kr/) — 공공서비스 정보 구조·안내·접근성
- [Material Design](https://m3.material.io/) — Google의 디자인 원칙·컴포넌트 지침
- [MUI](https://mui.com/material-ui/) — React 컴포넌트 구현·속성·상태·스타일링 사례


---

## 원본: design-system.json

```json
{
  "schemaVersion": "1.0",
  "title": "굳갱랩스 B2G 디자인 시스템",
  "language": "ko",
  "scope": "cross-project UI design",
  "precedence": [
    "latest_explicit_user_instruction",
    "approved_project_overrides",
    "confirmed_rules"
  ],
  "rules": {
    "navigation.height": {
      "status": "confirmed",
      "value": 56,
      "unit": "css-px",
      "scope": "all browsers",
      "safeAreaIncluded": false
    },
    "font.family": {
      "status": "confirmed",
      "byPlatform": {
        "iOS": "system-ui",
        "Android": "system-ui",
        "macOS": "system-ui",
        "Windows": "Pretendard"
      },
      "fallback": "system-ui, sans-serif",
      "windowsImplementation": "Pretendard Variable webfont"
    },
    "spacing.scale": {
      "status": "confirmed",
      "values": [
        0,
        2,
        4,
        6,
        8,
        10,
        12,
        14,
        16,
        18,
        20,
        24,
        28,
        32,
        36,
        40,
        48,
        56,
        64
      ],
      "unit": "css-px",
      "roleAssignments": "project-specific; not globally fixed"
    },
    "icon.frame": {
      "status": "confirmed",
      "default": 24,
      "sm": 20,
      "xs": 16,
      "unit": "css-px",
      "preserveArtworkAspectRatio": true
    },
    "actionButton.sizes": {
      "status": "confirmed",
      "values": [
        "XSmall",
        "Small",
        "Medium",
        "Large"
      ],
      "usage": {
        "XSmall": "작은 공간용 Pill",
        "Small": "화면 중앙 범용",
        "Medium": "화면 중앙 범용",
        "Large": "주로 CTA"
      }
    },
    "actionButton.properties": {
      "status": "confirmed",
      "values": [
        "Size",
        "Layout",
        "Variant",
        "State",
        "Width"
      ]
    },
    "actionButton.dimensions": {
      "status": "confirmed",
      "unit": "css-px",
      "fontFamily": "platform-specific; see font.family",
      "width": "Hug",
      "sizes": {
        "XSmall": {
          "height": 24,
          "paddingY": 4,
          "paddingX": 10,
          "gap": 2,
          "icon": 16,
          "fontSize": 12,
          "lineHeight": 14,
          "weight": 500,
          "radius": 9999
        },
        "Small": {
          "height": 32,
          "paddingY": 8,
          "paddingX": 12,
          "gap": 4,
          "icon": 16,
          "fontSize": 13,
          "lineHeight": 16,
          "weight": 500,
          "radius": 8
        },
        "Medium": {
          "height": 40,
          "paddingY": 10,
          "paddingX": 14,
          "gap": 4,
          "icon": 20,
          "fontSize": 14,
          "lineHeight": 18,
          "weight": 500,
          "radius": 8
        },
        "Large": {
          "height": 48,
          "paddingY": 12,
          "paddingX": 16,
          "gap": 6,
          "icon": 24,
          "fontSize": 16,
          "lineHeight": 20,
          "weight": 500,
          "radius": 12
        }
      },
      "note": "background and foreground are project Variant tokens; visual sizes do not define hit target policy"
    },
    "actionButton.variantOptions": {
      "status": "proposal",
      "playgroundOnly": [
        "Solid",
        "Outline",
        "Ghost"
      ]
    },
    "actionButton.stateOptions": {
      "status": "proposal",
      "playgroundOnly": [
        "Enabled",
        "Pressed",
        "Disabled",
        "Loading"
      ]
    },
    "typography.styles": {
      "status": "proposal",
      "source": "guide.md#타이포그래피"
    },
    "color.paletteKeys": {
      "status": "confirmed",
      "families": [
        "gray",
        "main",
        "sub"
      ],
      "steps": [
        50,
        100,
        200,
        300,
        400,
        500,
        600,
        700,
        800,
        900
      ],
      "hexValues": "project-specific; unset"
    },
    "color.semanticMapping": {
      "status": "proposal",
      "note": "가이드의 밝은 테마 예시는 대비 검증 후 프로젝트에서 확정"
    },
    "radii": {
      "status": "confirmed",
      "values": [
        4,
        8,
        12,
        16,
        20,
        24,
        9999
      ],
      "unit": "css-px",
      "full": 9999,
      "application": "component-specific; no universal radius",
      "circle": "Use 9999px (radius/full) for circles too; never 50% (가은 2026-11-03)"
    },
    "border.widths": {
      "status": "proposal",
      "default": 1,
      "emphasis": 2,
      "unit": "css-px"
    },
    "font.weights": {
      "status": "confirmed",
      "values": [
        400,
        500,
        700
      ],
      "names": {
        "regular": 400,
        "medium": 500,
        "bold": 700
      },
      "migration": {
        "600": 500
      }
    },
    "icon.construction": {
      "status": "confirmed",
      "baseFrame": 24,
      "unit": "css-px",
      "priorities": [
        "시각적 굵기의 일관성",
        "시각적 정렬의 일관성",
        "디테일 수준의 일관성"
      ],
      "scaling": "proportional; preserve source SVG aspect ratio and strokes",
      "opticalAdjustments": "document per asset; do not override strokes per screen",
      "smallSizeCheck": 16,
      "universalStrokeWidth": null,
      "universalInternalPadding": null,
      "defaultInternalPadding": 2,
      "defaultLiveArea": [
        20,
        20
      ],
      "internalPaddingPolicy": "24px 원본 기준 기본 2px. 모양별 광학 보정 허용. 비례 축소 시 여유도 함께 축소하며 모든 크기에서 2px로 고정하지 않음."
    },
    "icon.linecap": {
      "status": "confirmed",
      "value": "round",
      "svgAttribute": "stroke-linecap",
      "scope": "open stroke endpoints",
      "outlinedAssets": "preserve rounded endpoints in source geometry"
    },
    "icon.linejoin": {
      "status": "confirmed",
      "value": "round",
      "svgAttribute": "stroke-linejoin",
      "scope": "stroke corners",
      "outlinedAssets": "preserve rounded joins in source geometry"
    },
    "icon.cornerRadius": {
      "status": "confirmed",
      "values": [
        0,
        1,
        2
      ],
      "unit": "css-px",
      "referenceFrame": 24,
      "scope": "new icon path geometry, including AI-created icons absent from Figma",
      "selection": "choose per shape; keep set consistent; document chosen value",
      "scaling": "scale with source SVG",
      "notEquivalentTo": "stroke-linejoin round",
      "independentOf": "button and container radii"
    },
    "font.letterSpacing": {
      "status": "confirmed",
      "value": "-2%",
      "cssValue": "-0.02em",
      "policy": "Default tracking is -2% of font size. Enter PERCENT -2 directly in Figma text styles; do not bind tracking to a numeric variable. Do not interpret as -2px.",
      "exceptions": {
        "bubble": "-0.4px"
      }
    },
    "color.neutralReference": {
      "status": "confirmed",
      "policy": "메인 컬러는 프로젝트마다 다르며 반달이의 Forest 팔레트는 예시일 뿐 공통 기본값이 아니다. 뉴트럴은 참고 Stone 스케일의 단계별 채도(S)·밝기(B) 구조를 출발점으로 삼되, 색상(H)은 프로젝트별로 변경할 수 있다. 참고 HEX와 H는 전 프로젝트의 확정 색상이 아니다. HSB의 B는 지각적 밝기나 명암 대비가 아니므로 H를 바꾼 뒤 텍스트·배경·테두리의 실제 대비와 시각적 균형을 다시 확인한다. 대비·가독성에 필요한 S·B 조정은 프로젝트별 예외로 기록한다.",
      "referenceScaleStatus": "reference-not-project-approved",
      "referenceScale": [
        {
          "step": 50,
          "referenceHex": "#F7F9F7",
          "h": 120,
          "s": 0.8032128514056196,
          "b": 97.6470588235294
        },
        {
          "step": 100,
          "referenceHex": "#EEF2EF",
          "h": 135,
          "s": 1.6528925619834651,
          "b": 94.90196078431372
        },
        {
          "step": 200,
          "referenceHex": "#DDE4DE",
          "h": 128.57142857142853,
          "s": 3.0701754385964923,
          "b": 89.41176470588236
        },
        {
          "step": 300,
          "referenceHex": "#C4CEC6",
          "h": 131.99999999999994,
          "s": 4.854368932038831,
          "b": 80.7843137254902
        },
        {
          "step": 400,
          "referenceHex": "#9DAAA0",
          "h": 133.84615384615384,
          "s": 7.6470588235294015,
          "b": 66.66666666666666
        },
        {
          "step": 500,
          "referenceHex": "#728077",
          "h": 141.42857142857142,
          "s": 10.937499999999995,
          "b": 50.19607843137255
        },
        {
          "step": 600,
          "referenceHex": "#546359",
          "h": 139.99999999999997,
          "s": 15.151515151515154,
          "b": 38.82352941176471
        },
        {
          "step": 700,
          "referenceHex": "#3A4A40",
          "h": 142.5,
          "s": 21.621621621621628,
          "b": 29.01960784313726
        },
        {
          "step": 800,
          "referenceHex": "#283A2F",
          "h": 143.33333333333334,
          "s": 31.03448275862069,
          "b": 22.745098039215687
        },
        {
          "step": 900,
          "referenceHex": "#1B2A21",
          "h": 144.00000000000003,
          "s": 35.714285714285715,
          "b": 16.470588235294116
        }
      ],
      "hue": "project-specific",
      "saturationAndBrightness": "reference starting point; project exceptions require documentation"
    },
    "color.mainPalette": {
      "status": "confirmed",
      "policy": "project-specific; Forest is example only; no universal main HEX"
    },
    "testing.viewport": {
      "status": "confirmed",
      "referenceDevice": "iPhone 16",
      "width": 393,
      "height": 660,
      "unit": "css-px",
      "purpose": "브라우저 UI 높이를 고려한 프로젝트 콘텐츠 테스트 영역",
      "notDeviceScreenResolution": true,
      "doNotFixPageHeight": true,
      "physicalDeviceChecks": [
        "browser chrome expanded and collapsed",
        "top and bottom safe areas",
        "back navigation"
      ],
      "reporting": "desktop viewport preview is not physical-device verification"
    },
    "color.scaleEditor": {
      "status": "confirmed",
      "families": [
        "main",
        "sub",
        "gray"
      ],
      "steps": [
        50,
        100,
        200,
        300,
        400,
        500,
        600,
        700,
        800,
        900
      ],
      "policy": "Main·Sub는 프로젝트별 편집 가능한 50~900 초안 스케일이다. Main의 기준 브랜드색은 500에 연결한다. Sub 추천은 현재 Main 500과 편집된 Neutral을 고려한 보색·유사색·분할보색 휴리스틱이며, 생성된 S·B와 색상은 공통 확정 토큰이 아니다. 후보 적용 후 개별 HSB를 조정하고 실제 역할별 대비를 검증한다. 추천 대비 표시는 후보 Sub 500과 Neutral 50·900만 비교하며 전체 팔레트의 접근성을 보장하지 않는다. 편집은 브라우저 로컬에 저장되고 공통 가이드를 변경하지 않는다.",
      "recommendationEngine": "local harmony heuristic; not Coolors API"
    },
    "color.neutralBrightness": {
      "status": "confirmed",
      "steps": [
        50,
        100,
        200,
        300,
        400,
        500,
        600,
        700,
        800,
        900
      ],
      "brightnessPercent": [
        97.5,
        95,
        90,
        82,
        70,
        55,
        42,
        32,
        23,
        16
      ],
      "scope": "Neutral default B values; H and S remain project-editable"
    },
    "color.neutralSaturation": {
      "status": "confirmed",
      "steps": [
        50,
        100,
        200,
        300,
        400,
        500,
        600,
        700,
        800,
        900
      ],
      "saturationPercent": [
        0.8,
        1.6,
        3,
        4.5,
        6,
        9,
        14,
        20,
        28,
        36
      ],
      "scope": "Neutral default S values; H remains project-editable"
    },
    "color.neutralHue": {
      "status": "confirmed",
      "policy": "Neutral 500 H follows Main 500 H. Apply reference offsets to remaining steps, preserve Neutral S/B. Individual hue edits are temporary overrides until Main changes.",
      "anchorStep": 500,
      "referenceOffsetsDegrees": [
        -16,
        -12,
        -8,
        -4,
        -2,
        0,
        2,
        4,
        6,
        8
      ],
      "exampleAnchorHue": 188,
      "anchorSource": "main/500.h"
    },
    "color.mainScaleReference": {
      "status": "confirmed",
      "steps": [
        50,
        100,
        200,
        300,
        400,
        500,
        600,
        700,
        800,
        900
      ],
      "hueOffsetReference": [
        -70,
        -50,
        -30,
        -15,
        -7,
        0,
        7,
        15,
        20,
        22
      ],
      "saturationPercent": [
        3,
        10,
        18,
        30,
        55,
        90,
        96,
        80,
        65,
        50
      ],
      "brightnessPercent": [
        99,
        98,
        94,
        88,
        80,
        68,
        58,
        44,
        32,
        24
      ],
      "huePolicy": "Project-specific anchor; offsets are reference only. HEX is calculated, not fixed."
    },
    "color.textContrast": {
      "status": "confirmed",
      "minimumRatio": 4.5,
      "scope": "Normal text including button labels against its actual background",
      "source": "https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html"
    },
    "color.mainScaleGeneration": {
      "status": "confirmed",
      "anchorStep": 500,
      "preserveInputHex": true,
      "hue": "Apply reference offsets relative to input hue",
      "saturation": "Scale reference saturation relative to reference 500 saturation 90; clamp to 100",
      "brightness": "Normalize light steps toward 100 and dark steps toward 0 relative to reference 500 brightness 68"
    },
    "actionButton.variants": {
      "status": "confirmed",
      "values": [
        "Neutral Solid",
        "Brand Solid",
        "Critical Solid",
        "Neutral Weak",
        "Brand Outline",
        "Neutral Outline"
      ]
    },
    "actionButton.outlineColor": {
      "status": "confirmed",
      "token": "color.gray.300",
      "appliesTo": [
        "Brand Outline",
        "Neutral Outline"
      ]
    },
    "actionButton.statePreview": {
      "status": "proposal",
      "states": [
        "Pressed",
        "Disabled",
        "Loading"
      ],
      "note": "Gallery colors are review examples, not approved tokens"
    },
    "color.pageBackground": {
      "status": "confirmed",
      "direction": "vertical top to bottom",
      "minimumStops": 3,
      "tokens": [
        "bg/page/top",
        "bg/page/middle",
        "bg/page/bottom",
        "bg/page/gradient"
      ],
      "palettePolicy": "Derive project background colors from brand palette; adjust saturation and brightness separately. No universal saturation cap.",
      "edgePolicy": "Header/top edge share first stop; footer wrapper/body/bottom safe area share final stop.",
      "referencePositionsPercent": [
        12,
        32,
        64
      ],
      "referenceStatus": "example, not mandatory",
      "safari": "Opaque real edge elements; viewport-fit=cover; no duplicate safe areas; actual device verification required",
      "bottomToken": "color.gray.50",
      "topToken": "color.main.100",
      "middlePolicy": "Separate light hue accent; never a simple blend of top and bottom. Designer override allowed.",
      "middleGeneration": {
        "status": "proposal",
        "method": "Shift main/100 hue; retain its saturation and brightness",
        "defaultHueShiftDegrees": -22,
        "manualOverride": true,
        "note": "Reference example only; validate across brand hues before approval"
      }
    },
    "color.white": {
      "status": "confirmed",
      "value": "#FFFFFF",
      "type": "palette",
      "name": "white"
    },
    "color.bubbleTokens": {
      "status": "confirmed",
      "aliases": {
        "bg/bubble/avatar": "main/700",
        "fg/bubble/avatar": "white",
        "bg/bubble/user": "white",
        "fg/bubble/user": "gray/900"
      },
      "contrastPolicy": "Check actual pairs for 4.5:1 after theme changes; do not silently change mappings"
    },
    "typography.bubble": {
      "status": "confirmed",
      "fontSizePx": 14,
      "lineHeightPx": 22,
      "letterSpacingPx": -0.4,
      "scope": [
        "avatar bubble text",
        "user bubble text"
      ],
      "note": "Bubble-specific tracking; does not change global letter-spacing policy",
      "textLayout": "One text box per bubble. Line breaks use line-height 22px only; no extra margin or gap between lines."
    },
    "spacing.bubbleGap": {
      "status": "confirmed",
      "valuePx": 10,
      "scope": "Vertical gap between adjacent message bubbles",
      "note": "10px applies between bubbles only, never between lines within one bubble."
    },
    "actionButton.neutralSolidBackground": {
      "status": "confirmed",
      "default": "gray/900",
      "pressed": "gray/700",
      "rendering": "Use exact token colors without brightness filters",
      "loading": "gray/700"
    },
    "actionButton.brandSolidForeground": {
      "status": "confirmed",
      "token": "fg/on-brand-solid",
      "candidates": [
        "white",
        "gray/900"
      ],
      "minimumContrast": 4.5,
      "states": [
        "Default",
        "Pressed",
        "Loading"
      ],
      "selection": "Choose candidate passing all active states; if both pass maximize minimum contrast. Maintain same foreground across states.",
      "failure": "Flag background adjustment required if neither passes; do not silently approve fallback.",
      "disabled": "Separate disabled tokens"
    },
    "actionButton.outlinePressedBackground": {
      "status": "confirmed",
      "token": "bg/neutral-weak",
      "palette": "gray/50",
      "variants": [
        "Neutral Outline",
        "Brand Outline"
      ],
      "widths": [
        "Hug",
        "Fill"
      ],
      "rendering": "Exact palette color, no brightness filter"
    },
    "actionButton.brandSolidDisabled": {
      "status": "confirmed",
      "background": "gray/100",
      "foreground": "gray/500"
    },
    "actionButton.solidDisabled": {
      "status": "confirmed",
      "variants": [
        "Neutral Solid",
        "Brand Solid"
      ],
      "backgroundToken": "bg/disabled",
      "background": "gray/100",
      "foregroundToken": "fg/disabled",
      "foreground": "gray/500"
    },
    "actionButton.outlineDisabled": {
      "status": "confirmed",
      "variants": [
        "Neutral Outline",
        "Brand Outline"
      ],
      "background": "transparent",
      "stroke": "none",
      "foregroundToken": "fg/disabled",
      "foreground": "gray/500"
    },
    "typography.baseScale": {
      "status": "confirmed",
      "sizesPx": [
        12,
        13,
        14,
        16,
        18,
        20,
        24,
        28
      ],
      "lineHeightsPx": [
        16,
        18,
        20,
        22,
        26,
        28,
        34,
        40
      ],
      "lineHeightRule": "nearest even integer to fontSize * 1.4",
      "letterSpacing": "-2%",
      "cssLetterSpacing": "-0.02em",
      "exceptions": "Preserve explicit component line heights; bubble tracking remains -0.4px. Button tracking uses default -2%."
    },
    "layout.safeArea": {
      "status": "confirmed",
      "source": "https://seed-design.io/patterns/safe-area",
      "browserInsets": [
        "top",
        "right",
        "bottom",
        "left"
      ],
      "fixedDeviceInsets": false,
      "background": "Extend backgrounds to viewport edges; keep meaningful content and fixed controls inside current safe area.",
      "spacing": "Base spacing measured inward from safe area boundary. One responsible ancestor per inset, no duplicate application.",
      "scroll": "Allow scrollport to edges; first and last items must be fully reachable inside safe area with base spacing.",
      "fixedFooter": "Reserve actual overlap once; do not duplicate inset already included in footer size.",
      "browserChrome": "Safe-area values are not browser toolbar or keyboard height. Safari edge colors require separate verified implementation.",
      "validation": [
        "portrait",
        "landscape both directions",
        "scroll endpoints",
        "browser toolbar changes",
        "keyboard",
        "navigation back"
      ],
      "illustrationDevice": "iPhone 16",
      "illustrationNote": "Schematic only; not actual inset dimensions or device verification. Project web test viewport remains 393x660 CSS px."
    },
    "actionButton.layout": {
      "status": "confirmed",
      "values": [
        "Text Only",
        "Icon + Text",
        "Text + Icon",
        "Icon Only"
      ],
      "prefixAndSuffixTogether": false
    },
    "actionButton.pairLayout": {
      "status": "confirmed",
      "ratio": [
        3,
        7
      ],
      "scope": "Dismiss/reset Neutral Weak secondary paired horizontally with primary Solid",
      "gapExcludedFromRatio": true,
      "overflow": "Switch to vertical Fill rather than shrinking or clipping labels",
      "equalRatio": {
        "status": "confirmed",
        "ratio": [
          5,
          5
        ],
        "scope": "Both actions are equally important. Which action is primary decides the ratio; 3:7 applies only when one is clearly secondary."
      }
    },
    "content.aiNotice": {
      "status": "confirmed",
      "text": "AI 답변은 부정확할 수 있으니 {linkLabel}을(를) 확인해 주세요.",
      "textScope": "all projects",
      "linkLabel": "project-specific",
      "linkUrl": "project-specific",
      "projectSetting": "project-theme.json aiNotice",
      "particle": "을/를 follows the final consonant of linkLabel",
      "examples": {
        "bandali": {
          "linkLabel": "공식 안내"
        }
      }
    },
    "voice.micRing": {
      "status": "proposal",
      "behavior": "While recording only, the mic button outline follows the input level: level 0..1 maps to 0..voice/mic/ring/max (8px); 0 in silence; no outline when idle, speaking (stop) or off.",
      "transition": "border-width 0.08s linear",
      "tokens": {
        "--voice-mic-ring-max": "var(--size-8)",
        "--voice-mic-ring-color": "color-mix(in srgb, var(--main-200) 25%, transparent)"
      },
      "implementation": "Pass the level as --mic-level (0..1); border-width: calc(var(--mic-level) * var(--voice-mic-ring-max)) solid var(--voice-mic-ring-color).",
      "color": {
        "status": "confirmed",
        "value": "main/200 at 25%",
        "decidedBy": "조가은",
        "date": "2026-11-03"
      },
      "source": "반달이 src/lib/mic-slot.ts MIC_RING_MAX_PX"
    },
    "bubble.avatarProfile": {
      "status": "confirmed",
      "image": "project-specific",
      "projectSetting": "project-theme.json bubbleAvatar.image",
      "common": "Bubble size, shape and layout rules stay common",
      "example": "반달이 (this site's preview only)",
      "decidedBy": "조가은",
      "date": "2026-11-03"
    },
    "input.focus": {
      "status": "confirmed",
      "border": "stroke/brand 1px",
      "outline": "none (tap and keyboard alike)",
      "decidedBy": "조가은",
      "date": "2026-11-03",
      "answering": "No focus while answering, sent by button or keyboard alike: blur the box on send; gray border (stroke/subtle). The voice switch's place holds the answer stop (가은 2026-11-03)."
    },
    "input.answerStop": {
      "status": "confirmed",
      "when": "Text mode while the answer is being written",
      "place": "Where the voice switch sits, beside the box",
      "look": "Send button (48, bg/brand/solid) with the voice stop glyph ■ (16, radius 2, bg/surface)",
      "label": {
        "KR": "답변 멈추기",
        "EN": "Stop the answer",
        "JA": "回答を止める",
        "ZH": "停止回答"
      },
      "action": "Stops the answer being written; when the answer ends or stops, the voice switch returns. Typing during the answer shows the send button.",
      "decidedBy": "조가은",
      "date": "2026-11-03"
    },
    "radius.nested": {
      "status": "confirmed",
      "scope": "New nested compositions; preserve approved component radii",
      "source": "https://www.instagram.com/reel/DgVq7kDSK1N/",
      "principles": [
        "카드 안 버튼·입력창처럼 같은 모서리 근처에 중첩된 요소는 각각의 반경만 보지 않고 두 곡선 사이 여백의 균형을 확인합니다. 가까운 간격에서는 바깥·안쪽 곡선의 중심이 맞는 동심원 관계를 제작 기준으로 사용합니다.",
        "계산 출발점은 안쪽 반경 = 바깥 반경 − 두 외곽 경계 사이 거리입니다. CSS에서 부모 테두리 안쪽부터 padding을 주는 구조라면 거리는 부모 border 두께 + padding입니다. 예: 바깥 12px − 테두리 1px − 패딩 4px = 안쪽 7px. Figma에서는 실제 경계 간 거리를 확인하고, 이미 거리에 포함된 테두리를 다시 빼지 않습니다.",
        "이 계산을 넓은 간격까지 기계적으로 적용하지 않습니다. 릴스는 안쪽 반경이 바깥 반경의 절반보다 작아지는 구간에서 절반 수준으로 완충하고, 더 멀어지면 내부 컨트롤 자체 반경으로 돌아가는 광학 보정을 설명합니다. 이는 참고 방식이며 모든 요소에 적용하는 표준 공식이나 새 토큰이 아닙니다.",
        "우리 시스템에서는 기존 컴포넌트의 확정 반경을 우선합니다. 새 중첩 구성을 설계할 때만 위 관계를 검토하고 허용된 반경 토큰에서 선택합니다. 계산 예시 7px·절반값 6px을 공통 토큰으로 추가하거나 기존 버튼 반경을 화면별로 덮어쓰지 않습니다. 충돌하면 부모 반경·안쪽 간격·컴포넌트 조합을 검토하고 필요한 예외를 기록합니다.",
        "Pill·원형, 비대칭 여백, 서로 크기가 다른 모서리, 이미지 마스크에는 같은 식을 일괄 강제하지 않습니다. 검수는 실제 크기에서 좁은·넓은 간격, 테두리 유무, 선택·포커스 상태를 비교하고 곡선 주변 여백과 잘림을 확인합니다."
      ],
      "referenceOnly": {
        "concentricFormula": "innerRadius = outerRadius - edgeDistance",
        "cssEdgeDistance": "parent border width + padding (do not double-count)",
        "examplePx": {
          "outerRadius": 12,
          "border": 1,
          "padding": 4,
          "innerRadius": 7
        },
        "wideGapOpticalGuidance": "Half the outer radius as a buffer, then return toward the control own radius as separation grows. No universal interpolation formula is specified."
      },
      "tokenPolicy": "Use approved radius tokens; do not create 6px/7px tokens from examples; no per-screen override of confirmed control radii."
    }
  },
  "constraints": [
    "Do not modify unrelated UI.",
    "Do not treat playground CSS or this documentation website styling as product design tokens.",
    "Do not replace undecided values with invented standards.",
    "Reuse approved project tokens and components.",
    "Preserve safe areas and opaque edge backgrounds for mobile Safari.",
    "Do not claim device verification from desktop previews."
  ],
  "approvedProjectOverrides": {
    "bandali": [
      {
        "id": "aiNotice",
        "status": "confirmed",
        "scope": "Footer AI notice and its link",
        "fontSizePx": 10,
        "lineHeightPx": 16,
        "note": "Approved exception to typography.baseScale for this project only. Do not apply to other text."
      }
    ]
  },
  "tokenNaming": {
    "status": "proposal",
    "tiers": {
      "base": [
        "gray/*",
        "main/*",
        "space/*",
        "size/*",
        "radius/*",
        "font/size/*",
        "font/line/*",
        "font/weight/*",
        "stroke-width/*"
      ],
      "role": [
        "bg/*",
        "fg/*",
        "stroke/*",
        "text/*",
        "layout/*"
      ],
      "component": "component/variant/property, only when the value or its ownership differs from a role"
    },
    "policy": "Screens reference role and component tokens. Color roles use bg/fg/stroke; text/ is for type styles only.",
    "cssNotation": "Replace slashes with hyphens: bg/page/top -> --bg-page-top",
    "appliedIn": "Default preview screens",
    "undecided": [
      "screen gutter 18 or 20",
      "default stroke colour",
      "gray/950 palette step",
      "fg/muted, bg/page/top and warning colours in the palette"
    ]
  },
  "resources": {
    "humanGuide": "guide.md",
    "machineRules": "design-system.json",
    "projectThemeTemplate": "project-theme.json"
  },
  "implementationReport": [
    "changed_properties",
    "before_and_after",
    "reason",
    "verification_environment",
    "unresolved_decisions"
  ],
  "documentEditPolicy": {
    "status": "confirmed",
    "owner": "조가은 디자이너",
    "allowedEditors": [
      "조가은 디자이너",
      "조가은이 사용하는 에이전트"
    ],
    "others": "read and reference only; submit change proposals separately; do not modify source, rules, tokens or code examples",
    "enforcement": "document policy; hosting permissions are managed separately"
  },
  "referencePolicy": {
    "status": "confirmed",
    "sources": [
      {
        "name": "SEED",
        "url": "https://seed-design.io/",
        "purpose": "토큰·컴포넌트·상태"
      },
      {
        "name": "Apple HIG",
        "url": "https://developer.apple.com/design/human-interface-guidelines",
        "purpose": "플랫폼 관례·안전 영역·터치·접근성"
      },
      {
        "name": "KRDS",
        "url": "https://www.krds.go.kr/",
        "purpose": "공공서비스 정보 구조·안내·접근성"
      },
      {
        "name": "Material Design",
        "url": "https://m3.material.io/",
        "purpose": "Google의 디자인 원칙·컴포넌트 지침"
      },
      {
        "name": "MUI",
        "url": "https://mui.com/material-ui/",
        "purpose": "React 컴포넌트 구현·속성·상태·스타일링 사례"
      }
    ],
    "animationReference": {
      "name": "Motion Brew",
      "url": "https://motion-brew.com/mcp",
      "role": "애니메이션·인터랙션 교과서",
      "purpose": "상태 전환, 로딩 피드백, 제스처 및 사용자 입력에 대한 반응은 애니메이션·인터랙션 구현 예시로 참고한다. 화면 디자인은 요소의 배치와 정보 구조 등 와이어프레임 수준까지만 참고한다. 색상·타이포그래피·여백·크기·반경 등 시각 디테일은 B2G 토큰과 컴포넌트 명세를 따른다. 타이밍과 이징은 프로젝트 맥락에 맞추고, 모션 감소 설정에서는 불필요한 움직임을 줄인다."
    },
    "rules": "다섯 자료를 공식 참고 기준으로 사용한다. Material Design은 Google의 디자인 시스템이며 MUI는 별도 조직의 구현 라이브러리다. 서로 다른 시스템의 수치를 무조건 혼합하지 않고, 프로젝트에 맞는 일관된 규칙을 선택해 근거를 기록한다. 사용자가 확정한 수치와 규칙은 참고 자료보다 우선한다."
  },
  "actionButtonColorSummary": {
    "note": "Summary only; row status distinguishes approved and preview values",
    "columns": [
      "variant",
      "state",
      "background",
      "foreground",
      "stroke",
      "status"
    ],
    "rows": [
      [
        "Neutral Solid",
        "Default",
        "bg/neutral-solid → gray/900",
        "fg/on-neutral-solid → white",
        "없음",
        "배경 확정 · 전경 검토"
      ],
      [
        "Neutral Solid",
        "Pressed · Loading",
        "bg/neutral-solid-pressed → gray/700",
        "fg/on-neutral-solid → white",
        "없음",
        "배경 확정 · 전경 검토"
      ],
      [
        "Neutral Solid",
        "Disabled",
        "bg/disabled → gray/100",
        "fg/disabled → gray/500",
        "없음",
        "확정"
      ],
      [
        "Brand Solid",
        "Default",
        "bg/brand-solid → main/500",
        "fg/on-brand-solid → White 또는 gray/900",
        "없음",
        "전경 선택 규칙 확정 · 배경 단계 검토"
      ],
      [
        "Brand Solid",
        "Pressed · Loading",
        "bg/brand-solid-pressed → 미정",
        "fg/on-brand-solid → 기본 상태와 동일",
        "없음",
        "전경 규칙 확정 · 배경 검토"
      ],
      [
        "Brand Solid",
        "Disabled",
        "bg/disabled → gray/100",
        "fg/disabled → gray/500",
        "없음",
        "확정"
      ],
      [
        "Neutral Outline",
        "Default",
        "배경 없음",
        "fg/neutral → gray/900",
        "stroke/neutral → gray/300",
        "테두리 확정 · 전경 검토"
      ],
      [
        "Brand Outline",
        "Default",
        "배경 없음",
        "fg/brand → 단계 미정",
        "stroke/neutral → gray/300",
        "테두리 확정 · 전경 검토"
      ],
      [
        "Neutral Outline · Brand Outline",
        "Pressed",
        "bg/neutral-weak → gray/50",
        "각 Variant 기본 전경 유지",
        "stroke/neutral → gray/300",
        "배경·테두리 확정 · 전경 검토"
      ],
      [
        "Neutral Outline · Brand Outline",
        "Disabled",
        "배경 없음",
        "fg/disabled → gray/500",
        "없음",
        "확정"
      ],
      [
        "Neutral Outline · Brand Outline",
        "Loading",
        "미정",
        "미정",
        "미정",
        "검토"
      ],
      [
        "Critical Solid",
        "전체 상태",
        "미정",
        "미정",
        "미정",
        "Variant만 확정"
      ],
      [
        "Neutral Weak",
        "전체 상태",
        "미정",
        "미정",
        "미정",
        "Variant만 확정"
      ]
    ]
  },
  "componentDrafts": {
    "badge": {
      "name": "Badge",
      "status": "proposal",
      "source": "https://seed-design.io/components/badge",
      "purpose": "대상의 상태나 속성을 짧게 표시합니다.",
      "anatomy": "Container · Label · 선택적 Prefix / 설명 Action",
      "optionsToReview": "Size · Tone · Variant · Prefix / Action",
      "guidelineDraft": "선택 입력이나 액션 버튼과 구분합니다. 강조가 반복되면 약한 표현부터 검토합니다.",
      "demoValues": "Preview only; not approved tokens"
    },
    "callout": {
      "name": "Callout",
      "status": "proposal",
      "source": "https://seed-design.io/components/callout",
      "purpose": "현재 내용과 관련된 안내나 주의사항을 강조합니다.",
      "anatomy": "Container · Icon · Title · Description · 선택적 Link / Action",
      "optionsToReview": "Display · Actionable · Dismissible · Tone",
      "guidelineDraft": "카드 전체가 클릭되면 안에 중첩된 링크를 넣지 않습니다. 색뿐 아니라 문구와 아이콘으로 의미를 전달합니다.",
      "demoValues": "Preview only; not approved tokens",
      "appliedIn": "반달이 knps-agent 적용값, 2026-10-30",
      "appliedValues": "경고 톤: 패딩 8/12 · 반경 12 · 선 1 · 아이콘 20 · 12/16 · 제목 700 · bg #FFF4EB · fg #8A452E · 선 #E5BCA6"
    },
    "page-banner": {
      "name": "Page Banner",
      "status": "proposal",
      "source": "https://seed-design.io/components/page-banner",
      "purpose": "페이지 전체에 영향을 주는 중요한 안내를 표시합니다.",
      "anatomy": "Container · Icon · Title · 선택적 Link / Dismiss",
      "optionsToReview": "Tone · Interaction · Icon · Dismiss",
      "guidelineDraft": "특정 항목만의 설명은 Callout으로 분리합니다. 배경은 끝까지, 안내와 조작은 안전 영역 안에 둡니다.",
      "demoValues": "Preview only; not approved tokens"
    },
    "bottom-sheet": {
      "name": "Bottom Sheet",
      "status": "proposal",
      "source": "https://seed-design.io/components/bottom-sheet",
      "purpose": "현재 화면 위에서 보충 정보나 작업 공간을 제공합니다.",
      "anatomy": "Backdrop · Container · Header · Content · Footer",
      "optionsToReview": "Header · Handle · Close · Footer · 확장 높이",
      "guidelineDraft": "콘텐츠와 가용 높이에 맞춰 내부 스크롤을 제공합니다. 닫기·드래그·입력 중 이탈 정책은 프로젝트별로 결정합니다.",
      "demoValues": "Same as 반달이 language sheet; not approved tokens",
      "appliedIn": "반달이 knps-agent 적용값, 2026-10-30",
      "appliedValues": "최대 너비 430 · 위 반경 20 · 배경 gray/50 · 선 1 · 패딩 위 24 · 옆 24 · 아래 24 · 제목 아래 20 · 제목 16/22 · 500 · ✕ 38 · 손잡이 없음 · 선택 행 main/50 배경 + main/700 선 · main/100·200 사용 안 함"
    },
    "dialog": {
      "name": "Dialog",
      "status": "proposal",
      "source": "https://seed-design.io/components/dialog",
      "purpose": "작업에 집중하도록 화면 위에 별도의 모달 공간을 엽니다.",
      "anatomy": "Backdrop · Header · Content · Footer",
      "optionsToReview": "Title · Description · Close · Actions",
      "guidelineDraft": "열릴 때 초점을 내부로 이동하고 닫힌 뒤 실행 버튼으로 돌려줍니다. 중요한 경고·되돌릴 수 없는 결정은 Alert Dialog와 구분합니다.",
      "demoValues": "Same as 반달이 leave dialog; not approved tokens",
      "appliedIn": "반달이 knps-agent 적용값, 2026-10-30",
      "appliedValues": "너비 화면 − 40 (최대 430) · 반경 20 · 패딩은 Bottom Sheet와 같음 · 설명 14/20 · 설명 아래 16 · 버튼 Large 48 · 5:5 · gap 10 · ✕ 없음"
    },
    "menu-sheet": {
      "name": "Menu Sheet",
      "status": "proposal",
      "source": "https://seed-design.io/components/menu-sheet",
      "purpose": "현재 대상에 대해 실행할 수 있는 관련 동작을 모읍니다.",
      "anatomy": "Backdrop · Header · Menu Group · Item · Close",
      "optionsToReview": "항목 그룹 · Icon · Destructive action · Close",
      "guidelineDraft": "설정값을 고르는 입력 컴포넌트와 구분합니다. 관련 동작을 묶고 위험한 동작은 의미를 분명하게 표시합니다.",
      "demoValues": "Preview only; not approved tokens"
    },
    "segmented-control": {
      "name": "Segmented Control",
      "status": "proposal",
      "source": "https://seed-design.io/components/segmented-control",
      "purpose": "동등한 옵션 중 하나를 골라 콘텐츠를 즉시 전환합니다.",
      "anatomy": "Container · Segment · Label · 선택적 Badge",
      "optionsToReview": "Selected · Unselected · Disabled",
      "guidelineDraft": "즉시 전환되는 필터·보기 선택에 사용합니다. 페이지 이동 탭이나 저장이 필요한 입력과 구분합니다.",
      "demoValues": "Preview only; not approved tokens"
    },
    "select-box": {
      "name": "Select Box",
      "status": "proposal",
      "source": "https://seed-design.io/components/select-box",
      "purpose": "정보가 있는 박스 단위로 하나 이상의 옵션을 선택합니다.",
      "anatomy": "Container · Title · Description · Control · 선택적 Content",
      "optionsToReview": "단일 / 다중 선택 · Selected · Pressed · Disabled",
      "guidelineDraft": "박스 전체를 터치 영역으로 사용합니다. 즉시 액션을 실행하는 버튼이 아니라 입력이며, 별도 적용 버튼으로 확정합니다.",
      "demoValues": "Preview only; not approved tokens"
    },
    "progress-circle": {
      "name": "Progress Circle",
      "status": "proposal",
      "source": "https://seed-design.io/components/progress-circle",
      "purpose": "진행 중인 작업 또는 측정 가능한 진행률을 표시합니다.",
      "anatomy": "Track · Indicator",
      "optionsToReview": "Indeterminate · Determinate · Size · Tone",
      "guidelineDraft": "진행률을 모르면 임의 퍼센트를 표시하지 않습니다. 무엇을 처리 중인지 읽을 수 있는 이름을 제공합니다.",
      "demoValues": "Preview only; not approved tokens"
    },
    "skeleton": {
      "name": "Skeleton",
      "status": "proposal",
      "source": "https://seed-design.io/components/skeleton",
      "purpose": "곧 표시될 콘텐츠의 구조를 미리 보여줍니다.",
      "anatomy": "Placeholder · Radius · Shimmer",
      "optionsToReview": "Width · Height · Radius · Tone · Motion",
      "guidelineDraft": "실제 콘텐츠의 배치를 반영합니다. 같은 영역에 Progress Circle을 겹쳐 중복 안내하지 않습니다. 움직임 감소 환경에서는 애니메이션을 줄입니다.",
      "demoValues": "Preview only; not approved tokens"
    },
    "scroll-fog": {
      "name": "Scroll Fog",
      "status": "proposal",
      "source": "https://seed-design.io/components/scroll-fog",
      "purpose": "스크롤할 수 있는 방향에 더 많은 내용이 있음을 알립니다.",
      "anatomy": "Scroll Area · 겹쳐 놓는 Fade",
      "optionsToReview": "Direction · Edge · Visibility",
      "guidelineDraft": "실제 스크롤 영역 위에 겹치고 터치·스크롤을 막지 않습니다. 끝에 도달하면 해당 방향의 힌트를 숨깁니다.",
      "demoValues": "Preview only; not approved tokens"
    },
    "suggestion-chip": {
      "name": "Suggestion Chip",
      "status": "proposal",
      "purpose": "답변 아래 이어서 물어볼 질문을 제안합니다.",
      "optionsToReview": "높이 36을 공식 크기로 둘지 (Action Button Small 32와 Medium 40 사이)",
      "appliedIn": "반달이 knps-agent 적용값, 2026-10-30",
      "appliedValues": "h36 · 패딩 8/14 · 14/20 · 500 · 전체 반경 · 안쪽 1px 선 · 터치 영역 44",
      "note": "Project value under review; not a confirmed token."
    },
    "source-link": {
      "name": "Source Link",
      "status": "proposal",
      "purpose": "답변과 안내의 공식 출처로 이동합니다.",
      "optionsToReview": "안전 안내 카드 안에서도 같은 크기로 쓸지",
      "appliedIn": "반달이 knps-agent 적용값, 2026-10-30",
      "appliedValues": "Action Button XSmall · h24 · 4/10 · gap 2 · 아이콘 16 · 12/14 · 500 · 전체 반경 · 터치 영역 44",
      "note": "Project value under review; not a confirmed token."
    },
    "toggle": {
      "name": "Toggle",
      "status": "proposal",
      "purpose": "설정의 켬·끔 상태를 보여 줍니다.",
      "optionsToReview": "끔 색상과 전환 모션",
      "appliedIn": "반달이 knps-agent 적용값, 2026-10-30",
      "appliedValues": "40×24 · 손잡이 20 · 안쪽 2px · 전체 반경 · 켬 brand · 끔 gray/300 · 행 전체가 스위치",
      "note": "Project value under review; not a confirmed token."
    },
    "list-row": {
      "name": "List Row",
      "status": "proposal",
      "purpose": "설정과 더보기의 한 줄 항목입니다.",
      "optionsToReview": "패딩·반경·아이콘 색상",
      "appliedIn": "반달이 knps-agent 적용값, 2026-10-30",
      "appliedValues": "최소 높이 60",
      "note": "Project value under review; not a confirmed token."
    },
    "text-link": {
      "name": "Text Link",
      "status": "proposal",
      "purpose": "시트 맨 아래의 조용한 건너뛰기 동작입니다.",
      "optionsToReview": "Action Button Ghost와 역할 구분",
      "appliedIn": "반달이 knps-agent 적용값, 2026-10-30",
      "appliedValues": "12/16 · 패딩 0/12 · 밑줄 offset 2 · 터치 영역 44 · 흐린 글자색",
      "note": "Project value under review; not a confirmed token."
    },
    "progress-bar": {
      "name": "Progress Bar",
      "status": "proposal",
      "purpose": "단계 진행 상황을 보여 줍니다.",
      "optionsToReview": "트랙 색상과 Progress Circle과의 구분",
      "appliedIn": "반달이 knps-agent 적용값, 2026-10-30",
      "appliedValues": "높이 4 · 전체 반경 · 트랙 white · 채움 brand",
      "note": "Project value under review; not a confirmed token."
    }
  },
  "componentLibrary": {
    "source": "library.json",
    "values": "tokens.json",
    "rule": "앱 화면에서 수집한 실제 마크업과 CSS를 보여 준다. 값은 tokens.json을 따른다. proposal은 반달이 실사용값이며 확정 규칙이 아니다.",
    "items": [
      {
        "id": "start-button",
        "name": "시작 버튼",
        "group": "입력과 버튼",
        "status": "proposal",
        "note": "대기 화면의 대화 시작 버튼."
      },
      {
        "id": "text-input",
        "name": "텍스트 입력창",
        "group": "입력과 버튼",
        "status": "proposal",
        "note": "문자 대화의 입력창, 보내기, 아바타 화면 전환, 답변 중 멈추기."
      },
      {
        "id": "voice-controls",
        "name": "음성 버튼",
        "group": "입력과 버튼",
        "status": "proposal",
        "note": "스피커, 마이크, 대화 전환."
      },
      {
        "id": "suggestion-chip",
        "name": "추천 칩",
        "group": "입력과 버튼",
        "status": "proposal",
        "note": "질문을 바로 고르는 칩."
      },
      {
        "id": "icon-button",
        "name": "상단바",
        "group": "입력과 버튼",
        "status": "confirmed",
        "note": "뒤로, 제목, 언어, 더보기. 높이 56."
      },
      {
        "id": "bubble",
        "name": "말풍선",
        "group": "대화",
        "status": "confirmed",
        "note": "아바타와 사용자 말풍선. 14/22."
      },
      {
        "id": "source-link",
        "name": "출처 링크",
        "group": "대화",
        "status": "proposal",
        "note": "답변 아래 공식 안내 링크. Action Button XSmall."
      },
      {
        "id": "rating",
        "name": "답변 평가",
        "group": "대화",
        "status": "proposal",
        "note": "도움 여부를 묻는 행."
      },
      {
        "id": "rating-form",
        "name": "평가 의견",
        "group": "대화",
        "status": "proposal",
        "note": "도움이 안 됐을 때 여는 바텀시트. 「선택」은 Badge 초안(Weak)."
      },
      {
        "id": "badge",
        "name": "BETA 뱃지",
        "group": "대화",
        "status": "proposal",
        "note": "서비스 시험 표시. 대기 화면 이름 오른쪽 끝에서 10px(space-10)."
      },
      {
        "id": "callout",
        "name": "경고 안내",
        "group": "대화",
        "status": "proposal",
        "note": "호우 특보 같은 안전 경고."
      },
      {
        "id": "bottom-sheet",
        "name": "바텀시트",
        "group": "시트와 목록",
        "status": "proposal",
        "note": "언어 선택. 선택 상태는 브랜드 선."
      },
      {
        "id": "option-row",
        "name": "옵션 행",
        "group": "시트와 목록",
        "status": "proposal",
        "note": "바텀시트 안의 선택 행."
      },
      {
        "id": "list-row",
        "name": "목록 행",
        "group": "시트와 목록",
        "status": "proposal",
        "note": "더보기의 이동 행."
      },
      {
        "id": "toggle",
        "name": "토글 행",
        "group": "시트와 목록",
        "status": "proposal",
        "note": "켜고 끄는 설정."
      },
      {
        "id": "radio-chip",
        "name": "라디오 칩",
        "group": "시트와 목록",
        "status": "proposal",
        "note": "의견 종류 선택."
      },
      {
        "id": "feedback-form",
        "name": "의견 양식",
        "group": "시트와 목록",
        "status": "proposal",
        "note": "입력칸과 보내기."
      },
      {
        "id": "dialog",
        "name": "다이얼로그",
        "group": "시트와 목록",
        "status": "proposal",
        "note": "되돌리기 어려운 확인. 버튼 쌍은 3:7, 둘 다 중요하면 5:5."
      }
    ]
  }
}
```

---

## 원본: tokens.json

```json
{
  "--font-line-14": "14px",
  "--font-line-16": "16px",
  "--font-line-18": "18px",
  "--font-line-20": "20px",
  "--font-line-22": "22px",
  "--font-line-26": "26px",
  "--font-size-10": "10px",
  "--font-size-12": "12px",
  "--font-size-13": "13px",
  "--font-size-14": "14px",
  "--font-size-16": "16px",
  "--font-size-18": "18px",
  "--font-size-20": "20px",
  "--font-size-8": "8px",
  "--font-size-9": "9px",
  "--font-tracking-default": "-0.02em",
  "--font-weight-bold": "700",
  "--font-weight-medium": "500",
  "--font-weight-regular": "400",
  "--gray-50": "#f7f8f9",
  "--gray-100": "#eef0f2",
  "--gray-200": "#dfe1e6",
  "--gray-300": "#c8cbd1",
  "--gray-400": "#a8abb3",
  "--gray-500": "#80838c",
  "--gray-600": "#5c5f6b",
  "--gray-700": "#414452",
  "--gray-800": "#2a2d3b",
  "--gray-900": "#1a1c29",
  "--gray-950": "#11151c",
  "--main-50": "#f5fcf9",
  "--main-100": "#e1faf8",
  "--main-200": "#c5e5f0",
  "--main-300": "#9dbfe0",
  "--main-400": "#5c86cc",
  "--main-500": "#1139ad",
  "--main-600": "#061a94",
  "--main-700": "#161770",
  "--main-800": "#211d52",
  "--main-900": "#221f3d",
  "--sub-50": "#fef9fa",
  "--sub-100": "#f9ecef",
  "--sub-200": "#f1d7dc",
  "--sub-300": "#e3b6c0",
  "--sub-400": "#cf909e",
  "--sub-500": "#b9687a",
  "--sub-600": "#985564",
  "--sub-700": "#76434e",
  "--sub-800": "#553038",
  "--sub-900": "#371f25",
  "--radius-12": "12px",
  "--radius-16": "16px",
  "--radius-20": "20px",
  "--radius-24": "24px",
  "--radius-4": "4px",
  "--radius-8": "8px",
  "--radius-full": "9999px",
  "--size-16": "16px",
  "--size-18": "18px",
  "--size-20": "20px",
  "--size-24": "24px",
  "--size-28": "28px",
  "--size-32": "32px",
  "--size-36": "36px",
  "--size-40": "40px",
  "--size-44": "44px",
  "--size-48": "48px",
  "--size-60": "60px",
  "--size-64": "64px",
  "--size-72": "72px",
  "--size-8": "8px",
  "--size-88": "88px",
  "--space-10": "10px",
  "--space-12": "12px",
  "--space-14": "14px",
  "--space-16": "16px",
  "--space-18": "18px",
  "--space-2": "2px",
  "--space-20": "20px",
  "--space-24": "24px",
  "--space-28": "28px",
  "--space-32": "32px",
  "--space-4": "4px",
  "--space-40": "40px",
  "--space-6": "6px",
  "--space-68": "68px",
  "--space-8": "8px",
  "--stroke-width-1": "1px",
  "--stroke-width-2": "2px",
  "--white": "#ffffff",
  "--bg-brand-solid": "var(--main-700)",
  "--bg-brand-weak": "var(--main-100)",
  "--bg-brand-weak-pressed": "var(--main-200)",
  "--bg-danger-weak": "var(--red-50)",
  "--bg-disabled": "var(--gray-100)",
  "--bg-entry": "#f6faec",
  "--bg-neutral-solid": "var(--gray-950)",
  "--bg-neutral-weak": "var(--gray-50)",
  "--bg-page-bottom": "var(--gray-50)",
  "--bg-page-gradient": "linear-gradient(to bottom, var(--bg-page-top) 12%, var(--bg-page-middle) 32%, var(--bg-page-bottom) 64%)",
  "--bg-page-middle": "#e1faef",
  "--bg-page-top": "var(--main-100)",
  "--bg-selected": "var(--main-50)",
  "--bg-subtle": "var(--gray-100)",
  "--bg-surface": "var(--white)",
  "--fg-brand": "var(--main-700)",
  "--fg-bubble-link": "var(--main-200)",
  "--fg-danger": "var(--red-700)",
  "--fg-disabled": "var(--gray-500)",
  "--fg-muted": "#626f6c",
  "--fg-neutral": "var(--gray-950)",
  "--fg-on-brand-solid": "var(--white)",
  "--fg-placeholder": "var(--gray-400)",
  "--fg-secondary": "var(--gray-700)",
  "--layout-sheet-padding": "var(--space-24)",
  "--layout-sheet-title-gap": "var(--space-20)",
  "--shadow-bubble": "rgba(27, 42, 33, 0.12)",
  "--shadow-medium": "#1b2a2114",
  "--shadow-soft": "#1b2a210a",
  "--source-link-bg": "#f5faf7",
  "--source-link-fg": "#246249",
  "--source-link-stroke": "#c7dcd1",
  "--stroke-brand": "var(--main-700)",
  "--stroke-danger-weak": "var(--red-200)",
  "--stroke-input": "#c9d3cf",
  "--stroke-subtle": "var(--gray-100)",
  "--text-body-compact-line": "var(--font-line-20)",
  "--text-body-compact-size": "var(--font-size-14)",
  "--text-body-default-line": "var(--font-line-22)",
  "--text-body-default-size": "var(--font-size-16)",
  "--text-caption-line": "var(--font-line-16)",
  "--text-caption-size": "var(--font-size-12)",
  "--text-label-default-line": "var(--font-line-20)",
  "--text-label-default-size": "var(--font-size-14)",
  "--text-meta-line": "var(--font-line-18)",
  "--text-meta-size": "var(--font-size-13)",
  "--text-title-section-line": "var(--font-line-26)",
  "--text-title-section-size": "var(--font-size-18)",
  "--text-title-sheet-line": "var(--font-line-22)",
  "--text-title-sheet-size": "var(--font-size-16)",
  "--bubble-avatar-bg": "var(--bg-brand-solid)",
  "--bubble-avatar-fg": "var(--fg-on-brand-solid)",
  "--bubble-padding-x": "var(--space-16)",
  "--bubble-padding-y": "var(--space-8)",
  "--bubble-radius": "var(--radius-20)",
  "--bubble-text-line": "var(--font-line-22)",
  "--bubble-text-size": "var(--font-size-14)",
  "--bubble-user-bg": "var(--bg-surface)",
  "--bubble-user-fg": "var(--fg-neutral)",
  "--button-large-gap": "var(--space-6)",
  "--button-large-height": "var(--size-48)",
  "--button-large-padding-x": "var(--space-16)",
  "--button-large-padding-y": "var(--space-12)",
  "--button-large-radius": "var(--radius-12)",
  "--button-large-text-line": "var(--font-line-20)",
  "--button-large-text-size": "var(--font-size-16)",
  "--button-small-text-line": "var(--font-line-16)",
  "--button-small-text-size": "var(--font-size-13)",
  "--button-xsmall-text-line": "var(--font-line-14)",
  "--button-xsmall-text-size": "var(--font-size-12)",
  "--chip-suggestion-padding-x": "var(--space-14)",
  "--chip-suggestion-padding-y": "var(--space-8)",
  "--chip-suggestion-radius": "var(--radius-full)",
  "--dialog-button-gap": "var(--space-10)",
  "--dialog-max-width": "var(--layout-max-width)",
  "--dialog-radius": "var(--radius-20)",
  "--navigation-bar-height-default": "56px",
  "--sheet-close-size": "var(--size-40)",
  "--sheet-max-width": "var(--layout-max-width)",
  "--sheet-radius": "var(--radius-20)",
  "--toggle-height": "var(--size-24)",
  "--toggle-inset": "var(--space-2)",
  "--toggle-knob": "var(--size-20)",
  "--toggle-off-bg": "var(--gray-300)",
  "--toggle-width": "var(--size-40)",
  "--font-size-24": "24px",
  "--font-size-28": "28px",
  "--size-4": "4px",
  "--badge-padding-x": "var(--space-6)",
  "--badge-radius": "var(--radius-full)",
  "--button-small-gap": "var(--space-4)",
  "--button-small-height": "var(--size-32)",
  "--button-small-padding-x": "var(--space-12)",
  "--button-small-padding-y": "var(--space-8)",
  "--button-small-radius": "var(--radius-8)",
  "--button-xsmall-gap": "var(--space-2)",
  "--button-xsmall-height": "var(--size-24)",
  "--button-xsmall-padding-x": "var(--space-10)",
  "--button-xsmall-padding-y": "var(--space-4)",
  "--button-xsmall-radius": "var(--radius-full)",
  "--callout-gap": "var(--space-4)",
  "--callout-padding-x": "var(--space-12)",
  "--callout-padding-y": "var(--space-8)",
  "--callout-radius": "var(--radius-12)",
  "--entry-button-height": "var(--size-88)",
  "--entry-button-radius": "var(--radius-20)",
  "--icon-button-radius": "var(--radius-full)",
  "--icon-button-size": "var(--size-48)",
  "--input-gap": "var(--space-6)",
  "--input-height": "var(--size-48)",
  "--input-padding-x": "var(--space-14)",
  "--input-radius": "var(--radius-full)",
  "--list-row-height": "var(--size-60)",
  "--option-row-content-gap": "var(--space-12)",
  "--option-row-gap": "var(--space-10)",
  "--option-row-height": "var(--size-72)",
  "--option-row-padding-x": "var(--space-16)",
  "--option-row-padding-y": "var(--space-12)",
  "--option-row-radius": "var(--radius-16)",
  "--radio-chip-height": "var(--size-40)",
  "--radio-chip-padding-x": "var(--space-14)",
  "--radio-chip-radius": "var(--radius-20)",
  "--voice-mic-size": "var(--size-64)",
  "--font-line-40": "40px",
  "--voice-mic-ring-max": "var(--size-8)",
  "--voice-mic-ring-color": "color-mix(in srgb, var(--main-200) 25%, transparent)",
  "--sr-only-size": "1px",
  "--focus-outline-offset": "var(--space-4)",
  "--layout-edge-min-height": "1px",
  "--red-50": "#fff5f5",
  "--red-200": "#fcc9c9",
  "--red-700": "#a52a2a",
  "--yellow-50": "#fffbeb",
  "--yellow-300": "#ffd54d",
  "--yellow-800": "#6b4a00",
  "--bg-caution-weak": "var(--yellow-50)",
  "--bg-danger-solid": "var(--red-700)",
  "--fg-caution": "var(--yellow-800)",
  "--stroke-caution-weak": "var(--yellow-300)",
  "--layout-max-width": "430px",
  "--layout-frame-max-width": "390px",
  "--layout-frame-max-height": "844px",
  "--icon-stop-radius": "2px"
}
```

---

## 원본: project-theme.json

```json
{
  "status": "project-values-required",
  "palette": {
    "gray": {
      "50": null,
      "100": null,
      "200": null,
      "300": null,
      "400": null,
      "500": null,
      "600": null,
      "700": null,
      "800": null,
      "900": null
    },
    "main": {
      "50": null,
      "100": null,
      "200": null,
      "300": null,
      "400": null,
      "500": null,
      "600": null,
      "700": null,
      "800": null,
      "900": null
    },
    "sub": {
      "50": null,
      "100": null,
      "200": null,
      "300": null,
      "400": null,
      "500": null,
      "600": null,
      "700": null,
      "800": null,
      "900": null
    },
    "white": "#FFFFFF"
  },
  "fontFamily": {
    "iOS": "system-ui",
    "Android": "system-ui",
    "macOS": "system-ui",
    "Windows": "Pretendard"
  },
  "screenGutter": null,
  "semantic": {
    "surface/page": null,
    "surface/default": null,
    "text/primary": null,
    "text/secondary": null,
    "text/disabled": null,
    "border/default": null,
    "action/primary/background": null,
    "action/primary/foreground": null,
    "selection/background": null,
    "selection/border": null,
    "focus/ring": null,
    "feedback/error": null,
    "feedback/success": null,
    "feedback/warning": null,
    "feedback/info": null,
    "overlay/scrim": null,
    "surface/top-edge": null,
    "surface/bottom-edge": null,
    "bg/bubble/avatar": "{palette.main.700}",
    "fg/bubble/avatar": "{palette.white}",
    "bg/bubble/user": "{palette.white}",
    "fg/bubble/user": "{palette.gray.900}"
  },
  "navigationBarHeight": {
    "default": 56
  },
  "aiNotice": {
    "linkLabel": null,
    "linkUrl": null
  },
  "bubbleAvatar": {
    "image": null
  },
  "characterImages": {
    "stand": null,
    "hello": null,
    "entry": null
  }
}
```

---

## 원본: library.json

컴포넌트 색인: 각 상태와 관련 토큰을 모두 나열합니다. 원본 HTML과 화면 마크업은 크기가 크므로 이 통합본에는 중복 수록하지 않습니다. 해당 컴포넌트를 구현할 때 library.json 및 연결된 SVG/CSS를 추가 확인하세요.

### 입력과 버튼

#### 시작 버튼 · start-button

- 상태: proposal
- 설명: 대기 화면의 대화 시작 버튼.
- 상태 예시: 기본
- 토큰: `--bg-brand-solid`, `--entry-button-height`, `--entry-button-radius`, `--fg-on-brand-solid`, `--focus-outline-offset`, `--font-tracking-default`, `--font-weight-medium`, `--main-600`, `--main-800`, `--shadow-medium`, `--size-20`, `--size-24`, `--size-44`, `--space-12`, `--space-16`, `--space-4`, `--space-8`, `--stroke-brand`, `--stroke-subtle`, `--stroke-width-1`, `--stroke-width-2`, `--text-body-compact-line`, `--text-body-compact-size`
- 화면: [start-button](https://gaeun-source.github.io/goodgang-b2g-design-system/#lib-start-button)

#### 텍스트 입력창 · text-input

- 상태: proposal
- 설명: 문자 대화의 입력창, 보내기, 아바타 화면 전환, 답변 중 멈추기.
- 상태 예시: 기본 / 입력 중 / 답변 중
- 토큰: `--bg-brand-solid`, `--bg-brand-weak`, `--bg-brand-weak-pressed`, `--bg-surface`, `--fg-brand`, `--fg-neutral`, `--fg-on-brand-solid`, `--fg-placeholder`, `--focus-outline-offset`, `--font-size-16`, `--icon-button-radius`, `--icon-button-size`, `--icon-stop-radius`, `--input-gap`, `--input-height`, `--input-padding-x`, `--input-radius`, `--main-600`, `--main-800`, `--size-16`, `--size-24`, `--size-44`, `--space-10`, `--space-2`, `--space-6`, `--stroke-brand`, `--stroke-subtle`, `--stroke-width-1`, `--stroke-width-2`
- 화면: [text-input](https://gaeun-source.github.io/goodgang-b2g-design-system/#lib-text-input)

#### 음성 버튼 · voice-controls

- 상태: proposal
- 설명: 스피커, 마이크, 대화 전환.
- 상태 예시: 마이크 비활성 / 마이크 꺼짐 / 마이크 켜짐 / 음성 입력 중 · 음량 중간 / 음성 입력 중 · 음량 최대 / 답변 중 · 정지 / 소리 꺼짐
- 토큰: `--bg-brand-solid`, `--bg-brand-weak`, `--bg-brand-weak-pressed`, `--bg-neutral-weak`, `--bg-surface`, `--fg-brand`, `--fg-neutral`, `--fg-on-brand-solid`, `--fg-placeholder`, `--focus-outline-offset`, `--icon-button-radius`, `--icon-button-size`, `--icon-stop-radius`, `--main-600`, `--main-800`, `--size-16`, `--size-20`, `--size-24`, `--size-44`, `--space-10`, `--space-12`, `--space-6`, `--stroke-brand`, `--stroke-subtle`, `--stroke-width-1`, `--stroke-width-2`, `--voice-mic-ring-color`, `--voice-mic-ring-max`, `--voice-mic-size`
- 화면: [voice-controls](https://gaeun-source.github.io/goodgang-b2g-design-system/#lib-voice-controls)

#### 추천 칩 · suggestion-chip

- 상태: proposal
- 설명: 질문을 바로 고르는 칩.
- 상태 예시: 기본
- 토큰: `--bg-neutral-weak`, `--bg-surface`, `--chip-suggestion-padding-x`, `--chip-suggestion-padding-y`, `--chip-suggestion-radius`, `--fg-brand`, `--focus-outline-offset`, `--font-weight-medium`, `--main-600`, `--size-44`, `--space-18`, `--space-4`, `--space-8`, `--stroke-brand`, `--stroke-subtle`, `--stroke-width-1`, `--stroke-width-2`, `--text-label-default-line`, `--text-label-default-size`
- 화면: [suggestion-chip](https://gaeun-source.github.io/goodgang-b2g-design-system/#lib-suggestion-chip)

#### 상단바 · icon-button

- 상태: confirmed
- 설명: 뒤로, 제목, 언어, 더보기. 높이 56.
- 상태 예시: 기본
- 토큰: `--bg-page-top`, `--bg-selected`, `--bg-subtle`, `--fg-brand`, `--focus-outline-offset`, `--font-size-20`, `--font-size-28`, `--font-weight-bold`, `--font-weight-medium`, `--main-600`, `--navigation-bar-height-default`, `--radius-12`, `--radius-8`, `--size-20`, `--size-24`, `--size-28`, `--size-40`, `--size-44`, `--space-10`, `--space-16`, `--space-2`, `--space-4`, `--space-6`, `--space-8`, `--stroke-brand`, `--stroke-width-2`, `--text-meta-line`, `--text-meta-size`, `--text-title-section-line`, `--text-title-section-size`
- 화면: [icon-button](https://gaeun-source.github.io/goodgang-b2g-design-system/#lib-icon-button)
### 대화

#### 말풍선 · bubble

- 상태: confirmed
- 설명: 아바타와 사용자 말풍선. 14/22. 아바타 프로필 이미지는 프로젝트마다 다름(예시는 반달이).
- 상태 예시: 아바타 / 사용자
- 토큰: `--bg-surface`, `--bubble-avatar-bg`, `--bubble-avatar-fg`, `--bubble-padding-x`, `--bubble-padding-y`, `--bubble-radius`, `--bubble-text-line`, `--bubble-text-size`, `--bubble-user-bg`, `--bubble-user-fg`, `--fg-neutral`, `--focus-outline-offset`, `--font-size-12`, `--font-weight-medium`, `--gray-950`, `--main-600`, `--radius-4`, `--radius-full`, `--shadow-bubble`, `--size-28`, `--size-36`, `--size-44`, `--space-10`, `--space-12`, `--space-6`, `--space-8`, `--stroke-brand`, `--stroke-subtle`, `--stroke-width-1`, `--stroke-width-2`, `--text-label-default-line`, `--text-label-default-size`, `--white`
- 화면: [bubble](https://gaeun-source.github.io/goodgang-b2g-design-system/#lib-bubble)

#### 출처 링크 · source-link

- 상태: proposal
- 설명: 답변 아래 공식 안내 링크. Action Button XSmall.
- 상태 예시: 기본
- 토큰: `--bg-surface`, `--button-xsmall-gap`, `--button-xsmall-height`, `--button-xsmall-padding-x`, `--button-xsmall-padding-y`, `--button-xsmall-radius`, `--button-xsmall-text-line`, `--button-xsmall-text-size`, `--fg-brand`, `--fg-on-brand-solid`, `--focus-outline-offset`, `--font-weight-medium`, `--main-600`, `--radius-12`, `--size-16`, `--size-24`, `--size-44`, `--source-link-bg`, `--source-link-fg`, `--source-link-stroke`, `--space-10`, `--space-4`, `--space-8`, `--stroke-brand`, `--stroke-subtle`, `--stroke-width-1`, `--stroke-width-2`
- 화면: [source-link](https://gaeun-source.github.io/goodgang-b2g-design-system/#lib-source-link)

#### 답변 평가 · rating

- 상태: proposal
- 설명: 도움 여부를 묻는 행.
- 상태 예시: 기본
- 토큰: `--bg-brand-solid`, `--bg-subtle`, `--bg-surface`, `--fg-brand`, `--fg-neutral`, `--fg-secondary`, `--focus-outline-offset`, `--main-600`, `--radius-full`, `--size-36`, `--size-44`, `--space-12`, `--space-2`, `--stroke-brand`, `--stroke-subtle`, `--stroke-width-1`, `--stroke-width-2`, `--text-caption-line`, `--text-caption-size`
- 화면: [rating](https://gaeun-source.github.io/goodgang-b2g-design-system/#lib-rating)

#### 평가 의견 · rating-form

- 상태: proposal
- 설명: 도움이 안 됐을 때 여는 바텀시트. 「선택」은 Badge 초안(Weak).
- 상태 예시: 기본
- 토큰: `--bg-brand-solid`, `--bg-disabled`, `--bg-neutral-solid`, `--bg-page-bottom`, `--bg-subtle`, `--button-large-gap`, `--button-large-height`, `--button-large-padding-x`, `--button-large-padding-y`, `--button-large-radius`, `--button-large-text-line`, `--button-large-text-size`, `--dialog-max-width`, `--fg-disabled`, `--fg-muted`, `--fg-neutral`, `--fg-on-brand-solid`, `--fg-secondary`, `--focus-outline-offset`, `--font-line-16`, `--font-size-12`, `--font-size-16`, `--font-weight-bold`, `--font-weight-medium`, `--layout-sheet-padding`, `--layout-sheet-title-gap`, `--main-600`, `--radio-chip-height`, `--radio-chip-padding-x`, `--radio-chip-radius`, `--radius-12`, `--radius-20`, `--radius-full`, `--sheet-close-size`, `--size-18`, `--size-24`, `--size-40`, `--size-44`, `--space-10`, `--space-12`, `--space-14`, `--space-16`, `--space-4`, `--space-6`, `--space-8`, `--sr-only-size`, `--stroke-brand`, `--stroke-subtle`, `--stroke-width-1`, `--stroke-width-2`, `--text-body-compact-line`, `--text-body-compact-size`, `--text-body-default-line`, `--text-body-default-size`, `--text-caption-line`, `--text-caption-size`, `--text-label-default-line`, `--text-label-default-size`, `--text-meta-line`, `--text-meta-size`, `--text-title-sheet-line`, `--text-title-sheet-size`
- 화면: [rating-form](https://gaeun-source.github.io/goodgang-b2g-design-system/#lib-rating-form)

#### BETA 뱃지 · badge

- 상태: proposal
- 설명: 서비스 시험 표시.
- 상태 예시: 기본
- 토큰: `--badge-padding-x`, `--badge-radius`, `--fg-on-brand-solid`, `--font-line-14`, `--font-size-10`, `--font-tracking-default`, `--font-weight-bold`, `--gray-700`, `--space-10`, `--sr-only-size`
- 화면: [badge](https://gaeun-source.github.io/goodgang-b2g-design-system/#lib-badge)

#### 경고 안내 · callout

- 상태: proposal
- 설명: 호우 특보 같은 안전 경고.
- 상태 예시: 안전 경고
- 토큰: `--callout-gap`, `--callout-padding-x`, `--callout-padding-y`, `--callout-radius`, `--focus-outline-offset`, `--main-600`, `--size-24`, `--size-44`, `--stroke-brand`, `--stroke-width-2`, `--text-caption-line`, `--text-caption-size`
- 화면: [callout](https://gaeun-source.github.io/goodgang-b2g-design-system/#lib-callout)
### 시트와 목록

#### 바텀시트 · bottom-sheet

- 상태: proposal
- 설명: 언어 선택. 선택 상태는 브랜드 선.
- 상태 예시: 언어 선택
- 토큰: `--bg-neutral-solid`, `--bg-page-bottom`, `--bg-subtle`, `--bg-surface`, `--dialog-max-width`, `--fg-brand`, `--fg-muted`, `--fg-neutral`, `--focus-outline-offset`, `--font-size-16`, `--font-weight-bold`, `--font-weight-medium`, `--layout-sheet-padding`, `--layout-sheet-title-gap`, `--main-600`, `--option-row-content-gap`, `--option-row-gap`, `--option-row-height`, `--option-row-padding-x`, `--option-row-padding-y`, `--option-row-radius`, `--radius-20`, `--radius-full`, `--sheet-close-size`, `--size-18`, `--size-20`, `--size-24`, `--size-40`, `--size-44`, `--space-10`, `--space-12`, `--space-16`, `--space-4`, `--space-6`, `--space-8`, `--stroke-brand`, `--stroke-subtle`, `--stroke-width-1`, `--stroke-width-2`, `--text-body-compact-line`, `--text-body-compact-size`, `--text-caption-line`, `--text-caption-size`, `--text-title-sheet-line`, `--text-title-sheet-size`
- 화면: [bottom-sheet](https://gaeun-source.github.io/goodgang-b2g-design-system/#lib-bottom-sheet)

#### 옵션 행 · option-row

- 상태: proposal
- 설명: 바텀시트 안의 선택 행.
- 상태 예시: 기본·선택
- 토큰: `--bg-surface`, `--fg-brand`, `--fg-muted`, `--focus-outline-offset`, `--font-weight-bold`, `--main-600`, `--option-row-content-gap`, `--option-row-gap`, `--option-row-height`, `--option-row-padding-x`, `--option-row-padding-y`, `--option-row-radius`, `--size-20`, `--size-24`, `--size-44`, `--stroke-brand`, `--stroke-subtle`, `--stroke-width-1`, `--stroke-width-2`, `--text-body-compact-line`, `--text-body-compact-size`, `--text-caption-line`, `--text-caption-size`
- 화면: [option-row](https://gaeun-source.github.io/goodgang-b2g-design-system/#lib-option-row)

#### 목록 행 · list-row

- 상태: proposal
- 설명: 더보기의 이동 행.
- 상태 예시: 기본
- 토큰: `--bg-surface`, `--fg-brand`, `--fg-muted`, `--focus-outline-offset`, `--font-weight-bold`, `--list-row-height`, `--main-600`, `--option-row-content-gap`, `--option-row-gap`, `--option-row-height`, `--option-row-padding-x`, `--option-row-padding-y`, `--option-row-radius`, `--size-20`, `--size-24`, `--size-44`, `--stroke-brand`, `--stroke-subtle`, `--stroke-width-1`, `--stroke-width-2`, `--text-body-compact-line`, `--text-body-compact-size`, `--text-caption-line`, `--text-caption-size`
- 화면: [list-row](https://gaeun-source.github.io/goodgang-b2g-design-system/#lib-list-row)

#### 토글 행 · toggle

- 상태: proposal
- 설명: 켜고 끄는 설정.
- 상태 예시: 기본
- 토큰: `--bg-surface`, `--fg-brand`, `--fg-muted`, `--focus-outline-offset`, `--font-weight-bold`, `--list-row-height`, `--main-600`, `--option-row-content-gap`, `--option-row-gap`, `--option-row-height`, `--option-row-padding-x`, `--option-row-padding-y`, `--option-row-radius`, `--radius-full`, `--shadow-bubble`, `--size-20`, `--size-24`, `--size-44`, `--stroke-brand`, `--stroke-subtle`, `--stroke-width-1`, `--stroke-width-2`, `--text-body-compact-line`, `--text-body-compact-size`, `--toggle-height`, `--toggle-inset`, `--toggle-knob`, `--toggle-off-bg`, `--toggle-width`
- 화면: [toggle](https://gaeun-source.github.io/goodgang-b2g-design-system/#lib-toggle)

#### 라디오 칩 · radio-chip

- 상태: proposal
- 설명: 의견 종류 선택.
- 상태 예시: 기본
- 토큰: `--bg-selected`, `--focus-outline-offset`, `--font-weight-bold`, `--main-600`, `--radio-chip-height`, `--radio-chip-padding-x`, `--radio-chip-radius`, `--space-2`, `--space-8`, `--stroke-brand`, `--stroke-subtle`, `--stroke-width-1`, `--stroke-width-2`
- 화면: [radio-chip](https://gaeun-source.github.io/goodgang-b2g-design-system/#lib-radio-chip)

#### 의견 양식 · feedback-form

- 상태: proposal
- 설명: 입력칸과 보내기.
- 상태 예시: 기본
- 토큰: `--bg-brand-solid`, `--bg-disabled`, `--bg-selected`, `--button-large-gap`, `--button-large-height`, `--button-large-padding-x`, `--button-large-padding-y`, `--button-large-radius`, `--button-large-text-line`, `--button-large-text-size`, `--fg-disabled`, `--fg-muted`, `--fg-on-brand-solid`, `--focus-outline-offset`, `--font-size-13`, `--font-size-16`, `--font-weight-bold`, `--font-weight-medium`, `--font-weight-regular`, `--main-600`, `--radio-chip-height`, `--radio-chip-padding-x`, `--radio-chip-radius`, `--radius-12`, `--size-44`, `--space-10`, `--space-12`, `--space-14`, `--space-2`, `--space-6`, `--space-8`, `--stroke-brand`, `--stroke-subtle`, `--stroke-width-1`, `--stroke-width-2`
- 화면: [feedback-form](https://gaeun-source.github.io/goodgang-b2g-design-system/#lib-feedback-form)

#### 다이얼로그 · dialog

- 상태: proposal
- 설명: 되돌리기 어려운 확인. 버튼 쌍은 3:7, 둘 다 중요하면 5:5.
- 상태 예시: 기본
- 토큰: `--bg-brand-solid`, `--bg-neutral-solid`, `--bg-page-bottom`, `--bg-surface`, `--button-large-gap`, `--button-large-height`, `--button-large-padding-x`, `--button-large-padding-y`, `--button-large-radius`, `--button-large-text-line`, `--button-large-text-size`, `--dialog-button-gap`, `--dialog-max-width`, `--dialog-radius`, `--fg-neutral`, `--fg-on-brand-solid`, `--fg-secondary`, `--focus-outline-offset`, `--font-size-16`, `--font-weight-medium`, `--layout-sheet-padding`, `--layout-sheet-title-gap`, `--main-600`, `--main-800`, `--radius-20`, `--size-40`, `--size-44`, `--space-10`, `--space-12`, `--space-16`, `--space-4`, `--space-6`, `--space-8`, `--stroke-brand`, `--stroke-subtle`, `--stroke-width-1`, `--stroke-width-2`, `--text-body-compact-line`, `--text-body-compact-size`, `--text-body-default-line`, `--text-body-default-size`, `--text-caption-line`, `--text-caption-size`, `--text-title-sheet-line`, `--text-title-sheet-size`
- 화면: [dialog](https://gaeun-source.github.io/goodgang-b2g-design-system/#lib-dialog)

화면 예시: 대기 화면 / 문자 대화 / 음성 대화 / 언어 선택 시트

---

## 원본: character-images.md

# 캐릭터 이미지 생성 [확정, 가은 11/04]

> 프로젝트 캐릭터의 3D 이미지 4장(서 있기, 인사, 프로필, 대기 화면 배경)을 만드는 AI 작업 기준. 이 문서를 읽은 AI는 아래 순서대로 직접 생성한다.

## 만드는 이미지

| 파일 | 쓰는 곳 | 형식 |
|---|---|---|
| `{이름}-stand.png` | 아바타 화면, 대기 화면 이미지 | 전신, 두 손을 배 앞에 모음. 배경 투명, 세로 약 1:2 |
| `{이름}-hello.png` | 아바타 인사, 빈 화면, [OG 이미지](og-images.md) | 전신, 한 손 들어 인사. stand와 같은 크기·위치 |
| `{이름}-profile.png` | 아바타 말풍선 프로필(지름 28px 원), 파비콘 | 머리만 정면, 정사각형, 배경 투명 |
| `{이름}-entry.jpg` | 대기 화면 배경 | 세로 9:16, 1440×2560 |

## 참조 그림 (이 사이트에 있음, 항상 같이 넣음)

스타일 참조는 생김새가 다른 두 캐릭터를 함께 준다. 같은 질감의 다른 생김새를 보여 줘야 모델이 생김새가 아니라 질감만 따른다.

| 파일 | 내용 |
|---|---|
| [style-bandali-stand.png](character/refs/style-bandali-stand.png), [style-bandali-hello.png](character/refs/style-bandali-hello.png) | 반달이(곰) 서 있기·인사 |
| [style-dori-stand.png](character/refs/style-dori-stand.png), [style-dori-hello.png](character/refs/style-dori-hello.png) | 도리(감 모자) 서 있기·인사 |
| [style-dori-profile.png](character/refs/style-dori-profile.png) | 프로필 구도 예시 |
| [style-bandali-entry.jpg](character/refs/style-bandali-entry.jpg), [style-dori-entry.jpg](character/refs/style-dori-entry.jpg) | 대기 화면 구도·배경 톤 예시 |
| [example-dori-original.png](character/refs/example-dori-original.png) | 프로젝트가 주는 캐릭터 원본의 예(도리 2D). 스타일 참조로 쓰지 않음 |

## 작업 순서

1. **입력 확인.** 사용자에게 받을 것은 아래뿐이다. 빠진 것만 묻는다.
   - 프로젝트(기관·지역)와 캐릭터 이름
   - 캐릭터 원본 그림 1장 이상(2D 일러스트, 사진, 기존 3D 무엇이든). 없으면 생김새 설명을 받는다.
   - 대기 화면 배경 소재와 톤. 없으면 지역의 대표 풍경과 캐릭터 대표 색의 연한 파스텔로 정하고 사용자에게 알린다.
2. **서 있기 1장을 먼저 만든다.** 공통 프롬프트 + 아바타 프롬프트의 1)만. 결과를 사용자에게 보여 주고 확정받는다. 생김새가 원본과 다르면 여기서 다시 만든다.
3. **확정한 서 있기를 원본으로 나머지 3장을 만든다.** 이때는 `캐릭터 원본`에 확정한 stand를 넣는다. 네 장이 같은 캐릭터로 보이게 하기 위해서다.
4. **후처리와 반영.** 아래 「받은 뒤 할 일」.

이미지 도구는 정하지 않는다(도리는 GPT Image 2로 만듦). 참조 그림 여러 장을 받을 수 있는 도구를 쓴다.

## 프롬프트

`{ }`만 채운다. 공통 블록 뒤에 해당 이미지 블록을 붙인다.

### 공통 (항상 맨 앞)

```
{기관·지역} 캐릭터 '{이름}'의 3D 이미지를 만들어 줘. 아래 참조 그림을 먼저 보고 써 줘.
- 캐릭터 원본: {원본 그림} — {생김새: 머리·몸 모양, 대표 색, 눈·눈썹·볼·입, 소품}
- 3D 스타일 참조: style-bandali-stand.png, style-bandali-hello.png, style-dori-stand.png, style-dori-hello.png.
  두 캐릭터는 생김새가 다르지만 질감·조명·렌더가 같다. 이 공통점만 따르고 생김새는 따르지 않음.

캐릭터의 생김새·비율·색은 원본 그대로. 재질과 조명만 참조처럼 부드러운 펠트·플러시 질감의 3D 렌더로.
밝고 고른 스튜디오 조명, 정면을 봄. 글자·로고·워터마크 넣지 않기.
모든 이미지에서 같은 캐릭터로 보이게 얼굴·색·비율을 똑같이 유지.
```

원본이 없으면 `캐릭터 원본` 줄에 생김새 설명만 적는다.

### 아바타 (서 있기 · 인사)

```
1) {이름}-stand.png: 전신, 정면으로 서서 두 손을 배 앞에 모은 자세.
2) {이름}-hello.png: 전신, 한 손을 어깨 높이로 들어 인사하는 자세. stand와 같은 크기·같은 위치.
둘 다: 배경 투명, 바닥 그림자 없음, 세로 1:2, 캐릭터는 가로 가운데, 머리 끝과 발끝이 위아래 가장자리에 거의 닿게.
```

### 프로필

참조에 `style-dori-profile.png`를 더한다.

```
3) {이름}-profile.png: 얼굴(머리)만 정면 클로즈업, 몸 없음. 정사각형, 배경 투명.
머리가 가로·세로의 약 90%를 채우고 가운데(style-dori-profile.png와 같은 구도).
지름 28px 원으로 줄여도 눈·입이 보이게 표정은 단순하게.
```

### 대기 화면 배경

참조에 `style-bandali-entry.jpg`, `style-dori-entry.jpg`를 더한다.

```
4) {이름}-entry.jpg: 세로 9:16(1440×2560). 캐릭터가 앉거나 서서 한 손 들고 인사, 가로 가운데, 세로 중간보다 조금 아래.
구도와 배경의 흐린 정도는 style-bandali-entry.jpg, style-dori-entry.jpg와 같게.
위쪽 1/3은 이름·안내 문구, 아래쪽 1/4은 버튼이 올라가니 하늘·땅처럼 단순하게 비워 둠.
배경은 {지역 소재, 예: 상주의 감나무 과수원과 낮은 언덕}을 아주 연하고 흐릿하게, {톤, 예: 크림·복숭아} 파스텔로.
배경이 캐릭터보다 눈에 띄지 않게. 그림자는 캐릭터 발밑에만 아주 연하게.
```

## 받은 뒤 할 일

- **아바타 두 장:** 투명 여백을 잘라 쓴다(도리 535×1060, 559×1060).
- **프로필:** 240px 정사각형으로 줄인다. 화면에서는 원 안에 꽉 차게(`object-fit: cover`) 넣는다. 반달이 전용 자르기 값을 쓰지 않는다.
- **파비콘 [가은 11/04]:** 프로필 이미지로 만든다. `favicon-32.png`는 32×32 투명 배경. `apple-touch-icon.png`는 180×180, 페이지 위쪽 배경색(`bg-page-top`, main-100) 위에 머리 150px를 가운데. iOS는 투명 부분을 검게 칠하기 때문이다.
- **배경:** JPG 1440×2560으로 저장한다. 대기 화면은 캐릭터 영역을 기준으로 맞추므로 캐릭터가 차지하는 상자 좌표를 재서 구현에 넘긴다.
- **설정:** 파일 경로를 [project-theme.json](project-theme.json)에 적는다. 프로필은 `bubbleAvatar.image`, 나머지는 `characterImages`.
- **팔레트:** 캐릭터 대표 색으로 main, 보조 색으로 sub를 만들고 gray는 main 색조를 따른다([컬러와 테마](guide.md)). 수치는 사용자 확인 전 확정하지 않는다.
- **검수:** 네 장을 나란히 놓고 같은 캐릭터인지, 원본과 생김새가 같은지 확인한다. 다르면 2단계부터 다시.

## 금지

- 반달이·도리의 생김새를 새 캐릭터에 섞지 않는다.
- 참조 그림을 그대로 프로젝트 이미지로 쓰지 않는다.
- 캐릭터 원본이 없는데 생김새를 AI가 지어내 확정하지 않는다. 서 있기 1장을 보여 주고 확정받는다.


---

## 원본: og-images.md

# OG 이미지 생성 [확정, 가은 11/04]

> 링크 미리보기(OG) 이미지 3장을 만드는 AI 작업 기준. 이 문서를 읽은 AI는 이미지 생성, 문구 배치, 렌더까지 직접 한다.
> 원본: Figma 「국립공원공단 반달이 UI」 OG 페이지(node 815:47189). 아래 수치는 그 세 프레임에서 옮겼다.

## 만드는 이미지

| 파일 | 크기 | 쓰는 곳 | Figma 프레임 |
|---|---|---|---|
| `og-facebook-1200x630.png` | 1200×630 | `og:image` 기본(페이스북·대부분의 메신저) | 844:24776 |
| `og-x-1200x675.png` | 1200×675 | `twitter:image` | 844:24790 |
| `og-kakao-800x400.png` | 800×400 | 카카오톡 공유 | 844:24803 |

## 구성 (모든 크기 공통)

**큰 틀 [가은 11/04]:** 프레임을 가로로 반씩(1:1) 나눈다. 왼쪽 반은 문구, 오른쪽 반은 캐릭터. 입력창은 가운데 선에서 시작해 캐릭터 몸 위에 겹친다. 아래 수치에 없는 새 크기도 이 틀로 잡는다.

뒤에서 앞 순서.

1. **바탕색** `color.bg` (반달이 #f5f4f0)
2. **배경 그림**: 연한 풍경. 50% 투명도로 깐다.
3. **캐릭터**: 투명 배경, 인사하는 전신. 오른쪽에 크게 두고 다리는 프레임 아래로 잘린다.
4. **문구 묶음**(왼쪽, 세로 가운데): 뱃지 → 워드마크 → 부제 2줄 → 기관 로고
5. **질문 입력창 + 보내기 버튼**: 캐릭터 몸 위에 겹친다. 반달이 앱의 입력창 컴포넌트(V6/Base/Conversation/Input, ActionSlot)를 키운 것. 입력창은 흰색 80% 반투명에 **배경 흐림(backdrop blur)** 을 넣어 뒤의 캐릭터가 뿌옇게 비친다.

## 수치

| | facebook | x | kakao |
|---|---|---|---|
| 문구 묶음 | 왼쪽 80, 폭 494, 간격 24 | 같음, 49.5 위로 | 왼쪽 60, 폭 321, 간격 16 |
| 뱃지 | Bold 40, 여백 10/20, 반경 21 | 같음 | Bold 26, 여백 6.5/13, 반경 13.6 |
| 워드마크 | 410×160 | 같음 | 256×100 |
| 부제 | Bold 44/1.4, `ink` | 같음 | Bold 28/1.4, `ink` ※ |
| 기관 로고 | 높이 48, 묶음 안 | 높이 48, 왼쪽 80·위 547 | 높이 32, 묶음 안 |
| 캐릭터(잘라낸 그림) | 왼쪽 573, 위 36, 높이 863 | 같음 | 왼쪽 386, 위 22, 높이 509 |
| 배경 그림 | 1200×632, 왼쪽 위 | 1282×675, 오른쪽 아래 | 800×421, 아래 |
| 입력창 묶음 | 왼쪽 614, 위 468, 간격 16 | 왼쪽 594, 위 518 | 왼쪽 400, 위 301, 간격 10 |
| 입력창 | 442×88, 선 1.8, 반경 54.6, 왼쪽 여백 32, Regular 29.1/43.7 | 같음 | 281×56, 선 1.2, 반경 34.7, 여백 20.4, 18.5/27.8 |
| 보내기 | 88 원, 화살표 36.7 | 같음 | 56 원, 화살표 23.3 |
| 입력창 배경 흐림 | backdrop blur 7 | 같음 | backdrop blur 4.5 |
| 입력창·보내기 그림자 | 0 16 18 검정 25% | 같음 | 0 10 11.5 검정 25% |

- 글꼴은 모두 Pretendard. 입력창 배경은 흰색 80%, 끝에 brand 색 커서 「|」.
- ※ Figma에서 카카오만 부제가 forest-700(`brand`)이었다. [가은 11/04] 다른 크기와 같이 `ink`로 통일한다. Figma 카카오 프레임도 맞춰 바꿔야 한다.
- 이 수치는 [og/template.html](og/template.html)에 그대로 들어 있다. AI는 수치를 다시 계산하지 않고 템플릿을 쓴다.

## 입력

사용자에게 받을 것. 빠진 것만 묻는다.

| config 키 | 내용 | 반달이 예 |
|---|---|---|
| `badge` | 뱃지 문구, 공백 포함 13자 이하 | AI 국립공원 탐방 안내 |
| `name` | 캐릭터 이름(워드마크의 대체 글) | 반달이 |
| `wordmark` | 캐릭터 이름 로고(SVG 권장, 410:160 비율 안에) | example/wordmark.svg |
| `headline` | 부제 2줄, 줄마다 공백 포함 13자 이하 | 탐방 코스부터 준비물까지, / 반달이에게 물어보세요. |
| `question` | 입력창 예시 질문, 공백 포함 17자 이하 | 가족과 걷기 좋은 코스 추천해줘 |
| `orgLogo`, `orgName` | 기관 로고(가로형, SVG 권장)와 이름 | example/org-logo.svg, 국립공원 |
| `character` | 캐릭터 그림 | 아래 「이미지 생성」 |
| `background` | 배경 그림 | 아래 「이미지 생성」 |
| `color` | `bg` 바탕, `brand` 뱃지·입력창 선·보내기, `ink` 부제, `badgeText`, `inputText` | #f5f4f0, #125c56, #142729, #f1f1f2, #11151c |

- 색은 프로젝트 팔레트에서 고른다(제안): `brand` = main-700, `ink` = main-900, `bg` = gray-50. `badgeText`·`inputText`는 그대로 둔다. 대비 4.5:1을 확인한다.
- 워드마크와 기관 로고는 AI가 만들지 않는다. 없으면 사용자에게 받는다.
- 글자 수는 기준일 뿐이고, 실제 판정은 렌더할 때의 넘침 검사가 한다.

## 이미지 생성

### 캐릭터

[캐릭터 이미지 생성](character-images.md)에서 만든 `{이름}-hello.png`(인사하는 전신, 투명 배경)를 그대로 쓴다. 없으면 그 문서의 순서대로 먼저 만든다.

- 투명 여백을 잘라서 넣는다. 템플릿은 잘라낸 그림의 왼쪽·위·높이로 자리를 잡는다.
- 한 손을 든 쪽이 문구 쪽(왼쪽)을 향하면 좋다. 반대면 좌우 반전을 사용자에게 묻는다.

### 배경

참조: [og/example/background.jpg](og/example/background.jpg). 이미지 생성 도구에 이 그림을 참조로 함께 넣는다.

```
링크 미리보기 이미지의 배경 그림을 만들어 줘. 참조 그림(background.jpg)과 같은 구도·밝기·화풍으로.
가로 1729×910(약 1.9:1). 단순한 평면 일러스트, 파스텔.
위쪽 2/3는 거의 흰 하늘로 비워 둠(글자와 캐릭터가 올라감).
아래쪽 1/3에 {지역 소재, 예: 낮은 산 능선과 들판}이 아주 연하게 겹쳐 있고,
오른쪽 아래 구석에만 {지역 상징, 예: 나무 몇 그루와 굽은 오솔길}을 조금 진하게.
색은 {대표 색, 예: 연두·초록} 계열 연한 톤. 사람·동물·글자·로고 넣지 않기.
```

- 템플릿이 50% 투명도로 깔기 때문에 원본은 참조처럼 조금 진해도 된다.
- 왼쪽 아래(기관 로고 자리)와 가운데(입력창 자리)에 진한 요소가 오면 다시 만든다.

## 작업 순서

1. **입력 확인**: 위 표에서 빠진 것만 묻는다.
2. **이미지**: 캐릭터를 준비하고 배경을 만든다. 배경은 사용자에게 보여 주고 확정받는다.
3. **config 작성**: [og/example/bandali.json](og/example/bandali.json)을 복사해 값을 채운다. 경로는 `docs/og` 기준이다.
4. **렌더**: `node docs/og/render.mjs <config.json> <저장 폴더>`. Playwright와 Chromium(또는 설치된 Chrome)이 필요하다. WebKit은 입력창 배경 흐림을 그리지 않아서 쓰지 않는다. 문구가 넘치면 저장하지 않고 어느 칸(badge, headline, question)인지 알려 준다. 그 문구를 줄여 다시 렌더한다. 뜻을 바꾸는 줄임은 사용자에게 묻는다.
5. **검수**: 세 장을 열어 확인한다.
   - 캐릭터 얼굴이 입력창·문구에 가리지 않는다.
   - 입력창이 캐릭터 몸 위에 있고 프레임 밖으로 나가지 않는다.
   - 입력창 뒤 캐릭터가 또렷하지 않고 뿌옇게 비친다(배경 흐림이 빠지면 선이 또렷하다).
   - 배경의 진한 부분이 글자 뒤에 오지 않는다.
   - 카카오(800×400)에서도 부제 2줄과 로고가 다 보인다.
6. **넘기기**: PNG 세 장과 config를 전달한다. 페이지 `<head>`에 넣을 태그도 함께 적는다.

```html
<meta property="og:image" content="{주소}/og-facebook-1200x630.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="{주소}/og-x-1200x675.png">
<!-- 파비콘은 아바타 프로필 이미지(캐릭터 이미지 문서의 「파비콘」) -->
<link rel="icon" type="image/png" sizes="32x32" href="{주소}/favicon-32.png">
<link rel="apple-touch-icon" href="{주소}/apple-touch-icon.png">
```

카카오 공유 이미지(800×400)는 카카오 SDK의 `imageUrl`에 넣는다.

## Figma에 반영할 때

Figma 원본을 갱신해야 하면, Figma 연결이 있는 AI가 OG 페이지의 세 프레임에서 아래만 바꾼다. 레이어 구조와 수치는 건드리지 않는다.

| 바꿀 것 | 레이어 |
|---|---|
| 배경 그림 | `image 3`(x는 `image 2`)의 이미지 채우기 |
| 캐릭터 | `image 4`의 이미지 채우기 |
| 뱃지·부제 | `Frame 3` 안 텍스트, `Frame 2147239250`(카카오는 `…251`) 안 텍스트 |
| 워드마크·로고 | `Wordmark`, `Group 5` |
| 질문 | `V6/Base/Conversation/Input` 인스턴스의 텍스트 |

숨김 레이어(`Rectangle 1`, `Rectangle 2`)와 프레임 밖의 `Group 1`(그림자 타원), 숨김 프레임 `2472E0505940EFEA04 1`은 쓰지 않는다.

## 금지

- 템플릿 수치를 프로젝트마다 바꾸지 않는다. 바꿀 필요가 있으면 사용자에게 먼저 묻는다.
- 문구를 넘치게 둔 채 글자 크기를 줄여 맞추지 않는다. 문구를 줄인다.
- 입력창의 배경 흐림을 빼거나, 그림자를 입력창 묶음 전체에 `filter`로 걸지 않는다. 묶음에 filter가 걸리면 흐림이 뒤를 보지 못해 빠진다.
- 기관 로고·워드마크를 AI가 다시 그리거나 비슷하게 만들지 않는다.


---

END OF GOODGANG AI GUIDE · 2fc4105deef3dfdf
