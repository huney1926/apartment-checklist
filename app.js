const STORAGE_KEY = "apartmentInspectionApp.v1";
const STORAGE_BACKUP_KEY = "apartmentInspectionApp.v1.backup";
const APP_DATA_VERSION = 1;
const APP_VERSION = `v${APP_DATA_VERSION}`;
const SAVE_DELAY = 400;

const commonScoreGuide = {
  5: "매우 우수, 매수 경쟁력·거주 만족도·환금성에 확실히 긍정적",
  4: "우수, 장점이 명확하고 단점이 작음",
  3: "보통, 큰 장점도 큰 리스크도 없음",
  2: "미흡, 거주 불편 또는 가격 협상 사유",
  1: "매우 미흡, 명확한 리스크 또는 매수 보류 사유"
};

const customScoreGuides = {
  locationMarket: {
    "대단지 여부": {
      5: "3000세대 이상",
      4: "2000~2999세대",
      3: "1000~1999세대",
      2: "500~999세대",
      1: "499세대 미만"
    },
    "지하철역 도보 시간": {
      5: "도보 5분 이내 또는 350m 이내",
      4: "도보 6~10분",
      3: "도보 11~15분",
      2: "도보 16~20분",
      1: "도보 21분 초과 또는 경사·횡단보도 많음"
    },
    "버스정류장 접근성": {
      5: "도보 5분 이내 + 주요 노선 다수",
      4: "도보 7분 이내 + 주요 노선 있음",
      3: "도보 10분 이내",
      2: "도보 15분 내외 또는 배차 김",
      1: "도보 15분 초과 또는 노선 부족"
    },
    "학군": {
      5: "초등학교 도보 5~7분, 500m 이내, 큰 도로 횡단 적음",
      4: "도보 10분 이내, 800m 이내",
      3: "도보 15분 이내, 1km 내외",
      2: "도보 20분 이내 또는 큰 도로 횡단 많음",
      1: "1.5km 초과, 통학버스 필요, 안전 리스크 큼"
    },
    "생활 편의시설": {
      5: "도보 5분 내 주요 편의시설 대부분 있음",
      4: "도보 10분 내 주요 편의시설 충분",
      3: "기본 편의시설은 있으나 선택지 부족",
      2: "차량 이용 필요 시설 많음",
      1: "생활 편의시설 부족"
    },
    "호가 대비 실거래가 수준": {
      5: "최근 실거래가 하단 또는 급매 수준",
      4: "최근 실거래가 평균 이하",
      3: "최근 실거래가 평균 수준",
      2: "최근 실거래가 상단보다 높음",
      1: "최고가 갱신 수준 또는 호가 과도"
    }
  },
  complexQuality: {
    "주차 편의성": {
      5: "세대당 1.5대 이상, 야간 여유",
      4: "세대당 1.2~1.49대",
      3: "세대당 1.0~1.19대",
      2: "세대당 1.0대 미만 또는 야간 이중주차",
      1: "상시 주차난"
    },
    "관리비 수준": {
      5: "유사 단지 대비 낮고 항목 투명",
      4: "유사 단지 평균 이하",
      3: "유사 단지 평균 수준",
      2: "유사 단지보다 높음",
      1: "비정상적으로 높거나 항목 불명확"
    },
    "커뮤니티 시설": {
      5: "다양하고 관리 우수",
      4: "핵심 시설 충분",
      3: "기본 시설만 있음",
      2: "시설 부족 또는 노후",
      1: "거의 없음 또는 관리 불량"
    },
    "단지 청결도": {
      5: "지하주차장·엘리베이터·조경·분리수거장 모두 우수",
      4: "전반적으로 관리 양호",
      3: "보통",
      2: "일부 노후·방치 흔적",
      1: "악취·쓰레기·누수·조명 불량 등 명확한 문제"
    }
  },
  unitPosition: {
    "동 위치": {
      5: "역·정문·커뮤니티 접근 우수 + 소음 적음",
      4: "접근성 좋고 큰 단점 없음",
      3: "보통",
      2: "외곽동·경사·동선 불편",
      1: "소음·고립·불편 동선 명확"
    },
    "도로 소음": {
      5: "창문 열어도 조용함",
      4: "생활소음 수준, 창문 닫으면 거의 안 들림",
      3: "낮에는 들리지만 거주 가능",
      2: "창문 닫아도 소음 체감",
      1: "대로변·철도·버스정류장·상가 소음 강함"
    },
    "지하철 소음 / 진동": {
      5: "창문 열어도 조용함",
      4: "생활소음 수준, 창문 닫으면 거의 안 들림",
      3: "낮에는 들리지만 거주 가능",
      2: "창문 닫아도 소음 체감",
      1: "철도·진동 소음이 강함"
    },
    "향": {
      5: "남향 또는 남동향 + 앞동 간섭 적음",
      4: "남서향 또는 채광 좋은 동향",
      3: "동향·서향이나 큰 불편 없음",
      2: "채광 약함 또는 여름 서향 부담 큼",
      1: "북향 또는 일조 거의 없음"
    },
    "조망": {
      5: "영구 조망 또는 공원·산·하천 조망",
      4: "앞동 거리 넓고 개방감 있음",
      3: "보통",
      2: "앞동 간섭 있음",
      1: "맞창·사생활 침해·조망 거의 없음"
    },
    "층수 선호도": {
      5: "선호층, 조망·채광·소음 균형 우수",
      4: "중고층, 큰 단점 없음",
      3: "보통층",
      2: "저층 또는 최상층 단점 있음",
      1: "사생활·습기·소음 강한 저층"
    }
  },
  physicalLegal: {
    "방 곰팡이 / 결로": {
      5: "흔적 없음",
      4: "경미한 생활 흔적",
      3: "일부 의심, 원인 확인 필요",
      2: "곰팡이·결로 흔적 뚜렷",
      1: "벽지 들뜸·악취·반복 결로 가능성 큼"
    },
    "베란다 곰팡이 / 결로 / 배수": {
      5: "흔적 없음",
      4: "경미한 생활 흔적",
      3: "일부 의심, 원인 확인 필요",
      2: "곰팡이·결로 흔적 뚜렷",
      1: "반복 결로 가능성 큼"
    },
    "욕실 타일 / 줄눈 / 실리콘": {
      5: "타일·줄눈·실리콘·배수 모두 양호",
      4: "경미한 노후",
      3: "줄눈·실리콘 보수 필요",
      2: "타일 들뜸·배수 불량·냄새",
      1: "누수 의심·아래층 민원 가능성"
    },
    "창호·샷시·단열·방음·방충망": {
      5: "이중창, 단열·방음 우수, 방충망 상태 양호, 누수 없음",
      4: "상태 양호",
      3: "사용 가능하나 노후",
      2: "교체 고려",
      1: "결로·누수·방음 불량 또는 방충망 훼손, 교체 필요"
    },
    "등기부등본 확인": {
      5: "등기부 깨끗, 소유자 일치, 권리 문제 없음",
      4: "근저당 있으나 잔금 말소 명확",
      3: "추가 확인 필요",
      2: "권리관계 복잡, 임차인·점유 확인 필요",
      1: "압류·가압류·가처분 등 중대 리스크"
    }
  },
  priceFit: {
    "최근 6개월 실거래가 대비 적정성": {
      5: "최근 6개월 실거래 하단보다 낮음",
      4: "최근 6개월 평균보다 낮음",
      3: "최근 6개월 평균 수준",
      2: "최근 6개월 상단 수준",
      1: "신고가 수준 또는 실거래 대비 과도"
    },
    "전세가율": {
      5: "60~75%",
      4: "50~60% 또는 75~80%",
      3: "40~50%",
      2: "30~40% 또는 80% 이상",
      1: "30% 미만 또는 비정상적으로 높음"
    }
  }
};

const categoryDefinitions = [
  {
    key: "locationMarket",
    title: "입지·시장성",
    description: "Location & Market",
    items: [
      "대단지 여부", "지하철역 도보 시간", "버스정류장 접근성", "학군", "생활 편의시설", "직주근접",
      "주변 상권", "최근 실거래가 확인 여부", "호가 대비 실거래가 수준", "전세가율", "개발 호재", "거래량 / 환금성"
    ]
  },
  {
    key: "complexQuality",
    title: "단지·관리 품질",
    description: "Complex Quality",
    items: [
      "총 세대수", "준공연도", "브랜드 / 시공사", "주차 편의성", "커뮤니티 시설", "조경 / 놀이터",
      "보안 / CCTV", "관리비 수준", "장기수선충당금", "유지관리 이력", "층간소음 / 주차 민원", "단지 청결도"
    ]
  },
  {
    key: "unitPosition",
    title: "동·층·향·라인",
    description: "Unit Position",
    items: [
      "동 위치", "도로 소음", "지하철 소음 / 진동", "상가 인접 편의성", "커뮤니티 접근성", "층수 선호도",
      "향", "조망", "일조", "라인 위치", "A/B/C 타입", "판상형 / 타워형", "환기 / 맞통풍",
      "사생활 간섭", "비상계단 / 피난 동선"
    ]
  },
  {
    key: "physicalLegal",
    title: "세대 내부 상태·거래 리스크",
    description: "Physical & Legal Check",
    items: [
      "현관 상태", "거실 벽지 / 바닥 / 몰딩", "방 곰팡이 / 결로", "주방 싱크대 하부 누수", "욕실 타일 / 줄눈 / 실리콘",
      "욕실 배수 / 악취 / 수압", "베란다 곰팡이 / 결로 / 배수", "창호·샷시·단열·방음·방충망", "전기 / 콘센트 / 차단기",
      "난방 / 보일러 / 온수", "천장 누수 흔적", "담배 냄새 / 하수구 냄새", "예상 수리비(만원)",
      "등기부등본 확인", "소유자 일치 여부", "근저당 / 압류 / 가압류 / 가처분", "대출 말소 조건", "전입세대열람",
      "관리비 체납", "불법 확장 / 구조 변경", "하자 고지", "잔금 전 재확인", "계약 특약 필요사항"
    ]
  },
  {
    key: "priceFit",
    title: "가격 적정성",
    description: "Price Fit",
    items: [
      "최근 3개월 실거래가 대비 적정성", "최근 6개월 실거래가 대비 적정성", "같은 단지 동일 평형 비교", "주변 유사 단지 비교",
      "층/향/라인 프리미엄 반영 여부", "수리비 반영 후 실제 매입가", "급매 여부", "매도자 협상 가능성",
      "전세가율", "향후 매도 가능성"
    ]
  }
].map((category) => ({
  ...category,
  items: category.items.map((label) => ({
    label,
    scoreGuide: getScoreGuide(category.key, label)
  }))
}));

const riskKeywords = [
  "곰팡이", "누수", "결로", "악취", "소음", "근저당", "압류", "관리비 체납", "불법 확장", "수리비 높음", "방충망"
];

const state = {
  properties: [],
  currentPropertyId: null,
  currentView: "home",
  saveStatusMode: "idle",
  importMode: "merge",
  compareSort: "score",
  totalChecklistItems: 0,
  storageMode: "pending",
  storageReason: "",
  environment: "",
  memoryStore: "",
  activeMemoKeys: new Set()
};

const elements = {};
let saveTimer = null;
let toastTimer = null;

document.addEventListener("DOMContentLoaded", initApp);

function getScoreGuide(categoryKey, label) {
  return customScoreGuides[categoryKey]?.[label] || commonScoreGuide;
}

function getMemoHint(label) {
  if (label === "창호·샷시·단열·방음·방충망") {
    return "예: 안방 창틀 결로 있음, 방충망 찢김 2곳, 닫힘은 양호";
  }
  return "현장에서 확인한 핵심만 짧게 기록";
}

function initApp() {
  captureElements();
  state.environment = detectEnvironment();
  state.totalChecklistItems = getTotalChecklistItems();
  state.storageMode = detectStorageMode();
  renderEnvironmentBanner();
  renderStorageBanner();
  renderCategoryAccordion();
  bindEvents();
  loadState();
  renderAll();
  registerServiceWorker();
  updateSaveStatus("idle");
}

function captureElements() {
  elements.homeView = document.getElementById("homeView");
  elements.formView = document.getElementById("formView");
  elements.compareView = document.getElementById("compareView");
  elements.propertyList = document.getElementById("propertyList");
  elements.propertyForm = document.getElementById("propertyForm");
  elements.categoryContainer = document.getElementById("categoryContainer");
  elements.compareTableBody = document.getElementById("compareTableBody");
  elements.compareSummaryCards = document.getElementById("compareSummaryCards");
  elements.saveStatus = document.getElementById("saveStatus");
  elements.headerSaveBadge = document.getElementById("headerSaveBadge");
  elements.stickyScore = document.getElementById("stickyScore");
  elements.stickyDecision = document.getElementById("stickyDecision");
  elements.environmentWarning = document.getElementById("environmentWarning");
  elements.storageWarning = document.getElementById("storageWarning");
  elements.toastStack = document.getElementById("toastStack");
  elements.photoInput = document.getElementById("photoInput");
  elements.photoPreview = document.getElementById("photoPreview");
  elements.calcJeonseRate = document.getElementById("calcJeonseRate");
  elements.calcPricePerPyeong = document.getElementById("calcPricePerPyeong");
  elements.calcTotalCost = document.getElementById("calcTotalCost");
  elements.calcRiskCount = document.getElementById("calcRiskCount");
  elements.formProgressText = document.getElementById("formProgressText");
  elements.formProgressPercent = document.getElementById("formProgressPercent");
  elements.formProgressBar = document.getElementById("formProgressBar");
  elements.categoryProgressChips = document.getElementById("categoryProgressChips");
  elements.riskSummaryList = document.getElementById("riskSummaryList");
  elements.riskVisibilityBadge = document.getElementById("riskVisibilityBadge");
  elements.homeMetrics = document.getElementById("homeMetrics");
  elements.importJsonInput = document.getElementById("importJsonInput");
  elements.mergeImportBtn = document.getElementById("mergeImportBtn");
  elements.replaceImportBtn = document.getElementById("replaceImportBtn");
  elements.cardTemplate = document.getElementById("propertyCardTemplate");
}

function bindEvents() {
  document.getElementById("addPropertyBtn").addEventListener("click", handleAddProperty);
  document.getElementById("openCompareBtn").addEventListener("click", () => switchView("compare"));
  document.getElementById("backToHomeBtn").addEventListener("click", () => switchView("home"));
  document.getElementById("compareBackBtn").addEventListener("click", () => switchView("home"));
  document.getElementById("stickyBackBtn").addEventListener("click", () => switchView("home"));
  document.getElementById("duplicatePropertyBtn").addEventListener("click", duplicateCurrentProperty);
  document.getElementById("savePropertyBtn").addEventListener("click", () => persistState(true));
  document.getElementById("exportJsonBtn").addEventListener("click", exportJson);
  document.getElementById("exportCsvBtn").addEventListener("click", exportCsv);
  document.getElementById("sortScoreBtn").addEventListener("click", () => setCompareSort("score"));
  document.getElementById("sortRiskBtn").addEventListener("click", () => setCompareSort("risk"));
  elements.importJsonInput.addEventListener("change", handleImportFile);
  elements.mergeImportBtn.addEventListener("click", () => setImportMode("merge"));
  elements.replaceImportBtn.addEventListener("click", () => setImportMode("replace"));
  elements.photoInput.addEventListener("change", renderPhotoPreview);
  elements.propertyForm.addEventListener("input", handleFormInput);
  elements.propertyForm.addEventListener("change", handleFormInput);
  elements.categoryContainer.addEventListener("click", handleCategoryClick);
  window.addEventListener("pagehide", flushPendingSave);
  document.addEventListener("visibilitychange", handleVisibilityChange);
}

function detectEnvironment() {
  const protocol = window.location.protocol || "";
  if (protocol === "content:") {
    return "content";
  }
  if (protocol === "file:") {
    return "file";
  }
  if (protocol === "http:" && /localhost|127\.0\.0\.1/.test(window.location.hostname || "")) {
    return "localhost";
  }
  if (protocol === "http:") {
    return "http";
  }
  if (protocol === "https:") {
    return "https";
  }
  return protocol.replace(":", "") || "unknown";
}

function renderEnvironmentBanner() {
  const limited = state.environment === "content" || state.environment === "file";
  if (!limited) {
    elements.environmentWarning.classList.add("hidden");
    return;
  }

  elements.environmentWarning.textContent = "현재 파일 직접 열기 방식으로 실행 중입니다. 자동 저장, PWA 설치, 오프라인 캐시가 제한될 수 있습니다. 안정적으로 사용하려면 localhost 또는 https 환경에서 실행하세요.";
  elements.environmentWarning.classList.remove("hidden");
}

function detectStorageMode() {
  try {
    const testKey = "__inspection_storage_test__";
    window.localStorage.setItem(testKey, "ok");
    window.localStorage.removeItem(testKey);
    return "local";
  } catch (error) {
    state.storageReason = error?.message || "localStorage 사용 불가";
    return "memory";
  }
}

function renderStorageBanner() {
  if (state.storageMode === "local") {
    elements.storageWarning.classList.add("hidden");
    return;
  }

  elements.storageWarning.textContent = "브라우저 저장소를 사용할 수 없어 임시 저장 모드로 실행됩니다. 새로고침하거나 앱을 닫으면 데이터가 사라질 수 있습니다.";
  elements.storageWarning.classList.remove("hidden");
}

function createEmptyProperty() {
  const property = {
    id: createId(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    basic: {
      apartmentName: "",
      address: "",
      building: "",
      unit: "",
      visitDate: "",
      realtorName: "",
      realtorPhone: "",
      salePrice: "",
      jeonsePrice: "",
      maintenanceFee: "",
      areaPyeong: "",
      floor: "",
      totalFloors: "",
      direction: "",
      type: "",
      memo: ""
    },
    categories: {},
    risks: [],
    overallMemo: ""
  };

  categoryDefinitions.forEach((category) => {
    const items = {};
    category.items.forEach((_, index) => {
      items[`item${index + 1}`] = { checked: false, score: "", memo: "" };
    });
    property.categories[category.key] = { score: 0, override: "", items, memo: "" };
  });

  return property;
}

function createId() {
  return `property-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function renderCategoryAccordion() {
  const fragment = document.createDocumentFragment();

  categoryDefinitions.forEach((category) => {
    const accordion = document.createElement("section");
    accordion.className = "accordion";
    accordion.dataset.category = category.key;

    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "accordion-toggle";
    toggle.dataset.action = "toggle-accordion";
    toggle.dataset.category = category.key;
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-controls", `${category.key}-content`);
    toggle.innerHTML = `
      <div>
        <strong>${category.title}</strong>
        <span class="muted">${category.description}</span>
      </div>
      <div class="accordion-meta">
        <span id="${category.key}-progress" class="badge badge-good">0 / ${category.items.length}</span>
        <span id="${category.key}-summary" class="badge badge-good">평균 0.0점</span>
      </div>
    `;

    const content = document.createElement("div");
    content.className = "accordion-content";
    content.id = `${category.key}-content`;
    content.hidden = true;

    const top = document.createElement("div");
    top.className = "category-top";
    top.innerHTML = `
      <label class="field">
        <span>카테고리 메모</span>
        <textarea name="categories.${category.key}.memo" rows="2"></textarea>
      </label>
      <label class="field">
        <span>자동 점수</span>
        <input data-role="category-score" data-category="${category.key}" type="text" disabled>
      </label>
      <label class="field">
        <span>직접 점수</span>
        <input name="categories.${category.key}.override" type="number" min="1" max="5" step="0.1">
      </label>
    `;
    content.appendChild(top);

    category.items.forEach((itemDef, itemIndex) => {
      const itemKey = `item${itemIndex + 1}`;
      const item = document.createElement("div");
      item.className = "check-item";
      item.innerHTML = `
        <div class="item-main">
          <input id="${category.key}-${itemKey}-checked" name="categories.${category.key}.items.${itemKey}.checked" type="checkbox">
          <label for="${category.key}-${itemKey}-checked">${itemDef.label}</label>
        </div>
        <div class="item-utility-row">
          <button class="chip chip-guide" type="button" data-action="toggle-guide" data-key="${category.key}.${itemKey}">기준 보기</button>
        </div>
        <div class="score-group" role="radiogroup" aria-label="${itemDef.label} 점수">
          ${[1, 2, 3, 4, 5].map((score) => `
            <label>
              <input name="categories.${category.key}.items.${itemKey}.score" type="radio" value="${score}">
              <span class="score-pill">${score}점</span>
            </label>
          `).join("")}
        </div>
        <div class="score-guide-preview muted" data-score-preview="${category.key}.${itemKey}">${formatGuidePreview(itemDef.scoreGuide)}</div>
        <div class="score-guide-card hidden" data-guide-key="${category.key}.${itemKey}">
          ${renderGuideCard(itemDef.scoreGuide)}
        </div>
        <div class="memo-toggle-row">
          <span class="muted">짧은 메모</span>
          <button class="chip" type="button" data-action="toggle-memo" data-key="${category.key}.${itemKey}">메모</button>
        </div>
        <label class="field memo-field hidden" data-memo-key="${category.key}.${itemKey}">
          <span>메모</span>
          <textarea name="categories.${category.key}.items.${itemKey}.memo" rows="2" placeholder="${getMemoHint(itemDef.label)}"></textarea>
        </label>
      `;
      content.appendChild(item);
    });

    accordion.append(toggle, content);
    fragment.appendChild(accordion);
  });

  elements.categoryContainer.appendChild(fragment);
}

function loadState() {
  try {
    const payload = readStoredPayload();
    state.properties = payload.properties.map(normalizeProperty);
  } catch (error) {
    console.error("저장 데이터 로드 실패", error);
    state.properties = [];
    updateSaveStatus("error");
    showToast("저장 데이터를 불러오지 못했습니다. 빈 목록으로 시작합니다.", "error");
  }
}

function readStoredPayload() {
  if (state.storageMode === "memory") {
    if (!state.memoryStore) {
      return { version: APP_DATA_VERSION, properties: [] };
    }
    return normalizeStoredPayload(JSON.parse(state.memoryStore));
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { version: APP_DATA_VERSION, properties: [] };
    }
    return normalizeStoredPayload(JSON.parse(raw));
  } catch (error) {
    try {
      const backupRaw = window.localStorage.getItem(STORAGE_BACKUP_KEY);
      if (backupRaw) {
        showToast("기본 저장 데이터를 읽지 못해 백업본을 불러왔습니다.", "warning");
        return normalizeStoredPayload(JSON.parse(backupRaw));
      }
    } catch (backupError) {
      console.error("백업 저장 데이터도 읽지 못했습니다.", backupError);
    }
    throw error;
  }
}

function normalizeStoredPayload(parsed) {
  if (Array.isArray(parsed)) {
    return { version: APP_DATA_VERSION, properties: parsed };
  }

  return {
    version: parsed?.version || APP_DATA_VERSION,
    properties: Array.isArray(parsed?.properties) ? parsed.properties : []
  };
}

function normalizeProperty(property) {
  const base = createEmptyProperty();
  const merged = {
    ...base,
    ...property,
    basic: { ...base.basic, ...(property.basic || {}) },
    categories: {}
  };

  categoryDefinitions.forEach((category) => {
    const incoming = property.categories?.[category.key] || {};
    const categoryBase = base.categories[category.key];
    const items = {};
    Object.keys(categoryBase.items).forEach((itemKey) => {
      items[itemKey] = { ...categoryBase.items[itemKey], ...(incoming.items?.[itemKey] || {}) };
    });
    merged.categories[category.key] = { ...categoryBase, ...incoming, items };
  });

  return computeProperty(merged);
}

function switchView(view) {
  state.currentView = view;
  elements.homeView.classList.toggle("active", view === "home");
  elements.formView.classList.toggle("active", view === "form");
  elements.compareView.classList.toggle("active", view === "compare");

  if (view === "form") {
    fillForm();
  } else if (view === "compare") {
    renderCompareTable();
  } else {
    renderPropertyList();
  }
}

function renderAll() {
  renderHomeMetrics();
  renderPropertyList();
  renderCompareTable();

  if (!state.currentPropertyId && state.properties.length > 0) {
    state.currentPropertyId = state.properties[0].id;
  }

  if (state.currentView === "form" && state.currentPropertyId) {
    fillForm();
  }
}

function renderHomeMetrics() {
  const count = state.properties.length;
  const average = count ? roundToOne(state.properties.reduce((sum, property) => sum + computeProperty(property).totalScore, 0) / count) : 0;
  const risky = state.properties.filter((property) => computeProperty(property).risks.length > 0).length;

  elements.homeMetrics.innerHTML = [
    ["전체 매물 수", `${count}건`],
    ["평균 점수", count ? `${average.toFixed(1)} / 25` : "-"],
    ["리스크 있는 매물", `${risky}건`]
  ].map(([label, value]) => `<div class="metric-card"><span>${label}</span><strong>${value}</strong></div>`).join("");
}

function renderPropertyList() {
  elements.propertyList.innerHTML = "";

  if (state.properties.length === 0) {
    elements.propertyList.innerHTML = `
      <div class="empty-state">
        <h3>아직 저장된 매물이 없습니다.</h3>
        <p class="muted">새 매물 추가를 눌러 첫 임장 기록을 시작하세요.</p>
      </div>
    `;
    return;
  }

  const sorted = [...state.properties].sort((a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt));
  sorted.forEach((property) => {
    const derived = computeProperty(property);
    const node = elements.cardTemplate.content.firstElementChild.cloneNode(true);
    node.querySelector(".card-title").textContent = derived.basic.apartmentName || "이름 없는 매물";
    node.querySelector(".card-subtitle").textContent = `${derived.basic.building || "-"}동 ${derived.basic.unit || "-"}호 · ${formatDate(derived.basic.visitDate)}`;

    const decision = node.querySelector(".decision-badge");
    decision.textContent = derived.decision.label;
    decision.className = `decision-badge ${derived.decision.className}`;

    node.querySelector(".card-meta").innerHTML = [
      ["매매가", formatManwonValue(derived.basic.salePrice)],
      ["관리비", formatMonthlyFee(derived.basic.maintenanceFee)],
      ["평형", formatArea(derived.basic.areaPyeong)],
      ["전세가율", formatPercent(derived.jeonseRate)],
      ["평당가", formatPricePerPyeong(derived.pricePerPyeong)],
      ["총점", `${derived.totalScore.toFixed(1)} / 25`]
    ].map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join("");

    const risks = node.querySelector(".risk-badges");
    if (derived.risks.length === 0) {
      risks.innerHTML = `<span class="badge badge-good">핵심 리스크 없음</span>`;
    } else {
      risks.innerHTML = `<span class="badge badge-risk">리스크 ${derived.risks.length}건</span>`;
      derived.risks.slice(0, 3).forEach((risk) => {
        const badge = document.createElement("span");
        badge.className = "badge badge-risk";
        badge.textContent = risk;
        risks.appendChild(badge);
      });
    }

    node.querySelector(".edit-btn").addEventListener("click", () => {
      state.currentPropertyId = property.id;
      switchView("form");
    });
    node.querySelector(".delete-btn").addEventListener("click", () => deleteProperty(property.id));
    elements.propertyList.appendChild(node);
  });
}

function handleAddProperty() {
  const property = computeProperty(createEmptyProperty());
  state.properties.unshift(property);
  state.currentPropertyId = property.id;
  switchView("form");
  fillForm();
  scheduleSave();
}

function fillForm() {
  const property = getCurrentProperty();
  if (!property) {
    switchView("home");
    return;
  }

  const derived = computeProperty(property);
  const formData = new FormData();
  setInputsFromObject(derived, formData);

  Array.from(elements.propertyForm.elements).forEach((element) => {
    if (!element.name) {
      return;
    }
    const value = formData.getAll(element.name);
    if (element.type === "radio") {
      element.checked = value.includes(element.value);
      return;
    }
    if (element.type === "checkbox") {
      element.checked = value[0] === "true";
      return;
    }
    element.value = value[0] ?? "";
  });

  updateSummaryUI(derived);
  syncMemoVisibilityFromData(derived);
  closeAllAccordions();
}

function setInputsFromObject(object, formData, prefix = "") {
  Object.entries(object).forEach(([key, value]) => {
    const path = prefix ? `${prefix}.${key}` : key;
    if (value && typeof value === "object" && !Array.isArray(value)) {
      setInputsFromObject(value, formData, path);
      return;
    }
    if (typeof value === "boolean") {
      formData.append(path, String(value));
      return;
    }
    if (!Array.isArray(value)) {
      formData.append(path, value ?? "");
    }
  });
}

function handleFormInput(event) {
  const property = getCurrentProperty();
  if (!property || !event.target.name) {
    return;
  }

  const raw = event.target.type === "checkbox" ? event.target.checked : event.target.value;
  setNestedValue(property, event.target.name, raw);
  property.updatedAt = new Date().toISOString();
  computeProperty(property);
  updateSummaryUI(property);
  scheduleSave();
}

function handleCategoryClick(event) {
  const accordionButton = event.target.closest("[data-action='toggle-accordion']");
  if (accordionButton) {
    toggleAccordion(accordionButton.dataset.category);
    return;
  }

  const guideButton = event.target.closest("[data-action='toggle-guide']");
  if (guideButton) {
    toggleGuideCard(guideButton.dataset.key);
    return;
  }

  const memoButton = event.target.closest("[data-action='toggle-memo']");
  if (memoButton) {
    toggleMemoField(memoButton.dataset.key);
    return;
  }
}

function toggleAccordion(categoryKey) {
  document.querySelectorAll(".accordion").forEach((accordion) => {
    const key = accordion.dataset.category;
    const button = accordion.querySelector(".accordion-toggle");
    const content = accordion.querySelector(".accordion-content");
    const shouldOpen = key === categoryKey && button.getAttribute("aria-expanded") !== "true";
    button.setAttribute("aria-expanded", shouldOpen ? "true" : "false");
    content.hidden = !shouldOpen;
  });
}

function closeAllAccordions() {
  document.querySelectorAll(".accordion .accordion-toggle").forEach((button) => {
    button.setAttribute("aria-expanded", "false");
  });
  document.querySelectorAll(".accordion .accordion-content").forEach((content) => {
    content.hidden = true;
  });
}

function toggleMemoField(key) {
  const field = document.querySelector(`[data-memo-key='${key}']`);
  if (!field) {
    return;
  }
  field.classList.toggle("hidden");
  if (field.classList.contains("hidden")) {
    state.activeMemoKeys.delete(key);
  } else {
    state.activeMemoKeys.add(key);
  }
}

function toggleGuideCard(key) {
  const card = document.querySelector(`[data-guide-key='${key}']`);
  if (!card) {
    return;
  }
  card.classList.toggle("hidden");
}

function syncMemoVisibilityFromData(property) {
  state.activeMemoKeys.clear();
  document.querySelectorAll(".memo-field").forEach((field) => field.classList.add("hidden"));

  categoryDefinitions.forEach((category) => {
    Object.entries(property.categories[category.key].items).forEach(([itemKey, item]) => {
      const memoText = String(item.memo || "").trim();
      if (memoText) {
        const key = `${category.key}.${itemKey}`;
        state.activeMemoKeys.add(key);
        const field = document.querySelector(`[data-memo-key='${key}']`);
        if (field) {
          field.classList.remove("hidden");
        }
      }
    });
  });
}

function setNestedValue(target, path, rawValue) {
  const parts = path.split(".");
  let cursor = target;
  parts.forEach((part, index) => {
    if (index === parts.length - 1) {
      cursor[part] = coerceValue(part, rawValue);
    } else {
      cursor = cursor[part];
    }
  });
}

function coerceValue(key, value) {
  if (typeof value === "boolean") {
    return value;
  }
  if (["salePrice", "jeonsePrice", "maintenanceFee", "areaPyeong", "score", "override"].includes(key)) {
    if (value === "") {
      return "";
    }
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : "";
  }
  return value;
}

function computeProperty(property) {
  let totalScore = 0;
  let interiorCost = 0;
  const categoryBreakdown = {};

  categoryDefinitions.forEach((category) => {
    const entries = Object.values(property.categories[category.key].items);
    const scores = entries.map((item) => Number(item.score)).filter(isValidScore);
    const answered = entries.filter((item) => item.checked || isValidScore(Number(item.score)) || String(item.memo || "").trim()).length;
    const average = scores.length ? scores.reduce((sum, score) => sum + score, 0) / scores.length : 0;
    const override = property.categories[category.key].override === "" ? null : Number(property.categories[category.key].override);
    const final = override && override >= 1 ? Math.min(5, override) : average;
    property.categories[category.key].score = roundToOne(final);
    totalScore += property.categories[category.key].score;
    categoryBreakdown[category.key] = {
      average: roundToOne(average),
      final: property.categories[category.key].score,
      answered,
      total: category.items.length
    };

    category.items.forEach((itemDef, index) => {
      if (itemDef.label === "예상 수리비(만원)") {
        const cost = parseCurrencyText(property.categories[category.key].items[`item${index + 1}`].memo);
        if (cost > 0) {
          interiorCost = cost;
        }
      }
    });
  });

  property.totalScore = roundToOne(totalScore);
  property.decision = getDecision(property.totalScore);
  property.jeonseRate = computePercent(property.basic.jeonsePrice, property.basic.salePrice);
  property.pricePerPyeong = computeUnitPrice(property.basic.salePrice, property.basic.areaPyeong);
  property.estimatedInteriorCost = interiorCost;
  property.estimatedTotalCost = sumNumbers(property.basic.salePrice, interiorCost);
  property.risks = extractRisks(property);
  property.categoryBreakdown = categoryBreakdown;
  property.progress = computeProgress(categoryBreakdown);
  return property;
}

function computeProgress(categoryBreakdown) {
  const answered = Object.values(categoryBreakdown).reduce((sum, info) => sum + info.answered, 0);
  return {
    answered,
    total: state.totalChecklistItems,
    percent: state.totalChecklistItems ? Math.round((answered / state.totalChecklistItems) * 100) : 0
  };
}

function extractRisks(property) {
  const found = new Set();
  const texts = [property.overallMemo, property.basic.memo];

  categoryDefinitions.forEach((category) => {
    texts.push(property.categories[category.key].memo);
    Object.entries(property.categories[category.key].items).forEach(([itemKey, item]) => {
      texts.push(item.memo);
      const label = category.items[Number(itemKey.replace("item", "")) - 1].label;
      if ((item.checked === false || Number(item.score) <= 2) && isRiskyLabel(label)) {
        found.add(label);
      }
    });
  });

  const joined = texts.join(" ").toLowerCase();
  riskKeywords.forEach((keyword) => {
    if (joined.includes(keyword.toLowerCase())) {
      found.add(keyword);
    }
  });

  return Array.from(found);
}

function isRiskyLabel(label) {
  return ["곰팡이", "누수", "결로", "악취", "소음", "근저당", "압류", "관리비 체납", "불법 확장", "방충망"].some((keyword) => label.includes(keyword));
}

function updateSummaryUI(property) {
  const derived = computeProperty(property);
  elements.calcJeonseRate.textContent = formatPercent(derived.jeonseRate);
  elements.calcPricePerPyeong.textContent = formatPricePerPyeong(derived.pricePerPyeong);
  elements.calcTotalCost.textContent = formatManwonValue(derived.estimatedTotalCost);
  elements.calcRiskCount.textContent = `${derived.risks.length}건`;
  elements.stickyDecision.textContent = derived.decision.label;
  elements.stickyDecision.className = `decision-badge ${derived.decision.className}`;
  elements.stickyScore.textContent = `총점 ${derived.totalScore.toFixed(1)} / 25`;
  elements.formProgressText.textContent = `${derived.progress.answered} / ${derived.progress.total} 항목 입력`;
  elements.formProgressPercent.textContent = `${derived.progress.percent}%`;
  elements.formProgressBar.style.width = `${derived.progress.percent}%`;

  renderCategoryProgressChips(derived);
  renderRiskSummary(derived);
  renderSelectedScoreGuides(derived);

  categoryDefinitions.forEach((category) => {
    const summary = document.getElementById(`${category.key}-summary`);
    const progress = document.getElementById(`${category.key}-progress`);
    const scoreInput = document.querySelector(`[data-role='category-score'][data-category='${category.key}']`);
    if (summary) {
      summary.textContent = `평균 ${derived.categoryBreakdown[category.key].final.toFixed(1)}점`;
    }
    if (progress) {
      progress.textContent = `${derived.categoryBreakdown[category.key].answered} / ${derived.categoryBreakdown[category.key].total}`;
    }
    if (scoreInput) {
      scoreInput.value = derived.categoryBreakdown[category.key].average.toFixed(1);
    }
  });
}

function renderSelectedScoreGuides(property) {
  categoryDefinitions.forEach((category) => {
    category.items.forEach((itemDef, index) => {
      const itemKey = `item${index + 1}`;
      const score = Number(property.categories[category.key].items[itemKey].score) || 0;
      const preview = document.querySelector(`[data-score-preview='${category.key}.${itemKey}']`);
      if (!preview) {
        return;
      }
      preview.textContent = score
        ? `${score}점 기준: ${itemDef.scoreGuide[score]}`
        : `기본 원칙: ${itemDef.scoreGuide[3]}`;
    });
  });
}

function renderCategoryProgressChips(property) {
  elements.categoryProgressChips.innerHTML = categoryDefinitions.map((category) => {
    const breakdown = property.categoryBreakdown[category.key];
    return `<div class="progress-chip"><strong>${category.title}</strong><span class="muted">${breakdown.answered} / ${breakdown.total} 입력 · ${breakdown.final.toFixed(1)}점</span></div>`;
  }).join("");
}

function renderRiskSummary(property) {
  elements.riskSummaryList.innerHTML = "";
  const level = property.risks.length === 0 ? "리스크 낮음" : property.risks.length <= 3 ? "리스크 점검 필요" : "리스크 높음";
  elements.riskVisibilityBadge.textContent = level;
  elements.riskVisibilityBadge.className = `badge ${property.risks.length === 0 ? "badge-good" : "badge-risk"}`;

  if (property.risks.length === 0) {
    const empty = document.createElement("span");
    empty.className = "badge badge-good";
    empty.textContent = "자동 감지된 핵심 리스크 없음";
    elements.riskSummaryList.appendChild(empty);
    return;
  }

  property.risks.forEach((risk) => {
    const badge = document.createElement("span");
    badge.className = "badge badge-risk";
    badge.textContent = risk;
    elements.riskSummaryList.appendChild(badge);
  });
}

function scheduleSave() {
  updateSaveStatus("saving");
  window.clearTimeout(saveTimer);
  saveTimer = window.setTimeout(() => persistState(false), SAVE_DELAY);
}

function persistState(showToastOnSuccess) {
  try {
    const serialized = JSON.stringify({
      version: APP_DATA_VERSION,
      savedAt: new Date().toISOString(),
      properties: state.properties.map((property) => computeProperty(property))
    });

    if (state.storageMode === "local") {
      try {
        window.localStorage.setItem(STORAGE_KEY, serialized);
        window.localStorage.setItem(STORAGE_BACKUP_KEY, serialized);
      } catch (error) {
        state.storageMode = "memory";
        state.storageReason = error?.message || "localStorage 저장 실패";
        state.memoryStore = serialized;
        renderStorageBanner();
        showToast("브라우저 저장소에 저장하지 못해 임시 저장 모드로 전환했습니다.", "warning");
      }
    } else {
      state.memoryStore = serialized;
    }

    renderHomeMetrics();
    renderPropertyList();
    renderCompareTable();
    updateSaveStatus("saved");
    if (showToastOnSuccess) {
      showToast("현재 데이터가 저장되었습니다.");
    }
  } catch (error) {
    console.error("저장 실패", error);
    updateSaveStatus("error");
    showToast("저장 중 오류가 발생했습니다.", "error");
  }
}

function updateSaveStatus(mode) {
  state.saveStatusMode = mode;
  let text = "자동 저장 대기 중";
  if (mode === "saving") {
    text = "자동 저장 저장 중";
  } else if (mode === "saved") {
    text = state.storageMode === "local" ? "자동 저장 저장됨" : "임시 저장 모드";
  } else if (mode === "error") {
    text = "저장 오류";
  } else if (state.storageMode !== "local") {
    text = "임시 저장 모드";
  }

  elements.saveStatus.textContent = text;
  elements.headerSaveBadge.textContent = text;
}

function flushPendingSave() {
  if (saveTimer) {
    window.clearTimeout(saveTimer);
    saveTimer = null;
    persistState(false);
  }
}

function handleVisibilityChange() {
  if (document.visibilityState === "hidden") {
    flushPendingSave();
  }
}

function getCurrentProperty() {
  return state.properties.find((property) => property.id === state.currentPropertyId) || null;
}

function deleteProperty(propertyId) {
  const property = state.properties.find((entry) => entry.id === propertyId);
  if (!property) {
    return;
  }
  if (!window.confirm(`${property.basic.apartmentName || "이 매물"}을(를) 삭제할까요?`)) {
    return;
  }

  state.properties = state.properties.filter((entry) => entry.id !== propertyId);
  if (state.currentPropertyId === propertyId) {
    state.currentPropertyId = state.properties[0]?.id || null;
  }
  persistState(false);
  renderAll();
}

function duplicateCurrentProperty() {
  const current = getCurrentProperty();
  if (!current) {
    return;
  }
  const duplicated = normalizeProperty(JSON.parse(JSON.stringify(current)));
  duplicated.id = createId();
  duplicated.createdAt = new Date().toISOString();
  duplicated.updatedAt = duplicated.createdAt;
  state.properties.unshift(duplicated);
  state.currentPropertyId = duplicated.id;
  fillForm();
  scheduleSave();
}

function exportJson() {
  const payload = {
    exportedAt: new Date().toISOString(),
    version: APP_DATA_VERSION,
    properties: state.properties.map((property) => computeProperty(property))
  };
  downloadFile("apartment-inspections.json", JSON.stringify(payload, null, 2), "application/json");
  showToast("JSON 파일을 내보냈습니다.");
}

function exportCsv() {
  const headers = [
    "아파트명", "주소", "동", "호수", "방문일",
    "매매가(만원)", "매매가표시",
    "전세가(만원)", "전세가표시",
    "관리비(만원/월)", "관리비표시",
    "전세가율", "평형",
    "평당가(만원/평)", "평당가표시",
    "예상 수리비(만원)", "예상 수리비표시",
    "예상 총투입비(만원)", "예상 총투입비표시",
    "총점", "판단", "핵심 리스크", "전체 메모"
  ];
  const rows = state.properties.map((property) => {
    const derived = computeProperty(property);
    return [
      derived.basic.apartmentName,
      derived.basic.address,
      derived.basic.building,
      derived.basic.unit,
      derived.basic.visitDate,
      formatNumber(derived.basic.salePrice),
      formatManwonValue(derived.basic.salePrice),
      formatNumber(derived.basic.jeonsePrice),
      formatManwonValue(derived.basic.jeonsePrice),
      formatNumber(derived.basic.maintenanceFee),
      formatMonthlyFee(derived.basic.maintenanceFee),
      derived.jeonseRate,
      derived.basic.areaPyeong,
      derived.pricePerPyeong,
      formatPricePerPyeong(derived.pricePerPyeong),
      formatNumber(derived.estimatedInteriorCost),
      formatManwonValue(derived.estimatedInteriorCost),
      formatNumber(derived.estimatedTotalCost),
      formatManwonValue(derived.estimatedTotalCost),
      derived.totalScore,
      derived.decision.label,
      derived.risks.join("|"),
      derived.overallMemo
    ];
  });
  const csv = [headers, ...rows].map((row) => row.map(csvEscape).join(",")).join("\n");
  downloadFile("apartment-inspections.csv", "\ufeff" + csv, "text/csv;charset=utf-8");
  showToast("CSV 파일을 내보냈습니다.");
}

function handleImportFile(event) {
  const file = event.target.files[0];
  if (!file) {
    return;
  }

  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result));
      const incoming = Array.isArray(parsed) ? parsed : parsed.properties;
      if (!Array.isArray(incoming)) {
        throw new Error("유효한 JSON 형식이 아닙니다.");
      }

      const normalized = incoming.map(normalizeProperty);
      if (state.importMode === "replace") {
        state.properties = normalized;
      } else {
        const merged = new Map(state.properties.map((property) => [property.id, property]));
        normalized.forEach((property) => merged.set(property.id, property));
        state.properties = Array.from(merged.values());
      }

      state.currentPropertyId = state.properties[0]?.id || null;
      persistState(false);
      renderAll();
      showToast(`JSON 가져오기가 완료되었습니다. ${normalized.length}건 처리했습니다.`);
    } catch (error) {
      console.error(error);
      showToast("JSON 파일을 읽지 못했습니다.", "error");
    } finally {
      elements.importJsonInput.value = "";
    }
  };
  reader.readAsText(file, "utf-8");
}

function setImportMode(mode) {
  state.importMode = mode;
  elements.mergeImportBtn.classList.toggle("chip-active", mode === "merge");
  elements.replaceImportBtn.classList.toggle("chip-active", mode === "replace");
}

function renderCompareTable() {
  const sorted = [...state.properties].map(computeProperty).sort((a, b) => {
    if (state.compareSort === "risk") {
      return b.risks.length - a.risks.length || b.totalScore - a.totalScore;
    }
    return b.totalScore - a.totalScore || b.risks.length - a.risks.length;
  });

  elements.compareSummaryCards.innerHTML = "";
  elements.compareTableBody.innerHTML = "";

  if (sorted.length === 0) {
    elements.compareTableBody.innerHTML = `<tr><td colspan="11">비교할 매물이 없습니다.</td></tr>`;
    return;
  }

  elements.compareSummaryCards.innerHTML = sorted.slice(0, 3).map((property, index) => `
    <article class="compare-summary-card">
      <strong>${index + 1}위 · ${escapeHtml(property.basic.apartmentName || "이름 없는 매물")}</strong>
      <p class="muted">총점 ${property.totalScore.toFixed(1)} / 25</p>
      <p class="muted">리스크 ${property.risks.length}건 · ${escapeHtml(property.decision.label)}</p>
    </article>
  `).join("");

  sorted.forEach((property) => {
    const split = computePhysicalLegalSplit(property);
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${escapeHtml(property.basic.apartmentName || "-")}</td>
      <td>${formatManwonValue(property.basic.salePrice)}</td>
      <td>${formatArea(property.basic.areaPyeong)}</td>
      <td>${property.totalScore.toFixed(1)}</td>
      <td>${property.categoryBreakdown.locationMarket.final.toFixed(1)}</td>
      <td>${property.categoryBreakdown.complexQuality.final.toFixed(1)}</td>
      <td>${property.categoryBreakdown.unitPosition.final.toFixed(1)}</td>
      <td>${split.internal.toFixed(1)}</td>
      <td>${split.legal.toFixed(1)}</td>
      <td>${property.categoryBreakdown.priceFit.final.toFixed(1)}</td>
      <td>${escapeHtml(property.risks.join(", ") || "-")}</td>
    `;
    elements.compareTableBody.appendChild(row);
  });
}

function setCompareSort(mode) {
  state.compareSort = mode;
  document.getElementById("sortScoreBtn").classList.toggle("chip-active", mode === "score");
  document.getElementById("sortRiskBtn").classList.toggle("chip-active", mode === "risk");
  renderCompareTable();
}

function computePhysicalLegalSplit(property) {
  const entries = Object.values(property.categories.physicalLegal.items);
  return {
    internal: averageItemScores(entries.slice(0, 13)),
    legal: averageItemScores(entries.slice(13))
  };
}

function renderPhotoPreview(event) {
  elements.photoPreview.innerHTML = "";
  const files = Array.from(event.target.files || []);
  files.slice(0, 4).forEach((file) => {
    const figure = document.createElement("figure");
    const image = document.createElement("img");
    const caption = document.createElement("figcaption");
    caption.textContent = `${file.name} (${Math.round(file.size / 1024)}KB)`;
    figure.append(image, caption);
    elements.photoPreview.appendChild(figure);

    const reader = new FileReader();
    reader.onload = () => {
      image.src = String(reader.result);
      image.alt = file.name;
    };
    reader.readAsDataURL(file);
  });
}

function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) {
    return;
  }

  const protocol = window.location.protocol;
  const hostname = window.location.hostname || "";
  const isLocalhost = /^(localhost|127\.0\.0\.1)$/i.test(hostname);
  const isDeployEnvironment = protocol === "https:" && !isLocalhost;
  if (!isDeployEnvironment) {
    return;
  }

  window.addEventListener("load", () => {
    navigator.serviceWorker.register(`./service-worker.js?appVersion=${encodeURIComponent(APP_VERSION)}`).catch((error) => {
      console.error("서비스 워커 등록 실패", error);
    });
  });
}

function showToast(message, tone = "info") {
  window.clearTimeout(toastTimer);
  const toast = document.createElement("div");
  toast.className = `toast ${tone === "error" ? "toast-error" : tone === "warning" ? "toast-warning" : ""}`.trim();
  toast.textContent = message;
  elements.toastStack.innerHTML = "";
  elements.toastStack.appendChild(toast);
  toastTimer = window.setTimeout(() => {
    if (elements.toastStack.contains(toast)) {
      toast.remove();
    }
  }, 2600);
}

function downloadFile(filename, content, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function averageItemScores(entries) {
  const scores = entries.map((item) => Number(item.score)).filter(isValidScore);
  if (scores.length === 0) {
    return 0;
  }
  return roundToOne(scores.reduce((sum, score) => sum + score, 0) / scores.length);
}

function computePercent(numerator, denominator) {
  const top = Number(numerator);
  const bottom = Number(denominator);
  if (!top || !bottom) {
    return 0;
  }
  return roundToOne((top / bottom) * 100);
}

function computeUnitPrice(totalPrice, areaPyeong) {
  const price = Number(totalPrice);
  const area = Number(areaPyeong);
  if (!price || !area) {
    return 0;
  }
  return roundToOne(price / area);
}

function sumNumbers(...values) {
  return values.reduce((sum, value) => sum + (Number(value) || 0), 0);
}

function parseCurrencyText(text) {
  if (!text) {
    return 0;
  }
  const normalized = String(text).replace(/,/g, "").trim();
  const compact = normalized.replace(/\s+/g, "");
  if (compact.includes("억")) {
    const [eokRaw, restRaw = ""] = compact.split("억");
    const eokPart = Number(eokRaw);
    const manwonPart = Number(restRaw.replace(/만원|원/g, "")) || 0;
    if (Number.isFinite(eokPart)) {
      return roundToOne(eokPart * 10000 + manwonPart);
    }
  }
  if (compact.endsWith("원")) {
    const amount = Number(compact.replace(/원$/, ""));
    return Number.isFinite(amount) ? roundToOne(amount / 10000) : 0;
  }
  const manwonMatch = compact.match(/(\d+(?:\.\d+)?)(?:만원)?/);
  return manwonMatch ? Number(manwonMatch[1]) : 0;
}

function getDecision(totalScore) {
  if (totalScore >= 22) {
    return { label: "적극 검토", className: "" };
  }
  if (totalScore >= 18) {
    return { label: "가격 협상 후 검토", className: "decision-warn" };
  }
  if (totalScore >= 13) {
    return { label: "리스크 항목 확인 필요", className: "decision-risk" };
  }
  return { label: "보류 추천", className: "decision-risk" };
}

function getTotalChecklistItems() {
  return categoryDefinitions.reduce((sum, category) => sum + category.items.length, 0);
}

function isValidScore(score) {
  return score >= 1 && score <= 5;
}

function roundToOne(value) {
  return Math.round((Number(value) || 0) * 10) / 10;
}

function csvEscape(value) {
  return `"${String(value ?? "").replace(/"/g, '""')}"`;
}

function formatManwonValue(value) {
  const numeric = Number(value);
  if (!numeric) {
    return "-";
  }
  const eok = Math.floor(numeric / 10000);
  const manwon = roundToOne(numeric % 10000);
  if (eok > 0 && manwon > 0) {
    return `${formatInteger(eok)}억 ${formatInteger(manwon)}만원`;
  }
  if (eok > 0) {
    return `${formatInteger(eok)}억`;
  }
  return `${formatInteger(numeric)}만원`;
}

function formatPercent(value) {
  return value ? `${Number(value).toFixed(1)}%` : "-";
}

function formatArea(value) {
  return value ? `${value}평` : "-";
}

function formatDate(value) {
  return value || "방문일 미입력";
}

function formatNumber(value) {
  const numeric = Number(value);
  return numeric ? String(Math.round(numeric * 10) / 10) : "";
}

function formatMonthlyFee(value) {
  const numeric = Number(value);
  return numeric ? `${formatNumberWithLocale(numeric)}만원/월` : "-";
}

function formatGuidePreview(scoreGuide) {
  return `기본 원칙: ${scoreGuide[3]}`;
}

function renderGuideCard(scoreGuide) {
  return `
    <div class="guide-card-head"><strong>점수 기준</strong></div>
    <div class="guide-grid">
      ${[5, 4, 3, 2, 1].map((score) => `
        <div class="guide-row">
          <span class="badge ${score >= 4 ? "badge-good" : score <= 2 ? "badge-risk" : ""}">${score}점</span>
          <span>${scoreGuide[score]}</span>
        </div>
      `).join("")}
    </div>
  `;
}

function formatPricePerPyeong(value) {
  const numeric = Number(value);
  return numeric ? `${formatNumberWithLocale(numeric)}만원/평` : "-";
}

function formatInteger(value) {
  return new Intl.NumberFormat("ko-KR", { maximumFractionDigits: 0 }).format(Math.round(value));
}

function formatNumberWithLocale(value) {
  return new Intl.NumberFormat("ko-KR", { maximumFractionDigits: 1 }).format(value);
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
