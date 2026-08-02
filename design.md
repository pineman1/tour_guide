# [Design System & UI/UX Guide] 폰 안의 스마트 투어 가이드

> **문서 버전:** v1.0  
> **작성 역할:** 프론트엔드 기술을 갖춘 UI/UX 디자인 전문가  
> **기반 문서:** [PRD (prd.md)](file:///c:/Users/ksgy1/OneDrive/바탕%20화면/tourguide/prd.md) 및 **사용자 손스케치 와이어프레임**

---

## 1. 디자인 컨셉 & UX 원칙

### 1.1. 디자인 컨셉: *K-Modern Phygital Experience*
* **한국적 세련됨 + 직관적 모빌리티 테크:** 과도하게 복잡한 정보 배치를 지양하고, 여행 중 이동 중에도 한 손으로 쉽게 조작 가능한 **One-Touch 친화적 UI**를 제공합니다.
* **디지털과 피지털의 조화:** 실물 NFC 키링의 따뜻한 감성(Analog)과 AR/AI 기반의 최첨단 가이드(Digital)를 잇는 깔끔하고 신뢰감 높은 스타일을 지향합니다.

### 1.2. 3대 핵심 UX 원칙
1. **One-Touch Accessibility (한 손 원터치 내비게이션):** 야외 이동 중에도 하단 탭과 드래그 가능한 바텀시트로 주요 기능을 즉시 전환.
2. **Context-Aware TMI (상황 맞춤형 오디오/텍스트):** GPS/AR 기반으로 현장에서 알아두면 좋은 재미있는 역사적 일화(TMI)와 현장 행동 유도("단청 모양을 확인해보세요", "~를 주문해보세요")를 자연스럽게 노출.
3. **High Contrast for Outdoors (야외 시인성 극대화):** 햇빛 아래 오프라인 환경에서도 지도 및 안내 문구가 명확히 보이도록 고대비 컬러와 명확한 폰트 스케일 적용.

---

## 2. 화면 레이아웃 및 컴포넌트 위치 명세 (손스케치 1:1 반영)

손스케치 구조를 프론트엔드 Grid 및 Flexbox 레이아웃 모델로 완전 구체화했습니다.

```
+-------------------------------------------------------+
|  [Header] 서비스명 및 현재 위치 정보 (GPS Status)       |
+-------------------------------------------------------+
|                                                       |
|               Map + 경로 확인 영역                    |
|             (실시간 GPS 및 지도 레이어)                 |
|                                                       |
+-------------------------------------------------------+
| ====== [ Draggable Handle Bar / 높이 조절 바 ] ====== |
+-----------------------------------+-------------------+
|                                   |  개인적인 이번     |
|             Time Line             |  여행 하고 싶은 것 |
|          (일정 타임라인 카드)       |   / 사고 싶은 것   |
|                                   |  (위시리스트 Grid)  |
+-----------------------------------+-------------------+
|  [지도, 일정]   |    [가이드]       |      [계정]       |
| (One-touch 탭) | (AR + AI LLM UI)  | (NFC/마이페이지)  |
+-------------------------------------------------------+
```

### 2.1. 상단: Resizable Map Container (`MapSection`)
* **위치:** 화면 상단 영역 (초기 높이 45vh ~ 50vh)
* **특징:**
  * 지도(Map) + 실시간 경로(Route)를 실시각화.
  * 하단 분리 바(Drag Handle Bar)를 통해 소비자가 지도 화면을 더 크게 보거나 하단 일정을 더 크게 볼 수 있도록 **높이 조절(Vertical Resizing)** 지원.

### 2.2. 중앙: Draggable Sheet Splitter (`ResizableSheet`)
* **위치:** Map 영역과 하단 콘텐츠 영역 사이
* **UI 디자인:** 둥근 형태의 `Capsule Drag Handle` (너비 40px, 높이 5px, Neutral-300 색상)
* **인터랙션:** 터치/마우스 드래그로 상하 높이 비율 조절 (Snap Point: 30%, 50%, 80%)

### 2.3. 하단 메인 2열 분할 컴포넌트 (`ContentSplitGrid`)
* **왼쪽 영역 - Time Line (타임라인):**
  * 시간대별 방문 장소, 이동 시간, 목적지 핀 정보 노출.
  * 원터치 클릭 시 지도 상의 해당 위치로 포커스 이동.
* **오른쪽 영역 - 개인 위시리스트 (Want/Buy List):**
  * "이번 여행에 하고 싶은 것 / 사고 싶은 것" 수집 카드.
  * 체크박스 및 장소 태그 탑재.

### 2.4. 최하단: One-Touch Bottom Navigation Bar (`BottomNavBar`) & 탭별 레이아웃 독립화
* **3개 핵심 탭 구성 및 뷰 레이아웃:**
  1. **`지도, 일정` 탭 (Map View 포함):** 상단 Resizable Map + 드래그 핸들 바 + 하단 2열 (Timeline & Wishlist) 레이아웃.
  2. **`가이드` 탭 (지도 제외, Full View):** 지도를 제거하고 헤더 하단 전체 영역을 AI LLM 챗 및 AR 카메라 스캐너 전용 뷰로 활용.
     * **상단 Mode Switcher:** `[ 💬 AI Tour LLM ]` vs `[ 📷 Indoor AR & Scanning ]` 서브 모드 전환.
     * **Mode A - AI Tour LLM:** 제미나이(Gemini) 스타일의 한국 문화/역사/교통 전문 AI 챗 UI (추천 칩, 음성 TMI 파형).
     * **Mode B - Indoor AR & Object:** 카메라 뷰 기반 3D 실내 길안내 화살표 및 유물/단청 스캐닝 타겟 링 UI.
  3. **`계정` 탭 (지도 제외, Full View):** 지도를 제거하고 헤더 하단 전체 영역을 NFC 키링 연동 상태, 프리미엄 패스, 개인 설정 뷰로 활용.

---

## 3. 컬러 시스템 (Color System)

한국의 전통과 현대적 스마트 기술이 어우러지는 파스텔 & 신뢰감 중심의 파티클 팔레트입니다.

```css
:root {
  /* Brand Primary: 신뢰감 있는 딥 뷰티 블루 */
  --color-primary-900: #0F172A;
  --color-primary-700: #1E3A8A;
  --color-primary-500: #2563EB; /* Main Accent */
  --color-primary-100: #DBEAFE;

  /* Secondary & Point: 한국의 단청 & 스마트 AI 경쾌한 앰버/코랄 */
  --color-accent-coral: #FF5A5F;  /* AR & 핫스팟 포인트 */
  --color-accent-amber: #F59E0B;  /* TMI & 미션 푸시 알림 */
  --color-accent-teal:  #10B981;  /* NFC 연결 및 성공 상태 */

  /* Neutral & Backgrounds */
  --color-bg-main:      #F8FAFC;  /* 전체 배경 */
  --color-bg-card:      #FFFFFF;  /* 카드 및 드래그시트 */
  --color-text-main:    #0F172A;  /* 주요 텍스트 */
  --color-text-sub:     #64748B;  /* 보조 텍스트 */
  --color-border:       #E2E8F0;  /* 구분선 및 핸들바 */

  /* Surface Shadow */
  --shadow-sheet: 0 -4px 20px rgba(0, 0, 0, 0.08);
  --shadow-card:  0 2px 8px rgba(15, 23, 42, 0.06);
}
```

### 컬러 적용 명세

| 요소 | 사용 컬러 변수 | 용도 및 가이드 |
| :--- | :--- | :--- |
| **Main Background** | `--color-bg-main` (`#F8FAFC`) | 눈이 피로하지 않은 오프화이트 톤 |
| **Top Map Route Line** | `--color-primary-500` (`#2563EB`) | 지도 위 이동 동선 가시성 확보 |
| **AR / TMI Alert Badge** | `--color-accent-amber` (`#F59E0B`) | "단청을 확인해보세요!", TMI 팝업 |
| **Bottom Navigation Active**| `--color-primary-500` | 원터치 활성 탭 하이라이트 |
| **Time Line Node** | `--color-primary-700` | 일정 순서 연결점 및 스템 라이너 |

---

## 4. 타이포그래피 (Typography System)

글로벌 여행객을 위한 다국어(영어, 한국어, 일어, 중어) 지원 폰트 스택입니다.

* **Primary Font:** `Inter`, `-apple-system`, `BlinkMacSystemFont`, `Pretendard`, sans-serif
* **Headings:**
  * **H1 (Page Title / Large Location):** `24px` / Bold (1.3 line-height)
  * **H2 (Card Section / Timeline Item):** `18px` / SemiBold (1.4 line-height)
  * **H3 (Subtitle / TMI Header):** `15px` / Medium (1.4 line-height)
* **Body & UI Text:**
  * **Body Main (Audio Text / LLM Chat):** `14px` / Regular (1.5 line-height)
  * **Caption / Timestamp:** `12px` / Regular / Color `--color-text-sub`
  * **Bottom Nav Label:** `11px` / Medium

---

## 5. 핵심 UI 컴포넌트 & 버튼 가이드

### 5.1. 높이 조절 분리 바 (Resizable Sheet Drag Handle)
```html
<!-- 프론트엔드 DOM 구조 예시 -->
<div class="sheet-handle-container">
  <div class="sheet-handle-bar"></div>
</div>
```
```css
.sheet-handle-container {
  width: 100%;
  padding: 10px 0;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: var(--color-bg-card);
  border-top-left-radius: 16px;
  border-top-right-radius: 16px;
  cursor: ns-resize; /* 상하 조절 커서 */
  touch-action: none;
}
.sheet-handle-bar {
  width: 40px;
  height: 5px;
  background-color: var(--color-border);
  border-radius: 999px;
}
```

### 5.2. 바텀 네비게이션 탭 (One-Touch Bottom Nav)
* **UX 상태 변화:**
  * **Default State:** 아이콘 + 텍스트 (`#64748B`, Opacity 0.7)
  * **Active State:** 아이콘 크기 약간 확대 (Scale 1.1) + 칼라 (`#2563EB`) + 상단 2px 지표 라인
  * **Touch Ripple Effect:** 터치 반응 시 원형 물결 애니메이션 제공

### 5.3. [가이드] 탭: AI LLM & Audio TMI 메시지 카드
* **디자인 형태:** 메신저 대화형 말풍선 + 오디오 파형(Waveform) 인디케이터
* **텍스트 가이드:** 이어폰으로 흘러나오는 오디오와 싱크가 맞는 텍스트 하이라이팅 지원

---

## 6. 애니메이션 & 마이크로 인터랙션 (Animations)

프론트엔드 성능(60fps)을 보장하는 GPU 가속 기반 CSS Keyframe 디자인입니다.

### 6.1. AI 음성 / AR 감지 Pulse 애니메이션
현장에서 TMI나 AR 요소가 감지되었을 때 나타나는 핑(Ping) 효과입니다.

```css
@keyframes ar-ping {
  0% {
    transform: scale(0.95);
    box-shadow: 0 0 0 0 rgba(245, 158, 11, 0.7);
  }
  70% {
    transform: scale(1.05);
    box-shadow: 0 0 0 12px rgba(245, 158, 11, 0);
  }
  100% {
    transform: scale(0.95);
    box-shadow: 0 0 0 0 rgba(245, 158, 11, 0);
  }
}

.tmi-pulse-badge {
  animation: ar-ping 2s infinite ease-in-out;
}
```

### 6.2. 바텀시트 드래그 & 스냅 인터랙션 (Sheet Drag Physics)
* **Transition:** `transform 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)`
* 드래그 해제 시 가장 가까운 Snap Point(30%, 50%, 80%)로 부드럽게 흡착.

---

## 7. 프론트엔드 컴포넌트 트리 (Component Hierarchy)

```
App
├── Header (GPS Status & City Switcher)
├── MapSection (Leaflet / Naver / Kakao Map AR Layer)
└── ResizableBottomSheet (Height Adjustable)
    ├── DragHandle
    ├── ViewContainer (Tab-based Dynamic Content)
    │   ├── [Tab 1] 지도/일정 View
    │   │   ├── TimelineColumn
    │   │   └── PersonalWishlistColumn
    │   ├── [Tab 2] 가이드 View (AR Camera Overlay + LLM Audio Chat)
    │   └── [Tab 3] 계정 View (NFC Tagging & Pass)
    └── BottomNavigationBar (Fixed 3-Tab One-Touch)
```
