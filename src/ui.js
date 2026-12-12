/**
 * WORLD 2026 — v1.18.0 UI, INTERACTIVE TACTICAL MAP, DEEP DOSSIER WINDOWS (STATES / CITIES / CHARACTERS / OBSERVER) & UNIFIED EDIT CENTER
 */
(function () {
  'use strict';

  const clamp = (v, lo, hi) => {
    const n = Number(v);
    return Number.isFinite(n) ? Math.max(lo, Math.min(hi, n)) : lo;
  };
  const MAIN_TABS = ['entity', 'map', 'states', 'cities', 'npcs', 'military', 'wars', 'alliances', 'finance', 'summit', 'legislation', 'shadow', 'kin', 'parties', 'needs', 'founders', 'nextgen', 'watchlist', 'observer', 'edit', 'logistics', 'chronicle', 'benchmark', 'world'];

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }
  // PR-305: Central Thai localization dictionary for UPPER_SNAKE_CASE enums & safe bold rendering
  const TH_ENUM_DICT = {
    regime: {
      Democracy: 'ประชาธิปไตยรัฐสภา',
      Constitutional_Monarchy: 'ประชาธิปไตยอันมีพระมหากษัตริย์ทรงเป็นประมุข',
      Authoritarian: 'อำนาจนิยม',
      Military_Junta: 'รัฐบาลทหาร',
      One_Party: 'รัฐพรรคเดียว',
      Oligarchy: 'คณาธิปไตย',
      Theocracy: 'เทวาธิปไตย',
      Absolute_Monarchy: 'สมบูรณาญาสิทธิราชย์'
    },
    policy: {
      Militarist: 'เน้นแสนยานุภาพทางทหาร',
      Expansionist: 'ขยายอิทธิพลเชิงรุก',
      Aggressive: 'แข็งกร้าวเชิงยุทธศาสตร์',
      Defensive: 'ตั้งรับป้องกันประเทศ',
      Diplomatic: 'เน้นการทูตและพหุภาคี',
      'Peace-oriented': 'สันติภาพและเสถียรภาพ',
      'Naval Expansion': 'ขยายกองเรือยุทธการ',
      Economic: 'มุ่งพัฒนาเศรษฐกิจ',
      'Tech-focused': 'ขับเคลื่อนด้วยเทคโนโลยี'
    },
    status: {
      War: 'สงคราม',
      Hostile: 'ปรปักษ์',
      Tense: 'ตึงเครียด',
      Neutral: 'เป็นกลาง',
      Peace: 'สันติภาพ',
      Friendly: 'มิตรภาพ',
      Alliance: 'พันธมิตร',
      ACTIVE: 'กำลังดำเนินการ',
      ENDED: 'สิ้นสุดแล้ว',
      EXPIRED: 'หมดอายุ',
      EXTENDED: 'ต่ออายุแล้ว',
      RULING: 'พรรครัฐบาล',
      OPPOSITION: 'พรรคฝ่ายค้าน',
      COALITION: 'พรรคร่วมรัฐบาล',
      BANNED: 'ถูกยุบพรรค'
    },
    chronicle: {
      ALL: 'ทั้งหมด',
      WAR: 'สงคราม',
      DIPLOMACY: 'การทูต',
      ECONOMY: 'เศรษฐกิจ',
      POLITICS: 'การเมือง',
      MILITARY: 'กองทัพ',
      DISASTER: 'ภัยพิบัติ',
      DISASTER_AID: 'ช่วยภัยพิบัติ',
      ALLIANCE: 'พันธมิตร',
      RESISTANCE_COALITION: 'แนวร่วมต่อต้าน',
      SUMMIT: 'ซัมมิต',
      TREATY: 'สนธิสัญญา',
      TRADE_WAR: 'สงครามการค้า',
      REFUGEE: 'ผู้ลี้ภัย',
      ESPIONAGE: 'ข่าวกรอง',
      ASSASSINATION: 'ลอบสังหาร',
      DEFECTION: 'แปรพักตร์',
      UNDERGROUND: 'ใต้ดิน',
      TERROR: 'ก่อการร้าย',
      REFERENDUM: 'ประชามติ',
      DYNASTY: 'ตระกูล',
      PARTY: 'พรรคการเมือง',
      FOUNDER: 'ผู้ก่อตั้งธุรกิจ',
      LIFEPATH: 'เส้นทางชีวิต',
      DEVELOPMENT: 'พัฒนาเมือง',
      WHAT_IF: 'เหตุการณ์พิเศษ',
      EDIT: 'แก้ไขโลก'
    }
  };

  function thEnum(domain, rawCode) {
    if (rawCode === null || rawCode === undefined || rawCode === '') return '-';
    const key = String(rawCode).trim();
    if (domain && TH_ENUM_DICT[domain] && TH_ENUM_DICT[domain][key]) {
      return TH_ENUM_DICT[domain][key];
    }
    for (const d of Object.keys(TH_ENUM_DICT)) {
      if (TH_ENUM_DICT[d][key]) return TH_ENUM_DICT[d][key];
    }
    return key.replace(/_/g, ' ');
  }

  function renderSafeBold(text) {
    const escaped = escapeHtml(String(text || ''));
    return escaped.replace(/\*\*([^*]+)\*\*/g, '<strong class="text-white font-semibold">$1</strong>');
  }

  const escapeAttr = escapeHtml;

  const Engine = window.World2026Engine;
  let world = Engine.createInitialWorld(202611717);
  let simInterval = null;

  // Persistent UI State (Rule 37: Never reset selected City/Camp/Carrier/NPC when editing!)
  const uiState = {
    mainTab: 'map',
    currentEntityUri: 'world:WORLD',
    entityHistoryStack: ['world:WORLD'],
    entityHistoryIndex: 0,
    entityInlineEditMode: false,
    armyPageSubTab: 'overview',
    militaryHubSubTab: 'army',
    militaryHubStateFilter: 'ALL',
    mapClickOpensEntityPage: true,
    editCategory: 'cities',
    editSearch: '',
    selectedMapEntityType: null,
    selectedMapEntityId: null,
    addCityMode: false,
    chronicleFilter: 'ALL',
    chronicleSearch: '',
    mapRegionFilter: 'ALL',
    mapColorMode: 'state',
    // Deep Dossier Window selections (PR-304: Pure Observer neutral defaults)
    dossierStateId: null,
    dossierCityId: null,
    dossierCityFilterState: 'ALL',
    dossierCitySearch: '',
    dossierNpcId: null,
    dossierNpcFilterState: 'ALL',
    dossierNpcFilterTrack: 'ALL',
    dossierNpcSearch: '',
    navHistory: [],
    selectedEditCityId: null,
    selectedEditCampId: null,
    selectedEditCarrierId: null,
    selectedEditNpcId: null,
    selectedEditStateId: null,
    selectedWarStateA: null,
    selectedWarStateB: null,
    selectedWarStatus: 'War',
    observerSubTab: 'matrix',
    debugInspectUri: 'world:WORLD',
    selectedIntelSponsor: null,
    selectedIntelTarget: null,
    toastMessage: '',
    toastTimeout: null
  };

  // PR-304: 1-step Edit Hub Undo snapshot store
  let worldEditUndoEntry = null;

  function captureEditUndoSnapshot(label) {
    if (!world) return;
    try {
      worldEditUndoEntry = {
        label: String(label || 'การแก้ไขล่าสุด'),
        tick: world.tick || 0,
        snapshotJson: JSON.stringify(world)
      };
    } catch (_) {
      worldEditUndoEntry = null;
    }
  }

  function undoLastWorldEdit() {
    if (!worldEditUndoEntry || !worldEditUndoEntry.snapshotJson) {
      showToast('⚠️ ไม่มีประวัติการแก้ไขให้ย้อนกลับ');
      return false;
    }
    const tickDelta = (world?.tick || 0) - (worldEditUndoEntry.tick || 0);
    if (tickDelta > 0 && typeof window !== 'undefined' && typeof window.confirm === 'function') {
      const ok = window.confirm(`โลกเดินหน้าไปแล้ว ${tickDelta} วันหลังการแก้ไข "${worldEditUndoEntry.label}" ต้องการย้อนกลับไปยังสถานะก่อนหน้าหรือไม่?`);
      if (!ok) return false;
    }
    try {
      const restored = JSON.parse(worldEditUndoEntry.snapshotJson);
      world = Engine.hydrateAllWorldSubsystems ? Engine.hydrateAllWorldSubsystems(restored) : restored;
      const undoneLabel = worldEditUndoEntry.label;
      worldEditUndoEntry = null;
      if (typeof renderAll === 'function') renderAll();
      else { renderTopBar(); renderEditCenter(); }
      showToast(`↩️ ย้อนกลับการแก้ไข "${undoneLabel}" เรียบร้อยแล้ว`);
      return true;
    } catch (e) {
      showToast('⚠️ ไม่สามารถย้อนกลับการแก้ไขได้');
      return false;
    }
  }

  function pushNavHistory(type, id, label) {
    uiState.navHistory = uiState.navHistory.filter((h) => !(h.type === type && h.id === id));
    uiState.navHistory.unshift({ type, id, label });
    if (uiState.navHistory.length > 8) uiState.navHistory.length = 8;
    renderNavBreadcrumb();
  }

  function renderNavBreadcrumb() {
    const bar = document.getElementById('navBreadcrumbBar');
    if (!bar) return;
    bar.innerHTML =
      `<span class="text-[11px] text-slate-400 font-semibold mr-1">📂 แฟ้มที่เปิดล่าสุด:</span>` +
      uiState.navHistory
        .map(
          (h) => `
          <button data-hist-type="${escapeAttr(h.type)}" data-hist-id="${escapeAttr(h.id)}"
            class="px-2 py-0.5 rounded bg-slate-800/90 hover:bg-sky-600/40 text-slate-200 hover:text-white text-[11px] border border-slate-700 transition whitespace-nowrap">
            ${escapeHtml(h.label)}
          </button>`
        )
        .join('');

    bar.querySelectorAll('button[data-hist-type]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const t = btn.getAttribute('data-hist-type');
        const id = btn.getAttribute('data-hist-id');
        navigateToEntity(`${t}:${id}`);
      });
    });
  }

  // =========================================================================
  // UNIVERSAL ENTITY ROUTER & HISTORY STACK (Rule 1, 2, 3, 5, 6, 7, 14, 15)
  // ONE ENTITY = ONE DEDICATED PAGE | CLICKING AN ENTITY CHANGES CURRENT PAGE
  // =========================================================================
  function navigateToEntity(rawUri, opts = {}) {
    const resolved = Engine.resolveEntity(world, rawUri);
    if (!resolved) return;

    const uri = resolved.uri;
    uiState.currentEntityUri = uri;
    if (!opts.keepEditMode) {
      uiState.entityInlineEditMode = !!opts.editMode;
    }

    // Synchronize legacy selections so Edit Center / Map / Dossier tabs stay in sync with current context!
    if (resolved.type === 'state' || resolved.type === 'government') {
      uiState.dossierStateId = resolved.id;
      uiState.selectedEditStateId = resolved.id;
    } else if (resolved.type === 'city' || resolved.type === 'project') {
      uiState.dossierCityId = resolved.id;
      uiState.selectedEditCityId = resolved.id;
      uiState.selectedMapEntityType = 'city';
      uiState.selectedMapEntityId = resolved.id;
    } else if (resolved.type === 'person') {
      uiState.dossierNpcId = resolved.id;
      uiState.selectedEditNpcId = resolved.id;
    } else if (resolved.type === 'camp') {
      uiState.selectedEditCampId = resolved.id;
      uiState.selectedMapEntityType = 'camp';
      uiState.selectedMapEntityId = resolved.id;
    } else if (resolved.type === 'carrier') {
      uiState.selectedEditCarrierId = resolved.id;
      uiState.selectedMapEntityType = 'carrier';
      uiState.selectedMapEntityId = resolved.id;
    }

    // Push onto true Back/Forward Navigation Stack unless navigating via Back/Forward buttons
    if (!opts.fromHistoryStack) {
      if (uiState.entityHistoryIndex < uiState.entityHistoryStack.length - 1) {
        uiState.entityHistoryStack = uiState.entityHistoryStack.slice(0, uiState.entityHistoryIndex + 1);
      }
      if (uiState.entityHistoryStack[uiState.entityHistoryStack.length - 1] !== uri) {
        uiState.entityHistoryStack.push(uri);
        if (uiState.entityHistoryStack.length > 60) {
          uiState.entityHistoryStack.shift();
        }
      }
      uiState.entityHistoryIndex = uiState.entityHistoryStack.length - 1;
    }

    pushNavHistory(resolved.type, resolved.id, resolved.title.slice(0, 26));
    switchMainTab('entity');
  }

  function navigateHistoryBack() {
    if (uiState.entityHistoryIndex > 0) {
      uiState.entityHistoryIndex -= 1;
      const targetUri = uiState.entityHistoryStack[uiState.entityHistoryIndex];
      navigateToEntity(targetUri, { fromHistoryStack: true });
    } else {
      showToast('⬅️ อยู่ที่หน้าแรกของประวัติการนำทางแล้ว');
    }
  }

  function navigateHistoryForward() {
    if (uiState.entityHistoryIndex < uiState.entityHistoryStack.length - 1) {
      uiState.entityHistoryIndex += 1;
      const targetUri = uiState.entityHistoryStack[uiState.entityHistoryIndex];
      navigateToEntity(targetUri, { fromHistoryStack: true });
    } else {
      showToast('➡️ อยู่ที่หน้าล่าสุดของประวัติการนำทางแล้ว');
    }
  }

  function openStateDossier(stateId) {
    navigateToEntity(`state:${stateId}`);
  }

  function openCityDossier(cityId) {
    navigateToEntity(`city:${cityId}`);
  }

  function openNPCDossier(npcId) {
    navigateToEntity(`person:${npcId}`);
  }

  function bindDynamicDossierLinks(container) {
    if (!container) return;
    container.querySelectorAll('[data-open-chron-report]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        const repId = el.getAttribute('data-open-chron-report');
        const mode = el.getAttribute('data-report-mode') || 'ALL';
        openChronicleDeepReportModalV220(repId, mode);
      });
    });
    container.querySelectorAll('[data-switch-rep-persp]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        uiState.chronReportPerspective = el.getAttribute('data-switch-rep-persp') || 'ALL';
        if (uiState.mainTab === 'entity') renderDedicatedEntityPage();
      });
    });
    container.querySelectorAll('[data-entity-link]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        const editFlag = el.getAttribute('data-entity-edit') === 'true';
        navigateToEntity(el.getAttribute('data-entity-link'), { editMode: editFlag });
      });
    });
    container.querySelectorAll('[data-open-state]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        navigateToEntity(`state:${el.getAttribute('data-open-state')}`);
      });
    });
    container.querySelectorAll('[data-open-city]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        navigateToEntity(`city:${el.getAttribute('data-open-city')}`);
      });
    });
    container.querySelectorAll('[data-open-npc]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        navigateToEntity(`person:${el.getAttribute('data-open-npc')}`);
      });
    });
    container.querySelectorAll('[data-open-carrier]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        navigateToEntity(`carrier:${el.getAttribute('data-open-carrier')}`);
      });
    });
    container.querySelectorAll('[data-open-camp]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        navigateToEntity(`camp:${el.getAttribute('data-open-camp')}`);
      });
    });
  }

  function showToast(msg) {
    uiState.toastMessage = msg;
    const el = document.getElementById('toastBanner');
    if (el) {
      el.textContent = msg;
      el.classList.remove('hidden');
      if (uiState.toastTimeout) clearTimeout(uiState.toastTimeout);
      uiState.toastTimeout = setTimeout(() => {
        el.classList.add('hidden');
      }, 4200);
    }
  }

  function startSimulationLoop() {
    if (simInterval) clearInterval(simInterval);
    if (world.paused) return;
    const delayMap = { 1: 650, 2: 280, 5: 110, 15: 40 };
    const ms = delayMap[world.speed] || 400;
    simInterval = setInterval(() => {
      if (!world.paused) {
        Engine.stepDay(world);
        renderTopBar();
        if (uiState.mainTab === 'entity') {
      renderDedicatedEntityPage();
    } else if (uiState.mainTab === 'entity') {
          renderDedicatedEntityPage();
        } else if (uiState.mainTab === 'map') {
          renderTacticalMap();
          renderMapInspector();
          renderQuickFeeds();
        } else if (uiState.mainTab === 'states') {
          renderStatesWindow();
        } else if (uiState.mainTab === 'cities') {
          renderCitiesWindow();
        } else if (uiState.mainTab === 'npcs') {
          renderNPCMindsView();
        } else if (uiState.mainTab === 'summit') {
          renderSummitWindow();
        } else if (uiState.mainTab === 'legislation') {
          renderLegislationWindow();
        } else if (uiState.mainTab === 'shadow') {
          renderShadowWindow();
        } else if (uiState.mainTab === 'kin') {
          renderKinWindow();
        } else if (uiState.mainTab === 'parties') {
          renderPartiesWindow();
        } else if (uiState.mainTab === 'needs') {
          renderNeedsWindowV270();
        } else if (uiState.mainTab === 'founders') {
          renderFoundersWindowV270();
        } else if (uiState.mainTab === 'nextgen') {
          renderNextGenWindowV270();
        } else if (uiState.mainTab === 'watchlist') {
          renderWatchlistWindow();
        } else if (uiState.mainTab === 'observer') {
          renderObserverWindow();
        } else if (uiState.mainTab === 'logistics') {
          renderLogisticsView();
        } else if (uiState.mainTab === 'chronicle') {
          renderChronicleView();
        } else if (uiState.mainTab === 'world' && world.tick % 5 === 0) {
          renderWorldSystemsView();
        }
      }
    }, ms);
  }

  function togglePause() {
    world.paused = !world.paused;
    startSimulationLoop();
    renderTopBar();
  }

  function setSimSpeed(spd) {
    world.speed = spd;
    world.paused = false;
    startSimulationLoop();
    renderTopBar();
  }

  function advanceDays(n) {
    for (let i = 0; i < n; i++) {
      Engine.stepDay(world);
    }
    renderAll();
    showToast(`⏩ จำลองเวลาไปข้างหน้า +${n} วัน (ปัจจุบัน: ${world.dateString})`);
  }

  // =========================================================================
  // TOP BAR & NAVIGATION
  // =========================================================================
  function renderTopBar() {
    const dateEl = document.getElementById('topDateDisplay');
    const tickEl = document.getElementById('topTickDisplay');
    const npcCountEl = document.getElementById('topNpcCount');
    const csgCountEl = document.getElementById('topCsgCount');
    const convoyCountEl = document.getElementById('topConvoyCount');
    const warCountEl = document.getElementById('topWarCount');
    const pauseBtn = document.getElementById('btnTogglePause');

    if (dateEl) dateEl.textContent = world.dateString;
    if (tickEl) tickEl.textContent = `Day ${world.tick}`;

    const activeNpcs = Object.values(world.npcs).filter((n) => n.alive && !n.retired).length;
    if (npcCountEl) npcCountEl.textContent = activeNpcs;
    if (csgCountEl) csgCountEl.textContent = Object.keys(world.carriers).length;
    if (convoyCountEl) convoyCountEl.textContent = `${world.convoys.length} (รวม ${world.metrics.convoysDispatched})`;
    if (warCountEl) warCountEl.textContent = world.wars.length;

    if (pauseBtn) {
      pauseBtn.innerHTML = world.paused
        ? '▶️ Play'
        : '⏸ Pause';
      pauseBtn.className = world.paused
        ? 'px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white transition shadow'
        : 'px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-600 hover:bg-amber-500 text-white transition shadow';
    }

    [1, 2, 5, 15].forEach((spd) => {
      const b = document.getElementById(`btnSpeed${spd}`);
      if (b) {
        const active = !world.paused && world.speed === spd;
        b.className = active
          ? 'px-2.5 py-1 rounded text-xs font-bold bg-sky-600 text-white'
          : 'px-2.5 py-1 rounded text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-300';
      }
    });
  }

  function switchMainTab(tab) {
    uiState.mainTab = tab;
    MAIN_TABS.forEach((t) => {
      const sec = document.getElementById(`view_${t}`);
      const btn = document.getElementById(`nav_${t}`);
      if (sec) sec.classList.toggle('hidden', t !== tab);
      if (btn) {
        btn.className =
          t === tab
            ? 'px-3 py-2 rounded-lg text-xs font-bold bg-sky-600 text-white shadow-sm flex items-center gap-1.5 whitespace-nowrap'
            : 'px-3 py-2 rounded-lg text-xs font-medium bg-slate-800/80 hover:bg-slate-700 text-slate-300 flex items-center gap-1.5 whitespace-nowrap';
      }
    });
    document.querySelectorAll('#compactBottomNav [data-bottom-nav]').forEach((b) => {
      const bt = b.getAttribute('data-bottom-nav');
      const active = bt === tab;
      b.className = active
        ? 'flex flex-col items-center justify-center py-1 px-2 rounded-lg bg-sky-600/30 text-sky-300 border border-sky-500/50 font-bold text-[10px] sm:text-xs whitespace-nowrap transition'
        : 'flex flex-col items-center justify-center py-1 px-2 rounded-lg hover:bg-slate-800 text-slate-300 text-[10px] sm:text-xs whitespace-nowrap transition';
    });
    renderAll();
  }

  // =========================================================================
  // TAB 1: WORLD MAP v2 — Canvas renderer on REAL geography (Natural Earth 1:10m)
  //  • แผนที่โลกจริง (Miller projection) ซูมละเอียดได้ถึง 200x
  //  • สีพื้นดินตามรัฐเจ้าของเมืองจริง (Voronoi ภายในประเทศ) + ลายขีดเมืองที่ถูกยึดครอง + เส้นแนวแบ่งอธิปไตย
  //  • LOD: ซูมออกเห็นเฉพาะจุดสำคัญ ซูมเข้าเห็นมากขึ้น ชื่อที่ทับกันจะถูกซ่อน แตะจุดเพื่อดูรายละเอียดใต้แผนที่
  // =========================================================================
  const GEO = window.W26_GEO;
  const MAP_W = GEO.W;
  const MAP_H = GEO.H;
  const MAP_MIN_ZOOM = 0.9;
  const MAP_MAX_ZOOM = 220;
  const GP = GEO.proj;
  const DEG = Math.PI / 180;
  const GAME_TO_DISP_UNIT = MAP_W / 1000; // approx display units per legacy game unit

  const MAP_REGIONS = {
    ALL: [-180, -58, 180, 84],
    ASIA: [40, -15, 152, 58],
    SE_ASIA: [92, -9, 122, 24],
    EAST_ASIA: [100, 16, 150, 55],
    EUROPE: [-14, 33, 48, 72],
    AMERICA: [-135, 8, -55, 58],
    S_AMERICA: [-85, -57, -32, 14],
    INDO_ME: [28, -12, 102, 42],
    AFRICA: [-20, -36, 56, 38],
    OCEANIA: [108, -48, 180, 2]
  };

  const MAP_TH_CITY = {
    CITY_US_DC: 'วอชิงตัน ดี.ซี.', CITY_US_SD: 'ซานดิเอโก', CITY_US_TX: 'ฮิวสตัน', CITY_EU_BR: 'บรัสเซลส์', CITY_EU_FR: 'แฟรงก์เฟิร์ต', CITY_EU_WA: 'วอร์ซอ',
    CITY_RU_ek: 'เยคาเตรินบวร์ก', CITY_RU_VL: 'วลาดิวอสตอค', CITY_JP_YOK: 'โยโกสุกะ', CITY_IN_MB: 'มุมไบ', CITY_IN_BG: 'เบงกาลูรู', CITY_ME_RY: 'ริยาด', CITY_ME_DB: 'อาบูดาบี',
    CITY_US_NY: 'นิวยอร์ก', CITY_US_LA: 'ลอสแอนเจลิส', CITY_US_CHI: 'ชิคาโก', CITY_US_SEA: 'ซีแอตเทิล', CITY_US_MIA: 'ไมอามี', CITY_US_DEN: 'เดนเวอร์', CITY_US_ATL: 'แอตแลนตา', CITY_US_HNL: 'โฮโนลูลู',
    CITY_EU_ROM: 'โรม', CITY_EU_MAD: 'มาดริด', CITY_EU_AMS: 'อัมสเตอร์ดัม', CITY_EU_STO: 'สตอกโฮล์ม', CITY_EU_VIE: 'เวียนนา', CITY_EU_ATH: 'เอเธนส์',
    CITY_RU_MUR: 'มูร์มันสค์', CITY_RU_ROS: 'รอสตอฟ', CITY_RU_KZN: 'คาซาน', CITY_JP_NGO: 'นาโกย่า', CITY_JP_FUK: 'ฟุกุโอกะ', CITY_JP_SAP: 'ซัปโปโร', CITY_JP_KRE: 'ฮิโรชิมา',
    CITY_IN_KOL: 'โกลกาตา', CITY_IN_CHE: 'เจนไน', CITY_IN_HYD: 'ไฮเดอราบาด', CITY_IN_AMD: 'อาห์มดาบาด', CITY_IN_KOC: 'โคจิ',
    CITY_ME_JED: 'เจดดาห์', CITY_ME_DOH: 'โดฮา', CITY_ME_KWT: 'คูเวต', CITY_ME_MCT: 'มัสกัต', CITY_VN_DAD: 'ดานัง', CITY_VN_HPH: 'ไฮฟอง',
    CITY_ID_SUB: 'สุราบายา', CITY_ID_NUS: 'นูซันตารา', CITY_ID_MDN: 'เมดาน', CITY_SG_KUL: 'กัวลาลัมเปอร์', CITY_SG_PEN: 'ปีนัง',
    CITY_KR_PUS: 'ปูซาน', CITY_KR_CJJ: 'เชจู', CITY_AU_SYD: 'ซิดนีย์', CITY_AU_PER: 'เพิร์ธ', CITY_AU_DRW: 'ดาร์วิน',
    CITY_GB_POR: 'พอร์ตสมัธ', CITY_GB_GLA: 'กลาสโกว์', CITY_TR_IST: 'อิสตันบูล', CITY_TR_IZM: 'อิซเมียร์', CITY_EG_ALX: 'อเล็กซานเดรีย', CITY_EG_SUZ: 'สุเอซ',
    CITY_BR_BSB: 'บราซิเลีย', CITY_BR_RIO: 'รีโอเดจาเนโร', CITY_BR_MAN: 'มาเนาส'
  };
  const MAP_TH_CAMP = {
    AFB_TH_TAKHLI: 'กองบิน 4 ตาคลี', CAMP_US_BRAGG: 'ฟอร์ตลิเบอร์ตี', AFB_US_NELLIS: 'เนลลิส', CAMP_CN_EAST: 'ฐานทัพภาคตะวันออก', AFB_CN_SOUTH: 'ฐานบินไหหลำ',
    CAMP_EU_EAST: 'ฐานแนวรบตะวันออก', AFB_EU_RAMSTEIN: 'แรมสไตน์', CAMP_RU_WEST: 'ป้อมเขตตะวันตก', AFB_RU_ENGELS: 'เองเกลส์', CAMP_JP_NORTH: 'ชิโตเสะ', AFB_JP_KADENA: 'คาเดนะ',
    CAMP_IN_NORTH: 'ค่ายภาคเหนือ', AFB_IN_AMBALA: 'ฐานบินอินเดียใต้', CAMP_ME_CENTRAL: 'ค่ายคาบสมุทร', AFB_ME_DHAFR: 'อัลดาฟรา', CAMP_VN_MAIN: 'ฐานทัพเวียดนาม',
    CAMP_ID_MAIN: 'ฐานทัพอินโดนีเซีย', CAMP_MM_MAIN: 'ฐานทัพเมียนมา', CAMP_SG_MAIN: 'ฐานทัพสิงคโปร์', CAMP_KR_MAIN: 'ฐานทัพเกาหลีใต้', CAMP_AU_MAIN: 'ฐานทัพออสเตรเลีย',
    CAMP_GB_MAIN: 'ฐานทัพอังกฤษ', CAMP_TR_MAIN: 'ฐานทัพตุรกี', CAMP_EG_MAIN: 'ฐานทัพอียิปต์', CAMP_BR_MAIN: 'ฐานทัพบราซิล'
  };
  if (Engine.MAP_TH_CITY_V170) Object.assign(MAP_TH_CITY, Engine.MAP_TH_CITY_V170);
  if (Engine.MAP_TH_CAMP_V170) Object.assign(MAP_TH_CAMP, Engine.MAP_TH_CAMP_V170);
  if (Engine.MAP_TH_CITY_V210) Object.assign(MAP_TH_CITY, Engine.MAP_TH_CITY_V210);
  if (Engine.MAP_TH_CAMP_V210) Object.assign(MAP_TH_CAMP, Engine.MAP_TH_CAMP_V210);
  function mapCityName(c) { return MAP_TH_CITY[c.id] || (Engine.MAP_TH_CITY_V170 && Engine.MAP_TH_CITY_V170[c.id]) || Engine.cityNameTh(c); }
  function mapCampName(c) { return MAP_TH_CAMP[c.id] || (Engine.MAP_TH_CAMP_V170 && Engine.MAP_TH_CAMP_V170[c.id]) || c.name.split(' ')[0]; }

  function geoProj(lon, lat) {
    const l = Math.max(GP.bot, Math.min(GP.top, lat));
    const m = 1.25 * Math.log(Math.tan(Math.PI / 4 + 0.4 * l * DEG));
    return [(lon + 180) * GP.K, (GP.Y0 - m) * GP.SC];
  }
  function geoUnproj(x, y) {
    const m = GP.Y0 - y / GP.SC;
    return { lon: x / GP.K - 180, lat: ((Math.atan(Math.exp(m / 1.25)) - Math.PI / 4) / 0.4) / DEG };
  }
  function tpsEval(T, x, y) {
    const P = T.p;
    const Wt = T.w;
    const a = T.a;
    let ox = a[0][0] + a[1][0] * x + a[2][0] * y;
    let oy = a[0][1] + a[1][1] * x + a[2][1] * y;
    for (let i = 0; i < P.length; i++) {
      const dx = x - P[i][0];
      const dy = y - P[i][1];
      const r2 = dx * dx + dy * dy;
      if (r2 > 0) {
        const f = 0.5 * r2 * Math.log(r2);
        ox += Wt[i][0] * f;
        oy += Wt[i][1] * f;
      }
    }
    return [ox, oy];
  }
  const clampDisp = (p) => [Math.max(0, Math.min(MAP_W, p[0])), Math.max(0, Math.min(MAP_H, p[1]))];
  function gameToDisp(x, y) { return clampDisp(tpsEval(GEO.g2d, x, y)); }
  function dispToGame(x, y) {
    const p = tpsEval(GEO.d2g, x, y);
    return { x: Math.round(Math.max(0, Math.min(1000, p[0]))), y: Math.round(Math.max(0, Math.min(520, p[1]))) };
  }

  const MS = {
    cv: null, ctx: null, fx: null, fctx: null, wrap: null, scratch: null,
    w: 0, h: 0, dpr: 1, base: null, baseCtx: null, baseKey: '', baseInfo: null,
    gesturing: false, geoReady: false, hits: [], pulses: [], terr: null, terrSig: '', ownSig: '',
    queued: false, mini: null, miniRect: null, lastTapAt: 0, lastTapX: 0, lastTapY: 0, fxRunning: false,
    cityPos: {}, hatchCache: {}, mouse: null
  };
  uiState.camera = { cx: MAP_W / 2, cy: MAP_H / 2, zoom: 1 };
  uiState.mapClickOpensEntityPage = false;
  uiState.mapNearby = [];
  uiState.mapLayers = { territory: true, cities: true, bases: true, fleets: true, armies: true, convoys: true, fronts: true, routes: true, labels: true, grid: true, rivers: true, minimap: true };
  uiState.mapFullscreen = false;
  uiState.mapRegionFilter = 'ALL';

  // ---------- helpers ----------
  function hexToRgb(h) {
    const m = /^#?([0-9a-f]{6})$/i.exec(h || '');
    if (!m) return [100, 116, 139];
    const n = parseInt(m[1], 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  function mixHex(a, b, t) {
    const A = hexToRgb(a);
    const B = hexToRgb(b);
    const c = (i) => Math.round(A[i] * (1 - t) + B[i] * t);
    return `rgb(${c(0)},${c(1)},${c(2)})`;
  }
  const LAND_DARK = '#0d1829';
  const NEUTRAL_TINTS = ['#27374e', '#2b3b52', '#253449', '#2d3d50', '#293a4f'];
  function isoHash(s) { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; }
  function isTracked(uri) { return !!(world.trackedEntities && world.trackedEntities.indexOf(uri) >= 0); }

  function cityGroupOf(c) {
    if (!c) return null;
    if (c.geoGroupId && mapGeo.groupLand[c.geoGroupId]) return c.geoGroupId;
    if (c.originalOwnerId && mapGeo.groupLand[c.originalOwnerId]) return c.originalOwnerId;
    if (c.stateId && mapGeo.groupLand[c.stateId]) return c.stateId;
    const p = cityDisp(c);
    const hit = countryAt(p[0], p[1]);
    return hit && hit.g ? hit.g : (c.geoGroupId || c.originalOwnerId || c.stateId);
  }
  function cityDisp(c) {
    if (c.geo && c.geo.length === 2) return c.geo;
    const g = GEO.cityGeo[c.id];
    if (g) return g;
    const key = c.id + '|' + c.x + '|' + c.y;
    let p = MS.cityPos[key];
    if (!p) { p = gameToDisp(c.x, c.y); MS.cityPos[key] = p; }
    return p;
  }
  function campDisp(c) {
    const g = GEO.campGeo[c.id];
    if (g) return g;
    const key = 'C' + c.id + '|' + c.x + '|' + c.y;
    let p = MS.cityPos[key];
    if (!p) { p = gameToDisp(c.x, c.y); MS.cityPos[key] = p; }
    return p;
  }
  function stateColor(id) { const s = world.states[id]; return s && s.color ? s.color : '#64748b'; }

  // ---------- geometry init ----------
  const mapGeo = { countries: [], allLand: null, allLandLow: null, groupLand: {}, groupLandLow: {}, groupBBox: {}, lakes: null, rivers: null, shelf: null };
  function initGeo() {
    if (MS.geoReady) return;
    MS.geoReady = true;
    mapGeo.allLand = new Path2D();
    mapGeo.allLandLow = new Path2D();
    GEO.countries.forEach((c) => {
      const path = new Path2D(c[3]);
      const low = c[8] ? new Path2D(c[8]) : path;
      const rec = { iso: c[0], name: c[1], g: c[2], path, low, lx: c[4], ly: c[5], area: c[6], bbox: c[7], tint: NEUTRAL_TINTS[isoHash(c[0]) % NEUTRAL_TINTS.length] };
      mapGeo.countries.push(rec);
      mapGeo.allLand.addPath(path);
      mapGeo.allLandLow.addPath(low);
      if (rec.g) {
        if (!mapGeo.groupLand[rec.g]) { mapGeo.groupLand[rec.g] = new Path2D(); mapGeo.groupLandLow[rec.g] = new Path2D(); mapGeo.groupBBox[rec.g] = rec.bbox.slice(); }
        mapGeo.groupLand[rec.g].addPath(path);
        mapGeo.groupLandLow[rec.g].addPath(low);
        const b = mapGeo.groupBBox[rec.g];
        b[0] = Math.min(b[0], rec.bbox[0]); b[1] = Math.min(b[1], rec.bbox[1]);
        b[2] = Math.max(b[2], rec.bbox[2]); b[3] = Math.max(b[3], rec.bbox[3]);
      }
    });
    mapGeo.lakes = new Path2D(GEO.lakes);
    mapGeo.rivers = new Path2D(GEO.rivers);
    MS.scratch = document.createElement('canvas').getContext('2d');
    buildMiniMap();
    buildShelf();
  }
  function buildShelf() {
    try {
      const sw = 1800;
      const sh = Math.round(sw * MAP_H / MAP_W);
      const mask = document.createElement('canvas');
      mask.width = sw; mask.height = sh;
      const m = mask.getContext('2d');
      m.setTransform(sw / MAP_W, 0, 0, sh / MAP_H, 0, 0);
      m.fillStyle = '#fff'; m.fill(mapGeo.allLandLow);
      const out = document.createElement('canvas');
      out.width = sw; out.height = sh;
      const o = out.getContext('2d');
      if (!('filter' in o)) return;
      o.filter = 'blur(7px)';
      o.drawImage(mask, 0, 0);
      o.filter = 'none';
      o.globalCompositeOperation = 'source-in';
      o.fillStyle = '#4aa3e8';
      o.fillRect(0, 0, sw, sh);
      mapGeo.shelf = out;
    } catch (e) { mapGeo.shelf = null; }
  }
  function isLandAt(x, y) { return !!(MS.scratch && MS.scratch.isPointInPath(mapGeo.allLand, x, y)); }
  function countryAt(x, y) {
    let best = null;
    mapGeo.countries.forEach((c) => {
      const b = c.bbox;
      if (x < b[0] || x > b[2] || y < b[1] || y > b[3]) return;
      if (MS.scratch.isPointInPath(c.path, x, y)) { if (!best || c.area < best.area) best = c; }
    });
    return best;
  }
  function buildMiniMap() {
    const mw = 220;
    const mh = Math.round(mw * MAP_H / MAP_W);
    const c = document.createElement('canvas');
    c.width = mw; c.height = mh;
    const g = c.getContext('2d');
    g.fillStyle = '#0a1a2e'; g.fillRect(0, 0, mw, mh);
    g.setTransform(mw / MAP_W, 0, 0, mh / MAP_H, 0, 0);
    g.fillStyle = '#3b5573'; g.fill(mapGeo.allLand);
    MS.mini = c;
  }

  // ---------- territory (Voronoi inside each home country group) ----------
  function clipPolyHalf(poly, ax, ay, nx, ny, lab) {
    // keep points with (p-a).n <= 0 ; poly: [{x,y,lab}] where lab = label of edge starting at that vertex
    const out = [];
    const n = poly.length;
    for (let i = 0; i < n; i++) {
      const a = poly[i];
      const b = poly[(i + 1) % n];
      const fa = (a.x - ax) * nx + (a.y - ay) * ny;
      const fb = (b.x - ax) * nx + (b.y - ay) * ny;
      const ina = fa <= 0;
      const inb = fb <= 0;
      if (ina && inb) out.push({ x: a.x, y: a.y, lab: a.lab });
      else if (ina && !inb) {
        const t = fa / (fa - fb);
        out.push({ x: a.x, y: a.y, lab: a.lab });
        out.push({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, lab });
      } else if (!ina && inb) {
        const t = fa / (fa - fb);
        out.push({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, lab: a.lab });
      }
    }
    return out;
  }
  function buildTerritory() {
    const cities = Object.values(world.cities);
    let h = cities.length;
    cities.forEach((c) => {
      const g = cityGroupOf(c);
      let gh = 0;
      for (let i = 0; i < (g || '').length; i++) gh = (gh * 31 + g.charCodeAt(i)) | 0;
      h = (h * 31 + c.x * 7 + c.y * 13 + (c.geo ? c.geo[0] : 0) + gh) | 0;
    });
    const sig = cities.length + ':' + h;
    if (MS.terr && MS.terrSig === sig) return MS.terr;
    const byGroup = {};
    cities.forEach((c) => {
      const g = cityGroupOf(c);
      if (!mapGeo.groupLand[g]) return;
      if (!byGroup[g]) byGroup[g] = [];
      byGroup[g].push({ c, p: cityDisp(c) });
    });
    const groups = {};
    Object.keys(byGroup).forEach((g) => {
      const arr = byGroup[g];
      const bb = mapGeo.groupBBox[g];
      const pad = 80;
      const cells = arr.map((it, i) => {
        let poly = [
          { x: bb[0] - pad, y: bb[1] - pad, lab: -1 }, { x: bb[2] + pad, y: bb[1] - pad, lab: -1 },
          { x: bb[2] + pad, y: bb[3] + pad, lab: -1 }, { x: bb[0] - pad, y: bb[3] + pad, lab: -1 }
        ];
        for (let j = 0; j < arr.length && poly.length > 2; j++) {
          if (j === i) continue;
          const dx = arr[j].p[0] - it.p[0];
          const dy = arr[j].p[1] - it.p[1];
          if (dx === 0 && dy === 0) continue;
          poly = clipPolyHalf(poly, (it.p[0] + arr[j].p[0]) / 2, (it.p[1] + arr[j].p[1]) / 2, dx, dy, j);
        }
        const path = new Path2D();
        poly.forEach((v, k) => (k ? path.lineTo(v.x, v.y) : path.moveTo(v.x, v.y)));
        path.closePath();
        return { c: it.c, cityId: it.c.id, idx: i, poly, path };
      });
      const prov = new Path2D();
      cells.forEach((cell) => {
        const n = cell.poly.length;
        for (let k = 0; k < n; k++) {
          const a = cell.poly[k];
          const b = cell.poly[(k + 1) % n];
          if (a.lab >= 0 && a.lab > cell.idx) { prov.moveTo(a.x, a.y); prov.lineTo(b.x, b.y); }
        }
      });
      groups[g] = { cells, prov, fills: null, hatch: [], frontier: null };
    });
    MS.terr = groups;
    MS.terrSig = sig;
    MS.ownSig = '';
    return groups;
  }
  function cityBaseColor(c) {
    const mode = uiState.mapColorMode;
    if (mode === 'economy') return c.economy >= 90 ? '#10b981' : c.economy >= 84 ? '#38bdf8' : c.economy >= 76 ? '#f59e0b' : '#ef4444';
    if (mode === 'population') {
      const p = Number(c.popM) || 1;
      return p >= 10 ? '#f43f5e' : p >= 5 ? '#f59e0b' : p >= 2 ? '#38bdf8' : '#10b981';
    }
    if (mode === 'industry') {
      const ind = c.industry || c.economy || 75;
      return ind >= 88 ? '#a855f7' : ind >= 80 ? '#38bdf8' : ind >= 70 ? '#10b981' : '#64748b';
    }
    if (mode === 'military') {
      const mil = (c.militaryPresence || 55) + (c.strategicImportance || 75) * 0.35;
      return mil >= 100 ? '#ef4444' : mil >= 85 ? '#f59e0b' : mil >= 72 ? '#38bdf8' : '#475569';
    }
    if (mode === 'resources') {
      const r = c.resources || {};
      if ((r.oil || 0) >= 68 || (r.gas || 0) >= 68) return '#f59e0b';
      if ((r.semiconductors || 0) >= 68) return '#38bdf8';
      if ((r.iron || 0) >= 68 || (r.rareEarths ?? r.rareEarth ?? 0) >= 65) return '#a855f7';
      if ((r.foodGrain ?? r.food ?? 0) >= 72) return '#10b981';
      return '#64748b';
    }
    if (mode === 'infrastructure') {
      const inf = c.infrastructure || 75;
      return inf >= 90 ? '#06b6d4' : inf >= 82 ? '#10b981' : inf >= 72 ? '#eab308' : '#ef4444';
    }
    if (mode === 'alliances') {
      const al = (world.alliances || []).find((a) => a.members && a.members.includes(c.stateId));
      if (!al) return '#475569';
      if (al.id.includes('NATO') || al.id.includes('AUKUS') || al.id.includes('QUAD')) return '#3b82f6';
      if (al.id.includes('EURASIA') || al.id.includes('BRICS')) return '#ef4444';
      if (al.id.includes('ASEAN')) return '#10b981';
      if (al.id.includes('GULF') || al.id.includes('OPEC')) return '#f59e0b';
      return '#a855f7';
    }
    if (mode === 'supply') {
      const sup = Engine.getTotalSupplyScore(c.supplies);
      return sup >= 8000 ? '#a855f7' : sup >= 4500 ? '#10b981' : sup >= 2000 ? '#f59e0b' : '#ef4444';
    }
    if (mode === 'unrest') {
      const u = c.unrest || 0;
      return u >= 70 ? '#ef4444' : u >= 40 ? '#f97316' : u >= 15 ? '#eab308' : '#22c55e';
    }
    if (mode === 'political_influence') {
      const st = world.states[c.stateId];
      const stab = st ? (st.governmentStability ?? st.stability ?? 75) : 75;
      return stab >= 82 ? '#10b981' : stab >= 68 ? '#38bdf8' : stab >= 50 ? '#f59e0b' : '#ef4444';
    }
    if (mode === 'diplomatic_tension') {
      const st = world.states[c.stateId];
      if (!st) return '#64748b';
      const maxTen = Math.max(10, ...Object.values(st.relations || {}).map((r) => r.borderTension || (100 - (r.score || 60))));
      return maxTen >= 75 ? '#ef4444' : maxTen >= 55 ? '#f97316' : maxTen >= 35 ? '#eab308' : '#22c55e';
    }
    if (mode === 'intelligence_activity') {
      const ops = (world.intelligenceOps || []).filter((op) => op.sponsorStateId === c.stateId || op.targetStateId === c.stateId).length;
      return ops >= 3 ? '#a855f7' : ops >= 2 ? '#ec4899' : ops >= 1 ? '#38bdf8' : '#475569';
    }
    if (mode === 'currency_stability') {
      const st = world.states[c.stateId];
      const idx = st?.centralBank?.exchangeRateIndex ?? st?.centralBank?.currencyStrengthIndex ?? 100;
      return idx >= 104 ? '#10b981' : idx >= 95 ? '#38bdf8' : idx >= 82 ? '#f59e0b' : '#ef4444';
    }
    if (mode === 'sovereign_debt') {
      const st = world.states[c.stateId];
      const debt = st?.sovereignDebt?.debtToGdpPct ?? 60;
      return debt >= 115 ? '#ef4444' : debt >= 80 ? '#f59e0b' : debt >= 45 ? '#38bdf8' : '#10b981';
    }
    return stateColor(c.stateId);
  }
  function updateOwnership() {
    const terr = buildTerritory();
    let sig = uiState.mapColorMode + '|';
    Object.keys(terr).forEach((g) => terr[g].cells.forEach((cell) => {
      const c = (cell.cityId && world.cities[cell.cityId]) || cell.c;
      if (!c) return;
      sig += cityBaseColor(c) + (c.isOccupied ? c.originalOwnerId : '') + c.stateId + ',';
    }));
    if (sig === MS.ownSig) return false;
    MS.ownSig = sig;
    Object.keys(terr).forEach((g) => {
      const T = terr[g];
      const fills = {};
      T.hatch = [];
      T.cells.forEach((cell) => {
        const c = (cell.cityId && world.cities[cell.cityId]) || cell.c;
        if (!c) return;
        const col = mixHex(cityBaseColor(c), LAND_DARK, 0.4);
        if (!fills[col]) fills[col] = new Path2D();
        fills[col].addPath(cell.path);
        if (c.isOccupied && c.originalOwnerId !== c.stateId && world.states[c.originalOwnerId]) T.hatch.push({ path: cell.path, color: stateColor(c.originalOwnerId) });
      });
      T.fills = fills;
      const fr = new Path2D();
      T.cells.forEach((cell) => {
        const c = (cell.cityId && world.cities[cell.cityId]) || cell.c;
        if (!c) return;
        const n = cell.poly.length;
        for (let k = 0; k < n; k++) {
          const a = cell.poly[k];
          if (a.lab < 0) continue;
          const other = T.cells[a.lab];
          const otherC = other ? ((other.cityId && world.cities[other.cityId]) || other.c) : null;
          if (!otherC || otherC.stateId === c.stateId) continue;
          const b = cell.poly[(k + 1) % n];
          fr.moveTo(a.x, a.y); fr.lineTo(b.x, b.y);
        }
      });
      T.frontier = fr;
    });
    return true;
  }
  function hatchPattern(ctx, color, s, dpr) {
    const key = color + '|' + dpr;
    let pat = MS.hatchCache[key];
    if (!pat) {
      const tile = document.createElement('canvas');
      tile.width = 8 * dpr; tile.height = 8 * dpr;
      const g = tile.getContext('2d');
      g.scale(dpr, dpr);
      g.strokeStyle = color; g.globalAlpha = 0.85; g.lineWidth = 2.2;
      g.beginPath(); g.moveTo(-2, 10); g.lineTo(10, -2); g.moveTo(-2, 6); g.lineTo(6, -2); g.moveTo(2, 10); g.lineTo(10, 2); g.stroke();
      pat = ctx.createPattern(tile, 'repeat');
      MS.hatchCache[key] = pat;
    }
    try { if (pat.setTransform) pat.setTransform(new DOMMatrix().scale(1 / (s * dpr))); } catch (e) {}
    return pat;
  }

  // ---------- camera ----------
  function mapMetrics() {
    const w = MS.w || 360;
    const h = MS.h || 420;
    const cam = uiState.camera;
    const fit = w / MAP_W;
    const s = fit * cam.zoom;
    const r = MS.cv ? MS.cv.getBoundingClientRect() : { left: 0, top: 0 };
    return { w, h, fit, s, vw: w / s, vh: h / s, vx: cam.cx - w / (2 * s), vy: cam.cy - h / (2 * s), left: r.left, top: r.top };
  }
  function clampCamera() {
    const cam = uiState.camera;
    cam.zoom = Math.max(MAP_MIN_ZOOM, Math.min(MAP_MAX_ZOOM, cam.zoom));
    cam.cx = Math.max(0, Math.min(MAP_W, cam.cx));
    cam.cy = Math.max(0, Math.min(MAP_H, cam.cy));
  }
  function screenToWorld(clientX, clientY, m) {
    m = m || mapMetrics();
    return { x: m.vx + (clientX - m.left) / m.s, y: m.vy + (clientY - m.top) / m.s };
  }
  function zoomAt(clientX, clientY, newZoom) {
    const m = mapMetrics();
    const before = screenToWorld(clientX, clientY, m);
    uiState.camera.zoom = Math.max(MAP_MIN_ZOOM, Math.min(MAP_MAX_ZOOM, newZoom));
    const m2 = mapMetrics();
    const after = screenToWorld(clientX, clientY, m2);
    uiState.camera.cx += before.x - after.x;
    uiState.camera.cy += before.y - after.y;
    clampCamera();
  }
  function setCameraToRegion(key) {
    const b = MAP_REGIONS[key] || MAP_REGIONS.ALL;
    const p0 = geoProj(b[0], b[3]);
    const p1 = geoProj(b[2], b[1]);
    const rw = p1[0] - p0[0];
    const rh = p1[1] - p0[1];
    const w = MS.w || 360;
    const h = MS.h || 420;
    const s = Math.min(w / rw, h / rh) * (key === 'ALL' ? 1 : 0.94);
    uiState.camera.cx = (p0[0] + p1[0]) / 2;
    uiState.camera.cy = (p0[1] + p1[1]) / 2;
    uiState.camera.zoom = s / (w / MAP_W);
    clampCamera();
  }
  function focusMapOn(dx, dy, zoom) {
    uiState.camera.cx = dx;
    uiState.camera.cy = dy;
    if (zoom) uiState.camera.zoom = zoom;
    clampCamera();
  }
  let mapRenderQueued = false;
  function scheduleMapRender() {
    if (mapRenderQueued) return;
    mapRenderQueued = true;
    requestAnimationFrame(() => { mapRenderQueued = false; renderTacticalMap(); });
  }

  // ---------- sea names ----------
  const SEA_RADIUS = [320, 700, 1500, 2800];
  function seaNameAtDisp(x, y) {
    let best = 'น่านน้ำสากล';
    let bs = Infinity;
    GEO.seas.forEach((s) => {
      const d = Math.hypot(s[1] - x, s[2] - y) / SEA_RADIUS[s[3]];
      if (d < bs) { bs = d; best = s[0]; }
    });
    return bs < 1.25 ? best : 'น่านน้ำสากล';
  }
  function seaNameAt(x, y) { const p = gameToDisp(x, y); return seaNameAtDisp(p[0], p[1]); }
  const carrierSeaName = seaNameAt;
  function fmtLatLon(dx, dy) {
    const g = geoUnproj(dx, dy);
    return `${Math.abs(g.lat).toFixed(2)}°${g.lat >= 0 ? 'N' : 'S'} ${Math.abs(g.lon).toFixed(2)}°${g.lon >= 0 ? 'E' : 'W'}`;
  }

  // ---------- BASE LAYER (ocean + land + territory + borders) ----------
  function ensureCanvasSize() {
    const wrap = MS.wrap;
    if (!wrap) return false;
    const r = wrap.getBoundingClientRect();
    const w = Math.max(160, Math.round(r.width));
    const h = Math.max(160, Math.round(r.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (w !== MS.w || h !== MS.h || dpr !== MS.dpr) {
      MS.w = w; MS.h = h; MS.dpr = dpr;
      [MS.cv, MS.fx].forEach((c) => { c.width = Math.round(w * dpr); c.height = Math.round(h * dpr); c.style.width = w + 'px'; c.style.height = h + 'px'; });
      MS.baseKey = '';
    }
    return true;
  }
  function gratStep(z) { return z < 2.5 ? 30 : z < 7 ? 10 : z < 24 ? 5 : z < 70 ? 2 : 1; }
  function drawBase(view) {
    const dpr = MS.dpr;
    const bw = Math.ceil(view.w * 1.5);
    const bh = Math.ceil(view.h * 1.5);
    if (!MS.base) { MS.base = document.createElement('canvas'); MS.baseCtx = MS.base.getContext('2d'); }
    if (MS.base.width !== Math.round(bw * dpr) || MS.base.height !== Math.round(bh * dpr)) { MS.base.width = Math.round(bw * dpr); MS.base.height = Math.round(bh * dpr); }
    const g = MS.baseCtx;
    const s = view.s;
    const vx = view.cx - bw / (2 * s);
    const vy = view.cy - bh / (2 * s);
    const px = (n) => n / s;
    const z = view.zoom;
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.fillStyle = '#040a14';
    g.fillRect(0, 0, MS.base.width, MS.base.height);
    g.setTransform(dpr * s, 0, 0, dpr * s, -dpr * s * vx, -dpr * s * vy);
    // ocean
    const og = g.createLinearGradient(0, 0, 0, MAP_H);
    og.addColorStop(0, '#0b2038'); og.addColorStop(0.45, '#0a2a47'); og.addColorStop(1, '#08203a');
    g.fillStyle = og;
    g.fillRect(-30000, -30000, 70000, 70000);
    // graticule
    if (uiState.mapLayers.grid) {
      const step = gratStep(z);
      g.lineWidth = px(0.7);
      g.strokeStyle = 'rgba(125,175,225,0.11)';
      g.beginPath();
      for (let lon = -180; lon <= 180; lon += step) { const x = (lon + 180) * GP.K; g.moveTo(x, 0); g.lineTo(x, MAP_H); }
      for (let lat = Math.ceil(GP.bot / step) * step; lat <= GP.top; lat += step) { const y = geoProj(0, lat)[1]; g.moveTo(0, y); g.lineTo(MAP_W, y); }
      g.stroke();
      g.setLineDash([px(6), px(5)]);
      g.lineWidth = px(0.9);
      [[0, 'rgba(250,204,21,0.30)'], [23.44, 'rgba(250,204,21,0.14)'], [-23.44, 'rgba(250,204,21,0.14)'], [66.56, 'rgba(125,211,252,0.16)'], [-66.56, 'rgba(125,211,252,0.16)']].forEach(([lat, col]) => {
        if (lat < GP.bot || lat > GP.top) return;
        const y = geoProj(0, lat)[1];
        g.strokeStyle = col; g.beginPath(); g.moveTo(0, y); g.lineTo(MAP_W, y); g.stroke();
      });
      g.setLineDash([]);
    }
    // coastal shelf glow (cached blurred land mask, world space)
    const lowLod = z < 3;
    const ALL = lowLod ? mapGeo.allLandLow : mapGeo.allLand;
    const GLAND = lowLod ? mapGeo.groupLandLow : mapGeo.groupLand;
    if (mapGeo.shelf) { g.globalAlpha = 0.34; g.drawImage(mapGeo.shelf, 0, 0, MAP_W, MAP_H); g.globalAlpha = 1; }
    // neutral land
    g.fillStyle = '#24344a';
    g.fill(ALL);
    mapGeo.countries.forEach((c) => { if (!c.g) { g.fillStyle = c.tint; g.fill(lowLod ? c.low : c.path); } });
    // territory
    if (uiState.mapLayers.territory) {
      const terr = buildTerritory();
      updateOwnership();
      Object.keys(terr).forEach((gk) => {
        const T = terr[gk];
        g.save();
        g.clip(GLAND[gk]);
        Object.keys(T.fills).forEach((col) => {
          g.fillStyle = col; g.strokeStyle = col; g.lineWidth = px(0.8);
          g.fill(T.fills[col]); g.stroke(T.fills[col]);
        });
        T.hatch.forEach((hc) => { g.fillStyle = hatchPattern(g, hc.color, s, dpr); g.fill(hc.path); });
        if (z >= 1.8) { g.strokeStyle = 'rgba(8,16,30,0.28)'; g.lineWidth = px(0.8); g.setLineDash([px(4), px(3)]); g.stroke(T.prov); g.setLineDash([]); }
        g.strokeStyle = 'rgba(5,10,20,0.85)'; g.lineWidth = px(4.2); g.stroke(T.frontier);
        g.strokeStyle = 'rgba(255,236,170,0.95)'; g.lineWidth = px(1.8); g.stroke(T.frontier);
        g.restore();
      });
    }
    // borders & coastline
    g.strokeStyle = 'rgba(6,12,24,0.92)';
    g.lineWidth = Math.max(px(0.8), 0.18);
    g.stroke(ALL);
    // lakes & rivers
    g.fillStyle = '#0b2745'; g.fill(mapGeo.lakes);
    g.strokeStyle = 'rgba(100,170,225,0.45)'; g.lineWidth = px(0.8); g.stroke(mapGeo.lakes);
    if (uiState.mapLayers.rivers && z >= 2.6) {
      g.strokeStyle = 'rgba(70,150,215,0.65)'; g.lineWidth = px(Math.min(1.8, 0.8 + z / 60)); g.stroke(mapGeo.rivers);
    }
    // world frame
    g.strokeStyle = 'rgba(148,163,184,0.22)'; g.lineWidth = px(1); g.setLineDash([px(8), px(6)]); g.strokeRect(0, 0, MAP_W, MAP_H); g.setLineDash([]);
    MS.baseInfo = { vx, vy, s, bw, bh, dpr };
  }

  // ---------- entity gathering + OVERLAY ----------
  const RANK_GATE = { 6: 0, 5: 1.3, 4: 2.8, 3: 4.8, 2: 7.5, 1: 9 };
  function cityRank(c) { return c.isCapital ? 6 : Math.max(1, Math.min(5, c.urbanLevel || 2)); }
  function rrect(g, x, y, w, h, r) {
    g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
  }
  function starPath(g, cx, cy, R) {
    g.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 ? R * 0.45 : R;
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      g.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
    }
    g.closePath();
  }
  function median(a) { const b = a.slice().sort((x, y) => x - y); return b[Math.floor(b.length / 2)]; }

  function renderOverlay(view, light) {
    const g = MS.ctx;
    const dpr = MS.dpr;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    const s = view.s;
    const z = view.zoom;
    const L = uiState.mapLayers;
    const W = view.w;
    const H = view.h;
    const SX = (x) => (x - view.vx) * s;
    const SY = (y) => (y - view.vy) * s;
    const inView = (x, y, m) => x > -m && x < W + m && y > -m && y < H + m;
    const selType = uiState.selectedMapEntityType;
    const selId = uiState.selectedMapEntityId;
    const zf = 1 + Math.min(z, 40) / 55;
    const hits = [];
    const pulses = [];
    const labels = [];
    const occupied = []; // collision rects for dots
    const states = world.states;

    // --- connecting lines: trade/logistics routes, convoys, field-army targets, sorties, carrier radius ---
    if (!light) {
      if (L.routes && z >= 1.6) {
        g.save();
        const drawnPairs = new Set();
        Object.values(world.cities).forEach((c) => {
          if (!c.strategicRoutes || (c.tier > 2 && z < 3.5)) return;
          const pA = cityDisp(c);
          const ax = SX(pA[0]), ay = SY(pA[1]);
          if (!inView(ax, ay, 80)) return;
          c.strategicRoutes.forEach((rt) => {
            const o = world.cities[rt.toCityId];
            if (!o) return;
            const pairKey = c.id < o.id ? c.id + '_' + o.id : o.id + '_' + c.id;
            if (drawnPairs.has(pairKey)) return;
            drawnPairs.add(pairKey);
            const pB = cityDisp(o);
            const bx = SX(pB[0]), by = SY(pB[1]);
            const isSea = rt.type.includes('Maritime');
            if (isSea && z > 6) return;
            g.strokeStyle = isSea ? 'rgba(56,189,248,0.28)' : rt.type.includes('Rail') ? 'rgba(250,204,21,0.32)' : 'rgba(148,163,184,0.22)';
            g.lineWidth = isSea ? 1.1 : 1.0;
            g.setLineDash(isSea ? [5, 5] : [3, 3]);
            g.beginPath(); g.moveTo(ax, ay); g.lineTo(bx, by); g.stroke();
          });
        });
        g.setLineDash([]);
        g.restore();
      }
      if (L.intel) {
        (world.intelligenceOps || []).slice(0, 18).forEach((op) => {
          const stS = world.states[op.sponsorStateId];
          const stT = world.states[op.targetStateId];
          if (!stS || !stT || !stS.mapCenter || !stT.mapCenter) return;
          const a = gameToDisp(stS.mapCenter.x, stS.mapCenter.y);
          const b = gameToDisp(stT.mapCenter.x, stT.mapCenter.y);
          const ax = SX(a[0]), ay = SY(a[1]), bx = SX(b[0]), by = SY(b[1]);
          if (!inView(ax, ay, 80) && !inView(bx, by, 80)) return;
          g.save();
          g.strokeStyle = op.detected ? 'rgba(244,63,94,0.65)' : 'rgba(168,85,247,0.45)';
          g.lineWidth = op.detected ? 1.6 : 1.1;
          g.setLineDash([3, 5]);
          g.beginPath(); g.moveTo(ax, ay); g.lineTo(bx, by); g.stroke();
          const mx = (ax + bx) * 0.5, my = (ay + by) * 0.5;
          g.fillStyle = op.detected ? '#f43f5e' : '#c084fc';
          g.font = '10px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
          g.fillText('🕵', mx, my);
          g.restore();
        });
      }
      if (L.alliances_lines) {
        (world.alliances || []).slice(0, 8).forEach((al) => {
          const lead = world.states[al.leaderId || al.members[0]];
          if (!lead || !lead.mapCenter) return;
          const a = gameToDisp(lead.mapCenter.x, lead.mapCenter.y);
          const ax = SX(a[0]), ay = SY(a[1]);
          (al.members || []).forEach((mId) => {
            if (mId === lead.id) return;
            const mem = world.states[mId];
            if (!mem || !mem.mapCenter) return;
            const b = gameToDisp(mem.mapCenter.x, mem.mapCenter.y);
            const bx = SX(b[0]), by = SY(b[1]);
            g.save();
            g.strokeStyle = 'rgba(56,189,248,0.28)';
            g.lineWidth = 1.0;
            g.setLineDash([6, 4]);
            g.beginPath(); g.moveTo(ax, ay); g.lineTo(bx, by); g.stroke();
            g.restore();
          });
        });
      }
      if (L.convoys) {
        let drawn = 0;
        (world.convoys || []).forEach((cv) => {
          if (drawn > 260) return;
          const a = gameToDisp(cv.fromX, cv.fromY); const b = gameToDisp(cv.toX, cv.toY); const p = gameToDisp(cv.x, cv.y);
          const ax = SX(a[0]), ay = SY(a[1]), bx = SX(b[0]), by = SY(b[1]), cx = SX(p[0]), cy = SY(p[1]);
          if (!inView(cx, cy, 30) && !inView(ax, ay, 30) && !inView(bx, by, 30)) return;
          drawn++;
          const col = cv.type === 'naval_oiler' ? '#38bdf8' : '#facc15';
          g.strokeStyle = col; g.globalAlpha = 0.45; g.lineWidth = 1; g.setLineDash([4, 4]);
          g.beginPath(); g.moveTo(ax, ay); g.lineTo(bx, by); g.stroke(); g.setLineDash([]); g.globalAlpha = 1;
          g.fillStyle = '#0f172a'; g.strokeStyle = col; g.lineWidth = 1.4;
          g.beginPath(); g.arc(cx, cy, 3.2, 0, 6.283); g.fill(); g.stroke();
        });
      }
      if (L.fleets) {
        (world.sorties || []).forEach((so) => {
          const a = gameToDisp(so.fromX, so.fromY); const b = gameToDisp(so.toX, so.toY);
          g.strokeStyle = '#f43f5e'; g.lineWidth = 1.6; g.setLineDash([5, 4]);
          g.beginPath(); g.moveTo(SX(a[0]), SY(a[1])); g.lineTo(SX(b[0]), SY(b[1])); g.stroke(); g.setLineDash([]);
          g.fillStyle = 'rgba(244,63,94,0.3)'; g.beginPath(); g.arc(SX(b[0]), SY(b[1]), 6, 0, 6.283); g.fill(); g.stroke();
        });
      }
    }

    // --- fronts ---
    if (L.fronts) {
      (world.wars || []).forEach((w) => {
    // PR-304: pre-hydrated by Engine.hydrateAllWorldSubsystems (zero UI read-path mutation)
        (w.fronts || []).forEach((fr, fIdx) => {
          const p = gameToDisp(fr.x, fr.y);
          const x = SX(p[0]), y = SY(p[1]);
          if (!inView(x, y, 30)) return;
          g.fillStyle = 'rgba(225,29,72,0.30)'; g.strokeStyle = '#fb7185'; g.lineWidth = 1.5;
          g.beginPath(); g.arc(x, y, 9 * zf, 0, 6.283); g.fill(); g.stroke();
          g.font = `${11 * zf}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff';
          g.fillText('⚔', x, y + 0.5);
          pulses.push({ x, y, r: 10 * zf, color: '#fb7185' });
          labels.push({ x, y: y - 14, text: `#${fIdx + 1} ${fr.controlPct}%`, prio: 260, color: '#fecdd3', size: 10, bold: true, noCollide: z < 3 });
        });
      });
    }

    // --- selected carrier radius ---
    const carriers = Object.values(world.carriers);
    if (L.fleets) {
      carriers.forEach((csg) => {
        const isSel = selType === 'carrier' && selId === csg.id;
        if (!isSel && z < 4) return;
        const p = gameToDisp(csg.x, csg.y);
        const q = gameToDisp(csg.x + csg.combatRadius, csg.y);
        const rr = Math.max(8, Math.hypot(q[0] - p[0], q[1] - p[1]) * s);
        const col = (states[csg.stateId] || {}).color || '#38bdf8';
        g.strokeStyle = col; g.globalAlpha = isSel ? 0.8 : 0.3; g.lineWidth = isSel ? 1.6 : 1; g.setLineDash([6, 5]);
        g.fillStyle = col;
        g.beginPath(); g.arc(SX(p[0]), SY(p[1]), rr, 0, 6.283);
        g.globalAlpha = isSel ? 0.08 : 0.03; g.fill(); g.globalAlpha = isSel ? 0.8 : 0.3; g.stroke(); g.setLineDash([]); g.globalAlpha = 1;
      });
    }
    if (L.armies) {
      Object.values(world.fieldArmies || {}).forEach((fa) => {
        const tc = fa.targetCityId ? world.cities[fa.targetCityId] : null;
        if (!tc) return;
        const a = gameToDisp(fa.x, fa.y); const b = cityDisp(tc);
        const st = states[fa.stateId];
        g.strokeStyle = st ? st.color : '#f43f5e'; g.globalAlpha = 0.7; g.lineWidth = 1.5; g.setLineDash([5, 4]);
        g.beginPath(); g.moveTo(SX(a[0]), SY(a[1])); g.lineTo(SX(b[0]), SY(b[1])); g.stroke(); g.setLineDash([]); g.globalAlpha = 1;
      });
    }

    // --- cities (LOD + collision thinning) ---
    const cityList = Object.values(world.cities).map((c) => {
      const p = cityDisp(c);
      return { c, rank: cityRank(c), dx: p[0], dy: p[1], x: SX(p[0]), y: SY(p[1]) };
    }).sort((a, b) => b.rank - a.rank || (b.c.economy || 0) - (a.c.economy || 0));
    const accepted = [];
    cityList.forEach((it) => {
      const c = it.c;
      const sel = selType === 'city' && selId === c.id;
      const tracked = isTracked('city:' + c.id);
      const special = sel || tracked || c.isFrontline || c.isOccupied;
      const onScreen = inView(it.x, it.y, 20);
      const baseR = (it.rank === 6 ? 5.4 : it.rank === 5 ? 4.3 : it.rank === 4 ? 3.5 : it.rank === 3 ? 3 : 2.5) * zf;
      let shown = false;
      if (L.cities && onScreen) {
        const gate = RANK_GATE[it.rank];
        if (z >= gate || special) {
          const minD = special ? 0 : baseR + 5;
          let host = null;
          for (let k = 0; k < accepted.length; k++) {
            const A = accepted[k];
            if (Math.abs(A.x - it.x) < minD + A.r && Math.abs(A.y - it.y) < minD + A.r && Math.hypot(A.x - it.x, A.y - it.y) < minD + A.r) { host = A; break; }
          }
          if (!host) { shown = true; it.r = baseR; it.hidden = 0; accepted.push(it); }
          else host.hidden = (host.hidden || 0) + 1;
        }
      }
      it.shown = shown;
      hits.push({ kind: 'city', id: c.id, sx: it.x, sy: it.y, dx: it.dx, dy: it.dy, shown, rank: it.rank, title: mapCityName(c), tracked });
    });
    // draw city dots
    accepted.forEach((it) => {
      const c = it.c;
      const col = cityBaseColor(c);
      const sel = selType === 'city' && selId === c.id;
      const tracked = isTracked('city:' + c.id);
      const r = it.r;
      if (c.isFrontline) { g.strokeStyle = '#f43f5e'; g.lineWidth = 1.4; g.setLineDash([3, 3]); g.beginPath(); g.arc(it.x, it.y, r + 5, 0, 6.283); g.stroke(); g.setLineDash([]); pulses.push({ x: it.x, y: it.y, r: r + 5, color: '#f43f5e' }); }
      if (c.isOccupied && states[c.originalOwnerId]) { g.strokeStyle = states[c.originalOwnerId].color; g.lineWidth = 2; g.setLineDash([3, 2]); g.beginPath(); g.arc(it.x, it.y, r + 3.5, 0, 6.283); g.stroke(); g.setLineDash([]); if ((c.unrest || 0) >= 80) pulses.push({ x: it.x, y: it.y, r: r + 4, color: '#ef4444' }); }
      g.fillStyle = col; g.strokeStyle = sel ? '#fff' : 'rgba(6,12,24,0.95)'; g.lineWidth = sel ? 2.2 : 1.3;
      if (it.rank === 6) { starPath(g, it.x, it.y, r + 1.6); g.fill(); g.stroke(); }
      else { g.beginPath(); g.arc(it.x, it.y, r, 0, 6.283); g.fill(); g.stroke(); }
      if (tracked) { g.strokeStyle = '#34d399'; g.lineWidth = 1.4; g.beginPath(); g.arc(it.x, it.y, r + 2.6, 0, 6.283); g.stroke(); }
      if (it.hidden > 0 && z < 9) {
        const bx = it.x + r + 3, by = it.y - r - 3;
        g.fillStyle = 'rgba(15,23,42,0.92)'; g.strokeStyle = 'rgba(148,163,184,0.7)'; g.lineWidth = 1;
        g.beginPath(); g.arc(bx, by, 6.2, 0, 6.283); g.fill(); g.stroke();
        g.fillStyle = '#e2e8f0'; g.font = 'bold 8px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('+' + it.hidden, bx, by + 0.5);
      }
      occupied.push({ x: it.x - r - 2, y: it.y - r - 2, w: 2 * r + 4, h: 2 * r + 4 });
      if (sel) pulses.push({ x: it.x, y: it.y, r: r + 4, color: '#fde047', sel: true });
      const rankLabelGate = it.rank === 6 ? 2.0 : RANK_GATE[it.rank] + 1.6;
      if (L.labels && (z >= rankLabelGate || sel || tracked)) {
        labels.push({ x: it.x, y: it.y, r: r + 2, text: mapCityName(c), prio: sel ? 1000 : tracked ? 600 : 100 + it.rank * 12, color: it.rank === 6 ? '#f8fafc' : '#dbe7f5', size: it.rank === 6 ? 11.5 : 10.5, bold: it.rank >= 5 || sel, attach: true, force: sel });
      }
    });

    // --- camps / airbases ---
    const campList = Object.values(world.camps);
    if (L.bases) {
      campList.forEach((camp) => {
        const p = campDisp(camp);
        const x = SX(p[0]), y = SY(p[1]);
        const sel = selType === 'camp' && selId === camp.id;
        const tracked = isTracked('camp:' + camp.id);
        const show = (z >= 4.5 || sel || tracked) && inView(x, y, 20);
        hits.push({ kind: 'camp', id: camp.id, sx: x, sy: y, dx: p[0], dy: p[1], shown: show, rank: 0, title: mapCampName(camp), tracked });
        if (!show) return;
        const col = (states[camp.stateId] || {}).color || '#94a3b8';
        const hs = 6.2 * zf;
        g.fillStyle = '#0b1424'; g.strokeStyle = sel ? '#fff' : col; g.lineWidth = sel ? 2.2 : 1.6;
        rrect(g, x - hs, y - hs, hs * 2, hs * 2, 2.5); g.fill(); g.stroke();
        g.font = `${hs * 1.35}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = col;
        g.fillText(camp.type === 'airbase' ? '✈' : camp.type === 'naval_base' ? '⚓' : camp.type === 'missile_base' ? '🚀' : camp.type === 'intel_base' ? '📡' : camp.type === 'logistics_base' ? '📦' : camp.type === 'training_base' ? '🎓' : camp.type === 'temp_camp' ? '⛺' : '🛡', x, y + 0.6);
        occupied.push({ x: x - hs, y: y - hs, w: hs * 2, h: hs * 2 });
        if (sel) pulses.push({ x, y, r: hs + 3, color: '#fde047', sel: true });
        if (L.labels && (z >= 9 || sel || tracked)) labels.push({ x, y, r: hs + 2, text: mapCampName(camp), prio: sel ? 1000 : 80, color: '#cbd5e1', size: 10, attach: true, force: sel });
      });
    }

    // --- carriers ---
    if (L.fleets) {
      carriers.forEach((csg) => {
        const p = gameToDisp(csg.x, csg.y);
        const x = SX(p[0]), y = SY(p[1]);
        const sel = selType === 'carrier' && selId === csg.id;
        const tracked = isTracked('carrier:' + csg.id);
        const show = inView(x, y, 30);
        hits.push({ kind: 'carrier', id: csg.id, sx: x, sy: y, dx: p[0], dy: p[1], shown: show, rank: 9, title: csg.name.replace('CSG-', ''), tracked });
        if (!show) return;
        const st = states[csg.stateId];
        const col = st ? st.color : '#38bdf8';
        const w = 11 * zf, h = 4.4 * zf;
        g.fillStyle = '#081426'; g.strokeStyle = sel ? '#facc15' : col; g.lineWidth = sel ? 2.4 : 1.7;
        g.beginPath(); g.moveTo(x - w, y - h * 0.2); g.lineTo(x - w * 0.7, y + h); g.lineTo(x + w * 0.85, y + h); g.lineTo(x + w, y - h * 0.2); g.closePath(); g.fill(); g.stroke();
        g.fillStyle = col; g.globalAlpha = 0.85; g.fillRect(x - w * 0.55, y - h * 0.7, w * 1.1, h * 0.6); g.globalAlpha = 1;
        g.fillStyle = '#cbd5e1'; g.fillRect(x + w * 0.2, y - h * 1.7, w * 0.22, h * 1.1);
        g.font = `${h * 2.3}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillStyle = '#fff'; g.fillText(st ? st.flag || '' : '', x - w * 0.25, y - h * 1.8);
        occupied.push({ x: x - w, y: y - h * 3, w: w * 2, h: h * 4.4 });
        if (sel) pulses.push({ x, y, r: w + 3, color: '#fde047', sel: true });
        if (tracked) { g.strokeStyle = '#34d399'; g.lineWidth = 1.4; g.beginPath(); g.arc(x, y, w + 3, 0, 6.283); g.stroke(); }
        if (L.labels) labels.push({ x, y: y + h + 2, text: csg.name.replace('CSG-', '').replace(/^\d+\s*/, ''), prio: sel ? 1000 : 400, color: '#fde68a', size: 10, bold: true, below: true, force: sel });
      });
    }

    // --- field armies ---
    if (L.armies) {
      Object.values(world.fieldArmies || {}).forEach((fa) => {
        const p = gameToDisp(fa.x, fa.y);
        const x = SX(p[0]), y = SY(p[1]);
        const sel = selType === 'army' && selId === fa.id;
        const show = inView(x, y, 30);
        hits.push({ kind: 'army', id: fa.id, sx: x, sy: y, dx: p[0], dy: p[1], shown: show, rank: 8, title: fa.name, tracked: false });
        if (!show) return;
        const col = (states[fa.stateId] || {}).color || '#f43f5e';
        const r = 7.2 * zf;
        g.fillStyle = '#0b1220'; g.strokeStyle = sel ? '#fde047' : col; g.lineWidth = sel ? 2.4 : 1.8;
        g.beginPath(); g.moveTo(x, y - r); g.lineTo(x + r, y); g.lineTo(x, y + r); g.lineTo(x - r, y); g.closePath(); g.fill(); g.stroke();
        g.font = `${r * 1.1}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.fillText('⚔', x, y + 0.5);
        occupied.push({ x: x - r, y: y - r, w: r * 2, h: r * 2 });
        if (sel) pulses.push({ x, y, r: r + 3, color: '#fde047', sel: true });
        if (L.labels) labels.push({ x, y: y + r + 2, text: `${Math.round(fa.troops / 1000)}k`, prio: sel ? 1000 : 300, color: col, size: 10, bold: true, below: true, force: sel });
      });
    }

    // --- non-entity selection marker (state territory / point) ---
    if (selType === 'point' && uiState.mapPoint) {
      const x = SX(uiState.mapPoint.dx), y = SY(uiState.mapPoint.dy);
      g.strokeStyle = '#fde047'; g.lineWidth = 1.8;
      g.beginPath(); g.arc(x, y, 7, 0, 6.283); g.moveTo(x - 12, y); g.lineTo(x - 4, y); g.moveTo(x + 4, y); g.lineTo(x + 12, y); g.moveTo(x, y - 12); g.lineTo(x, y - 4); g.moveTo(x, y + 4); g.lineTo(x, y + 12); g.stroke();
      pulses.push({ x, y, r: 8, color: '#fde047', sel: true });
    }

    // --- big names: states / countries / seas (low priority, lower layer feel) ---
    const bigLabels = [];
    if (L.labels) {
      const stateAlpha = Math.max(0, Math.min(1, (10 - z) / 4));
      if (stateAlpha > 0.02) {
        const byState = {};
        Object.values(world.cities).forEach((c) => { const p = cityDisp(c); (byState[c.stateId] || (byState[c.stateId] = { xs: [], ys: [] })); byState[c.stateId].xs.push(p[0]); byState[c.stateId].ys.push(p[1]); });
        Object.keys(byState).forEach((sid) => {
          const st = states[sid];
          if (!st) return;
          const b = byState[sid];
          let mx = median(b.xs), my = median(b.ys);
          const x = SX(mx), y = SY(my);
          if (!inView(x, y, 60)) return;
          bigLabels.push({ x, y, text: `${st.flag || ''} ${Engine.shortNameTh(st)}`.trim(), prio: 300 + Math.min(b.xs.length, 30), color: mixHex(st.color, '#ffffff', 0.55), size: 13 + Math.min(4, b.xs.length / 6), bold: true, alpha: stateAlpha, spaced: true, center: true, offsets: [12, -16, 28, -32] });
        });
      }
      if (z >= 2.4) {
        const ca = Math.min(1, (z - 2.4) / 2);
        mapGeo.countries.forEach((c) => {
          const aPx = c.area * s * s;
          if (aPx < 5200) return;
          const x = SX(c.lx), y = SY(c.ly);
          if (!inView(x, y, 40)) return;
          const own = c.g ? '' : '';
          bigLabels.push({ x, y, text: c.name, prio: c.g ? 40 : 55, color: c.g ? 'rgba(226,232,240,0.9)' : 'rgba(148,163,184,0.95)', size: Math.max(9.5, Math.min(14, Math.sqrt(aPx) / 11)), alpha: ca * 0.9, center: true, spaced: true, offsets: [0, 14, -14] });
        });
      }
      const seaA = Math.max(0, Math.min(1, (8 - z) / 3));
      if (seaA > 0.03) {
        GEO.seas.forEach((sn) => {
          const x = SX(sn[1]), y = SY(sn[2]);
          if (!inView(x, y, 60)) return;
          bigLabels.push({ x, y, text: sn[0], prio: 10 + sn[3], color: 'rgba(125,185,235,0.9)', size: 9.5 + sn[3] * 1.3, alpha: seaA * 0.9, center: true, spaced: true, offsets: [0, 14, -14] });
        });
      }
    }

    // --- label placement ---
    const placed = occupied.slice();
    const hit = (r) => { for (let i = 0; i < placed.length; i++) { const p = placed[i]; if (r.x < p.x + p.w && r.x + r.w > p.x && r.y < p.y + p.h && r.y + r.h > p.y) return true; } return false; };
    const measure = (lb) => {
      g.font = `${lb.italic ? 'italic ' : ''}${lb.bold ? 'bold ' : ''}${lb.size}px 'Noto Sans Thai', sans-serif`;
      let w = g.measureText(lb.text).width;
      if (lb.spaced) w += lb.text.length * 0.8;
      return w;
    };
    const drawLabel = (lb, x, y, w) => {
      g.globalAlpha = lb.alpha == null ? 1 : lb.alpha;
      g.font = `${lb.italic ? 'italic ' : ''}${lb.bold ? 'bold ' : ''}${lb.size}px 'Noto Sans Thai', sans-serif`;
      g.textBaseline = 'middle'; g.textAlign = 'left';
      if (g.letterSpacing !== undefined) g.letterSpacing = lb.spaced ? '0.8px' : '0px';
      g.lineJoin = 'round'; g.lineWidth = 3.2; g.strokeStyle = 'rgba(4,10,20,0.88)';
      g.strokeText(lb.text, x, y);
      g.fillStyle = lb.color; g.fillText(lb.text, x, y);
      if (g.letterSpacing !== undefined) g.letterSpacing = '0px';
      g.globalAlpha = 1;
    };
    const place = (lb) => {
      const w = measure(lb);
      const h = lb.size + 4;
      let cands;
      if (lb.center && lb.offsets) cands = lb.offsets.map((o) => [lb.x - w / 2, lb.y - h / 2 + o]);
      else if (lb.center) cands = [[lb.x - w / 2, lb.y - h / 2]];
      else if (lb.below) cands = [[lb.x - w / 2, lb.y], [lb.x - w / 2, lb.y - h * 2.4]];
      else if (lb.attach) { const r = lb.r || 5; cands = [[lb.x + r + 2, lb.y - h / 2], [lb.x - w / 2, lb.y - r - h - 1], [lb.x - w - r - 2, lb.y - h / 2], [lb.x - w / 2, lb.y + r + 1]]; }
      else cands = [[lb.x - w / 2, lb.y - h / 2]];
      for (let i = 0; i < cands.length; i++) {
        const rect = { x: cands[i][0] - 2, y: cands[i][1] - 1, w: w + 4, h };
        if (rect.x > W || rect.x + rect.w < 0 || rect.y > H || rect.y + rect.h < 0) continue;
        if (!lb.force && hit(rect)) continue;
        placed.push(rect);
        drawLabel(lb, cands[i][0], cands[i][1] + h / 2 - 1, w);
        return true;
      }
      return false;
    };
    if (!light) {
      bigLabels.sort((a, b) => b.prio - a.prio).forEach(place);
      labels.sort((a, b) => b.prio - a.prio).forEach(place);
    }
    MS.hits = hits;
    MS.pulses = pulses;

    // --- HUD: scale bar + center coordinates ---
    drawHud(g, view);
    if (L.minimap && z >= 2.2) drawMinimap(g, view);
    else MS.miniRect = null;
  }
  function drawHud(g, view) {
    const s = view.s;
    const cg = geoUnproj(view.cx, view.cy);
    const kmPerUnit = 5.566 * Math.cos(cg.lat * DEG);
    const targets = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000, 10000];
    let km = targets[0];
    for (let i = 0; i < targets.length; i++) { if ((targets[i] / kmPerUnit) * s <= 110) km = targets[i]; }
    const len = (km / kmPerUnit) * s;
    const x0 = 10;
    const y0 = view.h - 14;
    g.globalAlpha = 0.92;
    g.fillStyle = 'rgba(4,10,20,0.62)';
    rrect(g, 5, y0 - 18, len + 22 + 78, 30, 6); g.fill();
    g.strokeStyle = '#e2e8f0'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(x0, y0 - 5); g.lineTo(x0, y0); g.lineTo(x0 + len, y0); g.lineTo(x0 + len, y0 - 5); g.stroke();
    g.fillStyle = '#e2e8f0'; g.font = '10px sans-serif'; g.textAlign = 'left'; g.textBaseline = 'alphabetic';
    g.fillText(km >= 1000 ? (km / 1000) + ' พันกม.' : km + ' กม.', x0, y0 - 8);
    g.fillStyle = '#7dd3fc'; g.fillText(`${Math.abs(cg.lat).toFixed(1)}°${cg.lat >= 0 ? 'N' : 'S'} ${Math.abs(cg.lon).toFixed(1)}°${cg.lon >= 0 ? 'E' : 'W'}`, x0 + len + 8, y0 - 1);
    g.globalAlpha = 1;
  }
  function drawMinimap(g, view) {
    const mw = Math.min(120, view.w * 0.3);
    const mh = mw * MAP_H / MAP_W;
    const x = view.w - mw - 8;
    const y = view.h - mh - 8;
    g.globalAlpha = 0.9;
    g.drawImage(MS.mini, x, y, mw, mh);
    g.strokeStyle = 'rgba(148,163,184,0.7)'; g.lineWidth = 1; g.strokeRect(x, y, mw, mh);
    const k = mw / MAP_W;
    const rx = x + view.vx * k, ry = y + view.vy * k, rw = (view.w / view.s) * k, rh = (view.h / view.s) * k;
    g.strokeStyle = '#facc15'; g.lineWidth = 1.4;
    const cx0 = Math.max(x, rx), cy0 = Math.max(y, ry), cx1 = Math.min(x + mw, rx + rw), cy1 = Math.min(y + mh, ry + rh);
    if (cx1 > cx0 && cy1 > cy0) g.strokeRect(cx0, cy0, Math.max(2, cx1 - cx0), Math.max(2, cy1 - cy0));
    g.globalAlpha = 1;
    MS.miniRect = { x, y, w: mw, h: mh };
  }

  // ---------- main render ----------
  function renderTacticalMap() {
    if (!MS.cv || !ensureCanvasSize()) return;
    initGeo();
    clampCamera();
    const m = mapMetrics();
    const view = { w: MS.w, h: MS.h, s: m.s, zoom: uiState.camera.zoom, cx: uiState.camera.cx, cy: uiState.camera.cy, vx: m.vx, vy: m.vy };
    const zr = document.getElementById('mapZoomLevelDisplay');
    if (zr) zr.textContent = (view.zoom < 10 ? view.zoom.toFixed(1) : Math.round(view.zoom)) + 'x';
    // base layer cache key
    const L = uiState.mapLayers;
    let own = '';
    if (L.territory) { buildTerritory(); updateOwnership(); own = MS.ownSig.length + ':' + hashStr(MS.ownSig); }
    const key = [view.cx.toFixed(2), view.cy.toFixed(2), view.zoom.toFixed(3), MS.w, MS.h, MS.dpr, own, L.territory, L.grid, L.rivers, uiState.mapColorMode].join('|');
    if (MS.baseKey !== key && !(MS.gesturing && MS.base)) { drawBase(view); MS.baseKey = key; MS.baseCam = { cx: view.cx, cy: view.cy, s: m.s }; }
    const g = MS.ctx;
    g.setTransform(MS.dpr, 0, 0, MS.dpr, 0, 0);
    g.fillStyle = '#0a2742'; g.fillRect(0, 0, MS.w, MS.h);
    const bi = MS.baseInfo;
    if (bi) {
      const ratio = m.s / bi.s;
      const dx = (bi.vx - m.vx) * m.s;
      const dy = (bi.vy - m.vy) * m.s;
      g.drawImage(MS.base, 0, 0, MS.base.width, MS.base.height, dx, dy, (MS.base.width / MS.dpr) * ratio, (MS.base.height / MS.dpr) * ratio);
    }
    renderOverlay(view, MS.gesturing);
    startFx();
  }
  function hashStr(s) { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 33 + s.charCodeAt(i)) | 0; return h; }

  // ---------- FX layer (pulsing rings) ----------
  function startFx() {
    if (MS.fxRunning) return;
    MS.fxRunning = true;
    const loop = (t) => {
      if (!MS.fx || uiState.mainTab !== 'map' || document.hidden) { MS.fxRunning = false; if (MS.fctx) MS.fctx.clearRect(0, 0, MS.w, MS.h); return; }
      const f = MS.fctx;
      f.setTransform(MS.dpr, 0, 0, MS.dpr, 0, 0);
      f.clearRect(0, 0, MS.w, MS.h);
      const ph = (t % 1500) / 1500;
      MS.pulses.forEach((p) => {
        const rr = p.r + ph * (p.sel ? 12 : 9);
        f.strokeStyle = p.color; f.globalAlpha = (1 - ph) * (p.sel ? 0.95 : 0.7); f.lineWidth = p.sel ? 2 : 1.5;
        f.beginPath(); f.arc(p.x, p.y, rr, 0, 6.283); f.stroke();
      });
      f.globalAlpha = 1;
      setTimeout(() => requestAnimationFrame(loop), 40);
    };
    requestAnimationFrame(loop);
  }

  // ---------- selection & tapping ----------
  function selectMapEntity(kind, id, opts) {
    uiState.selectedMapEntityType = kind;
    uiState.selectedMapEntityId = id;
    if (kind === 'city') {
      uiState.selectedEditCityId = id;
      uiState.dossierCityId = id;
      const c = world.cities[id];
      if (c) pushNavHistory('city', id, `🏙️ ${Engine.cityNameTh(c)}`);
    } else if (kind === 'camp') {
      uiState.selectedEditCampId = id;
      const cp = world.camps[id];
      if (cp) pushNavHistory('camp', id, `🛡️ ${cp.name.split(' ')[0]}`);
    } else if (kind === 'carrier') {
      uiState.selectedEditCarrierId = id;
      const csg = world.carriers[id];
      if (csg) pushNavHistory('carrier', id, `⚓ ${csg.name.replace('CSG-', '')}`);
    }
    renderTacticalMap();
    renderMapInspector();
    const panel = document.getElementById('map-inspector-panel');
    if (panel && !(opts && opts.noScroll) && !uiState.mapFullscreen) {
      setTimeout(() => panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 30);
    }
  }
  function entityDisp(kind, id) {
    if (kind === 'city' && world.cities[id]) return cityDisp(world.cities[id]);
    if (kind === 'camp' && world.camps[id]) return campDisp(world.camps[id]);
    if (kind === 'carrier' && world.carriers[id]) { const c = world.carriers[id]; return gameToDisp(c.x, c.y); }
    if (kind === 'army' && (world.fieldArmies || {})[id]) { const a = world.fieldArmies[id]; return gameToDisp(a.x, a.y); }
    return null;
  }
  function hitTestMap(clientX, clientY) {
    const m = mapMetrics();
    const sx = clientX - m.left;
    const sy = clientY - m.top;
    const wp = screenToWorld(clientX, clientY, m);
    const R = 26;
    const cand = [];
    (MS.hits || []).forEach((h) => {
      const d = Math.hypot(h.sx - sx, h.sy - sy);
      if (d > R) return;
      cand.push({ h, d, score: d - (h.shown ? 10 : 0) - (h.kind === 'carrier' || h.kind === 'army' ? 6 : 0) - h.rank * 0.4 });
    });
    cand.sort((a, b) => a.score - b.score);
    return { hit: cand.length ? cand[0].h : null, nearby: cand.slice(0, 9).map((c) => c.h), world: wp, sx, sy };
  }
  function handleMapTap(clientX, clientY) {
    const { hit, nearby, world: wp, sx, sy } = hitTestMap(clientX, clientY);
    // minimap jump
    if (MS.miniRect && sx >= MS.miniRect.x && sx <= MS.miniRect.x + MS.miniRect.w && sy >= MS.miniRect.y && sy <= MS.miniRect.y + MS.miniRect.h) {
      focusMapOn(((sx - MS.miniRect.x) / MS.miniRect.w) * MAP_W, ((sy - MS.miniRect.y) / MS.miniRect.h) * MAP_H);
      renderTacticalMap();
      return;
    }
    const coords = dispToGame(wp.x, wp.y);
    if (uiState.addCityMode) {
      if (!isLandAt(wp.x, wp.y)) { showToast('⚠️ แตะบนพื้นดินเท่านั้นเพื่อสร้างเมืองใหม่'); return; }
      const country = countryAt(wp.x, wp.y);
      const stId = (country && country.g && world.states[country.g]) ? country.g : (uiState.dossierStateId || Object.keys(world.states).sort()[0]);
      const st = world.states[stId] || world.states.TH;
      const customName = document.getElementById('inpNewMapCityName')?.value?.trim() || `${st.shortName} New City #${(world.nextId % 89) + 10}`;
      const created = Engine.createCustomCity(world, { stateId: st.id, name: customName, x: coords.x, y: coords.y });
      created.geo = [Math.round(wp.x), Math.round(wp.y)];
      created.geoGroupId = (country && country.g) ? country.g : st.id;
      uiState.addCityMode = false;
      document.getElementById('btnMapToggleAddCity')?.classList.remove('ring-2');
      MS.terrSig = '';
      uiState.selectedMapEntityType = 'city';
      uiState.selectedMapEntityId = created.id;
      renderTacticalMap();
      renderMapInspector();
      renderTopBar();
      showToast(`🏙️ สร้างเมืองใหม่ "${created.name}" (${st.shortName}) ที่ ${fmtLatLon(wp.x, wp.y)} สำเร็จ!`);
      return;
    }
    // PR-304: Pure Observer mode — carrier routing is fully autonomous
    uiState.mapNearby = nearby.filter((n) => !hit || n.kind !== hit.kind || n.id !== hit.id).map((n) => ({ kind: n.kind, id: n.id, title: n.title }));
    if (hit) {
      uiState.mapPoint = null;
      selectMapEntity(hit.kind, hit.id);
      if (uiState.mapClickOpensEntityPage && hit.kind !== 'army') navigateToEntity(`${hit.kind}:${hit.id}`);
      return;
    }
    // empty tap → territory / country / sea info
    const country = countryAt(wp.x, wp.y);
    let owner = null;
    if (country && country.g && MS.terr && MS.terr[country.g]) {
      let bestD = Infinity;
      MS.terr[country.g].cells.forEach((cell) => {
        const c = (cell.cityId && world.cities[cell.cityId]) || cell.c;
        if (!c) return;
        const p = cityDisp(c);
        const d = Math.hypot(p[0] - wp.x, p[1] - wp.y);
        if (d < bestD) { bestD = d; owner = c; }
      });
    }
    uiState.mapPoint = { dx: wp.x, dy: wp.y, countryIso: country ? country.iso : null, countryName: country ? country.name : null, ownerStateId: owner ? owner.stateId : null, nearCityId: owner ? owner.id : null, sea: country ? null : seaNameAtDisp(wp.x, wp.y), land: !!country };
    uiState.selectedMapEntityType = 'point';
    uiState.selectedMapEntityId = 'point';
    renderTacticalMap();
    renderMapInspector();
  }

  // ---------- gestures & toolbar ----------
  function setMapFullscreen(on) {
    uiState.mapFullscreen = on;
    document.getElementById('mapShell')?.classList.toggle('map-fs', on);
    document.body.classList.toggle('map-fs-lock', on);
    const b = document.getElementById('btnMapFullscreen');
    if (b) b.textContent = on ? '✕ ออกจากเต็มจอ' : '⛶ เต็มจอ';
    setTimeout(() => { MS.baseKey = ''; renderTacticalMap(); }, 60);
    setTimeout(() => { MS.baseKey = ''; renderTacticalMap(); }, 320);
  }
  function setupMapCanvasClick() {
    MS.cv = document.getElementById('tacticalMapCanvas');
    MS.fx = document.getElementById('tacticalMapFx');
    MS.wrap = document.getElementById('mapCanvasWrap');
    if (!MS.cv || !MS.wrap) return;
    MS.ctx = MS.cv.getContext('2d');
    MS.fctx = MS.fx.getContext('2d');
    const cv = MS.fx; // top-most element receives events
    cv.style.touchAction = 'none';
    const pts = new Map();
    let gesture = null;
    let inertia = null;
    const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
    const endGestureRender = () => { MS.gesturing = false; MS.baseKey = ''; scheduleMapRender(); };

    cv.addEventListener('pointerdown', (e) => {
      try { cv.setPointerCapture(e.pointerId); } catch (err) {}
      if (inertia) { cancelAnimationFrame(inertia.raf); inertia = null; }
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pts.size === 1) gesture = { type: 'pan', sx: e.clientX, sy: e.clientY, lx: e.clientX, ly: e.clientY, t: Date.now(), moved: false, vx: 0, vy: 0, lt: performance.now() };
      else if (pts.size === 2) { const [a, b] = Array.from(pts.values()); gesture = { type: 'pinch', d0: Math.max(10, dist(a, b)), z0: uiState.camera.zoom, moved: true }; MS.gesturing = true; }
    });
    cv.addEventListener('pointermove', (e) => {
      if (!pts.has(e.pointerId)) { MS.mouse = { x: e.clientX, y: e.clientY }; return; }
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (!gesture) return;
      if (gesture.type === 'pan' && pts.size === 1) {
        if (!gesture.moved && Math.hypot(e.clientX - gesture.sx, e.clientY - gesture.sy) > 6) { gesture.moved = true; MS.gesturing = true; }
        if (!gesture.moved) return;
        const m = mapMetrics();
        const ddx = e.clientX - gesture.lx;
        const ddy = e.clientY - gesture.ly;
        uiState.camera.cx -= ddx / m.s;
        uiState.camera.cy -= ddy / m.s;
        const now = performance.now();
        const dt = Math.max(1, now - gesture.lt);
        gesture.vx = 0.7 * gesture.vx + 0.3 * (ddx / dt);
        gesture.vy = 0.7 * gesture.vy + 0.3 * (ddy / dt);
        gesture.lt = now;
        gesture.lx = e.clientX; gesture.ly = e.clientY;
        clampCamera();
        scheduleMapRender();
      } else if (gesture.type === 'pinch' && pts.size >= 2) {
        const [a, b] = Array.from(pts.values());
        const d = Math.max(10, dist(a, b));
        zoomAt((a.x + b.x) / 2, (a.y + b.y) / 2, gesture.z0 * (d / gesture.d0));
        scheduleMapRender();
      }
    });
    const endPointer = (e) => {
      const had = pts.has(e.pointerId);
      pts.delete(e.pointerId);
      if (!had || !gesture) return;
      if (gesture.type === 'pan' && pts.size === 0) {
        const g0 = gesture;
        gesture = null;
        if (!g0.moved && Date.now() - g0.t < 700 && e.type === 'pointerup') {
          const now = Date.now();
          if (now - MS.lastTapAt < 320 && Math.hypot(e.clientX - MS.lastTapX, e.clientY - MS.lastTapY) < 28) {
            MS.lastTapAt = 0;
            MS.gesturing = false;
            zoomAt(e.clientX, e.clientY, uiState.camera.zoom * 2.2);
            MS.baseKey = '';
            renderTacticalMap();
            return;
          }
          MS.lastTapAt = now; MS.lastTapX = e.clientX; MS.lastTapY = e.clientY;
          MS.gesturing = false;
          handleMapTap(e.clientX, e.clientY);
          return;
        }
        // inertia
        const speed = Math.hypot(g0.vx, g0.vy);
        if (g0.moved && speed > 0.25 && e.type === 'pointerup' && performance.now() - g0.lt < 80) {
          let vx = g0.vx * 16, vy = g0.vy * 16;
          inertia = { raf: 0 };
          const step = () => {
            const m = mapMetrics();
            uiState.camera.cx -= vx / m.s;
            uiState.camera.cy -= vy / m.s;
            vx *= 0.92; vy *= 0.92;
            clampCamera();
            renderTacticalMap();
            if (Math.hypot(vx, vy) > 0.4) inertia.raf = requestAnimationFrame(step);
            else { inertia = null; endGestureRender(); }
          };
          inertia.raf = requestAnimationFrame(step);
        } else endGestureRender();
      } else if (gesture.type === 'pinch') {
        if (pts.size === 1) { const p = Array.from(pts.values())[0]; gesture = { type: 'pan', sx: p.x, sy: p.y, lx: p.x, ly: p.y, t: 0, moved: true, vx: 0, vy: 0, lt: performance.now() }; }
        else if (pts.size === 0) { gesture = null; endGestureRender(); }
      }
    };
    cv.addEventListener('pointerup', endPointer);
    cv.addEventListener('pointercancel', endPointer);
    let wheelTimer = null;
    cv.addEventListener('wheel', (e) => {
      e.preventDefault();
      const factor = e.deltaY < 0 ? 1.2 : 1 / 1.2;
      zoomAt(e.clientX, e.clientY, uiState.camera.zoom * factor);
      MS.gesturing = true;
      scheduleMapRender();
      clearTimeout(wheelTimer);
      wheelTimer = setTimeout(endGestureRender, 140);
    }, { passive: false });

    if (window.ResizeObserver) new ResizeObserver(() => scheduleMapRender()).observe(MS.wrap);
    window.addEventListener('resize', () => scheduleMapRender());
    document.addEventListener('visibilitychange', () => { if (!document.hidden) scheduleMapRender(); });

    const zoomCenter = (f) => {
      const r = MS.cv.getBoundingClientRect();
      zoomAt(r.left + r.width / 2, r.top + r.height / 2, uiState.camera.zoom * f);
      MS.baseKey = '';
      renderTacticalMap();
    };
    document.getElementById('btnMapZoomIn')?.addEventListener('click', () => zoomCenter(1.6));
    document.getElementById('btnMapZoomOut')?.addEventListener('click', () => zoomCenter(1 / 1.6));
    document.getElementById('btnMapZoomReset')?.addEventListener('click', () => {
      uiState.mapRegionFilter = 'ALL';
      const regSel = document.getElementById('selMapRegionFilter');
      if (regSel) regSel.value = 'ALL';
      setCameraToRegion('ALL');
      renderTacticalMap();
    });
    document.getElementById('btnMapFocusSelected')?.addEventListener('click', () => {
      const p = uiState.selectedMapEntityType === 'point' && uiState.mapPoint ? [uiState.mapPoint.dx, uiState.mapPoint.dy] : entityDisp(uiState.selectedMapEntityType, uiState.selectedMapEntityId);
      if (!p) return;
      focusMapOn(p[0], p[1], Math.max(uiState.camera.zoom, 14));
      MS.baseKey = '';
      renderTacticalMap();
    });
    document.getElementById('btnMapToggleAddCity')?.addEventListener('click', () => {
      uiState.addCityMode = !uiState.addCityMode;
      document.getElementById('btnMapToggleAddCity')?.classList.toggle('ring-2', uiState.addCityMode);
      showToast(uiState.addCityMode ? '🎯 แตะบนพื้นดินในแผนที่เพื่อสร้างเมืองใหม่ (ระบบเลือกรัฐตามประเทศที่แตะ)' : 'ยกเลิกโหมดสร้างเมืองใหม่');
    });
    document.getElementById('btnMapFullscreen')?.addEventListener('click', () => setMapFullscreen(!uiState.mapFullscreen));
    document.getElementById('btnMapFsClose')?.addEventListener('click', () => setMapFullscreen(false));
    document.getElementById('btnMapLayers')?.addEventListener('click', () => document.getElementById('mapLayersPanel')?.classList.toggle('hidden'));
    document.querySelectorAll('[data-map-layer]').forEach((b) => {
      const k = b.getAttribute('data-map-layer');
      const paint = () => { b.className = `px-2 py-1 rounded-lg text-[11px] font-bold border ${uiState.mapLayers[k] ? 'bg-sky-600/80 border-sky-400 text-white' : 'bg-slate-900 border-slate-700 text-slate-400'}`; };
      paint();
      b.addEventListener('click', () => { uiState.mapLayers[k] = !uiState.mapLayers[k]; paint(); MS.baseKey = ''; renderTacticalMap(); });
    });
    // search
    const dl = document.getElementById('dlMapSearch');
    const searchMap = {};
    const fillSearch = () => {
      if (!dl) return;
      const opts = [];
      Object.values(world.cities).forEach((c) => { const n = mapCityName(c); searchMap[n] = ['city', c.id]; opts.push(n); });
      Object.values(world.camps).forEach((c) => { const n = mapCampName(c); searchMap[n] = ['camp', c.id]; opts.push(n); });
      Object.values(world.carriers).forEach((c) => { const n = c.name; searchMap[n] = ['carrier', c.id]; opts.push(n); });
      Object.values(world.states).forEach((s) => { const n = Engine.shortNameTh(s); searchMap[n] = ['state', s.id]; opts.push(n); });
      dl.innerHTML = opts.map((o) => `<option value="${String(o).replace(/"/g, '&quot;')}"></option>`).join('');
    };
    fillSearch();
    const doSearch = () => {
      const inp = document.getElementById('inpMapSearch');
      const q = inp && inp.value.trim();
      if (!q) return;
      let hit = searchMap[q];
      if (!hit) { const k = Object.keys(searchMap).find((n) => n.toLowerCase().includes(q.toLowerCase())); if (k) hit = searchMap[k]; }
      if (!hit) { showToast('ไม่พบ "' + q + '" บนแผนที่'); return; }
      if (hit[0] === 'state') {
        const cs = Object.values(world.cities).filter((c) => c.stateId === hit[1]);
        if (!cs.length) return;
        const xs = cs.map((c) => cityDisp(c)[0]); const ys = cs.map((c) => cityDisp(c)[1]);
        const w = Math.max(60, Math.max(...xs) - Math.min(...xs)); const h = Math.max(40, Math.max(...ys) - Math.min(...ys));
        focusMapOn((Math.max(...xs) + Math.min(...xs)) / 2, (Math.max(...ys) + Math.min(...ys)) / 2, Math.min((MS.w / MAP_W) ? (MS.w / (w * 1.5)) / (MS.w / MAP_W) : 6, (MS.h / (h * 1.6)) / (MS.w / MAP_W)));
        uiState.mapNearby = [];
        selectMapEntity('city', cs.sort((a, b) => (b.isCapital ? 1 : 0) - (a.isCapital ? 1 : 0))[0].id, { noScroll: true });
        return;
      }
      const p = entityDisp(hit[0], hit[1]);
      if (p) { focusMapOn(p[0], p[1], Math.max(uiState.camera.zoom, 16)); uiState.mapNearby = []; selectMapEntity(hit[0], hit[1], { noScroll: true }); }
    };
    document.getElementById('btnMapSearch')?.addEventListener('click', doSearch);
    document.getElementById('inpMapSearch')?.addEventListener('change', doSearch);
    document.getElementById('inpMapSearch')?.addEventListener('keydown', (e) => { if (e.key === 'Enter') doSearch(); });
    setTimeout(() => { setCameraToRegion('ALL'); const rs = document.getElementById('selMapRegionFilter'); if (rs) rs.value = 'ALL'; renderTacticalMap(); }, 30);
  }

  // =========================================================================
  // MAP INSPECTOR PANEL (With Deep Dossier Jump Buttons for State, City, NPC!)
  // =========================================================================
  // =========================================================================
  // v1.6.0 MAP INSPECTOR (tap-to-inspect panel under the map)
  // =========================================================================
  const HIT_LABEL = { CAPITAL: '★ เมืองหลวง', CITY: '🏙️ เมือง', OCCUPIED_CITY: '🏴 เมืองถูกยึดครอง', MILITARY_BASE: '🛡️ ค่ายทหาร/ฐานทัพ', FIELD_ARMY: '⚔️ กองทัพสนาม', CARRIER_GROUP: '⚓ กองเรือบรรทุกเครื่องบิน' };
  function pctBar(label, v, color) {
    return `<div class="text-[11px]"><div class="flex justify-between text-slate-300"><span>${label}</span><b>${(+v).toFixed(1)}%</b></div>
      <div class="h-2 rounded bg-slate-800 overflow-hidden"><div class="h-2 ${color}" style="width:${Math.max(0, Math.min(100, v))}%"></div></div></div>`;
  }
  function modelName(cat, id) {
    const spec = id && Engine.EQUIPMENT_CATALOG && Engine.EQUIPMENT_CATALOG[cat] && Engine.EQUIPMENT_CATALOG[cat][id];
    return spec ? spec.name : id || '-';
  }

  function cityOccupationBlock(city) {
    const occ = world.states[city.stateId];
    const orig = world.states[city.originalOwnerId];
    const type = city.isOccupied ? 'OCCUPIED_CITY' : city.isCapital ? 'CAPITAL' : 'CITY';
    const pol = city.occupationPolicy;
        const riot = world.pendingRiots && world.pendingRiots[city.id];
    return `<div class="mb-3 p-2.5 rounded-lg border ${city.isOccupied ? 'border-rose-500/50 bg-rose-950/30' : 'border-slate-700 bg-slate-900/70'} space-y-2">
      <div class="flex items-center justify-between"><span class="px-2 py-0.5 rounded text-[10px] font-bold bg-sky-500/20 text-sky-300 border border-sky-500/40">${HIT_LABEL[type]}</span>
        <b class="text-white text-sm">${Engine.cityNameTh(city)}</b></div>
      <div class="text-[11px] text-slate-300">ประเทศผู้ครอบครองปัจจุบัน: <button data-open-state="${city.stateId}" class="text-sky-400 font-semibold">${occ ? occ.flag + ' ' + Engine.shortNameTh(occ) : '-'}</button>
        ${city.isOccupied && orig ? ` • ประเทศเจ้าของเดิม: <button data-open-state="${orig.id}" class="text-amber-300 font-semibold">${orig.flag} ${Engine.shortNameTh(orig)}${orig.isExiled ? ' (รัฐบาลพลัดถิ่น)' : ''}</button>` : ''}</div>
      ${city.isOccupied ? `<div class="space-y-1.5">${pctBar('อัตราการหลอมรวม (Assimilation)', city.assimilation, 'bg-emerald-500')}${pctBar('ความไม่สงบ (Unrest)', city.unrest, 'bg-orange-500')}${pctBar('ความโกรธแค้น (Resentment)', city.resentment, 'bg-rose-500')}
        <div class="text-[11px] text-slate-400">กองทหารรักษาการณ์ ${(city.garrisonStrength || 0).toLocaleString()} นาย • เซลล์ใต้ดิน ${city.insurgentCells || 0} • นโยบาย: <b class="text-amber-300">${Engine.OCCUPATION_POLICY_TH[pol] || pol || 'สมดุล'}</b></div>
        ${riot ? `<div class="p-2 rounded bg-red-900/50 border border-red-500 text-[11px]">⚠️ เกิดจลาจลในเมือง — รัฐบาล AI กำลังประเมินมาตรการรับมือ</div>` : ''}</div>`
        : `<div class="text-[11px] text-slate-400">ความไม่สงบในเมือง ${(+(city.unrest || 0)).toFixed(1)}% (เมืองปกติของ ${occ ? Engine.shortNameTh(occ) : ''})</div>`}
    </div>`;
  }

  function campInspectorBlock(camp) {
    const st = world.states[camp.stateId];
    const army = camp.assignedArmyId && world.armies ? world.armies[camp.assignedArmyId] : null;
    return `<div class="mb-3 p-2.5 rounded-lg border border-slate-700 bg-slate-900/70 space-y-1 text-[11px]">
      <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-sky-500/20 text-sky-300 border border-sky-500/40">${HIT_LABEL.MILITARY_BASE}</span>
      <div class="text-white font-bold text-sm">${camp.name}</div>
      <div class="text-slate-300">สังกัด: ${st ? st.flag + ' ' + Engine.shortNameTh(st) : camp.stateId} ${army ? '• ' + army.name : ''}</div>
      <div class="text-slate-300">กำลังพล: <b class="text-emerald-400">${(camp.troops || 0).toLocaleString()}</b> นาย</div>
      <div class="text-slate-300">ยุทโธปกรณ์หลัก: รถถัง <b>${modelName('tanks', st && st.primaryTank)}</b> • ยานเกราะ <b>${modelName('apcs', st && st.primaryAPC)}</b> • ปืนใหญ่ <b>${modelName('artillery', st && st.primaryArtillery)}</b></div>
      <div class="text-slate-300">สถานะภารกิจ: ${camp.deploymentStatus || 'พร้อมรบประจำที่ตั้ง'} • ส่งกำลังบำรุง: ${camp.daysOfSupply || '-'} วัน (${camp.reinforcementStatus || 'เปิดปกติ'})</div></div>`;
  }

  function carrierInspectorBlock(csg) {
    const st = world.states[csg.stateId];
    const escorts = Object.entries(csg.escorts || {}).filter(([, n]) => n > 0).map(([k, n]) => `${modelName('ships', k)} ×${n}`).join(', ');
    const blockade = Object.values(world.states).filter((s) => s.strategicResources && s.strategicResources.blockadedBy === csg.stateId).map((s) => Engine.shortNameTh(s));
    return `<div class="mb-3 p-2.5 rounded-lg border border-amber-500/40 bg-slate-900/70 space-y-1 text-[11px]">
      <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40">${HIT_LABEL.CARRIER_GROUP}</span>
      <div class="text-white font-bold text-sm">${csg.name}</div>
      <div class="text-slate-300">สังกัด: ${st ? st.flag + ' ' + Engine.shortNameTh(st) : csg.stateId} • ตำแหน่งน่านน้ำ: <b class="text-sky-300">${carrierSeaName(csg.x, csg.y)}</b> (${csg.x}, ${csg.y})</div>
      <div class="text-slate-300">เครื่องบินประจำเรือ: <b>${modelName('aircraft', st && st.primaryCarrierFighter)}</b> / <b>${modelName('aircraft', st && st.secondaryCarrierFighter)}</b></div>
      <div class="text-slate-300">เรือคุ้มกัน: ${escorts || '-'}</div>
      <div class="text-slate-300">ภารกิจปัจจุบัน: <b class="text-amber-300">${csg.currentMission || csg.posture}</b>${blockade.length ? ` • ปิดล้อมทางทะเล: ${blockade.join(', ')}` : ''}</div></div>`;
  }

  function renderFieldArmyInspector(box, fa) {
    const st = world.states[fa.stateId];
    const tc = fa.targetCityId ? world.cities[fa.targetCityId] : null;
    const war = (world.wars || []).find((w) => w.id === fa.warId);
    box.innerHTML = `<div class="space-y-2 text-[11px]">
      <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-rose-500/20 text-rose-300 border border-rose-500/40">${HIT_LABEL.FIELD_ARMY}</span>
      <h3 class="text-base font-bold text-white">${fa.name}</h3>
      <div class="text-slate-300">สังกัด: <button data-open-state="${fa.stateId}" class="text-sky-400 font-semibold">${st ? st.flag + ' ' + Engine.shortNameTh(st) : ''}</button> • ${fa.role === 'ATTACK' ? 'ฝ่ายรุก' : 'ฝ่ายรับ'}${war ? ' • ' + war.name : ''}</div>
      <div class="grid grid-cols-3 gap-2 text-center bg-slate-900/80 p-2 rounded border border-slate-800">
        <div><div class="text-slate-400">กำลังพล</div><div class="font-bold text-emerald-400">${fa.troops.toLocaleString()}</div></div>
        <div><div class="text-slate-400">กำลังบำรุง</div><div class="font-bold text-amber-300">${Math.round(fa.supplyPct)}%</div></div>
        <div><div class="text-slate-400">พิกัด</div><div class="font-bold text-sky-300">${Math.round(fa.x)}, ${Math.round(fa.y)}</div></div></div>
      <div class="text-slate-300">ยุทโธปกรณ์หลัก: รถถัง <b>${modelName('tanks', st && st.primaryTank)}</b> • ยานเกราะ <b>${modelName('apcs', st && st.primaryAPC)}</b> • ปืนใหญ่ <b>${modelName('artillery', st && st.primaryArtillery)}</b></div>
      <div class="text-slate-300">ภารกิจ: <b class="text-amber-300">${fa.mission}</b>${tc ? ` • เป้าหมาย <button data-open-city="${tc.id}" class="text-sky-400">${Engine.cityNameTh(tc)}</button>` : ''}</div>
      <div class="text-slate-300">การส่งกำลังบำรุง: ${fa.supplyPct >= 70 ? 'เสบียงเพียงพอ' : fa.supplyPct >= 45 ? 'เริ่มขาดแคลน' : 'วิกฤต — ขบวนลำเลียงต้องเร่งเข้า'} ${fa.homeCampId && world.camps[fa.homeCampId] ? '(ฐาน ' + world.camps[fa.homeCampId].name.split(' ')[0] + ')' : ''}</div>
    </div>`;
    bindDynamicDossierLinks(box);
  }

  function mapNearbyChipsHtml() {
    const list = (uiState.mapNearby || []).filter((n) => (n.kind === 'city' && world.cities[n.id]) || (n.kind === 'camp' && world.camps[n.id]) || (n.kind === 'carrier' && world.carriers[n.id]) || (n.kind === 'army' && (world.fieldArmies || {})[n.id]));
    if (!list.length) return '';
    const ico = { city: '🏙️', camp: '🛡️', carrier: '⚓', army: '⚔️' };
    return `<div class="mb-2 p-2 rounded-lg border border-slate-700 bg-slate-950/70"><div class="text-[10px] text-slate-400 mb-1">📍 จุดใกล้กัน (ชื่อที่ถูกซ่อนเพราะทับกัน) — แตะเพื่อเลือก</div><div class="flex flex-wrap gap-1.5">${list.map((n) => `<button type="button" data-map-pick="${n.kind}:${n.id}" class="px-2 py-1 rounded-lg bg-slate-800 hover:bg-sky-700 border border-slate-600 text-[11px] text-slate-100">${ico[n.kind] || '•'} ${n.title}</button>`).join('')}</div></div>`;
  }
  function bindMapNearby(box) {
    box.querySelectorAll('[data-map-pick]').forEach((b) => b.addEventListener('click', () => {
      const [kind, ...rest] = b.getAttribute('data-map-pick').split(':');
      const id = rest.join(':');
      const rest2 = (uiState.mapNearby || []).filter((n) => !(n.kind === kind && n.id === id));
      const cur = { kind: uiState.selectedMapEntityType, id: uiState.selectedMapEntityId };
      uiState.mapNearby = rest2;
      if (cur.kind && cur.id && cur.kind !== 'point') uiState.mapNearby.push({ kind: cur.kind, id: cur.id, title: mapEntityTitle(cur.kind, cur.id) });
      const p = entityDisp(kind, id);
      if (p) { const c = uiState.camera; c.cx += (p[0] - c.cx) * 0.35; c.cy += (p[1] - c.cy) * 0.35; }
      uiState.mapPoint = null;
      selectMapEntity(kind, id, { noScroll: true });
    }));
  }
  function mapEntityTitle(kind, id) {
    if (kind === 'city' && world.cities[id]) return mapCityName(world.cities[id]);
    if (kind === 'camp' && world.camps[id]) return mapCampName(world.camps[id]);
    if (kind === 'carrier' && world.carriers[id]) return world.carriers[id].name.replace('CSG-', '');
    if (kind === 'army' && (world.fieldArmies || {})[id]) return world.fieldArmies[id].name;
    return id;
  }
  function renderPointInspector(box) {
    const pt = uiState.mapPoint;
    if (!pt) { box.innerHTML = '<div class="text-xs text-slate-400">แตะเมือง ค่ายทหาร กองทัพ หรือกองเรือบนแผนที่เพื่อดูรายละเอียด • แตะพื้นที่ว่างเพื่อดูข้อมูลดินแดน • ดับเบิลแตะเพื่อซูมเข้า</div>'; return; }
    const st = pt.ownerStateId ? world.states[pt.ownerStateId] : null;
    const near = pt.nearCityId ? world.cities[pt.nearCityId] : null;
    let body = '';
    if (pt.land) {
      body = `<div class="text-sm font-bold text-white">🗺️ ${pt.countryName || 'ดินแดน'}</div>
        <div class="text-[11px] text-slate-300">พิกัด ${fmtLatLon(pt.dx, pt.dy)}</div>
        ${st ? `<div class="text-[11px] text-slate-300">ปัจจุบันควบคุมโดย: <button data-open-state="${st.id}" class="font-bold" style="color:${st.color}">${st.flag || ''} ${Engine.shortNameTh(st)}</button>${near && near.isOccupied && near.originalOwnerId !== near.stateId && world.states[near.originalOwnerId] ? ` <span class="text-rose-300">(ถูกยึดครอง — เจ้าของเดิม ${world.states[near.originalOwnerId].flag || ''} ${Engine.shortNameTh(world.states[near.originalOwnerId])})</span>` : ''}</div>
        ${near ? `<div class="text-[11px] text-slate-300">เมืองที่ใกล้ที่สุดในเขตนี้: <button data-open-city="${near.id}" class="text-sky-400 font-semibold">${Engine.cityNameTh(near)}</button></div>` : ''}
        <div class="grid grid-cols-3 gap-2 text-center bg-slate-900/80 p-2 rounded border border-slate-800 text-[11px] mt-1"><div><div class="text-slate-400">GDP</div><div class="font-bold text-emerald-400">${Math.round(st.gdpB).toLocaleString()}B</div></div><div><div class="text-slate-400">เสถียรภาพ</div><div class="font-bold text-amber-300">${Math.round(st.stability)}</div></div><div><div class="text-slate-400">เมือง</div><div class="font-bold text-sky-300">${Object.values(world.cities).filter((c) => c.stateId === st.id).length}</div></div></div>
        <div class="flex flex-wrap gap-1.5 mt-1"><button data-open-state="${st.id}" class="px-2.5 py-1.5 rounded-lg bg-sky-700 hover:bg-sky-600 text-white text-[11px] font-bold">📖 เปิดแฟ้มรัฐ</button></div>` : '<div class="text-[11px] text-slate-400">ดินแดนนี้ไม่ได้สังกัดรัฐใดในเกม (พื้นที่ไม่สังกัด) — สร้างเมืองใหม่ที่นี่ได้ด้วยปุ่ม ➕🏙️</div>'}`;
    } else {
      body = `<div class="text-sm font-bold text-sky-300">🌊 ${pt.sea || 'น่านน้ำสากล'}</div><div class="text-[11px] text-slate-300">พิกัด ${fmtLatLon(pt.dx, pt.dy)} • น่านน้ำเปิด</div><div class="text-[11px] text-slate-400">เลือกเรือบรรทุกเครื่องบิน แล้วกด “สั่งเดินเรือ” จากนั้นแตะทะเลเพื่อกำหนดจุดหมาย</div>`;
    }
    box.innerHTML = `<div class="space-y-1.5"><span class="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-700 text-slate-200 border border-slate-500">📍 จุดที่แตะ</span>${body}</div>`;
    bindDynamicDossierLinks(box);
  }

  function renderMapInspector() {
    const box = document.getElementById('map-inspector-panel');
    if (!box) return;
    const keepScroll = box.scrollTop;
    renderMapInspectorInner(box);
    if (uiState.selectedMapEntityType !== 'point') {
      const chips = mapNearbyChipsHtml();
      if (chips) box.insertAdjacentHTML('afterbegin', chips);
    } else {
      const chips = mapNearbyChipsHtml();
      if (chips) box.insertAdjacentHTML('beforeend', chips);
    }
    bindMapNearby(box);
    box.scrollTop = keepScroll;
  }

  function renderMapInspectorInner(box) {
    const type = uiState.selectedMapEntityType;
    const id = uiState.selectedMapEntityId;
    if (type === 'point') return renderPointInspector(box);
    if (type === 'army') {
      const fa = (world.fieldArmies || {})[id];
      if (fa) return renderFieldArmyInspector(box, fa);
      box.innerHTML = '<div class="text-xs text-slate-400">กองทัพสนามนี้ยุบตัวแล้ว (สงครามสิ้นสุด) — แตะไอคอนอื่นบนแผนที่</div>';
      return;
    }
    renderMapInspectorLegacy();
    if (type === 'city' && world.cities[id]) box.insertAdjacentHTML('afterbegin', cityOccupationBlock(world.cities[id]));
    else if (type === 'camp' && world.camps[id]) box.insertAdjacentHTML('afterbegin', campInspectorBlock(world.camps[id]));
    else if (type === 'carrier' && world.carriers[id]) box.insertAdjacentHTML('afterbegin', carrierInspectorBlock(world.carriers[id]));
    bindDynamicDossierLinks(box);
  }

  // =========================================================================
  // v1.6.0 WORLD SYSTEMS TAB + CONTROL STRIP
  // =========================================================================
  function controlStripHtml() {
    return `<div class="flex flex-wrap items-center gap-2 text-xs">
      <span class="px-3 py-1.5 rounded-lg font-bold bg-emerald-600/20 border border-emerald-500/40 text-emerald-300">👁️ โหมดเฝ้ามองอิสระ (AI 100%)</span>
      <button data-act="openWorld" class="px-3 py-1.5 rounded-lg font-bold bg-slate-800 hover:bg-slate-700 text-amber-300">🌐 ระบบโลก</button>
    </div>`;
  }

  function renderControlStrips() {
    ['ctlStripMap', 'ctlStripWorld'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.innerHTML = controlStripHtml();
    });

  }

  function handleAct(act) {
    if (act === 'openWorld') {
      switchMainTab('world');
      return;
    }
    renderControlStrips();
    renderTopBar();
    if (uiState.mainTab === 'world') renderWorldSystemsView();
  }

  function renderWorldSystemsView() {
    const box = document.getElementById('worldSystemsRoot');
    if (!box) return;
    const sum = Engine.getWorldSystemsSummary(world);
    const sn = (id) => (world.states[id] ? `${world.states[id].flag || ''} ${Engine.shortNameTh(world.states[id])}` : id);
    const card = (t, v, c) => `<div class="p-2 rounded-lg bg-slate-900 border border-slate-800 text-center"><div class="text-[10px] text-slate-400">${t}</div><div class="text-lg font-bold ${c}">${v}</div></div>`;
    const wars = (world.wars || []).filter((w) => w.status === 'War');
    const occ = Object.values(world.cities).filter((c) => c.isOccupied).sort((a, b) => b.unrest - a.unrest).slice(0, 40);
    const exiles = Object.values(world.exileGovernments).filter((e) => e.active);
    const vassals = Object.values(world.states).filter((s) => s.vassalOf);
    const live = Object.values(world.states).filter((s) => !s.isExiled);
    const pst = world.states[world.playerStateId] || live[0];
    const brOpts = Engine.TECH_BRANCH_KEYS.map((k) => `<option value="${k}">${Engine.TECH_BRANCH_TH[k]} (${pst.techBranches ? pst.techBranches[k] : '-'})</option>`).join('');
    const stOpts = live.map((s) => `<option value="${s.id}" ${s.id === pst.id ? 'selected' : ''}>${sn(s.id)}</option>`).join('');
    const digests = (world.digests || []).slice(0, 6).map((d) => `<div class="p-2 rounded bg-slate-900 border border-slate-800 text-[11px] text-slate-200 leading-relaxed">${linkifySimulationText(d.text)}</div>`).join('') || '<div class="text-xs text-slate-500">ยังไม่มีสรุปประจำปี (จะสร้างอัตโนมัติทุกต้นปี)</div>';

    box.innerHTML = `
      <div class="grid grid-cols-2 sm:grid-cols-5 gap-2">
        ${card('ยุคสมัย', sum.era, 'text-sky-300 !text-xs')}${card('สงครามที่ลุกไหม้', sum.activeWars, 'text-rose-400')}${card('เมืองถูกยึดครอง', sum.occupiedCities, 'text-amber-300')}${card('รัฐบาลพลัดถิ่น', sum.activeExiles, 'text-purple-300')}${card('รัฐบริวาร', sum.vassals, 'text-emerald-300')}
      </div>
      <div class="p-3 rounded-xl bg-slate-900/90 border border-slate-800"><div id="ctlStripWorld"></div></div>

      <div class="p-3 rounded-xl bg-slate-900/90 border border-indigo-500/40 space-y-2">
        <div class="font-bold text-indigo-300 text-sm">🔬 ศูนย์วิจัยและพัฒนา (R&D)</div>
        <div class="text-xs text-slate-300">แต้มวิจัยเฉลี่ยโลก: <b class="text-emerald-300">${Math.round(Object.values(world.states).reduce((a, s) => a + (s.researchPoints || 0), 0) / Math.max(1, Object.keys(world.states).length))}</b> • รัฐกำลังวิจัยอิสระทุกสาขา</div>
        <div class="text-[11px] text-slate-400">🤖 รัฐต่างๆ ทุ่มงบวิจัย อัปเกรดเทคโนโลยี และออกแบบยุทโธปกรณ์เองโดยอัตโนมัติ</div>
        <div id="rdInfo" class="text-[11px] text-slate-400"></div>
      </div>

      <div class="p-3 rounded-xl bg-slate-900/90 border border-rose-500/30 space-y-2">
        <div class="font-bold text-rose-300 text-sm">⚔️ สงครามที่กำลังดำเนิน (ความอ่อนล้า / เมืองที่ยึดได้)</div>
        ${wars.length === 0 ? '<div class="text-xs text-slate-500">ขณะนี้โลกไม่มีสงคราม</div>' : wars.map((w) => {
          const A = world.states[w.attackerId];
          const D = world.states[w.defenderId];
          const cc = w.citiesCaptured || {};
          return `<div class="p-2 rounded bg-slate-950 border border-slate-800 text-[11px] space-y-1"><div class="font-bold text-white">${w.name}</div>
            <div class="grid grid-cols-2 gap-2"><div>${sn(w.attackerId)} ${A ? pctBar('อ่อนล้า', A.warExhaustion, 'bg-rose-500') : ''}<div class="text-slate-400">ยึดได้ ${cc[w.attackerId] || 0} เมือง</div></div>
            <div>${sn(w.defenderId)} ${D ? pctBar('อ่อนล้า', D.warExhaustion, 'bg-rose-500') : ''}<div class="text-slate-400">ยึดได้ ${cc[w.defenderId] || 0} เมือง</div></div></div></div>`;
        }).join('')}
      </div>

      <div class="p-3 rounded-xl bg-slate-900/90 border border-amber-500/30 space-y-2">
        <div class="font-bold text-amber-300 text-sm">🏴 เมืองใต้การยึดครอง (เรียงตามความไม่สงบ)</div>
        ${occ.length === 0 ? '<div class="text-xs text-slate-500">ยังไม่มีเมืองถูกยึดครอง</div>' : occ.map((c) => `<div class="p-2 rounded bg-slate-950 border border-slate-800 text-[11px] space-y-1">
          <div class="flex flex-wrap justify-between gap-1"><b class="text-white"><button data-open-city="${c.id}" class="text-sky-400">${Engine.cityNameTh(c)}</button></b><span class="text-slate-300">${sn(c.stateId)} ยึดจาก ${sn(c.originalOwnerId)}</span></div>
          <div class="grid grid-cols-3 gap-2">${pctBar('หลอมรวม', c.assimilation, 'bg-emerald-500')}${pctBar('ไม่สงบ', c.unrest, 'bg-orange-500')}${pctBar('แค้น', c.resentment, 'bg-rose-500')}</div>
          <div class="flex flex-wrap gap-1 items-center"><span class="text-slate-400">เซลล์ ${c.insurgentCells}</span>
            <span class="px-2 py-0.5 rounded bg-slate-800 text-amber-300">นโยบาย: ${Engine.OCCUPATION_POLICY_TH ? (Engine.OCCUPATION_POLICY_TH[c.occupationPolicy] || c.occupationPolicy) : c.occupationPolicy}</span>${world.pendingRiots[c.id] ? `<span class="px-1.5 py-0.5 rounded bg-rose-600/30 text-rose-300 font-bold">⚠️ จลาจล</span>` : ''}</div></div>`).join('')}
      </div>

      <div class="p-3 rounded-xl bg-slate-900/90 border border-purple-500/30 space-y-2">
        <div class="font-bold text-purple-300 text-sm">✈️ รัฐบาลพลัดถิ่น / รัฐบริวาร / ค่าปฏิกรรม</div>
        ${exiles.map((e) => {
          const s = world.states[e.stateId];
          if (e.type === 'WAR_DEFEAT') return `<div class="p-2 rounded bg-slate-950 border border-slate-800 text-[11px]">🏳️ <b>${sn(e.stateId)}</b> (พลัดถิ่นจากสงคราม) • เจ้าบ้าน ${e.hostId ? sn(e.hostId) : '-'} • ผู้ยึดครอง ${sn(e.conquerorId)} • เงินหนุน $${e.covertSupportB}B • อาวุธลักลอบ ${e.smuggledWeapons} ชุด • เครือข่าย ${Math.round(e.undergroundNetwork)}%</div>`;
          const pe = s && s.politicalExile;
          return `<div class="p-2 rounded bg-slate-950 border border-slate-800 text-[11px]">🕊️ <b>${pe ? pe.leaderName : ''}</b> (รัฐบาลพลัดถิ่นทางการเมืองของ ${sn(e.stateId)}) • เจ้าบ้าน ${sn(e.hostId)} • ความชอบธรรม ${pe ? Math.round(pe.legitimacy) : '-'} • ทุน $${pe ? pe.fundingB : '-'}B • รัฐบาลทหารเสถียรภาพ ${s ? Math.round(s.stability) : '-'}%</div>`;
        }).join('') || '<div class="text-xs text-slate-500">ไม่มีรัฐบาลพลัดถิ่น</div>'}
        ${vassals.map((v) => `<div class="p-2 rounded bg-slate-950 border border-slate-800 text-[11px]">👑 ${sn(v.id)} เป็นประเทศราชของ ${sn(v.vassalOf)}</div>`).join('')}
        ${(world.reparations || []).map((r) => `<div class="p-2 rounded bg-slate-950 border border-slate-800 text-[11px]">💸 ${sn(r.payerId)} → ${sn(r.receiverId)} ผ่อนค่าปฏิกรรม (สะสม $${(+r.totalPaidB).toFixed(1)}B • เหลือ ${Math.max(0, r.endTick - world.tick)} วัน)</div>`).join('')}
      </div>

      <div class="p-3 rounded-xl bg-slate-900/90 border border-cyan-500/30 space-y-2">
        <div class="font-bold text-cyan-300 text-sm">🛰️ ปฏิบัติการอวกาศ ข่าวสาร และตัดเส้นทางส่งกำลังบำรุง (v1.7.0 Deep Systems)</div>
        <div class="grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs bg-slate-950 p-2.5 rounded-lg border border-slate-800 text-center">
          <div>🛢️ ราคาน้ำมันโลก<br><b class="text-amber-300">ดัชนี ${world.globalMarket?.oilPriceIndex || 100}</b></div>
          <div>📟 อุปทานชิปโลก<br><b class="text-sky-300">ดัชนี ${world.globalMarket?.chipSupplyIndex || 100}</b></div>
          <div>🌾 ราคาอาหารโลก<br><b class="text-emerald-300">ดัชนี ${world.globalMarket?.foodPriceIndex || 100}</b></div>
          <div>💎 แร่หายากโลก<br><b class="text-purple-300">ดัชนี ${world.globalMarket?.rareEarthIndex || 100}</b></div>
          <div>🚢 การค้าโลก<br><b class="text-white">$${(world.globalMarket?.globalTradeVolumeB || 28500).toLocaleString()}B</b></div>
        </div>
        <div class="text-[11px] text-slate-400 pt-1">🤖 ดาวเทียม ปฏิบัติการข่าวสาร และสงครามตัดเส้นทางส่งกำลังทำงานอัตโนมัติตามบริบทของแต่ละรัฐ</div>
      </div>

      <div class="p-3 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2">
        <div class="font-bold text-sky-300 text-sm">📖 สรุปพงศาวดารประจำปี</div>${digests}
      </div>

      <details class="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs">
        <summary class="cursor-pointer font-bold text-slate-400 hover:text-sky-300">🔧 Developer Diagnostics & Performance Telemetry (v${Engine.VERSION})</summary>
        ${(() => {
          const dg = Engine.getDevDiagnostics ? Engine.getDevDiagnostics(world) : {};
          return `<div class="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 text-[11px] font-mono text-slate-300">
            <div>States: <b class="text-sky-300">${dg.statesCount}</b> | Cities: <b class="text-emerald-300">${dg.citiesCount}</b></div>
            <div>Camps: <b class="text-amber-300">${dg.campsCount}</b> | Ships: <b class="text-sky-300">${dg.shipsCount}</b></div>
            <div>Armies: <b>${dg.armiesCount}</b> | Units: <b>${dg.unitsCount}</b></div>
            <div>NPCs Alive: <b class="text-emerald-300">${dg.aliveNpcsCount}</b> / ${dg.totalNpcRecords}</div>
            <div>Companies: <b>${dg.companiesCount}</b> | Blocs: <b>${dg.alliancesCount}</b></div>
            <div>Avg Tick: <b class="text-emerald-400">${dg.avgTickMs} ms</b> (Max ${dg.maxTickMs} ms)</div>
            <div>Decisions: <b>${dg.totalDecisions}</b> | LogCalls: <b>${dg.logisticsCalls}</b></div>
            <div>Chronicle: <b>${dg.chronicleCount}</b> (Archived: <b>${dg.chronicleArchivesCount}</b>)</div>
          </div>`;
        })()}
      </details>`;

    renderControlStrips();
    bindDynamicDossierLinks(box);

      }

  function renderMapInspectorLegacy() {
    const box = document.getElementById('map-inspector-panel');
    if (!box) return;

    const type = uiState.selectedMapEntityType;
    const id = uiState.selectedMapEntityId;

    if (type === 'carrier' && world.carriers[id]) {
      const csg = world.carriers[id];
      const st = world.states[csg.stateId];
      const adm = csg.commanderId ? world.npcs[csg.commanderId] : null;
      const totalPlanes = Engine.getCarrierAircraftTotal(csg);
      const escortTotal = Object.values(csg.escorts || {}).reduce((a, b) => a + b, 0);

      const allTargets = [
        ...Object.values(world.camps).filter((c) => c.stateId !== csg.stateId),
        ...Object.values(world.carriers).filter((c) => c.stateId !== csg.stateId),
        ...Object.values(world.cities).filter((c) => c.stateId !== csg.stateId)
      ].sort((a, b) => Math.hypot(a.x - csg.x, a.y - csg.y) - Math.hypot(b.x - csg.x, b.y - csg.y));

      const targetOptionsHtml = allTargets
        .slice(0, 8)
        .map((t) => {
          const d = Math.round(Math.hypot(t.x - csg.x, t.y - csg.y));
          const inRange = d <= csg.combatRadius * 1.45 ? '✅ ในรัศมีทำการ' : '⚠️ ไกล (เรือจะแล่นเข้าใกล้)';
          return `<option value="${t.id}">${t.name} [${t.stateId}] — ระยะ ${d} (${inRange})</option>`;
        })
        .join('');

      const aircraftBreakdownHtml = Object.entries(csg.embarkedAircraft || {})
        .map(([model, cnt]) => {
          const spec = Engine.EQUIPMENT_CATALOG.aircraft[model];
          return `<div class="flex justify-between text-xs py-0.5 border-b border-slate-800">
            <span class="text-slate-300">✈️ ${spec ? spec.name : model}</span>
            <span class="font-bold text-sky-400">${cnt} ลำ</span>
          </div>`;
        })
        .join('');

      const escortBreakdownHtml = Object.entries(csg.escorts || {})
        .filter(([, cnt]) => cnt > 0)
        .map(([model, cnt]) => {
          const spec = Engine.EQUIPMENT_CATALOG.ships[model];
          return `<div class="flex justify-between text-xs py-0.5 border-b border-slate-800">
            <span class="text-slate-300">🛡️ ${spec ? spec.name : model}</span>
            <span class="font-bold text-emerald-400">${cnt} ลำ</span>
          </div>`;
        })
        .join('');

      box.innerHTML = `
        <div class="space-y-3">
          <div class="flex items-start justify-between border-b border-slate-700 pb-2">
            <div>
              <span class="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/40">⚓ Mobile Fortress / CSG</span>
              <h3 class="text-base font-bold text-white mt-1">${csg.name}</h3>
              <p class="text-xs text-slate-400">
                สังกัด: <button data-open-state="${csg.stateId}" class="text-sky-400 hover:underline font-semibold">${st ? st.flag + ' ' + st.name : csg.stateId}</button>
                • พิกัด (${csg.x}, ${csg.y})
              </p>
            </div>
            <button id="btnJumpEditCarrier" class="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-sky-400 text-xs font-semibold border border-slate-700">
              ✏️ Edit
            </button>
          </div>

          <div class="grid grid-cols-3 gap-2 text-center bg-slate-900/90 p-2 rounded-lg border border-slate-800">
            <div>
              <div class="text-[10px] text-slate-400">เครื่องบินประจำเรือ</div>
              <div class="text-sm font-bold text-sky-400">${totalPlanes} / ${csg.deckCapacity}</div>
            </div>
            <div>
              <div class="text-[10px] text-slate-400">กองเรือคุ้มกัน</div>
              <div class="text-sm font-bold text-emerald-400">${escortTotal} ลำ</div>
            </div>
            <div>
              <div class="text-[10px] text-slate-400">เสบียงปฏิบัติการ</div>
              <div class="text-sm font-bold text-amber-400">${csg.daysOfSupply} วัน</div>
            </div>
          </div>

          <div class="bg-slate-900/70 p-2.5 rounded-lg border border-slate-800 text-xs space-y-1">
            <div class="flex justify-between items-center">
              <span class="text-slate-400">ผู้บัญชาการกองเรือ:</span>
              ${
                adm
                  ? `<button data-open-npc="${adm.id}" class="font-semibold text-sky-400 hover:underline">🧑 ${adm.name} (ดูแฟ้มบุคคล)</button>`
                  : `<span class="text-slate-500">กำลังแต่งตั้ง</span>`
              }
            </div>
            <div class="flex justify-between"><span class="text-slate-400">ความสมบูรณ์ตัวเรือ / เกราะป้องกัน:</span><span class="text-emerald-400 font-bold">${csg.hullIntegrity}% (Armor ${csg.fortressArmor})</span></div>
            <div class="flex justify-between"><span class="text-slate-400">เชื้อเพลิงอากาศยาน (JP-5):</span><span class="text-sky-300 font-semibold">${csg.supplies.aviationFuel} ตัน</span></div>
            <div class="flex justify-between"><span class="text-slate-400">อาวุธปล่อย/อมภัณฑ์อากาศยาน:</span><span class="text-rose-300 font-semibold">${csg.supplies.airOrdnance} ตัน</span></div>
          </div>

          <div>
            <div class="text-xs font-bold text-slate-300 mb-1">ฝูงบินประจำเรือจริง (Embarked Air Wing):</div>
            <div class="bg-slate-900/60 p-2 rounded border border-slate-800 space-y-0.5">
              ${aircraftBreakdownHtml || '<div class="text-xs text-slate-500">ไม่มีเครื่องบินประจำการ</div>'}
            </div>
          </div>

          <div>
            <div class="text-xs font-bold text-slate-300 mb-1">หมู่เรือคุ้มกันและส่งกำลังบำรุง (CSG Escorts):</div>
            <div class="bg-slate-900/60 p-2 rounded border border-slate-800 space-y-0.5">
              ${escortBreakdownHtml}
            </div>
          </div>

          <div class="bg-slate-900/70 p-2 rounded-lg border border-slate-800 text-[11px] text-slate-400">👁️ กองเรือเคลื่อนที่ ส่งเสบียง และปฏิบัติการทางอากาศเองโดยอัตโนมัติ (แก้ไขค่าได้ที่ ✏️ Edit Center)</div>
        </div>
      `;

      bindDynamicDossierLinks(box);

      document.getElementById('btnJumpEditCarrier')?.addEventListener('click', () => {
        uiState.selectedEditCarrierId = csg.id;
        uiState.editCategory = 'carriers';
        switchMainTab('edit');
      });

            return;
    }

    // Inspector for City or Camp
    const node = type === 'city' ? world.cities[id] : world.camps[id];
    if (!node) return;
    const st = world.states[node.stateId];
    const leaderId = type === 'city' ? node.governorId : node.commanderId;
    const leader = leaderId ? world.npcs[leaderId] : null;

    const totalTanks = Engine.sumCategory(node.equipment, 'tanks');
    const totalAPCs = Engine.sumCategory(node.equipment, 'apcs');
    const totalArt = Engine.sumCategory(node.equipment, 'artillery');
    const totalSAM = Engine.sumCategory(node.equipment, 'airDefense');
    const totalAir = Engine.sumCategory(node.equipment, 'aircraft');

    box.innerHTML = `
      <div class="space-y-3">
        <div class="flex items-start justify-between border-b border-slate-700 pb-2">
          <div>
            <span class="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-sky-500/20 text-sky-300 border border-sky-500/40">
              ${type === 'city' ? '🏙️ เมืองยุทธศาสตร์ (City)' : node.type === 'airbase' ? '🛫 ฐานทัพอากาศ (Airbase)' : '🛡️ ค่ายทหาร (Military Camp)'}
            </span>
            <h3 class="text-base font-bold text-white mt-1">${node.name}</h3>
            <p class="text-xs text-slate-400">
              รัฐ: <button data-open-state="${node.stateId}" class="text-sky-400 hover:underline font-semibold">${st ? st.flag + ' ' + st.name : node.stateId}</button>
              • ภูมิประเทศ: ${node.terrain}
            </p>
          </div>
          <div class="flex flex-col gap-1">
            ${
              type === 'city'
                ? `<button data-open-city="${node.id}" class="px-2.5 py-1 rounded bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold shadow">🏙️ เปิดแฟ้มเมือง</button>`
                : ''
            }
            <button id="btnJumpEditNode" class="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-sky-400 text-xs font-semibold border border-slate-700">
              ✏️ Edit
            </button>
          </div>
        </div>

        <div class="bg-slate-900/80 p-2.5 rounded-lg border border-slate-800 text-xs space-y-1.5">
          <div class="flex justify-between items-center">
            <span class="text-slate-400">${type === 'city' ? 'ผู้ว่าราชการเมือง:' : 'ผู้บังคับการฐานทัพ:'}</span>
            ${
              leader
                ? `<button data-open-npc="${leader.id}" class="font-semibold text-sky-400 hover:underline">🧑 ${leader.name} (ดูแฟ้มบุคคล)</button>`
                : `<span class="text-slate-500">ว่าง</span>`
            }
          </div>
          ${
            type === 'city'
              ? `<div class="flex justify-between"><span class="text-slate-400">ประชากร / โครงสร้างพื้นฐาน / เศรษฐกิจ:</span><span class="text-white font-semibold">${node.popM}M • Infra ${node.infrastructure} • Econ ${node.economy}</span></div>`
              : ''
          }
          <div class="flex justify-between"><span class="text-slate-400">กำลังพลประจำการ:</span><span class="text-emerald-400 font-bold">${(node.troops || 0).toLocaleString()} นาย</span></div>
          <div class="flex justify-between"><span class="text-slate-400">เชื้อเพลิง / กระสุน:</span><span class="text-amber-300 font-semibold">${node.supplies.fuel.toLocaleString()} / ${node.supplies.ammo.toLocaleString()} ตัน</span></div>
          <div class="flex justify-between"><span class="text-slate-400">เสบียงอาหาร / อะไหล่ซ่อมบำรุง:</span><span class="text-sky-300 font-semibold">${node.supplies.rations.toLocaleString()} / ${node.supplies.spareParts.toLocaleString()} ตัน</span></div>
        </div>

        <div class="grid grid-cols-5 gap-1.5 text-center bg-slate-900/60 p-2 rounded border border-slate-800">
          <div><div class="text-[10px] text-slate-400">รถถัง</div><div class="text-xs font-bold text-white">${totalTanks}</div></div>
          <div><div class="text-[10px] text-slate-400">ยานเกราะ</div><div class="text-xs font-bold text-white">${totalAPCs}</div></div>
          <div><div class="text-[10px] text-slate-400">ปืนใหญ่</div><div class="text-xs font-bold text-white">${totalArt}</div></div>
          <div><div class="text-[10px] text-slate-400">ปตอ./SAM</div><div class="text-xs font-bold text-white">${totalSAM}</div></div>
          <div><div class="text-[10px] text-slate-400">เครื่องบิน</div><div class="text-xs font-bold text-sky-400">${totalAir}</div></div>
        </div>

        </div>
    `;

    bindDynamicDossierLinks(box);

    document.getElementById('btnJumpEditNode')?.addEventListener('click', () => {
      if (type === 'city') {
        uiState.selectedEditCityId = node.id;
        uiState.editCategory = 'cities';
      } else {
        uiState.selectedEditCampId = node.id;
        uiState.editCategory = 'camps';
      }
      switchMainTab('edit');
    });

      }

  function renderQuickFeeds() {
    const logFeed = document.getElementById('quickLogisticsFeed');
    const chronFeed = document.getElementById('quickChronicleFeed');

    if (logFeed) {
      logFeed.innerHTML = world.logisticsLog
        .slice(0, 8)
        .map(
          (item) => `
          <div class="text-xs py-1.5 border-b border-slate-800/80">
            <span class="text-amber-400 font-mono text-[10px]">[${item.date}]</span>
            <span class="text-slate-200 ml-1">${linkifySimulationText(item.text)}</span>
          </div>`
        )
        .join('');
      bindDynamicDossierLinks(logFeed);
    }

    if (chronFeed) {
      chronFeed.innerHTML = world.chronicle
        .slice(0, 10)
        .map((item) => {
    // PR-304: pre-hydrated by Engine.hydrateAllWorldSubsystems (zero UI read-path mutation)
          return `
          <div class="text-xs py-2 border-b border-slate-800/80 flex items-start gap-2">
            <div class="w-[78px] shrink-0 flex flex-col items-start gap-1 pt-0.5">
              <span class="text-sky-400 font-mono text-[10px] font-bold leading-none">[${item.date}]</span>
              <span class="px-1.5 py-0.5 rounded ${watchCatCls(item.category)} text-[9px] font-bold leading-tight break-all max-w-full">${item.category}</span>
            </div>
            <div class="flex-1 min-w-0 space-y-1">
              ${item.headline ? `<div class="font-bold text-amber-200 text-[11px] leading-snug cursor-pointer hover:text-amber-300" data-open-chron-report="${item.id}">${item.headline}</div>` : ''}
              <div class="text-slate-200 text-[11px] leading-relaxed break-words">${linkifySimulationText(item.text)}</div>
              <div>
                <button type="button" data-open-chron-report="${item.id}" class="text-[10px] font-bold ${item.isCombatReport ? 'text-rose-300 hover:text-rose-200' : 'text-sky-300 hover:text-sky-200'} underline">
                  ${item.isCombatReport ? '⚔️ ดูรายละเอียดการรบเชิงลึก ❯' : '📖 อ่านรายงานฉบับเต็มเจาะลึก ❯'}
                </button>
              </div>
            </div>
          </div>`;
        })
        .join('');
      bindDynamicDossierLinks(chronFeed);
    }
  }

  // =========================================================================
  // NEW WINDOW 1: หน้าต่างข้อมูลรัฐ (STATES & REALMS DOSSIER WINDOW)
  // =========================================================================
  function renderStatesWindow() {
    const container = document.getElementById('statesWindowBody');
    if (!container) return;

    const allStates = Object.values(world.states);
    if (!world.states[uiState.dossierStateId]) {
      uiState.dossierStateId = allStates[0].id;
    }
    const summary = Engine.getStateSummaryMetrics(world, uiState.dossierStateId);
    const st = summary.state;
    const capCity = summary.cities.find((c) => c.isCapital) || summary.cities[0];

    const cabinetRoles = [
      { key: 'HEAD_OF_STATE', badge: '👑 ผู้นำรัฐ / นายกฯ' },
      { key: 'DEFENSE_MINISTER', badge: '🛡️ รัฐมนตรีกลาโหม' },
      { key: 'SUPREME_COMMANDER', badge: '⚔️ ผู้บัญชาการทหารสูงสุด' },
      { key: 'LOGISTICS_CHIEF', badge: '🚚 เจ้ากรมส่งกำลังบำรุง' },
      { key: 'FINANCE_MINISTER', badge: '💰 รัฐมนตรีคลัง/เศรษฐกิจ' }
    ];

    const cabinetCardsHtml = cabinetRoles
      .map((cr) => {
        const npcId = st.positions[cr.key];
        const npc = npcId ? world.npcs[npcId] : null;
        if (!npc) {
          return `<div class="bg-slate-950 p-3 rounded-lg border border-slate-800 text-xs text-slate-500">${cr.badge}: ตำแหน่งว่าง</div>`;
        }
        return `
          <div class="bg-slate-950/90 p-3 rounded-xl border border-slate-800 hover:border-sky-500/60 transition flex flex-col justify-between gap-2">
            <div>
              <div class="flex justify-between items-center">
                <span class="text-[11px] font-bold text-amber-300">${cr.badge}</span>
                <span class="px-1.5 py-0.5 rounded bg-slate-800 text-[10px] text-sky-300">อายุ ${npc.age} ปี</span>
              </div>
              <div class="text-sm font-bold text-white mt-1">${npc.name}</div>
              <div class="text-[11px] text-slate-400">${npc.personality.archetypeLabel}</div>
            </div>
            <div class="text-[11px] text-slate-300 bg-slate-900 p-2 rounded border border-slate-800/80 space-y-0.5">
              <div>🧠 IQ: <b>${npc.intelligence}</b> • ทหาร: <b>${npc.knowledge.military}</b> • ส่งกำลัง: <b>${npc.knowledge.logistics}</b></div>
              <div>🏛️ บริหาร: <b>${npc.knowledge.administration}</b> • การเมือง: <b>${npc.knowledge.politics}</b> • ผลงาน: <b>${npc.meritScore}</b></div>
              <div class="text-slate-400 truncate">ล่าสุด: ${npc.lastDecisionText || '-'}</div>
            </div>
            <button data-open-npc="${npc.id}" class="w-full py-1.5 rounded bg-sky-600/20 hover:bg-sky-600 text-sky-300 hover:text-white text-xs font-bold border border-sky-500/40 transition">
              🧑 เปิดดูแฟ้มประวัติบุคคลฉบับเต็ม
            </button>
          </div>
        `;
      })
      .join('');

    const citiesTableHtml = summary.cities
      .map((c) => {
        const gov = c.governorId ? world.npcs[c.governorId] : null;
        const supTotal = Engine.getTotalSupplyScore(c.supplies);
        return `
          <tr class="border-b border-slate-800/80 hover:bg-slate-800/40 text-xs">
            <td class="py-2 px-3">
              <button data-open-city="${c.id}" class="font-bold text-sky-400 hover:underline flex items-center gap-1">
                ${c.isCapital ? '★ ' : '🏙️ '}${c.name}
              </button>
              <div class="text-[10px] text-slate-400">${c.regionName || c.terrain} • ${c.specialty || ''}</div>
            </td>
            <td class="py-2 px-2">
              ${
                gov
                  ? `<button data-open-npc="${gov.id}" class="text-emerald-300 hover:underline font-medium">🧑 ${gov.name}</button>`
                  : '<span class="text-slate-500">ว่าง</span>'
              }
            </td>
            <td class="py-2 px-2 text-white font-semibold">${c.popM} ล้านคน</td>
            <td class="py-2 px-2">Infra <b class="text-sky-300">${c.infrastructure}</b> / Econ <b class="text-emerald-300">${c.economy}</b></td>
            <td class="py-2 px-2 text-amber-300 font-semibold">${supTotal.toLocaleString()} ตัน</td>
            <td class="py-2 px-2 text-right">
              <button data-open-city="${c.id}" class="px-2.5 py-1 rounded bg-slate-800 hover:bg-sky-600 text-slate-200 hover:text-white text-[11px] font-semibold">
                ดูข้อมูลเมือง ➔
              </button>
            </td>
          </tr>
        `;
      })
      .join('');

    const basesAndCarriersHtml = [
      ...summary.carriers.map((csg) => {
        const adm = csg.commanderId ? world.npcs[csg.commanderId] : null;
        return `
          <div class="bg-slate-950 p-3 rounded-lg border border-amber-500/40 flex justify-between items-center text-xs">
            <div>
              <div class="font-bold text-amber-300">⚓ ${csg.name} (กองเรือบรรทุกเครื่องบิน CSG)</div>
              <div class="text-[11px] text-slate-400">
                ผบ.กองเรือ: ${adm ? `<button data-open-npc="${adm.id}" class="text-sky-400 hover:underline">${adm.name}</button>` : 'ว่าง'}
                • เครื่องบินบนดาดฟ้า: <b class="text-white">${Engine.getCarrierAircraftTotal(csg)}/${csg.deckCapacity} ลำ</b>
                • เสบียง: <b class="text-emerald-400">${csg.daysOfSupply} วัน</b>
              </div>
            </div>
            <button data-open-carrier="${csg.id}" class="px-2.5 py-1 rounded bg-amber-600 hover:bg-amber-500 text-white text-[11px] font-bold">
              ดูบนแผนที่
            </button>
          </div>`;
      }),
      ...summary.camps.map((cp) => {
        const cmd = cp.commanderId ? world.npcs[cp.commanderId] : null;
        return `
          <div class="bg-slate-950 p-3 rounded-lg border border-slate-800 flex justify-between items-center text-xs">
            <div>
              <div class="font-bold text-white">${cp.type === 'airbase' ? '🛫' : '🛡️'} ${cp.name}</div>
              <div class="text-[11px] text-slate-400">
                ผบ.ฐาน: ${cmd ? `<button data-open-npc="${cmd.id}" class="text-sky-400 hover:underline">${cmd.name}</button>` : 'ว่าง'}
                • กำลังพล: <b>${cp.troops.toLocaleString()} นาย</b>
                • รถถัง: <b>${Engine.sumCategory(cp.equipment, 'tanks')}</b> • เครื่องบิน: <b>${Engine.sumCategory(cp.equipment, 'aircraft')}</b>
              </div>
            </div>
            <button data-open-camp="${cp.id}" class="px-2.5 py-1 rounded bg-slate-800 hover:bg-sky-600 text-slate-200 text-[11px] font-semibold">
              ดูบนแผนที่
            </button>
          </div>`;
      })
    ].join('');

    const relationsHtml = Object.entries(st.relations || {})
      .map(([otherId, rel]) => {
        const other = world.states[otherId];
        if (!other) return '';
        const badgeCls =
          rel.status === 'Alliance'
            ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
            : rel.status === 'War'
            ? 'bg-rose-500/30 text-rose-300 border-rose-500/50'
            : rel.status === 'Hostile'
            ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
            : 'bg-slate-800 text-slate-300 border-slate-700';
        return `
          <div class="bg-slate-950 p-2.5 rounded-lg border border-slate-800 flex justify-between items-center text-xs">
            <button data-open-state="${other.id}" class="font-bold text-white hover:text-sky-400 text-left">
              ${other.flag || '🏳️'} ${other.name}
            </button>
            <span class="px-2 py-0.5 rounded border text-[10px] font-bold ${badgeCls}">${rel.status} (${rel.score})</span>
          </div>
        `;
      })
      .join('');

    container.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-4 gap-4">
        <!-- Left Sidebar: List of States -->
        <div class="bg-slate-900/90 border border-slate-800 rounded-xl p-3 space-y-2">
          <div class="text-xs font-bold text-slate-300 uppercase border-b border-slate-800 pb-2">👑 รายชื่อรัฐและมหาอำนาจ (${allStates.length})</div>
          <div class="space-y-1.5">
            ${allStates
              .map((s) => {
                const m = Engine.getStateSummaryMetrics(world, s.id);
                const active = s.id === st.id;
                return `
                  <button data-select-dossier-state="${s.id}" class="w-full text-left p-2.5 rounded-lg text-xs transition flex justify-between items-center ${
                    active
                      ? 'bg-sky-600/30 border border-sky-500 text-white font-bold shadow'
                      : 'bg-slate-950/70 hover:bg-slate-800 text-slate-300 border border-slate-800/80'
                  }">
                    <div>
                      <div class="text-sm">${s.flag || '🏳️'} ${s.name}</div>
                      <div class="text-[10px] text-slate-400">GDP $${s.gdpB.toLocaleString()}B • เมือง ${m.cities.length} แห่ง</div>
                    </div>
                    <span class="px-2 py-0.5 rounded bg-slate-900 text-amber-300 text-[10px] font-mono">⚔️${m.militaryPowerScore}</span>
                  </button>
                `;
              })
              .join('')}
          </div>
        </div>

        <!-- Right 3 Columns: Full State Dossier -->
        <div class="lg:col-span-3 space-y-4">
          <!-- State Header Banner -->
          <div class="bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-3">
            <div class="flex flex-wrap justify-between items-start gap-3 border-b border-slate-800 pb-3">
              <div>
                <div class="flex items-center gap-2">
                  <span class="text-2xl">${st.flag || '👑'}</span>
                  <h2 class="text-lg font-bold text-white">${st.name} (${st.shortName})</h2>
                  <span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-sky-500/20 text-sky-300 border border-sky-500/40">${st.policy}</span>
                </div>
                <p class="text-xs text-slate-300 mt-1">${st.lore || ''}</p>
                <p class="text-[11px] text-slate-400 mt-1">
                  ระบอบการปกครอง: <b class="text-slate-200">${st.governmentType}</b> • พรรคแกนนำรัฐบาล: <b class="text-emerald-400">${(st.partySystemV260?.rulingPartyId && world.partyV260?.parties?.[st.partySystemV260.rulingPartyId]?.name) || st.parliament?.rulingPartyNameV260 || 'พรรคแกนนำรัฐบาล'}</b> (${st.partySystemV260?.electoralSystem || 'PR'} / ${st.partySystemV260?.executiveType || 'PARLIAMENTARY'})
                  • เมืองหลวง: ${capCity ? `<button data-open-city="${capCity.id}" class="text-sky-400 hover:underline font-bold">★ ${capCity.name}</button>` : '-'}
                </p>
              </div>
              <div class="flex flex-wrap gap-1.5">
                                <button id="btnPinStateWatch" class="px-2.5 py-1.5 rounded-lg bg-indigo-600/80 hover:bg-indigo-500 text-white text-xs font-bold">
                  📌 ติดตามรัฐนี้
                </button>
                <button id="btnStateJumpEdit" class="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-sky-400 text-xs font-bold border border-slate-700">
                  🛠️ แก้ไขรัฐนี้ใน Edit Center
                </button>
              </div>
            </div>

            <!-- National Macro KPIs -->
            <div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2 text-center">
              <div class="bg-slate-950 p-2.5 rounded-lg border border-slate-800">
                <div class="text-[10px] text-slate-400">GDP รายปี</div>
                <div class="text-sm font-bold text-emerald-400">$${st.gdpB.toLocaleString()}B</div>
              </div>
              <div class="bg-slate-950 p-2.5 rounded-lg border border-slate-800">
                <div class="text-[10px] text-slate-400">งบคงคลัง</div>
                <div class="text-sm font-bold text-amber-300">$${st.treasuryB.toLocaleString()}B</div>
              </div>
              <div class="bg-slate-950 p-2.5 rounded-lg border border-slate-800">
                <div class="text-[10px] text-slate-400">ประชากรรวม</div>
                <div class="text-sm font-bold text-white">${summary.totalPopM}M</div>
              </div>
              <div class="bg-slate-950 p-2.5 rounded-lg border border-slate-800">
                <div class="text-[10px] text-slate-400">เสถียรภาพ / นิยม</div>
                <div class="text-sm font-bold text-sky-300">${st.stability}% / ${st.approval}%</div>
              </div>
              <div class="bg-slate-950 p-2.5 rounded-lg border border-slate-800">
                <div class="text-[10px] text-slate-400">กำลังพลรวม</div>
                <div class="text-sm font-bold text-white">${summary.totalTroops.toLocaleString()}</div>
              </div>
              <div class="bg-slate-950 p-2.5 rounded-lg border border-slate-800">
                <div class="text-[10px] text-slate-400">รถถัง / ยานเกราะ</div>
                <div class="text-sm font-bold text-white">${summary.eqTotals.tanks} / ${summary.eqTotals.apcs}</div>
              </div>
              <div class="bg-slate-950 p-2.5 rounded-lg border border-slate-800">
                <div class="text-[10px] text-slate-400">เครื่องบินรบรวม</div>
                <div class="text-sm font-bold text-sky-400">${summary.eqTotals.aircraft} ลำ</div>
              </div>
              <div class="bg-slate-950 p-2.5 rounded-lg border border-slate-800">
                <div class="text-[10px] text-slate-400">เรือบรรทุกเครื่องบิน</div>
                <div class="text-sm font-bold text-amber-400">${summary.carriers.length} กองเรือ</div>
              </div>
            </div>

            <!-- Patch 1.2.0: Strategic Resources & Naval Blockade Status -->
            ${(() => {
    // PR-304: pre-hydrated by Engine.hydrateAllWorldSubsystems (zero UI read-path mutation)
              const sr = st.strategicResources;
              return `
              <div class="bg-slate-950/90 border border-slate-800 rounded-xl p-3 mt-2 space-y-2">
                <div class="flex flex-wrap justify-between items-center gap-2">
                  <span class="text-xs font-bold text-teal-300">🌐 ห่วงโซ่อุปทานทรัพยากรยุทธศาสตร์ (Strategic Supply Chain) • ความเชี่ยวชาญส่งออก: <b class="text-white">${sr.exportSpecialty}</b></span>
                  ${
                    sr.blockadedBy
                      ? `<span class="px-2.5 py-0.5 rounded bg-rose-500/30 border border-rose-500 text-rose-200 text-xs font-bold">⚓🚫 ถูกปิดล้อมทางทะเลโดย ${sr.blockadedBy}!</span>`
                      : `<span class="px-2.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-xs font-semibold">🚢 เส้นทางเดินเรือและการค้าเปิดปกติ</span>`
                  }
                </div>
                <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                  <div class="bg-slate-900 p-2 rounded border border-slate-800 flex justify-between">
                    <span class="text-slate-400">🛢️ น้ำมัน/พลังงาน (Oil):</span>
                    <span class="font-bold text-amber-300">${sr.oil}/100</span>
                  </div>
                  <div class="bg-slate-900 p-2 rounded border border-slate-800 flex justify-between">
                    <span class="text-slate-400">📟 ชิปเซมิคอนดักเตอร์ (Chips):</span>
                    <span class="font-bold text-sky-300">${sr.semiconductors}/100</span>
                  </div>
                  <div class="bg-slate-900 p-2 rounded border border-slate-800 flex justify-between">
                    <span class="text-slate-400">⛏️ แร่หายาก (Rare Earths):</span>
                    <span class="font-bold text-purple-300">${sr.rareEarths}/100</span>
                  </div>
                  <div class="bg-slate-900 p-2 rounded border border-slate-800 flex justify-between">
                    <span class="text-slate-400">🌾 อาหาร/ธัญพืช (Food Grain):</span>
                    <span class="font-bold text-emerald-300">${sr.foodGrain}/100</span>
                  </div>
                </div>
              </div>`;
            })()}

            <!-- Patch 1.3.0: Parliament, Nuclear Deterrence, DEFCON & Cyber Readiness -->
            ${(() => {
    // PR-304: pre-hydrated by Engine.hydrateAllWorldSubsystems (zero UI read-path mutation)
              const parl = st.parliament;
              const nuc = st.nuclear;
              return `
              <div class="grid grid-cols-1 md:grid-cols-2 gap-3 mt-2">
                <div class="bg-slate-950/90 border border-purple-500/40 rounded-xl p-3 text-xs space-y-1.5">
                  <div class="flex justify-between items-center">
                    <span class="font-bold text-purple-300">🏛️ รัฐสภาแห่งชาติ (${parl.totalSeats} ที่นั่ง)</span>
                    <span class="px-2 py-0.5 rounded bg-slate-900 text-emerald-300 font-bold">ฝ่ายรัฐบาล ${parl.coalitionSeats} : ฝ่ายค้าน ${parl.oppositionSeats}</span>
                  </div>
                  <div class="w-full bg-rose-900/60 h-2 rounded-full overflow-hidden flex">
                    <div class="bg-emerald-500 h-full" style="width:${Math.round((parl.coalitionSeats / parl.totalSeats) * 100)}%"></div>
                  </div>
                  <div class="text-[11px] text-slate-300 truncate">📜 <b>มติสภาล่าสุด:</b> ${parl.lastBillPassed}</div>
                </div>

                <div class="bg-slate-950/90 border border-rose-500/40 rounded-xl p-3 text-xs space-y-1.5">
                  <div class="flex justify-between items-center">
                    <span class="font-bold text-rose-300">☢️ อาวุธยุทธศาสตร์นิวเคลียร์ & สงครามไซเบอร์</span>
                    <span class="px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 font-bold">DEFCON ${nuc.defcon}</span>
                  </div>
                  <div class="grid grid-cols-3 gap-2 text-[11px] bg-slate-900 p-1.5 rounded border border-slate-800 text-center">
                    <div>หัวรบนิวเคลียร์: <b class="text-amber-300">${nuc.warheads} หัวรบ</b></div>
                    <div>วิจัยนิวเคลียร์: <b class="text-sky-300">${nuc.programProgress}%</b></div>
                    <div>ศักยภาพไซเบอร์: <b class="text-cyan-300">${nuc.cyberPower}/100</b></div>
                  </div>
                  <div class="text-[11px] text-slate-400">
                    ${
                      nuc.sanctionedBy && nuc.sanctionedBy.length > 0
                        ? `🚫 <b class="text-rose-400">ถูกคว่ำบาตรทางเศรษฐกิจ (Sanctions) โดย: ${nuc.sanctionedBy.join(', ')}</b>`
                        : `✅ ไม่ถูกคว่ำบาตรทางเศรษฐกิจจากสหประชาชาติ`
                    }
                  </div>
                </div>
              </div>`;
            })()}
          </div>

          <!-- Cabinet & National Leadership -->
          <div class="bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-3">
            <h3 class="text-sm font-bold text-white border-b border-slate-800 pb-2">🏛️ ทำเนียบคณะรัฐบาลและผู้บัญชาการสูงสุดของ ${st.name} (คลิกเพื่อดูแฟ้มตัวละคร)</h3>
            <div class="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-3">
              ${cabinetCardsHtml}
            </div>
          </div>

          <!-- Cities in this State -->
          <div class="bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-3">
            <h3 class="text-sm font-bold text-white border-b border-slate-800 pb-2">🏙️ เมืองและมหานครในปกครองของ ${st.name} (${summary.cities.length} แห่ง)</h3>
            <div class="overflow-x-auto">
              <table class="w-full text-left border-collapse">
                <thead>
                  <tr class="border-b border-slate-700 text-[11px] text-slate-400 uppercase">
                    <th class="py-2 px-3">ชื่อเมือง / ภูมิภาค</th>
                    <th class="py-2 px-2">ผู้ว่าราชการเมือง</th>
                    <th class="py-2 px-2">ประชากร</th>
                    <th class="py-2 px-2">โครงสร้างพื้นฐาน / เศรษฐกิจ</th>
                    <th class="py-2 px-2">คลังเสบียงรวม</th>
                    <th class="py-2 px-2 text-right">การจัดการ</th>
                  </tr>
                </thead>
                <tbody>${citiesTableHtml}</tbody>
              </table>
            </div>
          </div>

          <!-- Armed Forces, Camps & Diplomacy -->
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div class="bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-2.5">
              <h3 class="text-sm font-bold text-amber-300 border-b border-slate-800 pb-2">⚓ กองเรือบรรทุกเครื่องบิน ค่ายทหาร และฐานทัพอากาศ</h3>
              <div class="space-y-2 max-h-80 overflow-y-auto">${basesAndCarriersHtml}</div>
            </div>
            <div class="bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-2.5">
              <h3 class="text-sm font-bold text-sky-300 border-b border-slate-800 pb-2">🤝 ความสัมพันธ์ระหว่างประเทศและการทูต</h3>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-80 overflow-y-auto">${relationsHtml}</div>
            </div>
          </div>
        </div>
      </div>
    `;

    container.querySelectorAll('button[data-select-dossier-state]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openStateDossier(btn.getAttribute('data-select-dossier-state'));
      });
    });

    
    document.getElementById('btnPinStateWatch')?.addEventListener('click', () => {
      toggleWatchlistItem('state', st.id, `ติดตามรัฐ ${st.name}`);
    });

    document.getElementById('btnStateJumpEdit')?.addEventListener('click', () => {
      uiState.selectedEditStateId = st.id;
      uiState.editCategory = 'states';
      switchMainTab('edit');
    });

    bindDynamicDossierLinks(container);
  }

  // =========================================================================
  // NEW WINDOW 2: หน้าต่างข้อมูลเมือง (CITIES & URBAN INSPECTOR WINDOW)
  // =========================================================================
  function renderCitiesWindow() {
    const container = document.getElementById('citiesWindowBody');
    if (!container) return;

    const q = (uiState.dossierCitySearch || '').trim().toLowerCase();
    const filterSt = uiState.dossierCityFilterState || 'ALL';

    const filteredCities = Object.values(world.cities).filter((c) => {
      if (filterSt !== 'ALL' && c.stateId !== filterSt) return false;
      if (q && !c.name.toLowerCase().includes(q) && !(c.regionName || '').toLowerCase().includes(q)) return false;
      return true;
    });

    if (!world.cities[uiState.dossierCityId]) {
      uiState.dossierCityId = (filteredCities[0] || Object.values(world.cities)[0]).id;
    }
    const city = world.cities[uiState.dossierCityId];
    const st = world.states[city.stateId];
    const gov = city.governorId ? world.npcs[city.governorId] : null;

    // Residents & Officials connected to this city
    const cityResidents = Object.values(world.npcs)
      .filter((n) => n.alive && (n.homeCityId === city.id || n.assignedNodeId === city.id))
      .sort((a, b) => b.tier - a.tier || b.authority - a.authority);

    const urbanLevelNames = {
      5: 'ระดับ 5 · มหานครระดับโลก (Global Metropolis)',
      4: 'ระดับ 4 · มหานครยุทธศาสตร์และอุตสาหกรรม (Strategic Hub)',
      3: 'ระดับ 3 · ศูนย์กลางภูมิภาค (Regional Center)',
      2: 'ระดับ 2 · เมืองท้องถิ่น (Local Town)'
    };

    const eqCategories = [
      { key: 'tanks', label: '🛡️ รถถังหลัก (Tanks)' },
      { key: 'apcs', label: '🛞 ยานเกราะ (APCs/IFVs)' },
      { key: 'artillery', label: '🚀 ปืนใหญ่/จรวด (Artillery)' },
      { key: 'airDefense', label: '📡 ป้องกันภัยทางอากาศ (SAM)' },
      { key: 'aircraft', label: '✈️ เครื่องบินรบ (Aircraft)' },
      { key: 'logistics', label: '🚚 รถบรรทุกและเครื่องบินลำเลียง (Logistics)' }
    ];

    const cityEqHtml = eqCategories
      .map((cat) => {
        const total = Engine.sumCategory(city.equipment, cat.key);
        const models = Object.entries(city.equipment[cat.key] || {})
          .filter(([, cnt]) => cnt > 0)
          .map(([m, cnt]) => `${m}: ${cnt}`)
          .join(', ');
        return `
          <div class="bg-slate-950 p-2.5 rounded-lg border border-slate-800 flex justify-between items-center text-xs">
            <div>
              <div class="font-bold text-slate-200">${cat.label}</div>
              <div class="text-[10px] text-slate-400">${models || 'ไม่มีประจำการในเมือง (ประจำการอยู่ที่ค่ายทหาร)'}</div>
            </div>
            <span class="px-2 py-0.5 rounded bg-slate-900 font-bold text-sky-400">${total}</span>
          </div>
        `;
      })
      .join('');

    container.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-4 gap-4">
        <!-- Left Sidebar: City Directory & Filter -->
        <div class="bg-slate-900/90 border border-slate-800 rounded-xl p-3 space-y-2.5">
          <div class="text-xs font-bold text-slate-300 uppercase">🏙️ ทำเนียบเมืองทั่วโลก (${filteredCities.length})</div>
          <div class="flex gap-1.5">
            <select id="selCityWindowStateFilter" class="bg-slate-950 border border-slate-700 rounded px-2 py-1.5 text-xs text-white flex-1">
              <option value="ALL" ${filterSt === 'ALL' ? 'selected' : ''}>ทุกประเทศ (All States)</option>
              ${Object.values(world.states)
                .map((s) => `<option value="${s.id}" ${filterSt === s.id ? 'selected' : ''}>${s.flag || ''} ${s.name}</option>`)
                .join('')}
            </select>
          </div>
          <input id="inpCityWindowSearch" type="text" value="${escapeAttr(uiState.dossierCitySearch || '')}" placeholder="🔍 ค้นหาชื่อเมือง / ภูมิภาค..."
            class="w-full bg-slate-950 border border-slate-700 rounded px-2.5 py-1.5 text-xs text-white" />

          <div class="space-y-1.5 max-h-[520px] overflow-y-auto pt-1">
            ${filteredCities
              .map((c) => {
                const s = world.states[c.stateId];
                const active = c.id === city.id;
                return `
                  <button data-select-dossier-city="${c.id}" class="w-full text-left p-2.5 rounded-lg text-xs transition flex justify-between items-center ${
                    active
                      ? 'bg-sky-600/30 border border-sky-500 text-white font-bold shadow'
                      : 'bg-slate-950/70 hover:bg-slate-800 text-slate-300 border border-slate-800/80'
                  }">
                    <div>
                      <div>${s ? s.flag : ''} ${c.isCapital ? '★ ' : ''}${c.name}</div>
                      <div class="text-[10px] text-slate-400">${c.regionName || c.terrain} • ประชากร ${c.popM}M</div>
                    </div>
                    <span class="text-[11px] text-emerald-400 font-mono">Econ ${c.economy}</span>
                  </button>
                `;
              })
              .join('')}
          </div>
        </div>

        <!-- Right 3 Columns: Detailed City Dossier -->
        <div class="lg:col-span-3 space-y-4">
          <div class="bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-3">
            <div class="flex flex-wrap justify-between items-start gap-3 border-b border-slate-800 pb-3">
              <div>
                <div class="flex items-center gap-2">
                  <span class="px-2.5 py-0.5 rounded bg-sky-500/20 text-sky-300 text-xs font-bold">${urbanLevelNames[city.urbanLevel || 4]}</span>
                  <span class="px-2 py-0.5 rounded bg-slate-800 text-amber-300 text-xs">${city.regionName || city.terrain}</span>
                </div>
                <h2 class="text-lg font-bold text-white mt-1.5">${city.isCapital ? '★ ' : '🏙️ '}${city.name}</h2>
                <p class="text-xs text-slate-400">
                  สังกัดรัฐ: <button data-open-state="${city.stateId}" class="text-sky-400 hover:underline font-bold">${st ? st.flag + ' ' + st.name : city.stateId}</button>
                  • ความเชี่ยวชาญพิเศษ: <b class="text-slate-200">${city.specialty || 'ศูนย์กลางเศรษฐกิจและคมนาคม'}</b>
                </p>
              </div>
              <div class="flex flex-wrap gap-2">
                                <button id="btnCityJumpEdit" class="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-sky-400 text-xs font-bold border border-slate-700">
                  ✏️ แก้ไขใน Edit Center
                </button>
              </div>
            </div>

            <!-- City Metrics Grid -->
            <div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-2.5 text-center">
              <div class="bg-slate-950 p-2.5 rounded-lg border border-slate-800">
                <div class="text-[10px] text-slate-400">ประชากรเมือง</div>
                <div class="text-sm font-bold text-white">${city.popM} ล้านคน</div>
              </div>
              <div class="bg-slate-950 p-2.5 rounded-lg border border-slate-800">
                <div class="text-[10px] text-slate-400">โครงสร้างพื้นฐาน</div>
                <div class="text-sm font-bold text-sky-400">${city.infrastructure} / 100</div>
              </div>
              <div class="bg-slate-950 p-2.5 rounded-lg border border-slate-800">
                <div class="text-[10px] text-slate-400">ดัชนีเศรษฐกิจเมือง</div>
                <div class="text-sm font-bold text-emerald-400">${city.economy} / 100</div>
              </div>
              <div class="bg-slate-950 p-2.5 rounded-lg border border-slate-800">
                <div class="text-[10px] text-slate-400">ความปลอดภัย/สงบ</div>
                <div class="text-sm font-bold text-teal-300">${city.safety || 85} / 100</div>
              </div>
              <div class="bg-slate-950 p-2.5 rounded-lg border border-slate-800">
                <div class="text-[10px] text-slate-400">กำลังพลรักษาเมือง</div>
                <div class="text-sm font-bold text-amber-300">${city.troops.toLocaleString()} นาย</div>
              </div>
              <div class="bg-slate-950 p-2.5 rounded-lg border border-slate-800">
                <div class="text-[10px] text-slate-400">คลังเสบียงรวม</div>
                <div class="text-sm font-bold text-purple-300">${Engine.getTotalSupplyScore(city.supplies).toLocaleString()} ตัน</div>
              </div>
            </div>

            <!-- Governor, Regional Parliament & Active Urban Project (V2.1 Pillar 2) -->
            ${(() => {
    // PR-304: pre-hydrated by Engine.hydrateAllWorldSubsystems (zero UI read-path mutation)
              const rp = city.regionalPolitics || {};
              const parl = rp.regionalParliament || { name: `สภาท้องถิ่น ${city.name}`, totalSeats: 42, rulingSeats: 25, oppositionSeats: 17, localSupportPct: 76, autonomyDemandPct: 24, localPolicyFocus: 'INFRA_LOGISTICS', localPolicyLabel: '🚄 เร่งรัดโครงสร้างพื้นฐานและโลจิสติกส์' };
              const stepScore = rp.nationalSteppingStoneScore || (gov ? gov.nationalSteppingStoneScore || 65 : 50);
              const policies = Engine.REGIONAL_POLICY_FOCUSES_V210 || [];
              return `
              <div class="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                <div class="bg-slate-950 p-3 rounded-lg border border-sky-500/40 space-y-2 text-xs">
                  <div class="flex justify-between items-start gap-2">
                    <div>
                      <div class="text-[11px] text-sky-300 font-bold">🏛️ ผู้ว่าราชการมหานคร/เมือง & เส้นทางสู่การเมืองระดับชาติ (Gubernatorial Pipeline):</div>
                      ${
                        gov
                          ? `<div class="text-sm font-bold text-white mt-0.5">${gov.name} (อายุ ${gov.age} ปี)</div>
                             <div class="text-[11px] text-slate-300">สังกัดพรรคท้องถิ่น: <b class="text-amber-300">${rp.governorParty || '-'}</b> (${rp.centralGovAlignment === 'OPPOSITION_STRONGHOLD' ? '<span class="text-rose-400">ฐานเสียงฝ่ายค้าน</span>' : rp.centralGovAlignment === 'TUG_OF_WAR' ? '<span class="text-amber-300">พื้นที่ช่วงชิงอำนาจ (Tug-of-War)</span>' : '<span class="text-emerald-400">พันธมิตรรัฐบาลกลาง</span>'})</div>
                             <div class="text-[11px] text-slate-400">IQ ${gov.intelligence} • บริหาร ${gov.knowledge.administration} • เศรษฐกิจ ${gov.knowledge.economics} • ดัชนีดาวรุ่งระดับชาติ: <b class="text-emerald-400">${stepScore}/100</b></div>`
                          : `<div class="text-sm text-slate-500">ตำแหน่งว่าง</div>`
                      }
                    </div>
                    ${
                      gov
                        ? `<button data-open-npc="${gov.id}" class="px-2.5 py-1.5 rounded bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold shrink-0">🧑 แฟ้มผู้ว่าฯ</button>`
                        : ''
                    }
                  </div>
                                  </div>

                <div class="bg-slate-950 p-3 rounded-lg border border-emerald-500/40 text-xs space-y-2">
                  <div class="flex justify-between items-center">
                    <span class="font-bold text-emerald-300">🏛️ ${parl.name} (${parl.totalSeats} ที่นั่ง)</span>
                    <span class="text-[11px] text-slate-300">เลือกตั้งครั้งหน้า: <b>ค.ศ. ${rp.nextElectionYear || 2029}</b></span>
                  </div>
                  <div class="grid grid-cols-3 gap-1.5 bg-slate-900 p-2 rounded border border-slate-800 text-[11px] text-center">
                    <div>เสียงข้างมาก: <b class="text-emerald-400">${parl.rulingSeats}</b></div>
                    <div>ฝ่ายค้านสภาเมือง (${rp.oppositionParty || '-'}): <b class="text-rose-400">${parl.oppositionSeats}</b></div>
                    <div>เรียกร้องกระจายอำนาจ: <b class="text-amber-300">${parl.autonomyDemandPct}%</b></div>
                  </div>
                  <div class="text-[11px] text-emerald-300">แนวนโยบายสภาเมืองปัจจุบัน: <b>${parl.localPolicyLabel || parl.localPolicyFocus || 'พัฒนาโครงสร้างพื้นฐาน'}</b></div>
                </div>
              </div>`;
            })()}
          </div>

          <!-- City Supply Depot & Equipment -->
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div class="bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-3">
              <h3 class="text-sm font-bold text-amber-300 border-b border-slate-800 pb-2">📦 คลังทรัพยากรและเสบียงในเมือง ${city.name}</h3>
              <div class="grid grid-cols-2 gap-2.5 text-xs">
                <div class="bg-slate-950 p-3 rounded-lg border border-slate-800 flex justify-between">
                  <span class="text-slate-400">⛽ เชื้อเพลิง (Fuel):</span>
                  <span class="font-bold text-amber-300">${city.supplies.fuel.toLocaleString()} ตัน</span>
                </div>
                <div class="bg-slate-950 p-3 rounded-lg border border-slate-800 flex justify-between">
                  <span class="text-slate-400">💣 กระสุน (Ammo):</span>
                  <span class="font-bold text-rose-300">${city.supplies.ammo.toLocaleString()} ตัน</span>
                </div>
                <div class="bg-slate-950 p-3 rounded-lg border border-slate-800 flex justify-between">
                  <span class="text-slate-400">🥫 เสบียงอาหาร (Rations):</span>
                  <span class="font-bold text-emerald-300">${city.supplies.rations.toLocaleString()} ตัน</span>
                </div>
                <div class="bg-slate-950 p-3 rounded-lg border border-slate-800 flex justify-between">
                  <span class="text-slate-400">🔧 อะไหล่ (Spare Parts):</span>
                  <span class="font-bold text-sky-300">${city.supplies.spareParts.toLocaleString()} ตัน</span>
                </div>
              </div>
              <div class="space-y-1.5 pt-1">${cityEqHtml}</div>
            </div>

            <!-- City Residents & Officials Roster -->
            <div class="bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-3">
              <h3 class="text-sm font-bold text-sky-300 border-b border-slate-800 pb-2">🧑 ทำเนียบบุคคลและข้าราชการที่มีภูมิลำเนา/ปฏิบัติงานใน ${city.name} (${cityResidents.length} คน)</h3>
              <div class="space-y-2 max-h-[340px] overflow-y-auto">
                ${
                  cityResidents.length === 0
                    ? `<div class="text-xs text-slate-500">ยังไม่มีตัวละครสำคัญในเมืองนี้</div>`
                    : cityResidents
                        .map(
                          (n) => `
                          <div class="bg-slate-950 p-2.5 rounded-lg border border-slate-800 flex justify-between items-center text-xs">
                            <div>
                              <button data-open-npc="${n.id}" class="font-bold text-white hover:text-sky-400 text-left">
                                🧑 ${n.name} (${n.age} ปี)
                              </button>
                              <div class="text-[11px] text-slate-400">${n.positionTitle} • IQ ${n.intelligence} • ${n.personality.archetypeLabel}</div>
                            </div>
                            <button data-open-npc="${n.id}" class="px-2.5 py-1 rounded bg-slate-800 hover:bg-sky-600 text-sky-300 hover:text-white text-[11px] font-semibold">
                              เปิดแฟ้มบุคคล
                            </button>
                          </div>`
                        )
                        .join('')
                }
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    document.getElementById('selCityWindowStateFilter')?.addEventListener('change', (e) => {
      uiState.dossierCityFilterState = e.target.value;
      renderCitiesWindow();
    });

    document.getElementById('inpCityWindowSearch')?.addEventListener('input', (e) => {
      const caret = e.target.selectionStart ?? e.target.value.length;
      uiState.dossierCitySearch = e.target.value;
      renderCitiesWindow();
      const refreshed = document.getElementById('inpCityWindowSearch');
      if (refreshed) {
        refreshed.focus();
        try { refreshed.setSelectionRange(caret, caret); } catch (_) {}
      }
    });

    container.querySelectorAll('button[data-select-dossier-city]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openCityDossier(btn.getAttribute('data-select-dossier-city'));
      });
    });

    
    document.getElementById('btnCityJumpEdit')?.addEventListener('click', () => {
      uiState.selectedEditCityId = city.id;
      uiState.editCategory = 'cities';
      switchMainTab('edit');
    });

    bindDynamicDossierLinks(container);
  }

  // =========================================================================
  // NEW WINDOW 3: หน้าต่างข้อมูลบุคคล / แฟ้มตัวละครเชิงลึก (CHARACTERS / NPC DOSSIER WINDOW)
  // =========================================================================

  // =========================================================================
  // PATCH v3.1.0: HUMAN CORE v3.1 OBSERVER MIND INSPECTOR (STRICT READ-ONLY)
  // Zero Engine.ensure*/enrich* calls — safe under Deep-Freeze Proxy Gate.
  // =========================================================================
  const MIND_TRAIT_LABELS_TH_UI = {
    intelligence: 'ความฉลาด (Intelligence)',
    cunning: 'ไหวพริบชิงเหลี่ยม (Cunning)',
    empathy: 'ความเห็นอกเห็นใจ (Empathy)',
    selfRegulation: 'คุมอารมณ์ (Self-Reg)',
    socialAttunement: 'อ่านใจคน (Social)',
    ambition: 'ความทะเยอทะยาน (Ambition)',
    caution: 'ความรอบคอบ (Caution)',
    integrity: 'คุณธรรมพื้นฐาน (Integrity)',
    aggression: 'ความดุดัน (Aggression)',
    loyaltyToOffice: 'ภักดีต่อสถาบัน (Loyalty)',
    reformDrive: 'แรงผลักปฏิรูป (Reform)'
  };
  const MIND_VALUE_LABELS_TH_UI = {
    order: 'ความมั่นคง',
    prosperity: 'เศรษฐกิจ',
    glory: 'เกียรติยศ',
    kin: 'วงศ์ตระกูล',
    justice: 'ความยุติธรรม',
    autonomy: 'เอกราช',
    ideology: 'อุดมการณ์',
    legacy: 'ชื่อเสียงประวัติศาสตร์'
  };
  const MIND_DRIVE_LABELS_TH_UI = {
    security: 'ความมั่นคง',
    wealth: 'ความมั่งคั่ง',
    honor: 'เกียรติยศ',
    power: 'อำนาจ',
    belonging: 'การยอมรับ',
    autonomy: 'อิสระตัดสินใจ',
    purpose: 'ภารกิจชีวิต',
    vengeance: 'ความแค้น'
  };
  const MIND_IDEO6_LABELS_TH_UI = {
    econ: 'เศรษฐกิจ (รัฐ↔ตลาด)',
    social: 'สังคม (อนุรักษ์↔เสรี)',
    national: 'ชาตินิยม (สากล↔ชาติ)',
    authority: 'อำนาจรัฐ (กระจาย↔รวมศูนย์)',
    security: 'ความมั่นคง (พิราบ↔เหยี่ยว)',
    faith: 'ศรัทธา/ประเพณี'
  };

  function renderHumanCoreInspectorV310(n) {
    if (!n || !n.mind) return '';
    const m = n.mind;
    const facets = Engine.deriveMindFacetsV310 ? Engine.deriveMindFacetsV310(n) : null;
    const echoPct = Engine.computeEchoChamberPctV310 ? Engine.computeEchoChamberPctV310(world, n) : 0;
    const tr = m.traits || {};
    const af = m.affect || {};
    const vals = m.values || {};
    const drives = m.drives || {};
    const ideo6 = m.ideology6 || {};
    const locks = m.locks || {};

    const topValues = Object.entries(vals)
      .sort((a, b) => (b[1] || 0) - (a[1] || 0))
      .slice(0, 4);

    const redLineCatalog = Engine.MIND_RED_LINES_V310 || {};
    const quirkCatalog = Engine.MIND_QUIRKS_V310 || {};
    const formativeCatalog = Engine.MIND_FORMATIVE_EVENTS_V310 || {};

    const redLinesHtml = (m.redLines || []).length > 0
      ? (m.redLines || []).map((id) => {
          const def = redLineCatalog[id];
          return `<span class="px-2 py-0.5 rounded bg-rose-500/20 border border-rose-500/40 text-rose-300 text-[10px] font-bold">🚫 ${escapeHtml(def ? def.labelTh : id)}</span>`;
        }).join('')
      : '<span class="text-slate-500 text-[10px]">ไม่มีเส้นแดงตายตัว</span>';

    const quirksHtml = (m.quirks || []).length > 0
      ? (m.quirks || []).map((id) => {
          const def = quirkCatalog[id];
          return `<span class="px-2 py-0.5 rounded bg-amber-500/20 border border-amber-500/40 text-amber-300 text-[10px] font-semibold" title="${escapeAttr(def ? def.descTh : id)}">⚡ ${escapeHtml(def ? def.labelTh : id)}</span>`;
        }).join('')
      : '<span class="text-slate-500 text-[10px]">ไม่มีนิสัยสุดโต่ง</span>';

    const formativeHtml = (m.formativeEvents || []).length > 0
      ? (m.formativeEvents || []).map((id) => {
          const def = formativeCatalog[id];
          return `<span class="px-2 py-0.5 rounded bg-indigo-500/20 border border-indigo-500/40 text-indigo-300 text-[10px]">🌱 ${escapeHtml(def ? def.labelTh : id)}</span>`;
        }).join('')
      : '<span class="text-slate-500 text-[10px]">-</span>';

    const drivesHtml = Object.keys(MIND_DRIVE_LABELS_TH_UI).map((dk) => {
      const d = drives[dk] || { deficit: 0, weight: 50 };
      const pct = clamp(Math.round(d.deficit || 0), 0, 100);
      const barCol = pct >= 70 ? 'bg-rose-500' : pct >= 45 ? 'bg-amber-500' : 'bg-emerald-500';
      return `
        <div class="bg-slate-900/90 p-2 rounded border border-slate-800">
          <div class="flex justify-between text-[10px] mb-1">
            <span class="text-slate-300">${MIND_DRIVE_LABELS_TH_UI[dk]}</span>
            <span class="font-mono font-bold ${pct >= 70 ? 'text-rose-300' : pct >= 45 ? 'text-amber-300' : 'text-emerald-300'}">${pct}%</span>
          </div>
          <div class="w-full h-1.5 bg-slate-800 rounded overflow-hidden">
            <div class="${barCol} h-full" style="width:${pct}%"></div>
          </div>
        </div>
      `;
    }).join('');

    const logEntries = Array.isArray(m.log) ? m.log.slice(0, 6) : [];
    const logHtml = logEntries.length > 0
      ? logEntries.map((entry) => {
          const vetoBadge = Array.isArray(entry.vetoed) && entry.vetoed.length > 0
            ? `<div class="text-[10px] text-rose-300 mt-0.5">🚫 ปัดตก (Vetoed): ${entry.vetoed.map((v) => escapeHtml(typeof v === 'string' ? v : (v.labelTh || v.actionId || v.reasonTh || ''))).join(', ')}</div>`
            : '';
          const aspBadge = entry.aspirationStopped
            ? '<span class="px-1.5 py-0.5 rounded bg-sky-500/20 text-sky-300 text-[9px] font-bold">⚡ Satisficing</span>'
            : '';
          return `
            <div class="bg-slate-900/90 border border-slate-800 rounded-lg p-2 space-y-0.5">
              <div class="flex flex-wrap justify-between items-center gap-1 text-[10px]">
                <span class="font-bold text-white">[ค.ศ. ${entry.year || world.year}] ${escapeHtml(entry.actionLabel || entry.actionId || '-')}</span>
                <div class="flex items-center gap-1.5">
                  ${aspBadge}
                  <span class="text-slate-400 font-mono">T=${Number(entry.temperature || 1).toFixed(2)} • ${escapeHtml(entry.domain || 'core')}</span>
                </div>
              </div>
              <div class="text-[11px] text-amber-200">${escapeHtml(entry.reasonTh || '-')}</div>
              ${vetoBadge}
            </div>
          `;
        }).join('')
      : '<div class="text-[11px] text-slate-500">ยังไม่มีบันทึกการตัดสินใจจากแกนมนุษย์ในรอบล่าสุด</div>';

    const lockCount = Object.keys(locks).filter((k) => locks[k]).length;
    const scar = Math.round(af.integrityScar || 0);

    return `
      <div class="bg-slate-950 p-4 rounded-xl border border-cyan-500/40 space-y-3 text-xs">
        <div class="flex flex-wrap justify-between items-center gap-2 border-b border-slate-800 pb-2">
          <div class="flex flex-wrap items-center gap-2">
            <span class="font-bold text-cyan-300 text-sm">🧠 แกนมนุษย์ v3.1 — ผ่าสมองและตรรกะการตัดสินใจ (Human Core)</span>
            ${echoPct >= 35 ? `<span class="px-2 py-0.5 rounded bg-rose-600/30 border border-rose-500/60 text-rose-200 text-[10px] font-bold">⚠️ ฟองสบู่ข้อมูล / Yes-Men ${echoPct}%</span>` : `<span class="px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-slate-300 text-[10px]">Echo Chamber ${echoPct}%</span>`}
            ${lockCount > 0 ? `<span class="px-2 py-0.5 rounded bg-indigo-500/20 border border-indigo-500/40 text-indigo-300 text-[10px] font-bold">🔒 Player Locked (${lockCount})</span>` : ''}
          </div>
          <span class="text-[11px] text-slate-400">บุคลิกใกล้เคียง: <b class="text-cyan-200">${escapeHtml(facets ? facets.archetypeLabel : (n.personality?.archetypeLabel || '-'))}</b></span>
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center">
          <div class="bg-slate-900 p-2 rounded border border-slate-800">
            <div class="text-[10px] text-slate-400">EQ สังเคราะห์</div>
            <div class="font-bold text-cyan-300 text-sm">${facets ? facets.displayedEQ : '-'}/100</div>
          </div>
          <div class="bg-slate-900 p-2 rounded border border-slate-800">
            <div class="text-[10px] text-slate-400">คุณธรรมใช้งานจริง</div>
            <div class="font-bold text-emerald-300 text-sm">${facets ? facets.effectiveIntegrity : (tr.integrity ?? 60)}/100 ${scar > 0 ? `<span class="text-[10px] text-rose-400">(-แผล ${scar})</span>` : ''}</div>
          </div>
          <div class="bg-slate-900 p-2 rounded border border-slate-800">
            <div class="text-[10px] text-slate-400">ความกล้าเสี่ยง</div>
            <div class="font-bold text-amber-300 text-sm">${facets ? facets.riskTolerance : '-'}%</div>
          </div>
          <div class="bg-slate-900 p-2 rounded border border-slate-800">
            <div class="text-[10px] text-slate-400">ความเสี่ยงทุจริต</div>
            <div class="font-bold text-rose-300 text-sm">${facets ? facets.corruptionRisk : '-'}%</div>
          </div>
          <div class="bg-slate-900 p-2 rounded border border-slate-800">
            <div class="text-[10px] text-slate-400">อารมณ์ / ความเครียด</div>
            <div class="font-bold text-white text-sm">${Math.round(af.mood || 0) >= 0 ? '+' : ''}${Math.round(af.mood || 0)} / <span class="${(af.stress || 0) >= 65 ? 'text-rose-400' : 'text-sky-300'}">${Math.round(af.stress || 0)}</span></div>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-3">
          <div class="bg-slate-900/70 p-3 rounded-lg border border-slate-800 space-y-2">
            <div class="font-bold text-sky-300 text-[11px]">🎯 ค่านิยมหลัก (Values รวม 100) & เส้นแดงทางศีลธรรม</div>
            <div class="flex flex-wrap gap-1.5">
              ${topValues.map(([k, v]) => `<span class="px-2 py-0.5 rounded bg-sky-500/20 border border-sky-500/40 text-sky-200 text-[10px] font-bold">${MIND_VALUE_LABELS_TH_UI[k] || k}: ${v}</span>`).join('')}
            </div>
            <div class="flex flex-wrap gap-1.5 pt-1 border-t border-slate-800">${redLinesHtml}</div>
            <div class="flex flex-wrap gap-1.5 pt-1 border-t border-slate-800">${quirksHtml}</div>
            <div class="flex flex-wrap gap-1.5 pt-1 border-t border-slate-800">${formativeHtml}</div>
            <div class="grid grid-cols-3 sm:grid-cols-6 gap-1 pt-1 border-t border-slate-800 text-[10px] text-center">
              ${Object.keys(MIND_IDEO6_LABELS_TH_UI).map((ik) => `<div class="bg-slate-950 px-1 py-1 rounded border border-slate-800"><div class="text-slate-400 truncate">${ik}</div><div class="font-mono font-bold text-white">${Math.round(ideo6[ik] || 0)}</div></div>`).join('')}
            </div>
          </div>

          <div class="bg-slate-900/70 p-3 rounded-lg border border-slate-800 space-y-2">
            <div class="font-bold text-amber-300 text-[11px]">🔥 แรงขับภายใน 8 ด้าน (Organic Drives Deficit — ยิ่งสูงยิ่งกดดัน)</div>
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-1.5">${drivesHtml}</div>
            <div class="flex flex-wrap gap-3 text-[10px] text-slate-400 pt-1 border-t border-slate-800">
              <span>Hubris: <b class="text-amber-300">${Math.round(af.hubris || 0)}</b></span>
              <span>Paranoia: <b class="text-rose-300">${Math.round(af.paranoia || 0)}</b></span>
              <span>Fatigue: <b class="text-slate-200">${Math.round(af.fatigue || 0)}</b></span>
              <span>Confidence: <b class="text-emerald-300">${Math.round(af.confidence || 50)}</b></span>
              <span>ความจำลึก: <b class="text-cyan-300">${(m.memories || []).length}</b></span>
              <span>ความสัมพันธ์ลึก: <b class="text-purple-300">${(Array.isArray(m.relations) ? m.relations.length : Object.keys(m.relations || {}).length)}</b></span>
            </div>
          </div>
        </div>

        <div class="space-y-1.5">
          <div class="font-bold text-emerald-300 text-[11px]">🧾 บันทึกตรรกะการตัดสินใจล่าสุด (Decision Trace Log & Veto Audit)</div>
          <div class="space-y-1.5 max-h-48 overflow-y-auto">${logHtml}</div>
        </div>
      </div>
    `;
  }

  function renderNPCMindsView() {
    const dossierBox = document.getElementById('npcFullDossierContainer');
    const tbody = document.getElementById('npcMindsTableBody');
    if (!tbody) return;

    const q = (uiState.dossierNpcSearch || '').trim().toLowerCase();
    const filterSt = uiState.dossierNpcFilterState || 'ALL';
    const filterTr = uiState.dossierNpcFilterTrack || 'ALL';

    const npcs = Object.values(world.npcs)
      .filter((n) => n.alive)
      .filter((n) => {
        if (filterSt !== 'ALL' && n.stateId !== filterSt) return false;
        if (filterTr !== 'ALL' && n.track !== filterTr) return false;
        if (
          q &&
          !n.name.toLowerCase().includes(q) &&
          !n.positionTitle.toLowerCase().includes(q) &&
          !(n.faction || '').toLowerCase().includes(q)
        ) {
          return false;
        }
        return true;
      })
      .sort((a, b) => b.tier - a.tier || b.authority - a.authority);

    if (!uiState.dossierNpcId || !world.npcs[uiState.dossierNpcId]) {
      uiState.dossierNpcId = (npcs[0] || Object.values(world.npcs)[0]).id;
    }
    const selNpc = world.npcs[uiState.dossierNpcId];

    // Render Full Character Dossier Card at top of NPCs Window
    if (dossierBox && selNpc) {
      const st = world.states[selNpc.stateId];
      const homeCity = selNpc.homeCityId ? world.cities[selNpc.homeCityId] : null;
      const posDef = Engine.POSITION_MATRIX[selNpc.positionId] || Engine.POSITION_MATRIX.JUNIOR_OFFICER;
      const officeAmbitions = Engine.evaluateNPCOfficeAmbitions(world, selNpc);

      const renderBar = (label, val, colorCls = 'bg-sky-500') => `
        <div class="space-y-0.5">
          <div class="flex justify-between text-[11px]">
            <span class="text-slate-300">${label}</span>
            <span class="font-bold text-white">${val}/100</span>
          </div>
          <div class="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
            <div class="${colorCls} h-full" style="width:${Math.min(100, Math.max(0, val))}%"></div>
          </div>
        </div>
      `;

      dossierBox.innerHTML = `
        <div class="bg-slate-900/95 border border-slate-800 rounded-xl p-4 space-y-4">
          <!-- Filter Bar for Character Directory -->
          <div class="flex flex-wrap items-center justify-between gap-2 bg-slate-950 p-3 rounded-lg border border-slate-800">
            <div class="flex flex-wrap items-center gap-2">
              <span class="text-xs font-bold text-sky-400">🔎 ค้นหาและกรองแฟ้มบุคคล:</span>
              <select id="selNpcFilterState" class="bg-slate-900 border border-slate-700 rounded px-2.5 py-1 text-xs text-white">
                <option value="ALL" ${filterSt === 'ALL' ? 'selected' : ''}>ทุกประเทศ (${Object.keys(world.states).length})</option>
                ${Object.values(world.states)
                  .map((s) => `<option value="${s.id}" ${filterSt === s.id ? 'selected' : ''}>${s.flag || ''} ${s.name}</option>`)
                  .join('')}
              </select>
              <select id="selNpcFilterTrack" class="bg-slate-900 border border-slate-700 rounded px-2.5 py-1 text-xs text-white">
                <option value="ALL" ${filterTr === 'ALL' ? 'selected' : ''}>ทุกสายอาชีพ</option>
                <option value="political" ${filterTr === 'political' ? 'selected' : ''}>สายการเมือง/ผู้นำรัฐ</option>
                <option value="military" ${filterTr === 'military' ? 'selected' : ''}>สายทหาร/กองเรือ/ส่งกำลังบำรุง</option>
                <option value="civilian" ${filterTr === 'civilian' ? 'selected' : ''}>สายบริหารราชการ/ผู้ว่าฯ</option>
                <option value="business" ${filterTr === 'business' ? 'selected' : ''}>สายธุรกิจ/อุตสาหกรรม</option>
              </select>
              <input id="inpNpcDirectorySearch" type="text" value="${escapeAttr(uiState.dossierNpcSearch || '')}" placeholder="พิมพ์ชื่อตัวละคร หรือตำแหน่ง..."
                class="bg-slate-900 border border-slate-700 rounded px-3 py-1 text-xs text-white w-56" />
            </div>
            <span class="text-xs text-slate-400">พบตัวละครที่ตรงเงื่อนไข <b class="text-white">${npcs.length}</b> คน</span>
          </div>

          <!-- Selected Character Profile Header -->
          <div class="flex flex-wrap justify-between items-start gap-4 border-b border-slate-800 pb-4">
            <div class="flex items-start gap-3.5">
              <div class="w-14 h-14 rounded-2xl bg-gradient-to-br from-sky-600 to-indigo-800 flex items-center justify-center text-2xl font-bold text-white shadow-lg border border-sky-400/40">
                ${selNpc.firstName.charAt(0)}
              </div>
              <div>
                <div class="flex flex-wrap items-center gap-2">
                  <h3 class="text-lg font-bold text-white">${selNpc.name}</h3>
                  <span class="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40 text-xs font-bold">Tier ${selNpc.tier} • Stage ${selNpc.stage}/7</span>
                  <span class="px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 text-xs font-semibold">${selNpc.positionTitle}</span>
                </div>
                <p class="text-xs text-slate-300 mt-1">
                  สังกัดรัฐ: <button data-open-state="${selNpc.stateId}" class="text-sky-400 hover:underline font-bold">${st ? st.flag + ' ' + st.name : selNpc.stateId}</button>
                  • เมืองภูมิลำเนา: ${homeCity ? `<button data-open-city="${homeCity.id}" class="text-emerald-400 hover:underline font-semibold">🏙️ ${homeCity.name}</button>` : '-'}
                  • อายุ: <b>${selNpc.age} ปี</b> (เกิด ค.ศ. ${selNpc.birthYear})
                </p>
                <p class="text-[11px] text-slate-400 mt-0.5">
                  🎓 การศึกษา: <b class="text-slate-200">${selNpc.education ? selNpc.education.academy : 'วิทยาลัยป้องกันราชอาณาจักร'}</b>
                  • กลุ่มอุดมการณ์: <b class="text-indigo-300">${selNpc.faction || selNpc.personality.ideology}</b> • พรรคการเมือง: <b class="text-emerald-400">${(selNpc.partyId && world.partyV260?.parties?.[selNpc.partyId]?.name) ? `${world.partyV260.parties[selNpc.partyId].name} (${selNpc.partyRole || 'MEMBER'})` : (selNpc.partyRole || 'อิสระ')}</b>
                </p>
              </div>
            </div>

            <div class="flex flex-wrap gap-1.5">
                            <button id="btnPinNpcWatch" class="px-2.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold">
                📌 ติดตามบุคคลนี้
              </button>
              <button type="button" data-open-family-tree="${selNpc.id}" class="px-2.5 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-slate-950 text-xs font-extrabold shadow">
                🌳 ผังตระกูล
              </button>
              <button id="btnEditSelectedNpc" class="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-sky-400 text-xs font-bold border border-slate-700">
                ✏️ Edit
              </button>
            </div>
          </div>

          <!-- 3-Column Deep Character Breakdown -->
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <!-- Column 1: Personal, Family, Authority & Permissions -->
            <div class="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-3 text-xs">
              <h4 class="font-bold text-amber-300 uppercase border-b border-slate-800 pb-1.5">🎖️ ขอบเขตอำนาจตามตำแหน่ง & ข้อมูลส่วนตัว</h4>
              <div class="space-y-1.5">
                <div class="flex justify-between"><span class="text-slate-400">ระดับอำนาจสั่งการ (Authority):</span><span class="font-bold text-amber-300">${selNpc.authority} / 100</span></div>
                <div class="flex justify-between"><span class="text-slate-400">ขอบเขตการตัดสินใจ:</span><span class="font-semibold text-white">${posDef.decisionScope}</span></div>
                <div class="flex justify-between"><span class="text-slate-400">ผลงานสะสม (Merit) / ชื่อเสียง:</span><span class="font-bold text-emerald-400">${selNpc.meritScore} / ${selNpc.reputation}</span></div>
                <div class="flex justify-between"><span class="text-slate-400">ทรัพย์สินสะสม / เงินเดือน:</span><span class="text-slate-200">$${selNpc.wealthM || 4.5}M ($${posDef.salaryK || 120}K/yr)</span></div>
                <div class="flex justify-between"><span class="text-slate-400">คู่สมรส / บุตร:</span><span class="text-slate-200">${selNpc.family?.married ? `${selNpc.family.spouseName || 'สมรสแล้ว'} (บุตร ${selNpc.family.childrenCount} คน)` : 'โสด'}</span></div>
              </div>

              <div class="border-t border-slate-800 pt-2">
                <div class="text-[11px] font-bold text-slate-300 mb-1.5">สิทธิและอำนาจตามตำแหน่งปัจจุบัน (Permissions):</div>
                <div class="flex flex-wrap gap-1">
                  ${(posDef.permissionLabels || ['ปฏิบัติงานตามสายบังคับบัญชา'])
                    .map((pl) => `<span class="px-2 py-0.5 rounded bg-sky-500/15 text-sky-300 border border-sky-500/30 text-[10px]">✓ ${pl}</span>`)
                    .join('')}
                </div>
              </div>

              <div class="border-t border-slate-800 pt-2">
                <div class="text-[11px] font-bold text-slate-300 mb-1">โมดูลสมองที่เปิดทำงาน (Active Cognitive Modules):</div>
                <div class="flex flex-wrap gap-1">
                  ${(posDef.cognitiveModules || ['core'])
                    .map((m) => `<span class="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[10px] uppercase font-bold">${m}</span>`)
                    .join('')}
                </div>
                <div class="text-[11px] text-slate-300 mt-2 bg-slate-900 p-2.5 rounded border border-slate-800 space-y-1">
                  <div class="flex justify-between">
                    <span>😊 ความพึงพอใจต่อรัฐบาล: <b class="text-emerald-400">${selNpc.satisfaction !== undefined ? selNpc.satisfaction : 75}%</b></span>
                    <span>😠 ความคับข้องใจ: <b class="text-rose-400">${selNpc.grievance !== undefined ? selNpc.grievance : 25}%</b></span>
                  </div>
                  <div class="text-amber-300"><b>💭 ความคิดในใจแบบมนุษย์:</b> "${selNpc.humanThought || Engine.generateHumanThoughtText(world, selNpc)}"</div>
                  <div class="text-slate-400"><b>การตัดสินใจล่าสุด:</b> ${selNpc.lastDecisionText || 'ประเมินสถานการณ์ตามหน้าที่'}</div>
                </div>
              </div>
            </div>

            <!-- Column 2: Intelligence vs Knowledge vs Experience (Rule 17) -->
            <div class="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-3 text-xs">
              <h4 class="font-bold text-sky-300 uppercase border-b border-slate-800 pb-1.5">🧠 สมอง ความรู้ และประสบการณ์ (IQ vs Knowledge vs Exp)</h4>
              ${renderBar('💡 ความฉลาดคิดวิเคราะห์และเรียนรู้เร็ว (Intelligence)', selNpc.intelligence, 'bg-indigo-500')}

              <div class="text-[11px] font-bold text-slate-400 pt-1">📚 ความรู้เฉพาะทาง (Domain Knowledge):</div>
              <div class="space-y-1.5">
                ${renderBar('⚔️ ความรู้การทหารและยุทธวิธี (Military)', selNpc.knowledge.military, 'bg-rose-500')}
                ${renderBar('🚚 ความรู้ส่งกำลังบำรุง (Logistics)', selNpc.knowledge.logistics, 'bg-amber-500')}
                ${renderBar('🏛️ ความรู้การบริหารราชการ (Administration)', selNpc.knowledge.administration, 'bg-sky-500')}
                ${renderBar('⚖️ ความรู้การเมืองและนโยบาย (Politics)', selNpc.knowledge.politics, 'bg-purple-500')}
                ${renderBar('💹 ความรู้เศรษฐกิจและการคลัง (Economics)', selNpc.knowledge.economics, 'bg-emerald-500')}
              </div>

              <div class="text-[11px] font-bold text-slate-400 pt-1">🎖️ ประสบการณ์จริงสะสม (Real Experience — ${selNpc.experience.yearsInService} ปีราชการ):</div>
              <div class="grid grid-cols-2 gap-2 text-[11px] bg-slate-900 p-2 rounded border border-slate-800">
                <div>การรบจริง: <b class="text-rose-400">${selNpc.experience.combatExp}</b></div>
                <div>การบังคับบัญชา: <b class="text-amber-400">${selNpc.experience.commandExp}</b></div>
                <div>การบริหารเมือง/รัฐ: <b class="text-sky-400">${selNpc.experience.governanceExp}</b></div>
                <div>ส่งกำลังบำรุง: <b class="text-emerald-400">${selNpc.experience.logisticsExp}</b></div>
              </div>
            </div>

            <!-- Column 3: Career Ambition, Office Evaluation & Memories -->
            <div class="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-3 text-xs">
              <h4 class="font-bold text-emerald-300 uppercase border-b border-slate-800 pb-1.5">🎯 ความทะเยอทะยาน แผนอาชีพ & ความทรงจำ</h4>
              <div class="bg-slate-900 p-2.5 rounded-lg border border-slate-800 space-y-1">
                <div>รูปแบบบุคลิก: <b class="text-amber-300">${selNpc.personality.archetypeLabel}</b></div>
                <div>ความทะเยอทะยาน (Ambition): <b>${selNpc.personality.ambition}</b> • แสวงหาอำนาจ: <b>${selNpc.personality.powerSeeking}</b> • ระมัดระวัง: <b>${selNpc.personality.caution}</b></div>
                <div>เป้าหมายระยะยาว: <b class="text-sky-300">${selNpc.longTermGoal}</b></div>
              </div>

              <div>
                <div class="text-[11px] font-bold text-slate-300 mb-1">การประเมินตำแหน่งเป้าหมาย (Office Ambition Matrix):</div>
                <div class="space-y-1 max-h-36 overflow-y-auto">
                  ${officeAmbitions
                    .map(
                      (oa) => `
                      <div class="bg-slate-900/90 px-2.5 py-1.5 rounded border border-slate-800 flex justify-between items-center text-[11px]">
                        <div>
                          <span class="font-semibold ${oa.want ? 'text-white' : 'text-slate-400'}">${oa.label}</span>
                          <div class="text-[10px] text-slate-400">${oa.reason}</div>
                        </div>
                        <span class="px-1.5 py-0.5 rounded font-bold ${oa.want ? 'bg-emerald-500/20 text-emerald-300' : 'bg-slate-800 text-slate-500'}">
                          ${oa.want ? `สนใจ (${oa.chance}%)` : 'ไม่มุ่งเน้น'}
                        </span>
                      </div>`
                    )
                    .join('')}
                </div>
              </div>

              <div>
                <div class="text-[11px] font-bold text-slate-300 mb-1">📜 ประวัติคดีและเหตุการณ์ชีวิต (ความทรงจำและประวัติตำแหน่ง):</div>
                <div class="space-y-1 max-h-28 overflow-y-auto text-[11px] text-slate-300">
                  ${(selNpc.memories || [])
                    .map((m) => `<div class="border-l-2 border-sky-500 pl-2 py-0.5"><span class="text-sky-400 font-mono">[${m.year}]</span> ${m.text}</div>`)
                    .join('')}
                </div>
              </div>
            </div>
          </div>
        </div>
      `;

      document.getElementById('selNpcFilterState')?.addEventListener('change', (e) => {
        uiState.dossierNpcFilterState = e.target.value;
        renderNPCMindsView();
      });
      document.getElementById('selNpcFilterTrack')?.addEventListener('change', (e) => {
        uiState.dossierNpcFilterTrack = e.target.value;
        renderNPCMindsView();
      });
      document.getElementById('inpNpcDirectorySearch')?.addEventListener('input', (e) => {
        uiState.dossierNpcSearch = e.target.value;
        renderNPCMindsView();
      });

      
      document.getElementById('btnPinNpcWatch')?.addEventListener('click', () => {
        toggleWatchlistItem('npc', selNpc.id, `ติดตามตัวละคร ${selNpc.name}`);
      });

      document.getElementById('btnEditSelectedNpc')?.addEventListener('click', () => {
        uiState.selectedEditNpcId = selNpc.id;
        uiState.editCategory = 'npcs';
        switchMainTab('edit');
      });

      dossierBox.insertAdjacentHTML("beforeend", renderHumanCoreInspectorV310(selNpc));
      dossierBox.insertAdjacentHTML("beforeend", renderNpcProfileTabsV270(selNpc));
      bindNpcProfileTabsV270(dossierBox);
      bindDynamicDossierLinks(dossierBox);
    }

    // Render Interactive NPC Directory Table
    tbody.innerHTML = npcs
      .slice(0, 80)
      .map((n) => {
        const posDef = Engine.POSITION_MATRIX[n.positionId] || {};
        const mods = (posDef.cognitiveModules || ['core']).join(' + ');
        const isSelected = selNpc && n.id === selNpc.id;
        return `
          <tr data-row-npc="${n.id}" class="cursor-pointer border-b border-slate-800/80 transition text-xs ${
            isSelected ? 'bg-sky-600/25 font-semibold' : 'hover:bg-slate-800/50'
          }">
            <td class="py-2 px-3 font-bold text-sky-400 hover:underline">[${n.stateId}] 🧑 ${n.name}</td>
            <td class="py-2 px-2 text-slate-300">${n.age} ปี</td>
            <td class="py-2 px-2"><span class="px-2 py-0.5 rounded bg-slate-800 text-sky-300 font-semibold">${n.positionTitle}</span></td>
            <td class="py-2 px-2 text-center"><span class="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold">Tier ${n.tier}</span></td>
            <td class="py-2 px-2 text-emerald-300 font-mono text-[11px]">${mods}</td>
            <td class="py-2 px-2">IQ ${n.intelligence} | Mil ${n.knowledge.military} | Log ${n.knowledge.logistics}</td>
            <td class="py-2 px-2 text-slate-300">${n.personality.archetypeLabel} (Amb ${n.personality.ambition})</td>
            <td class="py-2 px-2 text-slate-400">${n.memories[0] ? n.memories[0].text : '-'}</td>
          </tr>
        `;
      })
      .join('');

    tbody.querySelectorAll('tr[data-row-npc]').forEach((row) => {
      row.addEventListener('click', () => {
        openNPCDossier(row.getAttribute('data-row-npc'));
      });
    });
  }

  // =========================================================================
  // NEW WINDOW 4: ศูนย์สังเกตการณ์และทำเนียบโลก (OBSERVER & WORLD RANKINGS WINDOW)
  // =========================================================================
  function renderObserverWindow() {
    const box = document.getElementById('observerWindowBody');
    if (!box) return;
    // PR-304: pre-hydrated by Engine.hydrateAllWorldSubsystems (zero UI read-path mutation)
    const reports = Engine.generateWorldReportsV200(world);
    const sub = uiState.observerSubTab || 'matrix';

    const obsTabs = [
      { id: 'matrix', label: '📊 ตารางมหาอำนาจ (Power Matrix)' },
      { id: 'political_report', label: '⚖️ Political Report (การเมือง & Factions)' },
      { id: 'military_report', label: '⚔️ Military Report (กองทัพ & แนวรบ)' },
      { id: 'diplomatic_report', label: '🤝 Diplomatic Report (การทูต & พันธมิตร)' },
      { id: 'intelligence_report', label: '🕵️ Intelligence Report (ข่าวกรอง & สายลับ)' },
      { id: 'stories_debug', label: '🌟 Story Highlights & 🔍 Debug Inspector' }
    ];

    let subBodyHtml = '';

    if (sub === 'matrix') {
      const rankings = Object.keys(world.states)
        .map((id) => Engine.getStateSummaryMetrics(world, id))
        .sort((a, b) => b.militaryPowerScore + b.state.gdpB * 0.1 - (a.militaryPowerScore + a.state.gdpB * 0.1));

      const rankingRowsHtml = rankings
        .map((r, idx) => {
          const s = r.state;
          const headId = s.positions.HEAD_OF_STATE;
          const headNpc = headId ? world.npcs[headId] : null;
          const net = (world.powerNetworks && world.powerNetworks[s.id]) || Engine.analyzeStatePowerNetwork(world, s.id);
          const kingmaker = net && net.kingmakerNpcId ? world.npcs[net.kingmakerNpcId] : null;
          return `
            <tr class="border-b border-slate-800 hover:bg-slate-800/40 text-xs">
              <td class="py-2 px-2 font-bold text-amber-400">#${idx + 1}</td>
              <td class="py-2 px-2">
                ${entLink(`state:${s.id}`, `${s.flag || '🏳️'} ${s.name}`, 'font-bold text-sky-400 hover:underline text-sm')}
                <div class="text-[10px] text-slate-400">ระบอบ: ${s.regimeCategory} • เสถียรภาพ: ${s.stability}%</div>
              </td>
              <td class="py-2 px-2">
                ${headNpc ? `${entLink(`person:${headNpc.id}`, `🧑 ${headNpc.name}`)} <span class="text-[10px] text-amber-300">(Formal ${headNpc.formalAuthority} / Real ${headNpc.realInfluence})</span>` : '-'}
                ${kingmaker ? `<div class="text-[10px] text-purple-300">👑 Kingmaker: ${entLink(`person:${kingmaker.id}`, kingmaker.name)} (${kingmaker.realInfluence})</div>` : ''}
              </td>
              <td class="py-2 px-2 font-bold text-emerald-400">$${s.gdpB.toLocaleString()}B ($${s.treasuryB}B)</td>
              <td class="py-2 px-2 text-white">${r.totalPopM}M (${r.cities.length} เมือง)</td>
              <td class="py-2 px-2 text-sky-300 font-semibold">🛡️${r.eqTotals.tanks} | ✈️${r.eqTotals.aircraft} | ⚓${r.carriers.length} CSG | ☢️${s.nuclear ? s.nuclear.warheads : 0}</td>
              <td class="py-2 px-2 font-bold text-rose-400">${r.militaryPowerScore.toLocaleString()}</td>
              <td class="py-2 px-2 text-right">
                ${entLink(`powernet:${s.id}`, '🕸️ Power Graph', 'px-2 py-1 rounded bg-purple-600/30 border border-purple-500/40 text-purple-200 text-[10px] font-bold mr-1')}
                <button data-open-state="${s.id}" class="px-2 py-1 rounded bg-sky-600 hover:bg-sky-500 text-white text-[10px] font-bold">เปิดรัฐ ➔</button>
              </td>
            </tr>`;
        })
        .join('');

      subBodyHtml = `
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="border-b border-slate-700 text-[11px] text-slate-400 uppercase">
                <th class="py-2 px-2">อันดับ</th>
                <th class="py-2 px-2">รัฐ / มหาอำนาจ</th>
                <th class="py-2 px-2">ผู้นำ (Formal vs Real Power) & Kingmaker</th>
                <th class="py-2 px-2">GDP (คลัง)</th>
                <th class="py-2 px-2">ประชากร (เมือง)</th>
                <th class="py-2 px-2">ยุทโธปกรณ์หลัก</th>
                <th class="py-2 px-2">แสนยานุภาพ</th>
                <th class="py-2 px-2 text-right">เครือข่ายอำนาจ</th>
              </tr>
            </thead>
            <tbody>${rankingRowsHtml}</tbody>
          </table>
        </div>`;
    } else if (sub === 'political_report') {
      const pr = reports.politicalReport;
      subBodyHtml = `
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div class="bg-slate-950 p-3.5 rounded-xl border border-purple-500/40 space-y-2">
            <h3 class="font-bold text-purple-300 border-b border-slate-800 pb-1.5">⚖️ กลุ่มการเมืองที่ทรงอิทธิพลที่สุด (Strongest Factions)</h3>
            ${pr.strongestFactions.map((f) => `<div class="flex justify-between items-center bg-slate-900 p-2 rounded border border-slate-800">
              <div>
                ${entLink(`faction:${f.name}`, `[${f.stateId}] ${f.name}`)}
                <div class="text-[10px] text-slate-400">อุดมการณ์: ${f.ideology} • ทุน $${f.funding}B • มวลชนหนุน ${f.publicSupport}%</div>
              </div>
              <span class="px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 font-bold">Power ${f.power}%</span>
            </div>`).join('')}
          </div>
          <div class="bg-slate-950 p-3.5 rounded-xl border border-rose-500/40 space-y-2">
            <h3 class="font-bold text-rose-300 border-b border-slate-800 pb-1.5">⚠️ รัฐบาลที่เปราะบางและมีแรงกดดันฝ่ายค้าน/ทหารสูงสุด (Unstable Governments)</h3>
            ${pr.unstableGovernments.map((s) => `<div class="flex justify-between items-center bg-slate-900 p-2 rounded border border-slate-800">
              <div>
                ${entLink(`state:${s.id}`, `${s.flag || ''} ${s.name}`)}
                <div class="text-[10px] text-slate-400">ความภักดีกองทัพ ${s.militaryLoyalty}% • แรงกดดันฝ่ายค้าน ${s.oppositionPressure}% • ความชอบธรรม ${s.legitimacy}%</div>
              </div>
              <span class="px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 font-bold">Stability ${s.stability}%</span>
            </div>`).join('')}
          </div>
          <div class="bg-slate-950 p-3.5 rounded-xl border border-sky-500/40 space-y-2">
            <h3 class="font-bold text-sky-300 border-b border-slate-800 pb-1.5">🚀 นักการเมืองและผู้นำที่มีอำนาจจริงสูงสุด (Top Real Power Politicians)</h3>
            ${pr.risingPoliticians.map((n) => `<div class="flex justify-between items-center bg-slate-900 p-2 rounded border border-slate-800">
              <div>
                ${entLink(`person:${n.id}`, `🧑 ${n.name} (${n.stateId})`)}
                <div class="text-[10px] text-slate-400">${n.formalPosition} • Formal Auth ${n.formalAuthority} • Network ${n.networkPower}</div>
              </div>
              <span class="px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 font-bold">Real Power ${n.realInfluence}</span>
            </div>`).join('')}
          </div>
          <div class="bg-slate-950 p-3.5 rounded-xl border border-amber-500/40 space-y-2">
            <h3 class="font-bold text-amber-300 border-b border-slate-800 pb-1.5">🪖 รัฐที่มีอิทธิพลกองทัพเหนือการเมืองสูงสุด (Military Influence & Underground)</h3>
            ${pr.highMilInfluenceStates.map((s) => `<div class="flex justify-between items-center bg-slate-900 p-2 rounded border border-slate-800">
              <div>
                ${entLink(`state:${s.id}`, `${s.flag || ''} ${s.name}`)}
                <div class="text-[10px] text-slate-400">ขบวนการใต้ดิน ${s.authoritarianOpposition?.undergroundOpposition || 10}% • ความกลัว ${s.authoritarianOpposition?.fearLevel || 15}%</div>
              </div>
              <span class="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold">Mil Influence ${s.politicalPressures?.militaryInfluence || 40}%</span>
            </div>`).join('')}
          </div>
        </div>`;
    } else if (sub === 'military_report') {
      const mr = reports.militaryReport;
      subBodyHtml = `
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div class="bg-slate-950 p-3.5 rounded-xl border border-amber-500/40 space-y-2">
            <h3 class="font-bold text-amber-300 border-b border-slate-800 pb-1.5">🎖️ ผู้บัญชาการทหารที่ทรงอิทธิพลที่สุด (Strongest Commanders)</h3>
            ${mr.strongestCommanders.map((c) => `<div class="flex justify-between items-center bg-slate-900 p-2 rounded border border-slate-800">
              <div>
                ${entLink(`person:${c.id}`, `🎖️ ${c.name} (${c.stateId})`)}
                <div class="text-[10px] text-slate-400">${c.positionTitle} • ชนะศึก ${c.victories || 0} ครั้ง • ทหารภักดี ${c.troopsLoyal}%</div>
              </div>
              <span class="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold">Mil ${c.militaryAbility} | Real ${c.realInfluence}</span>
            </div>`).join('')}
          </div>
          <div class="bg-slate-950 p-3.5 rounded-xl border border-rose-500/40 space-y-2">
            <h3 class="font-bold text-rose-300 border-b border-slate-800 pb-1.5">🔥 แนวรบที่กำลังปะทะ (Active War Fronts: ${mr.activeFronts.length})</h3>
            ${mr.activeFronts.length === 0 ? '<div class="text-slate-400">ยังไม่มีแนวรบเปิดฉากปะทะในขณะนี้</div>' : mr.activeFronts.map((fr) => `<div class="bg-slate-900 p-2 rounded border border-slate-800 space-y-1">
              <div class="flex justify-between">
                ${entLink(`front:${fr.id}`, `🔥 ${fr.name}`)}
                <span class="text-rose-300 font-bold">Momentum ${fr.momentum > 0 ? '+' : ''}${fr.momentum}</span>
              </div>
              <div class="text-[10px] text-slate-400">${fr.warName} • สภาพอากาศ ${fr.weather} • เสบียงรุก/รับ ${fr.supplyStatus?.attackerSupply}%/${fr.supplyStatus?.defenderSupply}%</div>
            </div>`).join('')}
          </div>
          <div class="md:col-span-2 bg-slate-950 p-3.5 rounded-xl border border-sky-500/40 space-y-2">
            <h3 class="font-bold text-sky-300 border-b border-slate-800 pb-1.5">🚚 ฐานทัพที่ต้องเฝ้าระวังเสบียงหรือความจุเกินพิกัด (Supply & Capacity Alerts)</h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
              ${mr.supplyProblems.length === 0 ? '<div class="text-emerald-400">ทุกฐานทัพมีเสบียงเพียงพอและไม่เกินความจุ</div>' : mr.supplyProblems.map((cp) => `<div class="bg-slate-900 p-2 rounded border border-slate-800 flex justify-between items-center">
                <div>
                  ${entLink(`camp:${cp.id}`, `🛡️ ${cp.name} (${cp.stateId})`)}
                  <div class="text-[10px] text-slate-400">ความจุ ${cp.capacity} • โทษเกินความจุ -${cp.overCapacityPenalty || 0}%</div>
                </div>
                <span class="px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 font-bold">เสบียง ${cp.daysOfSupply} วัน</span>
              </div>`).join('')}
            </div>
          </div>
        </div>`;
    } else if (sub === 'diplomatic_report') {
      const dr = reports.diplomaticReport;
      subBodyHtml = `
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div class="bg-slate-950 p-3.5 rounded-xl border border-rose-500/40 space-y-2">
            <h3 class="font-bold text-rose-300 border-b border-slate-800 pb-1.5">⚡ คู่ประเทศที่มีความตึงเครียดและความสัมพันธ์เสื่อมถอย (Deteriorating Relations)</h3>
            ${dr.deterioratingRelations.map((r) => `<div class="flex justify-between items-center bg-slate-900 p-2 rounded border border-slate-800">
              <div>
                ${entLink(`state:${r.stateA}`, r.stateA)} ↔ ${entLink(`state:${r.stateB}`, r.stateB)}
                <div class="text-[10px] text-slate-400">ระดับ: <b>${r.tier.toUpperCase()}</b> • ความตึงเครียดชายแดน ${r.borderTension}%</div>
              </div>
              <span class="px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 font-bold">Score ${r.score}/100</span>
            </div>`).join('')}
          </div>
          <div class="bg-slate-950 p-3.5 rounded-xl border border-sky-500/40 space-y-2">
            <h3 class="font-bold text-sky-300 border-b border-slate-800 pb-1.5">🤝 พันธมิตรระหว่างประเทศ & รัฐที่ถูกคว่ำบาตร (Alliances & Sanctions)</h3>
            ${dr.alliances.slice(0, 6).map((al) => `<div class="bg-slate-900 p-2 rounded border border-slate-800 flex justify-between items-center">
              <div>
                ${entLink(`alliance:${al.id}`, `🤝 ${al.name}`)}
                <div class="text-[10px] text-slate-400">ผู้นำ: ${al.leaderId} • สมาชิก ${al.members.length} รัฐ</div>
              </div>
              <span class="text-emerald-300 font-bold">Cohesion ${al.cohesion}%</span>
            </div>`).join('')}
            <div class="pt-2 border-t border-slate-800">
              <div class="font-bold text-amber-300 mb-1">🚫 รัฐที่ถูกคว่ำบาตรทางเศรษฐกิจ (${dr.sanctionedStates.length}):</div>
              ${dr.sanctionedStates.map((s) => `<span class="inline-block mr-1.5 mb-1 px-2 py-0.5 rounded bg-rose-950 border border-rose-500/40 text-rose-200">${entLink(`state:${s.id}`, s.shortName)} (โดย ${s.sanctionedBy.join(',')})</span>`).join('') || '<span class="text-slate-400">ไม่มีรัฐที่ถูกคว่ำบาตร</span>'}
            </div>
          </div>
        </div>`;
    } else if (sub === 'intelligence_report') {
      const ir = reports.intelligenceReport;
      subBodyHtml = `
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div class="bg-slate-950 p-3.5 rounded-xl border border-purple-500/40 space-y-2">
            <h3 class="font-bold text-purple-300 border-b border-slate-800 pb-1.5">🕵️ ปฏิบัติการข่าวกรองและปฏิบัติการลับล่าสุด (Covert & Intelligence Operations)</h3>
            ${ir.activeIntelOps.map((op) => `<div class="bg-slate-900 p-2.5 rounded border ${op.detected ? 'border-rose-500/50' : 'border-slate-800'} space-y-1">
              <div class="flex justify-between items-center">
                ${entLink(`intelop:${op.id}`, `🕵️ ${op.label}`)}
                <span class="px-2 py-0.5 rounded text-[10px] font-bold ${op.detected ? 'bg-rose-500/20 text-rose-300' : 'bg-emerald-500/20 text-emerald-300'}">${op.detected ? '🚨 ถูกเปิดโปง!' : '🕶️ ปกปิดสำเร็จ'}</span>
              </div>
              <div class="text-slate-300">${entLink(`state:${op.sponsorStateId}`, op.sponsorStateId)} ➔ ${entLink(`state:${op.targetStateId}`, op.targetStateId)} • ${escapeHtml(op.consequence)}</div>
              <div class="text-[10px] text-amber-300">🔍 Why: ${escapeHtml(op.whyOutcome)}</div>
            </div>`).join('')}
          </div>
          <div class="bg-slate-950 p-3.5 rounded-xl border border-sky-500/40 space-y-2">
            <h3 class="font-bold text-sky-300 border-b border-slate-800 pb-1.5">🕸️ เครือข่ายสายลับข้ามชาติที่แข็งแกร่งที่สุด (Top Spy Networks)</h3>
            ${ir.topSpyNetworks.map((sn) => `<div class="bg-slate-900 p-2 rounded border border-slate-800 flex justify-between items-center">
              <div>
                <b>${entLink(`state:${sn.sponsorStateId}`, sn.sponsorStateId)} ➔ ${entLink(`state:${sn.targetStateId}`, sn.targetStateId)}</b>
                <div class="text-[10px] text-slate-400">สายข่าว ${sn.informantsCount} ราย • การเมือง ${sn.politicalContacts} • ทหาร ${sn.militaryContacts} • ความภักดีสายข่าว ${sn.informantLoyalty}%</div>
              </div>
              <span class="px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 font-bold">Net ${sn.networkStrength}%</span>
            </div>`).join('')}
          </div>
        </div>`;
    } else {
      // stories_debug: Story Highlights + Debug "Why?" Inspector + 8 Scenario Runner
      const insp = Engine.inspectEntityWhyV200(world, uiState.debugInspectUri || 'world:WORLD');
      subBodyHtml = `
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
          <div class="bg-slate-950 p-4 rounded-xl border border-amber-500/40 space-y-2.5">
            <h3 class="font-bold text-amber-300 border-b border-slate-800 pb-1.5">🌟 เหตุการณ์เด่นอุบัติการณ์ใหม่ (Automatic Story Detection Highlights)</h3>
            <div class="space-y-2 max-h-80 overflow-y-auto">
              ${(reports.storyHighlights || []).length === 0
                ? '<div class="text-slate-400">กำลังเฝ้าจับตาการเปลี่ยนแปลงขั้วอำนาจและเหตุการณ์สำคัญในโลก...</div>'
                : reports.storyHighlights.map((st) => `<div class="bg-slate-900 p-2.5 rounded border border-amber-500/30 space-y-1">
                    <div class="flex justify-between text-[10px] text-amber-300 font-mono"><span>[${st.date}] ${st.storyType}</span><span>${st.stateId || 'WORLD'}</span></div>
                    <div class="text-slate-200">${linkifySimulationText(st.text)}</div>
                  </div>`).join('')}
            </div>
          </div>

          <div class="bg-slate-950 p-4 rounded-xl border border-sky-500/40 space-y-3">
            <div class="flex flex-wrap justify-between items-center gap-2 border-b border-slate-800 pb-2">
              <h3 class="font-bold text-sky-300">🔍 Debug / Observer "Why?" Inspector (วิเคราะห์เหตุผลเบื้องหลัง AI)</h3>
              <div class="flex gap-1">
                <input id="inpDebugUri" type="text" value="${escapeAttr(uiState.debugInspectUri || 'world:WORLD')}" placeholder="เช่น world:WORLD, state:JP, person:NPC_1, war:..." class="bg-slate-900 border border-slate-700 rounded px-2 py-1 text-xs text-white w-44" />
                <button id="btnRunDebugInspect" type="button" class="px-2.5 py-1 rounded bg-sky-600 hover:bg-sky-500 text-white font-bold">ตรวจสอบ</button>
              </div>
            </div>
            <div class="bg-slate-900 p-3 rounded-lg border border-slate-800 space-y-2">
              <div class="font-bold text-white text-sm">${escapeHtml(insp.title)}</div>
              ${(insp.sections || []).map((sec) => `<div class="space-y-1">
                <div class="text-amber-300 font-semibold">${escapeHtml(sec.heading)}</div>
                <ul class="list-disc list-inside text-slate-300 space-y-0.5">
                  ${(sec.items || []).map((it) => `<li>${escapeHtml(it)}</li>`).join('')}
                </ul>
              </div>`).join('')}
            </div>

            <div class="border-t border-slate-800 pt-2 space-y-2">
              <div class="font-bold text-emerald-300">🧪 ทดสอบ 8 สถานการณ์บังคับ (8 Mandatory Scenario Verification Suite)</div>
              <div class="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                ${[1, 2, 3, 4, 5, 6, 7, 8].map((scId) => `<button type="button" data-run-scenario="${scId}" class="px-2 py-1.5 rounded bg-slate-900 hover:bg-emerald-600/30 border border-emerald-500/40 text-emerald-300 font-bold text-[11px]">▶ Scenario #${scId}</button>`).join('')}
              </div>
              <div id="scenarioResultBox" class="text-[11px] text-slate-300 bg-slate-900 p-2 rounded border border-slate-800">คลิกปุ่ม Scenario #1–#8 เพื่อจำลองและตรวจผลลัพธ์ทันที</div>
            </div>
          </div>
        </div>`;
    }

    box.innerHTML = `
      <div class="space-y-4">
        <div class="bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-3">
          <div class="flex flex-wrap justify-between items-center gap-2 border-b border-slate-800 pb-3">
            <div>
              <h2 class="text-base font-bold text-white">📰 OBSERVER & INTELLIGENCE REPORTS HUB (World 2026 v2.0.0)</h2>
              <p class="text-xs text-slate-400">ศูนย์รายงานเชิงลึก 4 ด้าน (Political · Military · Diplomatic · Intelligence) • Story Highlights • Debug "Why?" Inspector</p>
            </div>
          </div>
          <div class="flex flex-wrap gap-1.5">
            ${obsTabs.map((t) => `<button type="button" data-obs-tab="${t.id}" class="px-3 py-1.5 rounded-lg text-xs font-bold transition ${sub === t.id ? 'bg-sky-600 text-white shadow' : 'bg-slate-950 hover:bg-slate-800 text-slate-300 border border-slate-800'}">${t.label}</button>`).join('')}
          </div>
          ${subBodyHtml}
        </div>
      </div>
    `;

    bindDynamicDossierLinks(box);
    box.querySelectorAll('[data-obs-tab]').forEach((b) => {
      b.addEventListener('click', () => {
        uiState.observerSubTab = b.getAttribute('data-obs-tab');
        renderObserverWindow();
      });
    });
    document.getElementById('btnRunDebugInspect')?.addEventListener('click', () => {
      uiState.debugInspectUri = document.getElementById('inpDebugUri')?.value || 'world:WORLD';
      renderObserverWindow();
    });
    box.querySelectorAll('[data-run-scenario]').forEach((b) => {
      b.addEventListener('click', () => {
        const scId = Number(b.getAttribute('data-run-scenario'));
        const res = Engine.runScenarioTestV200(scId);
        const rBox = document.getElementById('scenarioResultBox');
        if (rBox) {
          rBox.innerHTML = `<b class="${res.passed ? 'text-emerald-400' : 'text-rose-400'}">[Scenario #${res.scenarioId}: ${res.name} — ${res.passed ? 'PASSED ✔' : 'FAILED'}]</b> ${res.details}`;
        }
      });
    });
  }

  // =========================================================================
  // UNIFIED EDIT CENTER (Rule 37, 38, 39, 40: Single Hub + Search + Persistent Selection!)
  // =========================================================================
  function renderEditCenter() {
    const catBar = document.getElementById('editCategoryTabs');
    const contentBox = document.getElementById('editCenterBody');
    if (!catBar || !contentBox) return;

    const categories = [
      { id: 'cities', label: '🏙️ Cities (เมือง & คลังทรัพยากร)' },
      { id: 'camps', label: '🛡️ Camps & Airbases (ค่าย/ฐานทัพ)' },
      { id: 'carriers', label: '⚓ Carrier Strike Groups (เรือบรรทุกเครื่องบิน)' },
      { id: 'equipment', label: '🚜 Equipment by Model (ยุทโธปกรณ์แยกรุ่น)' },
      { id: 'npcs', label: '🧠 Characters / NPCs (ตัวละคร)' },
      { id: 'states', label: '🏛️ States & Policies (รัฐ/นโยบาย/งบ)' },
      { id: 'wars', label: '⚔️ Wars, Fronts & Diplomacy 2.0 (สงคราม/แนวรบ/การทูต)' },
      { id: 'intelligence', label: '🕵️ Intelligence & Covert Ops (ข่าวกรอง/สายลับ)' },
      { id: 'companies', label: '🏭 Companies & Pop (บริษัท/ประชากร)' }
    ];

    catBar.innerHTML = categories
      .map(
        (c) => `
        <button data-edit-cat="${c.id}" class="px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
          uiState.editCategory === c.id
            ? 'bg-sky-600 text-white shadow'
            : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
        }">
          ${c.label}
        </button>`
      )
      .join('') +
      `<button id="btnUndoLastWorldEdit" class="ml-auto px-3 py-1.5 rounded-lg text-xs font-semibold transition ${worldEditUndoEntry ? 'bg-amber-600 hover:bg-amber-500 text-white shadow' : 'bg-slate-900 text-slate-500 border border-slate-800 cursor-not-allowed'}" ${worldEditUndoEntry ? '' : 'disabled'}>↩️ ${worldEditUndoEntry ? 'ย้อนกลับ: ' + escapeHtml(worldEditUndoEntry.label) : 'ย้อนกลับ (ว่าง)'}</button>`;

    document.getElementById('btnUndoLastWorldEdit')?.addEventListener('click', () => {
      undoLastWorldEdit();
    });

    catBar.querySelectorAll('button[data-edit-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        uiState.editCategory = btn.getAttribute('data-edit-cat');
        renderEditCenter();
      });
    });

    const q = (uiState.editSearch || '').trim().toLowerCase();

    if (uiState.editCategory === 'cities') {
      renderEditCities(contentBox, q);
    } else if (uiState.editCategory === 'camps') {
      renderEditCamps(contentBox, q);
    } else if (uiState.editCategory === 'carriers') {
      renderEditCarriers(contentBox, q);
    } else if (uiState.editCategory === 'equipment') {
      renderEditEquipmentByModel(contentBox, q);
    } else if (uiState.editCategory === 'npcs') {
      renderEditNPCs(contentBox, q);
    } else if (uiState.editCategory === 'states') {
      renderEditStatesAndPolicies(contentBox, q);
    } else if (uiState.editCategory === 'wars') {
      renderEditWarsAndAlliances(contentBox, q);
    } else if (uiState.editCategory === 'intelligence') {
      renderEditIntelligenceAndCovert(contentBox, q);
    } else if (uiState.editCategory === 'companies') {
      renderEditCompaniesAndPop(contentBox, q);
    }
  }

  function renderEditCities(container, q) {
    const cities = Object.values(world.cities).filter(
      (c) => !q || c.name.toLowerCase().includes(q) || c.stateId.toLowerCase().includes(q)
    );
    if (cities.length === 0) {
      container.innerHTML = `<div class="p-4 text-sm text-slate-400">ไม่พบเมืองที่ค้นหา</div>`;
      return;
    }
    if (!world.cities[uiState.selectedEditCityId]) {
      uiState.selectedEditCityId = cities[0].id;
    }
    const city = world.cities[uiState.selectedEditCityId];
    const st = world.states[city.stateId];

    container.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div class="bg-slate-900/90 border border-slate-800 rounded-xl p-3 space-y-1.5 max-h-[540px] overflow-y-auto">
          <div class="text-xs font-bold text-slate-400 mb-2">เลือกเมือง (${cities.length} แห่ง) — แก้ไขแล้วหน้าไม่เด้งกลับ!</div>
          ${cities
            .map(
              (c) => `
              <button data-sel-city="${c.id}" class="w-full text-left px-3 py-2 rounded-lg text-xs flex justify-between items-center transition ${
                c.id === city.id
                  ? 'bg-sky-600/30 border border-sky-500 text-white font-bold'
                  : 'bg-slate-800/60 hover:bg-slate-800 text-slate-300'
              }">
                <span>${c.isCapital ? '★ ' : ''}${escapeHtml(c.name)} (${escapeHtml(c.stateId)})</span>
                <span class="text-[11px] text-amber-300">เสบียง ${Engine.getTotalSupplyScore(c.supplies).toLocaleString()}</span>
              </button>`
            )
            .join('')}
        </div>

        <div class="lg:col-span-2 bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-4">
          <div class="flex flex-wrap justify-between items-center gap-2 border-b border-slate-800 pb-3">
            <div>
              <h3 class="text-base font-bold text-white">แก้ไขเมือง: ${escapeHtml(city.name)} (${escapeHtml(st.name)})</h3>
              <p class="text-xs text-slate-400">รหัส: ${escapeHtml(city.id)} • เมื่อกดบันทึก จะยังคงอยู่ที่หน้าของ ${escapeHtml(city.name)} ต่อทันที</p>
            </div>
            <div class="flex gap-2">
              <button data-open-city="${city.id}" class="px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold">
                🏙️ ดูหน้าต่างข้อมูลเมืองนี้
              </button>

            </div>
          </div>

          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div>
              <label class="text-xs text-slate-400 block mb-1">ประชากร (ล้านคน)</label>
              <input id="inpCityPop" type="number" step="0.1" value="${city.popM}" class="w-full bg-slate-950 border border-slate-700 rounded px-2.5 py-1.5 text-xs text-white" />
            </div>
            <div>
              <label class="text-xs text-slate-400 block mb-1">โครงสร้างพื้นฐาน (0-100)</label>
              <input id="inpCityInfra" type="number" value="${city.infrastructure}" class="w-full bg-slate-950 border border-slate-700 rounded px-2.5 py-1.5 text-xs text-white" />
            </div>
            <div>
              <label class="text-xs text-slate-400 block mb-1">เศรษฐกิจเมือง (0-100)</label>
              <input id="inpCityEcon" type="number" value="${city.economy}" class="w-full bg-slate-950 border border-slate-700 rounded px-2.5 py-1.5 text-xs text-white" />
            </div>
            <div>
              <label class="text-xs text-slate-400 block mb-1">กำลังพลรักษาเมือง</label>
              <input id="inpCityTroops" type="number" value="${city.troops}" class="w-full bg-slate-950 border border-slate-700 rounded px-2.5 py-1.5 text-xs text-white" />
            </div>
          </div>

          <div class="border-t border-slate-800 pt-3">
            <div class="text-xs font-bold text-amber-300 mb-2">📦 ทรัพยากรและคลังส่งกำลังบำรุงในเมือง (หากตั้งค่าสูงเกินสมดุล NPC จะส่งขบวนรถไปช่วยค่ายทหารอัตโนมัติ)</div>
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div>
                <label class="text-xs text-slate-400 block mb-1">เชื้อเพลิง (Fuel - ตัน)</label>
                <input id="inpCityFuel" type="number" value="${city.supplies.fuel}" class="w-full bg-slate-950 border border-slate-700 rounded px-2.5 py-1.5 text-xs text-amber-300 font-bold" />
              </div>
              <div>
                <label class="text-xs text-slate-400 block mb-1">กระสุน (Ammo - ตัน)</label>
                <input id="inpCityAmmo" type="number" value="${city.supplies.ammo}" class="w-full bg-slate-950 border border-slate-700 rounded px-2.5 py-1.5 text-xs text-rose-300 font-bold" />
              </div>
              <div>
                <label class="text-xs text-slate-400 block mb-1">เสบียงอาหาร (Rations)</label>
                <input id="inpCityRations" type="number" value="${city.supplies.rations}" class="w-full bg-slate-950 border border-slate-700 rounded px-2.5 py-1.5 text-xs text-emerald-300 font-bold" />
              </div>
              <div>
                <label class="text-xs text-slate-400 block mb-1">อะไหล่ซ่อมบำรุง (Parts)</label>
                <input id="inpCityParts" type="number" value="${city.supplies.spareParts}" class="w-full bg-slate-950 border border-slate-700 rounded px-2.5 py-1.5 text-xs text-sky-300 font-bold" />
              </div>
            </div>
          </div>

          <div class="border-t border-slate-800 pt-3">
            <div class="text-xs font-bold text-sky-300 mb-2">🚜 ยุทโธปกรณ์ที่เก็บในเมืองนี้ (หากเมืองไม่ได้อยู่แนวรบ NPC จะทยอยย้ายอาวุธหนักไปไว้ค่ายทหาร/ฐานทัพอากาศตามกฎข้อ 22-23)</div>
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div>
                <label class="text-xs text-slate-400 block mb-1">รถถังหลัก (${st.primaryTank})</label>
                <input id="inpCityTankPrimary" type="number" value="${city.equipment.tanks[st.primaryTank] || 0}" class="w-full bg-slate-950 border border-slate-700 rounded px-2.5 py-1.5 text-xs text-white" />
              </div>
              <div>
                <label class="text-xs text-slate-400 block mb-1">ยานเกราะ (${st.primaryAPC})</label>
                <input id="inpCityApcPrimary" type="number" value="${city.equipment.apcs[st.primaryAPC] || 0}" class="w-full bg-slate-950 border border-slate-700 rounded px-2.5 py-1.5 text-xs text-white" />
              </div>
              <div>
                <label class="text-xs text-slate-400 block mb-1">ปืนใหญ่ (${st.primaryArtillery})</label>
                <input id="inpCityArtPrimary" type="number" value="${city.equipment.artillery[st.primaryArtillery] || 0}" class="w-full bg-slate-950 border border-slate-700 rounded px-2.5 py-1.5 text-xs text-white" />
              </div>
              <div>
                <label class="text-xs text-slate-400 block mb-1">เครื่องบินรบ (${st.primaryFighter})</label>
                <input id="inpCityFighterPrimary" type="number" value="${city.equipment.aircraft[st.primaryFighter] || 0}" class="w-full bg-slate-950 border border-slate-700 rounded px-2.5 py-1.5 text-xs text-white" />
              </div>
            </div>
          </div>

          <div class="flex justify-end gap-2 pt-2">
            <button id="btnSaveCityEdit" class="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow">
              💾 บันทึกการแก้ไขเมือง ${city.name} (อยู่ที่เมืองนี้ต่อ)
            </button>
          </div>
        </div>
      </div>
    `;

    bindDynamicDossierLinks(container);

    container.querySelectorAll('button[data-sel-city]').forEach((b) => {
      b.addEventListener('click', () => {
        uiState.selectedEditCityId = b.getAttribute('data-sel-city');
        renderEditCenter();
      });
    });



    document.getElementById('btnSaveCityEdit')?.addEventListener('click', () => {
      captureEditUndoSnapshot(`แก้ไขเมือง ${city.name}`);
      city.popM = Engine.sanitizeEditNumber(document.getElementById('inpCityPop').value, city.popM, 0.01, 150);
      city.infrastructure = Engine.sanitizeEditNumber(document.getElementById('inpCityInfra').value, city.infrastructure, 0, 100);
      city.economy = Engine.sanitizeEditNumber(document.getElementById('inpCityEcon').value, city.economy, 0, 100);
      city.troops = Engine.sanitizeEditNumber(document.getElementById('inpCityTroops').value, city.troops, 0, 5e7, true);
      city.supplies.fuel = Engine.sanitizeEditNumber(document.getElementById('inpCityFuel').value, city.supplies.fuel, 0, 1e7, true);
      city.supplies.ammo = Engine.sanitizeEditNumber(document.getElementById('inpCityAmmo').value, city.supplies.ammo, 0, 1e7, true);
      city.supplies.rations = Engine.sanitizeEditNumber(document.getElementById('inpCityRations').value, city.supplies.rations, 0, 1e7, true);
      city.supplies.spareParts = Engine.sanitizeEditNumber(document.getElementById('inpCityParts').value, city.supplies.spareParts, 0, 1e7, true);

      city.equipment.tanks[st.primaryTank] = Engine.sanitizeEditNumber(document.getElementById('inpCityTankPrimary').value, city.equipment.tanks[st.primaryTank] || 0, 0, 1e5, true);
      city.equipment.apcs[st.primaryAPC] = Engine.sanitizeEditNumber(document.getElementById('inpCityApcPrimary').value, city.equipment.apcs[st.primaryAPC] || 0, 0, 1e5, true);
      city.equipment.artillery[st.primaryArtillery] = Engine.sanitizeEditNumber(document.getElementById('inpCityArtPrimary').value, city.equipment.artillery[st.primaryArtillery] || 0, 0, 1e5, true);
      city.equipment.aircraft[st.primaryFighter] = Engine.sanitizeEditNumber(document.getElementById('inpCityFighterPrimary').value, city.equipment.aircraft[st.primaryFighter] || 0, 0, 1e5, true);

      st.logisticsDirty = true;
      renderEditCenter();
      renderTopBar();
      showToast(`✅ บันทึกข้อมูลเมือง ${city.name} เรียบร้อยแล้ว (ยังคงอยู่ที่หน้า ${city.name})`);
    });
  }

  function renderEditCamps(container, q) {
    const camps = Object.values(world.camps).filter(
      (c) => !q || c.name.toLowerCase().includes(q) || c.stateId.toLowerCase().includes(q)
    );
    if (camps.length === 0) {
      container.innerHTML = `<div class="p-4 text-sm text-slate-400">ไม่พบค่ายทหารหรือฐานทัพ</div>`;
      return;
    }
    if (!world.camps[uiState.selectedEditCampId]) {
      uiState.selectedEditCampId = camps[0].id;
    }
    const camp = world.camps[uiState.selectedEditCampId];
    const st = world.states[camp.stateId];

    container.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div class="bg-slate-900/90 border border-slate-800 rounded-xl p-3 space-y-1.5 max-h-[540px] overflow-y-auto">
          <div class="text-xs font-bold text-slate-400 mb-2">ค่ายทหารและฐานทัพอากาศ (${camps.length} แห่ง)</div>
          ${camps
            .map(
              (c) => `
              <button data-sel-camp="${c.id}" class="w-full text-left px-3 py-2 rounded-lg text-xs flex justify-between items-center transition ${
                c.id === camp.id
                  ? 'bg-sky-600/30 border border-sky-500 text-white font-bold'
                  : 'bg-slate-800/60 hover:bg-slate-800 text-slate-300'
              }">
                <span>${c.type === 'airbase' ? '🛫' : c.type === 'temp_camp' ? '⛺' : '🛡️'} ${c.name} (${c.stateId})</span>
                <span class="text-[11px] text-emerald-300">${c.daysOfSupply}d</span>
              </button>`
            )
            .join('')}
        </div>

        <div class="lg:col-span-2 bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-4">
          <div class="flex flex-wrap justify-between items-center gap-2 border-b border-slate-800 pb-3">
            <div>
              <h3 class="text-base font-bold text-white">แก้ไขค่าย/ฐานทัพ: ${camp.name} (${st.name})</h3>
              <p class="text-xs text-slate-400">ประเภท: ${camp.type} • พิกัด (${camp.x}, ${camp.y})</p>
            </div>
            <button id="btnEditCampMegaStockpile" class="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow">
              ⚡ อัดทรัพยากร+รถถังไว้ที่ค่ายนี้จุดเดียว (ทดสอบ AI โยกย้าย)
            </button>
          </div>

          <div class="grid grid-cols-3 gap-3">
            <div>
              <label class="text-xs text-slate-400 block mb-1">กำลังพล (Troops)</label>
              <input id="inpCampTroops" type="number" value="${camp.troops}" class="w-full bg-slate-950 border border-slate-700 rounded px-2.5 py-1.5 text-xs text-white" />
            </div>
            <div>
              <label class="text-xs text-slate-400 block mb-1">ความพร้อมรบ (Readiness %)</label>
              <input id="inpCampReadiness" type="number" value="${camp.readiness}" class="w-full bg-slate-950 border border-slate-700 rounded px-2.5 py-1.5 text-xs text-white" />
            </div>
            <div>
              <label class="text-xs text-slate-400 block mb-1">ป้อมสนาม (Fortification)</label>
              <input id="inpCampFort" type="number" value="${camp.fortification}" class="w-full bg-slate-950 border border-slate-700 rounded px-2.5 py-1.5 text-xs text-white" />
            </div>
          </div>

          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 border-t border-slate-800 pt-3">
            <div>
              <label class="text-xs text-slate-400 block mb-1">เชื้อเพลิง (Fuel)</label>
              <input id="inpCampFuel" type="number" value="${camp.supplies.fuel}" class="w-full bg-slate-950 border border-slate-700 rounded px-2.5 py-1.5 text-xs text-amber-300 font-bold" />
            </div>
            <div>
              <label class="text-xs text-slate-400 block mb-1">กระสุน (Ammo)</label>
              <input id="inpCampAmmo" type="number" value="${camp.supplies.ammo}" class="w-full bg-slate-950 border border-slate-700 rounded px-2.5 py-1.5 text-xs text-rose-300 font-bold" />
            </div>
            <div>
              <label class="text-xs text-slate-400 block mb-1">เสบียง (Rations)</label>
              <input id="inpCampRations" type="number" value="${camp.supplies.rations}" class="w-full bg-slate-950 border border-slate-700 rounded px-2.5 py-1.5 text-xs text-emerald-300 font-bold" />
            </div>
            <div>
              <label class="text-xs text-slate-400 block mb-1">อะไหล่ (Spare Parts)</label>
              <input id="inpCampParts" type="number" value="${camp.supplies.spareParts}" class="w-full bg-slate-950 border border-slate-700 rounded px-2.5 py-1.5 text-xs text-sky-300 font-bold" />
            </div>
          </div>

          <div class="flex justify-between items-center pt-2">
            <button id="btnGoToModelEditorForCamp" class="px-3 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-sky-400 text-xs font-semibold border border-slate-700">
              🚜 แก้ไขยุทโธปกรณ์แยกรุ่นของค่ายนี้ (Tanks / Aircraft / SAM)
            </button>
            <button id="btnSaveCampEdit" class="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow">
              💾 บันทึกค่าย ${camp.name}
            </button>
          </div>
        </div>
      </div>
    `;

    container.querySelectorAll('button[data-sel-camp]').forEach((b) => {
      b.addEventListener('click', () => {
        uiState.selectedEditCampId = b.getAttribute('data-sel-camp');
        renderEditCenter();
      });
    });

    document.getElementById('btnEditCampMegaStockpile')?.addEventListener('click', () => {
      Engine.injectMegaStockpileIntoNode(world, camp.id);
      renderEditCenter();
      renderTopBar();
      showToast(`⚡ อัดเสบียงและยุทโธปกรณ์ชุดใหญ่ไว้ที่ค่าย ${camp.name} เรียบร้อย! NPC กำลังส่งขบวนรถไปช่วยค่ายอื่นและเรือบรรทุกเครื่องบิน`);
    });

    document.getElementById('btnGoToModelEditorForCamp')?.addEventListener('click', () => {
      uiState.editCategory = 'equipment';
      renderEditCenter();
    });

    document.getElementById('btnSaveCampEdit')?.addEventListener('click', () => {
      camp.troops = Engine.sanitizeEditNumber(document.getElementById('inpCampTroops').value, camp.troops, 0, 5e7, true);
      camp.readiness = Engine.sanitizeEditNumber(document.getElementById('inpCampReadiness').value, camp.readiness, 0, 100);
      camp.fortification = Engine.sanitizeEditNumber(document.getElementById('inpCampFort').value, camp.fortification, 0, 100);
      camp.supplies.fuel = Engine.sanitizeEditNumber(document.getElementById('inpCampFuel').value, camp.supplies.fuel, 0, 1e7, true);
      camp.supplies.ammo = Engine.sanitizeEditNumber(document.getElementById('inpCampAmmo').value, camp.supplies.ammo, 0, 1e7, true);
      camp.supplies.rations = Engine.sanitizeEditNumber(document.getElementById('inpCampRations').value, camp.supplies.rations, 0, 1e7, true);
      camp.supplies.spareParts = Engine.sanitizeEditNumber(document.getElementById('inpCampParts').value, camp.supplies.spareParts, 0, 1e7, true);
      st.logisticsDirty = true;
      renderEditCenter();
      showToast(`✅ บันทึกข้อมูลค่าย ${camp.name} แล้ว`);
    });
  }

  function renderEditCarriers(container, q) {
    const carriers = Object.values(world.carriers).filter(
      (c) => !q || c.name.toLowerCase().includes(q) || c.stateId.toLowerCase().includes(q)
    );
    if (!world.carriers[uiState.selectedEditCarrierId] && carriers.length > 0) {
      uiState.selectedEditCarrierId = carriers[0].id;
    }
    const csg = world.carriers[uiState.selectedEditCarrierId];
    const totalPlanes = csg ? Engine.getCarrierAircraftTotal(csg) : 0;

    const carrierAircraftModels = Object.values(Engine.EQUIPMENT_CATALOG.aircraft).filter((a) => a.carrierCapable);
    const escortModels = ['DDG_ArleighBurke', 'DDG_Type055', 'SSN_Virginia', 'AOE_SupplyOiler'];

    container.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div class="bg-slate-900/90 border border-slate-800 rounded-xl p-3 space-y-2">
          <div class="flex justify-between items-center">
            <span class="text-xs font-bold text-slate-300">กองเรือบรรทุกเครื่องบิน (${carriers.length})</span>
            <button id="btnCreateNewCarrier" class="px-2 py-1 rounded bg-amber-600 hover:bg-amber-500 text-white text-[11px] font-bold">
              + สร้าง CSG ใหม่
            </button>
          </div>
          <div class="space-y-1.5 max-h-[460px] overflow-y-auto">
            ${carriers
              .map(
                (c) => `
                <button data-sel-csg="${c.id}" class="w-full text-left px-3 py-2 rounded-lg text-xs flex justify-between items-center transition ${
                  csg && c.id === csg.id
                    ? 'bg-amber-500/20 border border-amber-400 text-white font-bold'
                    : 'bg-slate-800/60 hover:bg-slate-800 text-slate-300'
                }">
                  <span>⚓ ${c.name} (${c.stateId})</span>
                  <span class="text-sky-400 font-semibold">✈️${Engine.getCarrierAircraftTotal(c)}/${c.deckCapacity}</span>
                </button>`
              )
              .join('')}
          </div>
        </div>

        ${
          csg
            ? `
        <div class="lg:col-span-2 bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-4">
          <div class="border-b border-slate-800 pb-2 flex justify-between items-center">
            <div>
              <h3 class="text-base font-bold text-white">⚓ แก้ไขป้อมปราการลอยน้ำ: ${csg.name} (${csg.stateId})</h3>
              <p class="text-xs text-slate-400">ความจุเครื่องบินบนดาดฟ้า: ${totalPlanes} / ${csg.deckCapacity} ลำ • รัศมีโจมตี: ${csg.combatRadius}</p>
            </div>
            <span class="px-2.5 py-1 rounded bg-sky-500/20 text-sky-300 text-xs font-bold">รวมเครื่องบิน: ${totalPlanes} ลำ</span>
          </div>

          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div>
              <label class="text-xs text-slate-400 block mb-1">ความจุดาดฟ้าเรือ (Deck Cap)</label>
              <input id="inpCsgDeckCap" type="number" value="${csg.deckCapacity}" class="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1.5 text-xs text-white" />
            </div>
            <div>
              <label class="text-xs text-slate-400 block mb-1">ความสมบูรณ์ตัวเรือ (%)</label>
              <input id="inpCsgHull" type="number" value="${csg.hullIntegrity}" class="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1.5 text-xs text-emerald-400 font-bold" />
            </div>
            <div>
              <label class="text-xs text-slate-400 block mb-1">เชื้อเพลิงอากาศยาน (JP-5)</label>
              <input id="inpCsgAvFuel" type="number" value="${csg.supplies.aviationFuel}" class="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1.5 text-xs text-amber-300 font-bold" />
            </div>
            <div>
              <label class="text-xs text-slate-400 block mb-1">อาวุธปล่อย/ระเบิด (Ordnance)</label>
              <input id="inpCsgOrdnance" type="number" value="${csg.supplies.airOrdnance}" class="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1.5 text-xs text-rose-300 font-bold" />
            </div>
          </div>

          <div class="border-t border-slate-800 pt-3">
            <div class="text-xs font-bold text-sky-300 mb-2">✈️ เครื่องบินประจำเรือแยกรุ่น (Carrier Air Wing by Model + รวมทั้งหมด ${totalPlanes} ลำ)</div>
            <div class="grid grid-cols-2 sm:grid-cols-3 gap-3">
              ${carrierAircraftModels
                .map(
                  (ac) => `
                  <div>
                    <label class="text-[11px] text-slate-300 block mb-1">${ac.name}</label>
                    <input data-csg-ac="${ac.id}" type="number" min="0" value="${csg.embarkedAircraft[ac.id] || 0}" class="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1 text-xs text-white" />
                  </div>`
                )
                .join('')}
            </div>
          </div>

          <div class="border-t border-slate-800 pt-3">
            <div class="text-xs font-bold text-emerald-300 mb-2">🛡️ หมู่เรือพิฆาต/เรือดำน้ำ/เรือส่งเสบียงคุ้มกัน (CSG Escort Fleet)</div>
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
              ${escortModels
                .map((em) => {
                  const spec = Engine.EQUIPMENT_CATALOG.ships[em];
                  return `
                  <div>
                    <label class="text-[11px] text-slate-300 block mb-1">${spec ? spec.name : em}</label>
                    <input data-csg-escort="${em}" type="number" min="0" value="${csg.escorts[em] || 0}" class="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1 text-xs text-white" />
                  </div>`;
                })
                .join('')}
            </div>
          </div>

          <div class="flex justify-end pt-2">
            <button id="btnSaveCarrierEdit" class="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow">
              💾 บันทึกกองเรือ ${csg.name}
            </button>
          </div>
        </div>`
            : ''
        }
      </div>
    `;

    container.querySelectorAll('button[data-sel-csg]').forEach((b) => {
      b.addEventListener('click', () => {
        uiState.selectedEditCarrierId = b.getAttribute('data-sel-csg');
        renderEditCenter();
      });
    });

    document.getElementById('btnCreateNewCarrier')?.addEventListener('click', () => {
      const st = world.states[uiState.selectedEditStateId] || world.states.TH || world.states.US;
      const newId = `CSG_${st.id}_${++world.nextId}`;
      world.carriers[newId] = {
        id: newId,
        name: `CSG ${st.shortName} Strike Group #${world.nextId % 100}`,
        stateId: st.id,
        carrierClass: 'CVN_Ford',
        x: Math.min(900, Math.max(100, st.mapCenter.x + 25)),
        y: Math.min(480, Math.max(80, st.mapCenter.y + 35)),
        targetX: st.mapCenter.x + 25,
        targetY: st.mapCenter.y + 35,
        homePortX: st.mapCenter.x,
        homePortY: st.mapCenter.y,
        deckCapacity: 75,
        combatRadius: 150,
        hullIntegrity: 100,
        fortressArmor: 94,
        airDefenseRating: 92,
        isMobileFortress: true,
        posture: 'Strike Ready',
        commanderId: st.positions.SUPREME_COMMANDER,
        embarkedAircraft: { [st.primaryCarrierFighter]: 28, E2D_Hawkeye: 4 },
        escorts: { DDG_ArleighBurke: 3, SSN_Virginia: 1, AOE_SupplyOiler: 1 },
        supplies: { aviationFuel: 3000, fleetFuel: 4000, airOrdnance: 2600, rations: 2600, spareParts: 1000 },
        daysOfSupply: 30,
        sortiesLaunched: 0,
        lastSortieTick: -10
      };
      uiState.selectedEditCarrierId = newId;
      renderEditCenter();
      renderTopBar();
      showToast(`🚢 สร้างกองเรือบรรทุกเครื่องบินใหม่ ${world.carriers[newId].name} สำเร็จ!`);
    });

    document.getElementById('btnSaveCarrierEdit')?.addEventListener('click', () => {
      if (!csg) return;
      csg.deckCapacity = Engine.sanitizeEditNumber(document.getElementById('inpCsgDeckCap').value, csg.deckCapacity, 1, 200, true);
      csg.hullIntegrity = Engine.sanitizeEditNumber(document.getElementById('inpCsgHull').value, csg.hullIntegrity, 0, 100);
      csg.supplies.aviationFuel = Engine.sanitizeEditNumber(document.getElementById('inpCsgAvFuel').value, csg.supplies.aviationFuel, 0, 1e7, true);
      csg.supplies.airOrdnance = Engine.sanitizeEditNumber(document.getElementById('inpCsgOrdnance').value, csg.supplies.airOrdnance, 0, 1e7, true);

      container.querySelectorAll('input[data-csg-ac]').forEach((inp) => {
        const m = inp.getAttribute('data-csg-ac');
        csg.embarkedAircraft[m] = Engine.sanitizeEditNumber(inp.value, csg.embarkedAircraft[m] || 0, 0, 1e5, true);
      });
      container.querySelectorAll('input[data-csg-escort]').forEach((inp) => {
        const m = inp.getAttribute('data-csg-escort');
        csg.escorts[m] = Engine.sanitizeEditNumber(inp.value, csg.escorts[m] || 0, 0, 1e5, true);
      });

      renderEditCenter();
      showToast(`✅ อัปเดตกองเรือบรรทุกเครื่องบิน ${csg.name} เรียบร้อยแล้ว`);
    });
  }

  function renderEditEquipmentByModel(container, q) {
    const camp = world.camps[uiState.selectedEditCampId] || world.cities[uiState.selectedEditCampId] || Object.values(world.camps)[0];
    const allCampsAndCities = [...Object.values(world.camps), ...Object.values(world.cities)];

    const renderCatBlock = (catKey, title) => {
      const models = Engine.EQUIPMENT_CATALOG[catKey] || {};
      const bag = (camp.equipment && camp.equipment[catKey]) || {};
      const total = Engine.sumCategory(camp.equipment, catKey);

      return `
        <div class="bg-slate-950/80 border border-slate-800 rounded-lg p-3 space-y-2">
          <div class="flex justify-between items-center border-b border-slate-800 pb-1.5">
            <span class="text-xs font-bold text-sky-300">${title}</span>
            <span class="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-xs font-bold">รวม — ${total.toLocaleString()}</span>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
            ${Object.values(models)
              .map(
                (m) => `
                <div class="flex items-center justify-between gap-2 bg-slate-900/90 px-2.5 py-1.5 rounded border border-slate-800/80">
                  <div>
                    <div class="text-xs font-semibold text-white">${m.name}</div>
                    <div class="text-[10px] text-slate-400">Origin: ${m.origin || 'Global'} • Cost: $${m.costM}M</div>
                  </div>
                  <input data-eq-cat="${catKey}" data-eq-model="${m.id}" type="number" min="0" value="${bag[m.id] || 0}"
                    class="w-20 bg-slate-950 border border-slate-700 rounded px-2 py-1 text-xs text-right font-bold text-amber-300" />
                </div>`
              )
              .join('')}
          </div>
        </div>
      `;
    };

    container.innerHTML = `
      <div class="space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-3 bg-slate-900/90 p-3 rounded-xl border border-slate-800">
          <div class="flex items-center gap-2">
            <label class="text-xs font-bold text-slate-300">เลือกค่าย/ฐานทัพ/เมืองที่จะแก้ไขยุทโธปกรณ์แยกรุ่น:</label>
            <select id="selEqNode" class="bg-slate-950 border border-slate-700 rounded px-3 py-1.5 text-xs text-white font-semibold">
              ${allCampsAndCities
                .map(
                  (n) =>
                    `<option value="${n.id}" ${n.id === camp.id ? 'selected' : ''}>[${n.stateId}] ${n.name}</option>`
                )
                .join('')}
            </select>
          </div>
          <button id="btnSaveModelEquipment" class="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow">
            💾 บันทึกจำนวนยุทโธปกรณ์แยกรุ่น + คำนวณยอดรวมใหม่
          </button>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
          ${renderCatBlock('tanks', '🛡️ รถถังหลัก (Main Battle Tanks — แยกรุ่น + รวม)')}
          ${renderCatBlock('aircraft', '✈️ เครื่องบินรบและเครื่องบินประจำเรือ (Aircraft — แยกรุ่น + รวม)')}
          ${renderCatBlock('artillery', '🚀 ปืนใหญ่และจรวดหลายลำกล้อง (Artillery & Missiles — แยกรุ่น + รวม)')}
          ${renderCatBlock('airDefense', '📡 ระบบป้องกันภัยทางอากาศ (SAM / Air Defense — แยกรุ่น + รวม)')}
          ${renderCatBlock('apcs', '🛞 ยานเกราะลำเลียงพลและ IFV (Armored Vehicles — แยกรุ่น + รวม)')}
          ${renderCatBlock('logistics', '🚚 รถบรรทุกและเครื่องบินลำเลียงส่งกำลังบำรุง (Logistics Fleet)')}
        </div>
      </div>
    `;

    document.getElementById('selEqNode')?.addEventListener('change', (e) => {
      const val = e.target.value;
      uiState.selectedEditCampId = val;
      renderEditEquipmentByModel(container, q);
    });

    const targetNode = world.camps[uiState.selectedEditCampId] || world.cities[uiState.selectedEditCampId] || camp;
    document.getElementById('btnSaveModelEquipment')?.addEventListener('click', () => {
      container.querySelectorAll('input[data-eq-cat]').forEach((inp) => {
        const cat = inp.getAttribute('data-eq-cat');
        const mod = inp.getAttribute('data-eq-model');
        if (!targetNode.equipment[cat]) targetNode.equipment[cat] = {};
        targetNode.equipment[cat][mod] = Engine.sanitizeEditNumber(inp.value, targetNode.equipment[cat][mod] || 0, 0, 1e5, true);
      });
      world.states[targetNode.stateId].logisticsDirty = true;
      renderEditEquipmentByModel(container, q);
      showToast(`✅ อัปเดตยุทโธปกรณ์แยกรุ่นของ ${targetNode.name} เรียบร้อยแล้ว`);
    });
  }

  function renderEditNPCs(container, q) {
    const npcs = Object.values(world.npcs)
      .filter((n) => n.alive)
      .filter(
        (n) =>
          !q ||
          n.name.toLowerCase().includes(q) ||
          n.positionTitle.toLowerCase().includes(q) ||
          n.stateId.toLowerCase().includes(q)
      )
      .sort((a, b) => b.tier - a.tier || b.authority - a.authority);

    if (npcs.length === 0) {
      container.innerHTML = `<div class="p-4 text-sm text-slate-400">ไม่พบตัวละคร NPC</div>`;
      return;
    }
    if (!uiState.selectedEditNpcId || !world.npcs[uiState.selectedEditNpcId]) {
      uiState.selectedEditNpcId = npcs[0].id;
    }
    const npc = world.npcs[uiState.selectedEditNpcId];

    container.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div class="bg-slate-900/90 border border-slate-800 rounded-xl p-3 space-y-1.5 max-h-[540px] overflow-y-auto">
          <div class="flex justify-between items-center mb-2">
            <span class="text-xs font-bold text-slate-400">NPC ทั้งหมด (${npcs.length} คน)</span>
            <button id="btnSpawnCustomNPC" class="px-2 py-1 rounded bg-sky-600 hover:bg-sky-500 text-white text-[11px] font-bold">+ สร้าง NPC</button>
          </div>
          ${npcs
            .slice(0, 70)
            .map(
              (n) => `
              <button data-sel-npc="${n.id}" class="w-full text-left px-2.5 py-2 rounded-lg text-xs flex justify-between items-center ${
                n.id === npc.id
                  ? 'bg-sky-600/30 border border-sky-500 text-white font-bold'
                  : 'bg-slate-800/60 hover:bg-slate-800 text-slate-300'
              }">
                <div>
                  <div>[${n.stateId}] ${n.name} (${n.age} ปี)</div>
                  <div class="text-[10px] text-slate-400">${n.positionTitle}</div>
                </div>
                <span class="px-1.5 py-0.5 rounded bg-slate-900 text-amber-300 text-[10px]">Tier ${n.tier}</span>
              </button>`
            )
            .join('')}
        </div>

        <div class="lg:col-span-2 bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-4">
          <div class="border-b border-slate-800 pb-2 flex justify-between items-center">
            <div>
              <h3 class="text-base font-bold text-white">${npc.name} (${npc.stateId}) — ${npc.positionTitle}</h3>
              <p class="text-xs text-slate-400">บุคลิกภาพ: ${npc.personality.archetypeLabel} • เป้าหมาย: ${npc.longTermGoal}</p>
            </div>
            <button data-open-npc="${npc.id}" class="px-3 py-1 rounded bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold">
              🧑 เปิดดูแฟ้มบุคคลฉบับเต็ม
            </button>
          </div>

          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div>
              <label class="text-xs text-slate-400 block mb-1">อายุ (Age)</label>
              <input id="inpNpcAge" type="number" value="${npc.age}" class="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1.5 text-xs text-white" />
            </div>
            <div>
              <label class="text-xs text-slate-400 block mb-1">ความฉลาดคิดวิเคราะห์ (Intelligence)</label>
              <input id="inpNpcIntel" type="number" value="${npc.intelligence}" class="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1.5 text-xs text-sky-300 font-bold" />
            </div>
            <div>
              <label class="text-xs text-slate-400 block mb-1">ความทะเยอทะยาน (Ambition)</label>
              <input id="inpNpcAmbition" type="number" value="${npc.personality.ambition}" class="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1.5 text-xs text-amber-300 font-bold" />
            </div>
            <div>
              <label class="text-xs text-slate-400 block mb-1">ผลงานสะสม (Merit Score)</label>
              <input id="inpNpcMerit" type="number" value="${npc.meritScore}" class="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1.5 text-xs text-emerald-300 font-bold" />
            </div>
          </div>

          <div class="border-t border-slate-800 pt-3">
            <div class="text-xs font-bold text-sky-300 mb-2">📚 ความรู้เฉพาะทาง (Knowledge — แยกจาก Intelligence ตามกฎข้อ 17)</div>
            <div class="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
              <div>
                <label class="text-[11px] text-slate-400 block">การทหาร (Military)</label>
                <input id="inpKnowMil" type="number" value="${npc.knowledge.military}" class="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1 text-xs text-white" />
              </div>
              <div>
                <label class="text-[11px] text-slate-400 block">ส่งกำลังบำรุง (Logistics)</label>
                <input id="inpKnowLog" type="number" value="${npc.knowledge.logistics}" class="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1 text-xs text-white" />
              </div>
              <div>
                <label class="text-[11px] text-slate-400 block">บริหาร (Admin)</label>
                <input id="inpKnowAdm" type="number" value="${npc.knowledge.administration}" class="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1 text-xs text-white" />
              </div>
              <div>
                <label class="text-[11px] text-slate-400 block">การเมือง (Politics)</label>
                <input id="inpKnowPol" type="number" value="${npc.knowledge.politics}" class="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1 text-xs text-white" />
              </div>
              <div>
                <label class="text-[11px] text-slate-400 block">เศรษฐกิจ (Economics)</label>
                <input id="inpKnowEco" type="number" value="${npc.knowledge.economics}" class="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1 text-xs text-white" />
              </div>
            </div>
          </div>

          <div class="border-t border-slate-800 pt-3">
            <div class="text-xs font-bold text-purple-300 mb-2">👑 Power Network 2.0 & ตำแหน่ง/กลุ่มการเมือง/ความภักดี (แก้ไขแล้วส่งผลต่อหน่วยรบ การเมือง และแนวรบทันที!)</div>
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
              <div>
                <label class="text-[11px] text-slate-400 block">ตำแหน่งทางการ (Position)</label>
                <select id="selEditNpcPos" class="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1 text-white">
                  ${Object.values(Engine.POSITION_MATRIX).map((p) => `<option value="${p.id}" ${npc.positionId === p.id ? 'selected' : ''}>${p.id} (${p.title.slice(0, 22)})</option>`).join('')}
                </select>
              </div>
              <div>
                <label class="text-[11px] text-slate-400 block">กลุ่มการเมือง (Faction)</label>
                <input id="inpEditNpcFaction" type="text" value="${escapeAttr(npc.faction || '')}" class="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1 text-amber-300" />
              </div>
              <div>
                <label class="text-[11px] text-slate-400 block">อุดมการณ์ (Ideology)</label>
                <input id="inpEditNpcIdeology" type="text" value="${escapeAttr(npc.politicalIdeology || npc.ideology || 'Pragmatist')}" class="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1 text-sky-300" />
              </div>
              <div>
                <label class="text-[11px] text-slate-400 block">อำนาจจริง (Real Power)</label>
                <input id="inpEditNpcRealPower" type="number" value="${npc.realInfluence ?? 65}" class="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1 text-rose-300 font-bold" />
              </div>
              <div>
                <label class="text-[11px] text-slate-400 block">Political Power</label>
                <input id="inpEditNpcPolPow" type="number" value="${npc.politicalPower ?? 60}" class="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1 text-purple-300" />
              </div>
              <div>
                <label class="text-[11px] text-slate-400 block">Military Influence</label>
                <input id="inpEditNpcMilInf" type="number" value="${npc.militaryInfluence ?? 60}" class="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1 text-amber-300" />
              </div>
              <div>
                <label class="text-[11px] text-slate-400 block">ความภักดี (Loyalty %)</label>
                <input id="inpEditNpcLoyalty" type="number" value="${npc.loyalty ?? 75}" class="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1 text-emerald-300" />
              </div>
              <div>
                <label class="text-[11px] text-slate-400 block">ชื่อเสียง (Reputation)</label>
                <input id="inpEditNpcRep" type="number" value="${npc.reputation ?? 70}" class="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1 text-white" />
              </div>
            </div>
          </div>

          ${(() => {
            const m = npc.mind;
            if (!m) return '';
            const facets = Engine.deriveMindFacetsV310 ? Engine.deriveMindFacetsV310(npc) : null;
            const tr = m.traits || {};
            const vals = m.values || {};
            const ideo6 = m.ideology6 || {};
            const locks = m.locks || {};
            const scar = Math.round((m.affect && m.affect.integrityScar) || 0);
            const presets = Object.values(Engine.MIND_PRESETS_V310 || {});
            const redLinesCat = Object.values(Engine.MIND_RED_LINES_V310 || {});
            const quirksCat = Object.values(Engine.MIND_QUIRKS_V310 || {});
            const memTypes = Engine.MIND_MEMORY_TYPES_V310 || ['betrayal', 'victory', 'defeat', 'debt', 'gift', 'general'];
            return `
            <div class="border-t border-cyan-500/40 pt-3 space-y-3">
              <div class="flex flex-wrap justify-between items-center gap-2">
                <div class="text-xs font-bold text-cyan-300">🧠 แกนมนุษย์ v3.1 — ปรับบุคลิกภาพ ค่านิยม และจิตวิทยา (Player Lock ป้องกันระบบเขียนทับ)</div>
                <div class="flex items-center gap-2 text-[11px]">
                  <span class="px-2 py-0.5 rounded bg-slate-950 border border-slate-700 text-cyan-200">EQ: <b>${facets ? facets.displayedEQ : '-'}</b> • คุณธรรมจริง: <b>${facets ? facets.effectiveIntegrity : (tr.integrity ?? 60)}</b></span>
                  ${scar > 0 ? `<button id="btnMindClearScar" type="button" class="px-2 py-0.5 rounded bg-amber-600 hover:bg-amber-500 text-white text-[10px] font-bold">🩹 ล้างรอยแผล (-${scar})</button>` : ''}
                </div>
              </div>

              <div>
                <div class="text-[11px] text-slate-400 mb-1.5">⚡ เทมเพลตบุคลิกสำเร็จรูป (One-Click Archetype Presets — กดแล้วล็อกและส่งผลทันที):</div>
                <div class="flex flex-wrap gap-1.5">
                  ${presets.map((pr) => `<button type="button" data-mind-preset="${pr.id}" class="px-2 py-1 rounded bg-slate-800 hover:bg-cyan-700 border border-slate-700 text-[11px] text-white font-semibold">${escapeHtml(pr.labelTh)}</button>`).join('')}
                </div>
              </div>

              <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                ${Object.keys(MIND_TRAIT_LABELS_TH_UI).map((tk) => `
                  <div>
                    <label class="text-[10px] text-slate-400 block">${MIND_TRAIT_LABELS_TH_UI[tk]} ${locks['trait.' + tk] ? '🔒' : ''}</label>
                    <input id="inpMindTrait_${tk}" type="number" min="0" max="100" value="${Math.round(tr[tk] ?? 55)}" class="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1 text-xs text-cyan-200" />
                  </div>
                `).join('')}
              </div>

              <details class="bg-slate-950/80 border border-slate-800 rounded-lg p-3 space-y-3">
                <summary class="cursor-pointer text-xs font-bold text-indigo-300 select-none">🔬 โหมดจิตวิทยาเชิงลึก (Deep Psychology: ค่านิยม 8 ด้าน • เส้นแดง • นิสัย • อุดมการณ์ 6 แกน • ฝังความทรงจำ/อารมณ์)</summary>

                <div class="pt-2 space-y-3">
                  <div>
                    <div class="text-[11px] font-bold text-sky-300 mb-1">🎯 ค่านิยม 8 ด้าน (Values — ปรับสัดส่วนรวมเป็น 100 อัตโนมัติเมื่อบันทึก)</div>
                    <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      ${Object.keys(MIND_VALUE_LABELS_TH_UI).map((vk) => `
                        <div>
                          <label class="text-[10px] text-slate-400 block">${MIND_VALUE_LABELS_TH_UI[vk]}</label>
                          <input id="inpMindVal_${vk}" type="number" min="1" max="100" value="${Math.round(vals[vk] ?? 12)}" class="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-xs text-sky-200" />
                        </div>
                      `).join('')}
                    </div>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div>
                      <div class="text-[11px] font-bold text-rose-300 mb-1">🚫 เส้นแดงทางศีลธรรม (Sacred Red Lines — เลือกได้สูงสุด 3 ข้อ)</div>
                      <div class="space-y-1 max-h-36 overflow-y-auto bg-slate-900 p-2 rounded border border-slate-800">
                        ${redLinesCat.map((rl) => `
                          <label class="flex items-center gap-1.5 text-[11px] text-slate-200 cursor-pointer">
                            <input type="checkbox" name="chkMindRedLine" value="${rl.id}" ${(m.redLines || []).includes(rl.id) ? 'checked' : ''} class="accent-rose-500" />
                            <span>${escapeHtml(rl.labelTh)}</span>
                          </label>
                        `).join('')}
                      </div>
                    </div>
                    <div>
                      <div class="text-[11px] font-bold text-amber-300 mb-1">⚡ นิสัยเฉพาะตัว (Quirks — เลือกได้สูงสุด 2 ข้อ)</div>
                      <div class="space-y-1 max-h-36 overflow-y-auto bg-slate-900 p-2 rounded border border-slate-800">
                        ${quirksCat.map((qk) => `
                          <label class="flex items-center gap-1.5 text-[11px] text-slate-200 cursor-pointer" title="${escapeAttr(qk.descTh || '')}">
                            <input type="checkbox" name="chkMindQuirk" value="${qk.id}" ${(m.quirks || []).includes(qk.id) ? 'checked' : ''} class="accent-amber-500" />
                            <span>${escapeHtml(qk.labelTh)}</span>
                          </label>
                        `).join('')}
                      </div>
                    </div>
                  </div>

                  <div>
                    <div class="text-[11px] font-bold text-purple-300 mb-1">🧭 อุดมการณ์ 6 แกน (Ideology 6-Axis: -100 ถึง +100)</div>
                    <div class="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      ${Object.keys(MIND_IDEO6_LABELS_TH_UI).map((ik) => `
                        <div>
                          <label class="text-[10px] text-slate-400 block">${MIND_IDEO6_LABELS_TH_UI[ik]}</label>
                          <input id="inpMindIdeo6_${ik}" type="number" min="-100" max="100" value="${Math.round(ideo6[ik] ?? 0)}" class="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-xs text-purple-200" />
                        </div>
                      `).join('')}
                    </div>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 border-t border-slate-800">
                    <div class="bg-slate-900 p-2.5 rounded border border-slate-800 space-y-2">
                      <div class="text-[11px] font-bold text-emerald-300">🧠 ฝังความทรงจำเหตุการณ์ (Plant Episodic Memory)</div>
                      <div class="grid grid-cols-3 gap-1.5">
                        <select id="selMindMemType" class="bg-slate-950 border border-slate-700 rounded px-1.5 py-1 text-[11px] text-white">
                          ${memTypes.map((mt) => `<option value="${mt}">${mt}</option>`).join('')}
                        </select>
                        <input id="inpMindMemValence" type="number" min="-100" max="100" value="-70" placeholder="Valence" class="bg-slate-950 border border-slate-700 rounded px-1.5 py-1 text-[11px] text-white" title="Valence (-100..+100)" />
                        <input id="inpMindMemImp" type="number" min="10" max="100" value="85" placeholder="Imp" class="bg-slate-950 border border-slate-700 rounded px-1.5 py-1 text-[11px] text-white" title="Importance (10..100)" />
                      </div>
                      <input id="inpMindMemText" type="text" placeholder="ระบุเหตุการณ์ความทรงจำ เช่น เคยถูกหักหลังในศึกใหญ่..." class="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1 text-[11px] text-white" />
                      <button id="btnMindPlantMemory" type="button" class="px-2.5 py-1 rounded bg-emerald-700 hover:bg-emerald-600 text-white text-[11px] font-bold">+ ฝังความทรงจำ</button>
                    </div>

                    <div class="bg-slate-900 p-2.5 rounded border border-slate-800 space-y-2">
                      <div class="text-[11px] font-bold text-amber-300">🌡️ ฉีดสภาวะอารมณ์ชั่วคราว (Inject Affect Delta)</div>
                      <div class="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                        <div><label class="text-[9px] text-slate-400">Mood</label><input id="inpMindAffMood" type="number" value="0" class="w-full bg-slate-950 border border-slate-700 rounded px-1.5 py-1 text-[11px] text-white" /></div>
                        <div><label class="text-[9px] text-slate-400">Stress</label><input id="inpMindAffStress" type="number" value="0" class="w-full bg-slate-950 border border-slate-700 rounded px-1.5 py-1 text-[11px] text-white" /></div>
                        <div><label class="text-[9px] text-slate-400">Hubris</label><input id="inpMindAffHubris" type="number" value="0" class="w-full bg-slate-950 border border-slate-700 rounded px-1.5 py-1 text-[11px] text-white" /></div>
                        <div><label class="text-[9px] text-slate-400">Paranoia</label><input id="inpMindAffParanoia" type="number" value="0" class="w-full bg-slate-950 border border-slate-700 rounded px-1.5 py-1 text-[11px] text-white" /></div>
                      </div>
                      <button id="btnMindInjectAffect" type="button" class="px-2.5 py-1 rounded bg-amber-700 hover:bg-amber-600 text-white text-[11px] font-bold">⚡ ปรับอารมณ์ทันที</button>
                    </div>
                  </div>
                </div>
              </details>
            </div>`;
          })()}

          <div class="flex flex-wrap justify-between items-center gap-2 pt-2 border-t border-slate-800">
            <div class="flex flex-wrap gap-1.5">
              <button id="btnEditNpcDismiss" type="button" ${npc.retired || npc.statusState === 'arrested' || npc.statusState === 'exiled' ? 'disabled' : ''} class="px-2.5 py-1.5 rounded bg-amber-600 hover:bg-amber-500 disabled:opacity-40 text-white text-xs font-bold">🔄 ปลด/หาคนแทน (Dismiss & Succession)</button>
              <button id="btnEditNpcArrest" type="button" ${npc.retired || npc.statusState === 'arrested' || npc.statusState === 'exiled' ? 'disabled' : ''} class="px-2.5 py-1.5 rounded bg-rose-700 hover:bg-rose-600 disabled:opacity-40 text-white text-xs font-bold">⛓️ จับกุม (Arrest)</button>
            </div>
            <button id="btnSaveNpcEdit" class="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow">
              💾 บันทึกข้อมูลตัวละคร ${npc.name} (Cascade Sync)
            </button>
          </div>
        </div>
      </div>
    `;

    bindDynamicDossierLinks(container);

    container.querySelectorAll('button[data-sel-npc]').forEach((b) => {
      b.addEventListener('click', () => {
        uiState.selectedEditNpcId = b.getAttribute('data-sel-npc');
        renderEditCenter();
      });
    });

    document.getElementById('btnSpawnCustomNPC')?.addEventListener('click', () => {
      const rng = new Engine.SeededRNG(Date.now());
      const created = Engine.generateContextualNPC(world, rng, {
        stateId: npc.stateId,
        positionId: 'SENIOR_OFFICIAL'
      });
      uiState.selectedEditNpcId = created.id;
      renderEditCenter();
      renderTopBar();
      showToast(`👤 สร้างตัวละครใหม่ตามภูมิภาค: ${created.name} (${created.stateId})`);
    });

    container.querySelectorAll('button[data-mind-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const presetId = btn.getAttribute('data-mind-preset');
        if (!presetId || !Engine.Mind) return;
        captureEditUndoSnapshot(`ปรับบุคลิก ${npc.name} เป็น ${presetId}`);
        Engine.Mind.applyPreset(world, npc, presetId, true);
        renderEditCenter();
        showToast(`🧠 ปรับแกนมนุษย์ของ ${npc.name} เป็นเทมเพลต ${Engine.MIND_PRESETS_V310?.[presetId]?.labelTh || presetId} และล็อกค่าเรียบร้อย`);
      });
    });

    document.getElementById('btnMindClearScar')?.addEventListener('click', () => {
      if (!Engine.Mind) return;
      captureEditUndoSnapshot(`ล้างรอยแผลทางศีลธรรมของ ${npc.name}`);
      Engine.Mind.clearIntegrityScar(world, npc);
      renderEditCenter();
      showToast(`🩹 ล้างรอยแผลทางศีลธรรมของ ${npc.name} เรียบร้อยแล้ว`);
    });

    document.getElementById('btnMindPlantMemory')?.addEventListener('click', () => {
      if (!Engine.Mind) return;
      const type = document.getElementById('selMindMemType')?.value || 'general';
      const valence = Engine.sanitizeEditNumber(document.getElementById('inpMindMemValence')?.value, -70, -100, 100, true);
      const importance = Engine.sanitizeEditNumber(document.getElementById('inpMindMemImp')?.value, 85, 10, 100, true);
      const text = (document.getElementById('inpMindMemText')?.value || '').trim().slice(0, 180) || `เหตุการณ์ความทรงจำ (${type})`;
      captureEditUndoSnapshot(`ฝังความทรงจำให้ ${npc.name}`);
      Engine.Mind.plantMemory(world, npc, { type, valence, importance, text });
      npc.cooldownUntilTick = 0;
      renderEditCenter();
      showToast(`🧠 ฝังความทรงจำใหม่ (${type}) ให้ ${npc.name} เรียบร้อยแล้ว`);
    });

    document.getElementById('btnMindInjectAffect')?.addEventListener('click', () => {
      if (!Engine.Mind) return;
      const delta = {
        mood: Engine.sanitizeEditNumber(document.getElementById('inpMindAffMood')?.value, 0, -100, 100, true),
        stress: Engine.sanitizeEditNumber(document.getElementById('inpMindAffStress')?.value, 0, -100, 100, true),
        hubris: Engine.sanitizeEditNumber(document.getElementById('inpMindAffHubris')?.value, 0, -100, 100, true),
        paranoia: Engine.sanitizeEditNumber(document.getElementById('inpMindAffParanoia')?.value, 0, -100, 100, true)
      };
      captureEditUndoSnapshot(`ปรับอารมณ์ของ ${npc.name}`);
      Engine.Mind.injectAffect(world, npc, delta);
      renderEditCenter();
      showToast(`🌡️ ปรับสภาวะอารมณ์ของ ${npc.name} ทันทีเรียบร้อยแล้ว`);
    });

    document.getElementById('btnSaveNpcEdit')?.addEventListener('click', () => {
      captureEditUndoSnapshot(`แก้ไขตัวละคร ${npc.name}`);
      const prevIntel = npc.intelligence;
      const prevAmb = npc.personality.ambition;
      npc.age = Engine.sanitizeEditNumber(document.getElementById('inpNpcAge').value, npc.age, 16, 110, true);
      const topIntel = Engine.sanitizeEditNumber(document.getElementById('inpNpcIntel').value, npc.intelligence, 0, 100, true);
      const topAmb = Engine.sanitizeEditNumber(document.getElementById('inpNpcAmbition').value, npc.personality.ambition, 0, 100, true);
      npc.intelligence = topIntel;
      npc.personality.ambition = topAmb;
      npc.ambition = topAmb;
      npc.meritScore = Engine.sanitizeEditNumber(document.getElementById('inpNpcMerit').value, npc.meritScore, 0, 100, true);
      npc.knowledge.military = Engine.sanitizeEditNumber(document.getElementById('inpKnowMil').value, npc.knowledge.military, 0, 100, true);
      npc.knowledge.logistics = Engine.sanitizeEditNumber(document.getElementById('inpKnowLog').value, npc.knowledge.logistics, 0, 100, true);
      npc.knowledge.administration = Engine.sanitizeEditNumber(document.getElementById('inpKnowAdm').value, npc.knowledge.administration, 0, 100, true);
      npc.knowledge.politics = Engine.sanitizeEditNumber(document.getElementById('inpKnowPol').value, npc.knowledge.politics, 0, 100, true);
      npc.knowledge.economics = Engine.sanitizeEditNumber(document.getElementById('inpKnowEco').value, npc.knowledge.economics, 0, 100, true);
      const newPos = document.getElementById('selEditNpcPos')?.value || npc.positionId;
      if (newPos !== npc.positionId) {
        Engine.assignNPCPositionSafe(world, npc, newPos, npc.assignedNodeId);
      }
      const facVal = (document.getElementById('inpEditNpcFaction')?.value || npc.faction || '').trim().slice(0, 80) || npc.faction;
      const ideoVal = (document.getElementById('inpEditNpcIdeology')?.value || npc.politicalIdeology || '').trim().slice(0, 80) || npc.politicalIdeology;

      // Collect Human Core v3.1 fields
      const mindTraits = {};
      if (npc.mind) {
        Object.keys(MIND_TRAIT_LABELS_TH_UI).forEach((tk) => {
          const el = document.getElementById(`inpMindTrait_${tk}`);
          if (el) {
            mindTraits[tk] = Engine.sanitizeEditNumber(el.value, npc.mind.traits?.[tk] ?? 55, 0, 100, true);
          }
        });
        if (topIntel !== prevIntel) mindTraits.intelligence = topIntel;
        else if (mindTraits.intelligence !== undefined) npc.intelligence = mindTraits.intelligence;
        if (topAmb !== prevAmb) mindTraits.ambition = topAmb;
        else if (mindTraits.ambition !== undefined) {
          npc.personality.ambition = mindTraits.ambition;
          npc.ambition = mindTraits.ambition;
        }
      }
      const mindValues = {};
      if (npc.mind) {
        Object.keys(MIND_VALUE_LABELS_TH_UI).forEach((vk) => {
          const el = document.getElementById(`inpMindVal_${vk}`);
          if (el) mindValues[vk] = Engine.sanitizeEditNumber(el.value, npc.mind.values?.[vk] ?? 12, 1, 100, true);
        });
      }
      const mindRedLines = Array.from(container.querySelectorAll('input[name="chkMindRedLine"]:checked')).map((el) => el.value).slice(0, 3);
      const mindQuirks = Array.from(container.querySelectorAll('input[name="chkMindQuirk"]:checked')).map((el) => el.value).slice(0, 2);
      const mindIdeology6 = {};
      if (npc.mind) {
        Object.keys(MIND_IDEO6_LABELS_TH_UI).forEach((ik) => {
          const el = document.getElementById(`inpMindIdeo6_${ik}`);
          if (el) mindIdeology6[ik] = Engine.sanitizeEditNumber(el.value, npc.mind.ideology6?.[ik] ?? 0, -100, 100, true);
        });
      }

      Engine.applyPlayerEditCascade(world, 'npc', npc.id, {
        faction: facVal,
        politicalIdeology: ideoVal,
        ideology: ideoVal,
        realInfluence: Engine.sanitizeEditNumber(document.getElementById('inpEditNpcRealPower')?.value, npc.realInfluence ?? 65, 0, 100, true),
        politicalPower: Engine.sanitizeEditNumber(document.getElementById('inpEditNpcPolPow')?.value, npc.politicalPower ?? 60, 0, 100, true),
        militaryInfluence: Engine.sanitizeEditNumber(document.getElementById('inpEditNpcMilInf')?.value, npc.militaryInfluence ?? 60, 0, 100, true),
        loyalty: Engine.sanitizeEditNumber(document.getElementById('inpEditNpcLoyalty')?.value, npc.loyalty ?? 75, 0, 100, true),
        reputation: Engine.sanitizeEditNumber(document.getElementById('inpEditNpcRep')?.value, npc.reputation ?? 70, 0, 100, true),
        mindTraits: Object.keys(mindTraits).length > 0 ? mindTraits : undefined,
        mindValues: Object.keys(mindValues).length > 0 ? mindValues : undefined,
        mindRedLines: npc.mind ? mindRedLines : undefined,
        mindQuirks: npc.mind ? mindQuirks : undefined,
        mindIdeology6: Object.keys(mindIdeology6).length > 0 ? mindIdeology6 : undefined
      });
      renderEditCenter();
      showToast(`✅ บันทึกข้อมูลและแกนมนุษย์ของ ${npc.name} พร้อมล็อกค่า (Player Lock + Cascade) เรียบร้อยแล้ว`);
    });
    document.getElementById('btnEditNpcDismiss')?.addEventListener('click', () => {
      const res = Engine.handleNPCSuccession(world, npc, 'dismissed', 'ถูกปลดผ่าน Edit Hub');
      renderEditCenter();
      if (!res || !res.ok) {
        showToast(`⚠️ ${res?.reason || 'ไม่สามารถปลดบุคคลนี้ได้'}`);
        return;
      }
      showToast(`🔄 ปลด ${npc.name} และแต่งตั้ง ${res.successor ? res.successor.name : 'ผู้สืบทอด'} แทนที่เรียบร้อย!`);
    });
    document.getElementById('btnEditNpcArrest')?.addEventListener('click', () => {
      const res = Engine.handleNPCSuccession(world, npc, 'arrested', 'ถูกควบคุมตัวผ่าน Edit Hub');
      renderEditCenter();
      if (!res || !res.ok) {
        showToast(`⚠️ ${res?.reason || 'ไม่สามารถจับกุมบุคคลนี้ได้'}`);
        return;
      }
      showToast(`⛓️ จับกุม ${npc.name} และแต่งตั้ง ${res.successor ? res.successor.name : 'ผู้สืบทอด'} แทนที่เรียบร้อย!`);
    });
  }

  function renderEditStatesAndPolicies(container, q) {
    const states = Object.values(world.states);
    const st = world.states[uiState.selectedEditStateId] || states[0];

    container.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div class="bg-slate-900/90 border border-slate-800 rounded-xl p-3 space-y-1.5">
          <div class="text-xs font-bold text-slate-400 mb-2">เลือกรัฐ (${states.length} ประเทศ)</div>
          ${states
            .map(
              (s) => `
              <button data-sel-st="${s.id}" class="w-full text-left px-3 py-2 rounded-lg text-xs flex justify-between items-center ${
                s.id === st.id
                  ? 'bg-sky-600/30 border border-sky-500 text-white font-bold'
                  : 'bg-slate-800/60 hover:bg-slate-800 text-slate-300'
              }">
                <span>${s.flag || ''} ${s.name}</span>
                <span class="text-emerald-400">$${s.treasuryB}B</span>
              </button>`
            )
            .join('')}
        </div>

        <div class="lg:col-span-2 bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-4">
          <div class="flex justify-between items-center border-b border-slate-800 pb-2">
            <h3 class="text-base font-bold text-white">🏛️ แก้ไขรัฐและนโยบายแห่งชาติ: ${st.flag || ''} ${st.name}</h3>
            <button data-open-state="${st.id}" class="px-3 py-1 rounded bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold">
              👑 เปิดหน้าต่างข้อมูลรัฐนี้
            </button>
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div>
              <label class="text-xs text-slate-400 block mb-1">GDP ($ Billion)</label>
              <input id="inpStGdp" type="number" value="${st.gdpB}" class="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1.5 text-xs text-white" />
            </div>
            <div>
              <label class="text-xs text-slate-400 block mb-1">งบคงคลัง ($ Billion)</label>
              <input id="inpStTreasury" type="number" value="${st.treasuryB}" class="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1.5 text-xs text-emerald-300 font-bold" />
            </div>
            <div>
              <label class="text-xs text-slate-400 block mb-1">เสถียรภาพ (Stability %)</label>
              <input id="inpStStab" type="number" value="${st.stability}" class="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1.5 text-xs text-white" />
            </div>
            <div>
              <label class="text-xs text-slate-400 block mb-1">คะแนนนิยม (Approval %)</label>
              <input id="inpStApp" type="number" value="${st.approval}" class="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1.5 text-xs text-white" />
            </div>
          </div>

          <div>
            <label class="text-xs font-bold text-amber-300 block mb-1">ยุทธศาสตร์และนโยบายหลักของรัฐ (Policy — AI สามารถปรับเปลี่ยนต่อได้ในอนาคตตามกฎข้อ 40)</label>
            <select id="selStPolicy" class="w-full bg-slate-950 border border-slate-700 rounded px-3 py-2 text-xs text-white font-semibold">
              ${Engine.POLICIES.map(
                (p) => `<option value="${p}" ${st.policy === p ? 'selected' : ''}>${p}</option>`
              ).join('')}
            </select>
          </div>

          <div class="border-t border-slate-800 pt-3 space-y-2.5 text-xs">
            <div class="font-bold text-purple-300">⚖️ Political Simulation 2.0 — แก้ไขระบอบ เสถียรภาพรัฐบาลผสม ความภักดีกองทัพ และพลัง Factions</div>
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <div>
                <label class="text-[11px] text-slate-400 block">เสถียรภาพพรรคร่วม (Coalition %)</label>
                <input id="inpStCoalition" type="number" value="${st.coalitionStability ?? 75}" class="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1 text-sky-300" />
              </div>
              <div>
                <label class="text-[11px] text-slate-400 block">ความภักดีกองทัพ (Mil Loyalty %)</label>
                <input id="inpStMilLoy" type="number" value="${st.militaryLoyalty ?? 80}" class="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1 text-amber-300" />
              </div>
              <div>
                <label class="text-[11px] text-slate-400 block">ความชอบธรรม (Legitimacy %)</label>
                <input id="inpStLegit" type="number" value="${st.legitimacy ?? 75}" class="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1 text-emerald-300" />
              </div>
              <div>
                <label class="text-[11px] text-slate-400 block">หลักนิยมทหาร (Doctrine)</label>
                <input id="inpStDoctrine" type="text" value="${escapeAttr(st.doctrineType || 'Combined Arms')}" class="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1 text-rose-300" />
              </div>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
              ${(st.factions || []).map((f, fIdx) => `<div class="bg-slate-950 p-2 rounded border border-slate-800 flex justify-between items-center">
                <span class="truncate pr-2"><b>${escapeHtml(f.name)}</b> (${escapeHtml(f.type)})</span>
                <input data-edit-fac-idx="${fIdx}" type="number" value="${f.power ?? f.influence ?? 25}" class="w-16 bg-slate-900 border border-slate-700 rounded px-1.5 py-0.5 text-amber-300 text-right font-bold" />
              </div>`).join('')}
            </div>
                      </div>

          <div class="flex justify-end">
            <button id="btnSaveStateEdit" class="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow">
              💾 บันทึกสถานะ การเมือง และนโยบายของ ${st.shortName}
            </button>
          </div>
        </div>
      </div>
    `;

    bindDynamicDossierLinks(container);

    container.querySelectorAll('button[data-sel-st]').forEach((b) => {
      b.addEventListener('click', () => {
        uiState.selectedEditStateId = b.getAttribute('data-sel-st');
        renderEditCenter();
      });
    });

    document.getElementById('btnSaveStateEdit')?.addEventListener('click', () => {
      st.gdpB = Engine.sanitizeEditNumber(document.getElementById('inpStGdp').value, st.gdpB, 1, 1e6);
      st.treasuryB = Engine.sanitizeEditNumber(document.getElementById('inpStTreasury').value, st.treasuryB, 0, 5e5);
      st.stability = Engine.sanitizeEditNumber(document.getElementById('inpStStab').value, st.stability, 0, 100);
      st.approval = Engine.sanitizeEditNumber(document.getElementById('inpStApp').value, st.approval, 0, 100);
      st.policy = document.getElementById('selStPolicy').value;
      container.querySelectorAll('[data-edit-fac-idx]').forEach((inp) => {
        const idx = Number(inp.getAttribute('data-edit-fac-idx'));
        if (st.factions && st.factions[idx]) {
          st.factions[idx].power = Engine.sanitizeEditNumber(inp.value, st.factions[idx].power ?? 25, 0, 100);
          st.factions[idx].influence = st.factions[idx].power;
        }
      });
      Engine.applyPlayerEditCascade(world, 'politics', st.id, {
        coalitionStability: Engine.sanitizeEditNumber(document.getElementById('inpStCoalition')?.value, st.coalitionStability ?? 75, 0, 100),
        militaryLoyalty: Engine.sanitizeEditNumber(document.getElementById('inpStMilLoy')?.value, st.militaryLoyalty ?? 80, 0, 100),
        legitimacy: Engine.sanitizeEditNumber(document.getElementById('inpStLegit')?.value, st.legitimacy ?? 75, 0, 100),
        doctrineType: (document.getElementById('inpStDoctrine')?.value || st.doctrineType || '').trim().slice(0, 80) || st.doctrineType
      });
      renderEditCenter();
      showToast(`✅ บันทึกนโยบาย การเมือง 2.0 และ Factions ของ ${st.name} เรียบร้อยแล้ว`);
    });
  }

  function renderEditWarsAndAlliances(container, q) {
    const stateList = Object.values(world.states);

    container.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div class="bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-4">
          <h3 class="text-sm font-bold text-rose-400 border-b border-slate-800 pb-2">⚔️ กำหนดสถานะสงครามและการทูตระหว่างรัฐ (War / Peace / Truce / Hostile / Alliance)</h3>
          <div class="grid grid-cols-3 gap-2">
            <div>
              <label class="text-xs text-slate-400 block mb-1">รัฐ A</label>
              <select id="selDipA" class="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1.5 text-xs text-white">
                ${stateList.map((s) => `<option value="${s.id}" ${s.id === uiState.selectedWarStateA ? 'selected' : ''}>${s.shortName} - ${s.name}</option>`).join('')}
              </select>
            </div>
            <div>
              <label class="text-xs text-slate-400 block mb-1">สถานะ</label>
              <select id="selDipStatus" class="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1.5 text-xs text-amber-300 font-bold">
                ${['War', 'Peace', 'Truce', 'Hostile', 'Alliance']
                  .map((st) => `<option value="${st}" ${st === uiState.selectedWarStatus ? 'selected' : ''}>${st}</option>`)
                  .join('')}
              </select>
            </div>
            <div>
              <label class="text-xs text-slate-400 block mb-1">รัฐ B</label>
              <select id="selDipB" class="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1.5 text-xs text-white">
                ${stateList.map((s) => `<option value="${s.id}" ${s.id === uiState.selectedWarStateB ? 'selected' : ''}>${s.shortName} - ${s.name}</option>`).join('')}
              </select>
            </div>
          </div>
          <button id="btnApplyDipStatus" class="w-full py-2 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold shadow">
            ⚡ บังคับใช้สถานะความสัมพันธ์ / สงครามทันที
          </button>

          <div class="pt-2">
            <div class="text-xs font-bold text-slate-300 mb-1.5">สงครามที่กำลังดำเนินอยู่ (${world.wars.length}):</div>
            <div class="space-y-1.5">
              ${
                world.wars.length === 0
                  ? '<div class="text-xs text-slate-500">ขณะนี้โลกอยู่ในภาวะไร้สงครามใหญ่</div>'
                  : world.wars
                      .map(
                        (w) => `
                        <div class="flex justify-between items-center bg-rose-950/40 border border-rose-500/30 px-3 py-1.5 rounded text-xs">
                          <span class="text-rose-200 font-semibold">🔥 ${w.name} (${w.attackerId} vs ${w.defenderId})</span>
                          <button data-end-war="${w.attackerId}|${w.defenderId}" class="px-2 py-0.5 rounded bg-emerald-600 text-white text-[10px]">ยุติสงคราม (Peace)</button>
                        </div>`
                      )
                      .join('')
              }
            </div>
          </div>
        </div>

        <div class="bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-3">
          <div class="flex justify-between items-center border-b border-slate-800 pb-2">
            <h3 class="text-sm font-bold text-sky-400">🤝 พันธมิตรหลายรัฐ (Multi-Member Alliances)</h3>
            <button id="btnNewAlliance" class="px-2.5 py-1 rounded bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold">+ สร้างพันธมิตรใหม่</button>
          </div>
          <div class="space-y-3 max-h-[420px] overflow-y-auto">
            ${world.alliances
              .map(
                (al, idx) => `
                <div class="bg-slate-950/90 border border-slate-800 p-3 rounded-lg space-y-2">
                  <div class="flex justify-between items-center">
                    <span class="text-xs font-bold text-white">${al.name}</span>
                    <span class="px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 text-[10px] font-bold">${al.type}</span>
                  </div>
                  <div class="flex flex-wrap gap-1.5">
                    ${stateList
                      .map((st) => {
                        const isMem = al.members.includes(st.id);
                        return `<button data-toggle-alliance="${idx}|${st.id}" class="px-2 py-1 rounded text-[11px] font-semibold transition ${
                          isMem
                            ? 'bg-emerald-600 text-white'
                            : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                        }">${isMem ? '✓ ' : '+ '}${st.shortName}</button>`;
                      })
                      .join('')}
                  </div>
                </div>`
              )
              .join('')}
          </div>
        </div>
      </div>
    `;

    document.getElementById('btnApplyDipStatus')?.addEventListener('click', () => {
      const a = document.getElementById('selDipA').value;
      const b = document.getElementById('selDipB').value;
      const st = document.getElementById('selDipStatus').value;
      uiState.selectedWarStateA = a;
      uiState.selectedWarStateB = b;
      uiState.selectedWarStatus = st;
      if (a === b) {
        showToast('⚠️ กรุณาเลือก 2 รัฐที่แตกต่างกัน');
        return;
      }
      const dipRes = Engine.setDiplomaticStatus(world, a, b, st);
      if (dipRes && dipRes.blocked) {
        showToast(`⚠️ ไม่สามารถตั้งค่า [${st}] ระหว่าง ${a} – ${b} ได้ (${dipRes.reason === 'war_cap_reached' ? 'ถึงเพดานสงครามโลกแล้ว' : 'ติดสนธิสัญญาสงบศึก/ข้อจำกัด'})`);
        return;
      }
      renderEditCenter();
      renderTopBar();
      showToast(`⚔️ ตั้งค่าความสัมพันธ์ ${a} – ${b} เป็น [${st}] เรียบร้อยแล้ว`);
    });

    container.querySelectorAll('button[data-end-war]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [a, b] = btn.getAttribute('data-end-war').split('|');
        Engine.setDiplomaticStatus(world, a, b, 'Peace');
        renderEditCenter();
        renderTopBar();
        showToast(`🕊️ ยุติสงครามระหว่าง ${a} และ ${b} แล้ว`);
      });
    });

    container.querySelectorAll('button[data-toggle-alliance]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [idxStr, stId] = btn.getAttribute('data-toggle-alliance').split('|');
        const al = world.alliances[Number(idxStr)];
        if (!al) return;
        if (al.members.includes(stId)) {
          al.members = al.members.filter((m) => m !== stId);
        } else {
          const atWarWithMember = al.members.some((m) => {
            const relWar = world.states[stId]?.relations?.[m]?.status === 'War';
            const activeWar = (world.wars || []).some((w) => w.status === 'War' && ((w.attackerId === stId && w.defenderId === m) || (w.attackerId === m && w.defenderId === stId)));
            return relWar || activeWar;
          });
          if (atWarWithMember) {
            showToast(`⚠️ ไม่สามารถเพิ่ม ${stId} เข้าพันธมิตรได้ เนื่องจากกำลังทำสงครามกับสมาชิกในกลุ่มอยู่`);
            return;
          }
          al.members.push(stId);
        }
        al.playerEdited = true;
        renderEditCenter();
      });
    });

    document.getElementById('btnNewAlliance')?.addEventListener('click', () => {
      const validIds = Object.keys(world.states || {}).filter((id) => world.states[id] && !world.states[id].isExiled);
      const defaultMembers = Object.keys(world.states).sort().filter((id) => world.states[id] && !world.states[id].isExiled).slice(0, 2);
      const members = defaultMembers.length >= 2 ? defaultMembers : validIds.slice(0, 2);
      world.alliances.push({
        id: 'ALLIANCE_CUSTOM_' + (++world.nextId),
        name: `Coalition Pact #${world.alliances.length + 1}`,
        type: 'Collective Defense',
        category: 'MILITARY_DEFENSE',
        playerEdited: true,
        members,
        foundedYear: world.year,
        cohesion: 85
      });
      renderEditCenter();
      showToast('🤝 สร้างกลุ่มพันธมิตรใหม่แล้ว สามารถคลิกเพิ่ม/ลบสมาชิกรัฐได้ทันที');
    });
  }


  function renderEditIntelligenceAndCovert(container, q) {
    // PR-304: pre-hydrated by Engine.hydrateAllWorldSubsystems (zero UI read-path mutation)
    const stateList = Object.values(world.states);
    const spId = uiState.selectedIntelSponsor || 'US';
    const tgId = uiState.selectedIntelTarget || 'CN';
    const spyNet = Engine.getOrInitSpyNetwork(world, spId, tgId);
    const intelAssess = Engine.getNonOmniscientAssessment(world, spId, tgId);

    container.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
        <div class="bg-slate-900/90 border border-purple-500/40 rounded-xl p-4 space-y-3">
          <h3 class="text-sm font-bold text-purple-300 border-b border-slate-800 pb-2">🕵️ ปฏิบัติการข่าวกรองและสายลับข้ามชาติ (Intelligence & Covert Action 2.0)</h3>
          <div class="grid grid-cols-2 gap-2.5">
            <div>
              <label class="text-slate-400 block mb-1">รัฐผู้ปฏิบัติการ (Sponsor)</label>
              <select id="selIntelSponsor" class="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1.5 text-white font-bold">
                ${stateList.map((s) => `<option value="${s.id}" ${s.id === spId ? 'selected' : ''}>${s.flag || ''} ${s.shortName} - ${s.name}</option>`).join('')}
              </select>
            </div>
            <div>
              <label class="text-slate-400 block mb-1">รัฐเป้าหมาย (Target)</label>
              <select id="selIntelTarget" class="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1.5 text-white font-bold">
                ${stateList.map((s) => `<option value="${s.id}" ${s.id === tgId ? 'selected' : ''}>${s.flag || ''} ${s.shortName} - ${s.name}</option>`).join('')}
              </select>
            </div>
          </div>

          ${spyNet ? `
          <div class="bg-slate-950 p-3 rounded-lg border border-slate-800 space-y-2">
            <div class="font-bold text-sky-300">🕸️ แก้ไขเครือข่ายสายลับ (${spId} ➔ ${tgId}) & การต่อต้านข่าวกรอง</div>
            <div class="grid grid-cols-3 gap-2">
              <div>
                <label class="text-[10px] text-slate-400 block">ความแข็งแกร่งสายลับ (%)</label>
                <input id="inpSpyStrength" type="number" value="${spyNet.networkStrength}" class="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-purple-300 font-bold" />
              </div>
              <div>
                <label class="text-[10px] text-slate-400 block">จำนวนผู้ให้ข่าว (Informants)</label>
                <input id="inpSpyInformants" type="number" value="${spyNet.informantsCount}" class="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-emerald-300" />
              </div>
              <div>
                <label class="text-[10px] text-slate-400 block">Counter-Intel ของ ${tgId} (%)</label>
                <input id="inpTargetCI" type="number" value="${world.states[tgId]?.counterIntelLevel || 65}" class="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-amber-300" />
              </div>
            </div>
            <button id="btnSaveSpyNet" type="button" class="w-full py-1.5 rounded bg-emerald-600 hover:bg-emerald-500 text-white font-bold">💾 บันทึกค่าเครือข่ายสายลับ & Counter-Intel</button>
          </div>` : `
          <div class="bg-amber-950/40 p-3 rounded-lg border border-amber-500/40 text-amber-200 text-xs">
            ⚠️ กรุณาเลือกรัฐผู้ปฏิบัติการและรัฐเป้าหมายที่แตกต่างกัน (ไม่สามารถสร้างเครือข่ายสายลับต่อต้านตนเองได้)
          </div>`}

          </div>

        <div class="bg-slate-900/90 border border-sky-500/40 rounded-xl p-4 space-y-3">
          <h3 class="text-sm font-bold text-sky-300 border-b border-slate-800 pb-2">📡 แฟ้มประเมินข่าวกรอง Non-Omniscient (Fog of War: ${spId} ประเมิน ${tgId})</h3>
          ${intelAssess ? `
            <div class="bg-slate-950 p-3 rounded-lg border border-slate-800 space-y-1.5">
              <div class="flex justify-between">
                <span>คุณภาพข่าวกรอง (Intel Quality): <b class="text-emerald-400">${intelAssess.intelQuality}%</b></span>
                <span>ความคลาดเคลื่อน (Fog Uncertainty): <b class="text-amber-300">±${intelAssess.uncertaintyPct}%</b></span>
              </div>
              <div>✅ <b>Known State (ยืนยันแล้ว):</b> ทราบหน่วยรบ ${intelAssess.knownState.confirmedUnits.length} หน่วย • ฐานทัพ ${intelAssess.knownState.confirmedBases.length} แห่ง • พันธมิตร: ${intelAssess.knownState.knownAllies.join(', ') || 'ไม่มี'}</div>
              <div>📊 <b>Estimated State (ค่าประมาณการ):</b> กำลังรบรวม ~<b>${intelAssess.estimatedState.estimatedTotalPower.toLocaleString()}</b> (บก ${intelAssess.estimatedState.estimatedLandPower} | อากาศ ${intelAssess.estimatedState.estimatedAirPower} | เรือ ${intelAssess.estimatedState.estimatedNavalPower}) • ความพร้อมรบ ~${intelAssess.estimatedState.estimatedReadiness}%</div>
              <div>❓ <b>Suspected / Unknown (Fog of War):</b> คาดว่ามีกองหนุน ${intelAssess.suspectedState.suspectedReserveUnits} หน่วย • ยังไม่ทราบในหมอกสงคราม ${intelAssess.suspectedState.unknownUnitsFog} หน่วย</div>
            </div>
          ` : ''}

          <div class="font-bold text-purple-300 pt-1">📜 ปฏิบัติการข่าวกรองล่าสุดในโลก (${(world.intelligenceOps || []).length} รายการ):</div>
          <div class="space-y-1.5 max-h-64 overflow-y-auto">
            ${(world.intelligenceOps || []).map((op) => `<div class="bg-slate-950 p-2 rounded border ${op.detected ? 'border-rose-500/50' : 'border-slate-800'} flex justify-between items-center">
              <div>
                ${entLink(`intelop:${op.id}`, `🕵️ ${op.label} (${op.sponsorStateId}➔${op.targetStateId})`)}
                <div class="text-[10px] text-slate-400">${op.consequence}</div>
              </div>
              <span class="px-1.5 py-0.5 rounded text-[10px] font-bold ${op.detected ? 'bg-rose-500/20 text-rose-300' : 'bg-emerald-500/20 text-emerald-300'}">${op.detected ? 'Exposed' : 'Active'}</span>
            </div>`).join('')}
          </div>
        </div>
      </div>
    `;

    bindDynamicDossierLinks(container);
    document.getElementById('selIntelSponsor')?.addEventListener('change', (e) => {
      uiState.selectedIntelSponsor = e.target.value;
      renderEditCenter();
    });
    document.getElementById('selIntelTarget')?.addEventListener('change', (e) => {
      uiState.selectedIntelTarget = e.target.value;
      renderEditCenter();
    });
    document.getElementById('btnSaveSpyNet')?.addEventListener('click', () => {
      if (!spyNet) {
        showToast('⚠️ กรุณาเลือกรัฐผู้ปฏิบัติการและรัฐเป้าหมายที่แตกต่างกัน');
        return;
      }
      spyNet.networkStrength = Engine.sanitizeEditNumber(document.getElementById('inpSpyStrength').value, spyNet.networkStrength, 0, 100);
      spyNet.informantsCount = Engine.sanitizeEditNumber(document.getElementById('inpSpyInformants').value, spyNet.informantsCount, 0, 500, true);
      if (world.states[tgId]) {
        world.states[tgId].counterIntelLevel = Engine.sanitizeEditNumber(document.getElementById('inpTargetCI').value, world.states[tgId].counterIntelLevel ?? 65, 0, 100);
      }
      renderEditCenter();
      showToast(`✅ บันทึกค่าเครือข่ายสายลับ (${spId}➔${tgId}) เรียบร้อยแล้ว`);
    });
      }

  function renderEditCompaniesAndPop(container) {
    container.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div class="bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-3">
          <h3 class="text-sm font-bold text-amber-300 border-b border-slate-800 pb-2">🏭 บริษัทและอุตสาหกรรมป้องกันประเทศ (Defense & Logistics Corporations)</h3>
          <div class="space-y-2">
            ${world.companies
              .map(
                (co, i) => `
                <div class="bg-slate-950 p-3 rounded-lg border border-slate-800 flex justify-between items-center">
                  <div>
                    <div class="text-xs font-bold text-white">[${co.stateId}] ${co.name}</div>
                    <div class="text-[11px] text-slate-400">สายการผลิตหลัก: ${co.specialty} • ทุนจดทะเบียน: $${co.capitalB}B</div>
                  </div>
                  <button data-boost-comp="${i}" class="px-2.5 py-1 rounded bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold">
                    + เร่งผลิตยุทโธปกรณ์
                  </button>
                </div>`
              )
              .join('')}
          </div>
        </div>

        <div class="bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-3">
          <h3 class="text-sm font-bold text-sky-300 border-b border-slate-800 pb-2">👥 การรับสมัครบุคลากรและวงจรเจเนอเรชัน (Recruitment & Generational Lifecycle)</h3>
          <p class="text-xs text-slate-300 leading-relaxed">
            ระบบจะทำการรับสมัครใหญ่ประจำปี (Annual Grand Recruitment) ทุกวันต้นปี พร้อมเลื่อนขั้น เกษียณอายุ และสร้างคนรุ่นใหม่เข้าแทนที่โดยไม่ทำให้ประชากร NPC ล้นโลก
          </p>
          <div class="grid grid-cols-2 gap-2 text-xs bg-slate-950 p-3 rounded-lg border border-slate-800">
            <div>รับสมัครเข้าใหม่สะสม: <b class="text-emerald-400">${world.metrics.recruitments}</b></div>
            <div>เลื่อนตำแหน่งสะสม: <b class="text-sky-400">${world.metrics.promotions}</b></div>
            <div>เกษียณอายุสะสม: <b class="text-amber-400">${world.metrics.retirements}</b></div>
            <div>เสียชีวิตตามวัยสะสม: <b class="text-rose-400">${world.metrics.deaths}</b></div>
          </div>

        </div>
      </div>
    `;

    container.querySelectorAll('button[data-boost-comp]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const co = world.companies[Number(btn.getAttribute('data-boost-comp'))];
        if (!co) return;
        co.capitalB += 15;
        const camp = Object.values(world.camps).find((c) => c.stateId === co.stateId);
        if (camp) {
          camp.supplies.fuel += 1200;
          camp.supplies.ammo += 1200;
          if (Engine.EQUIPMENT_CATALOG.tanks[co.specialty]) {
            camp.equipment.tanks[co.specialty] = (camp.equipment.tanks[co.specialty] || 0) + 15;
          } else if (Engine.EQUIPMENT_CATALOG.aircraft[co.specialty]) {
            camp.equipment.aircraft[co.specialty] = (camp.equipment.aircraft[co.specialty] || 0) + 8;
          } else if (Engine.EQUIPMENT_CATALOG.apcs[co.specialty]) {
            camp.equipment.apcs[co.specialty] = (camp.equipment.apcs[co.specialty] || 0) + 15;
          }
          world.states[co.stateId].logisticsDirty = true;
        }
        renderEditCenter();
        showToast(`🏭 บริษัท ${co.name} ส่งมอบยุทโธปกรณ์รุ่น ${co.specialty} และเสบียงเข้าสู่ฐานทัพแล้ว!`);
      });
    });


  }

  // =========================================================================
  // LOGISTICS & CARRIER STRIKE GROUP COMMAND VIEW
  // =========================================================================
  function renderLogisticsView() {
    const box = document.getElementById('logisticsDashboardBody');
    if (!box) return;

    const convoysHtml =
      world.convoys.length === 0
        ? `<div class="text-xs text-slate-400 p-3">ไม่มีขบวนรถหรือเรือที่กำลังเดินทางในขณะนี้ (ระบบสมดุลแล้ว หรือกดปุ่มทดสอบอัดทรัพยากรไว้เมืองเดียวด้านบน)</div>`
        : world.convoys
            .map(
              (c) => `
              <div class="bg-slate-950 border border-amber-500/40 rounded-lg p-3 flex justify-between items-center text-xs">
                <div>
                  <span class="font-bold text-amber-300">${c.type === 'naval_oiler' ? '⛴️ Naval Oiler' : '🚚 Land Convoy'} [${c.stateId}]</span>
                  <span class="text-white ml-2">${c.fromName} ➔ ${c.toName}</span>
                  <div class="text-[11px] text-slate-400 mt-0.5">${c.reason}</div>
                </div>
                <span class="px-2.5 py-1 rounded bg-amber-500/20 text-amber-300 font-bold">${Math.round(c.progress * 100)}%</span>
              </div>`
            )
            .join('');

    const logsHtml = world.logisticsLog
      .slice(0, 25)
      .map(
        (l) => `
        <div class="text-xs py-1.5 border-b border-slate-800">
          <span class="text-amber-400 font-mono">[${l.date}]</span>
          <span class="text-slate-200 ml-1.5">${l.text}</span>
        </div>`
      )
      .join('');

    box.innerHTML = `
      <div class="space-y-4">
        <div class="bg-indigo-950/50 border border-indigo-500/40 p-4 rounded-xl flex flex-wrap justify-between items-center gap-3">
          <div>
            <h3 class="text-sm font-bold text-white">🚚 ศูนย์ควบคุมการส่งกำลังบำรุงและกระจายทรัพยากรอัตโนมัติ (Autonomous Logistics Hub)</h3>
            <p class="text-xs text-slate-300">เมื่อคุณ Edit ทรัพยากรหรืออาวุธไว้ที่เมืองเดียวหรือค่ายเดียว NPC เจ้ากรมส่งกำลังบำรุงจะคำนวณความต้องการของทุกค่าย ฐานทัพอากาศ และกองเรือบรรทุกเครื่องบิน แล้วปล่อยขบวนขนส่งทันที</p>
          </div>
                  </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div class="bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-2">
            <h4 class="text-xs font-bold text-amber-300 uppercase">ขบวนส่งกำลังบำรุงที่กำลังเดินทางบนแผนที่ (${world.convoys.length})</h4>
            <div class="space-y-2 max-h-[380px] overflow-y-auto">${convoysHtml}</div>
          </div>
          <div class="bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-2">
            <h4 class="text-xs font-bold text-sky-300 uppercase">บันทึกปฏิบัติการส่งกำลังบำรุงและโอนย้ายยุทโธปกรณ์ (${world.logisticsLog.length})</h4>
            <div class="space-y-1 max-h-[380px] overflow-y-auto">${logsHtml}</div>
          </div>
        </div>
      </div>
    `;

      }

  // =========================================================================
  // CHRONICLE VIEW & BENCHMARK VIEW
  // =========================================================================
  function toggleWatchlistItem(kind, id, note = '') {
    if (!world.watchlistItems) world.watchlistItems = [];
    const idx = world.watchlistItems.findIndex((w) => w.kind === kind && w.id === id);
    if (idx >= 0) {
      world.watchlistItems.splice(idx, 1);
      showToast(`📌 ยกเลิกการปักหมุดติดตาม [${id}] แล้ว`);
    } else {
      world.watchlistItems.unshift({ kind, id, note });
      showToast(`📌 ปักหมุดติดตาม [${id}] เข้าสู่หน้าต่างติดตาม (Watchlist) แล้ว!`);
    }
    if (uiState.mainTab === 'watchlist') renderWatchlistWindow();
  }

  // =========================================================================
  // TRACKING CENTER v2 — เหตุการณ์ที่ติดตามแยกเป็นแท็บย่อยสูงเต็มจอ (ไม่ถูกดันลงเมื่อมีรายงานใหม่)
  // =========================================================================
  uiState.watchSubTab = 'chronicle';
  uiState.watchEntityFilter = null;
  uiState.watchCat = 'ALL';
  uiState.watchSearch = '';
  uiState.watchLimit = 150;
  uiState.watchNewCount = 0;
  const WATCH_ICON = { state: '🏛️', city: '🏙️', person: '👤', army: '🪖', carrier: '⚓', camp: '🏕️', ship: '🚢', war: '⚔️', battle: '💥', company: '🏭', unit: '🛡️', navy: '⚓', airforce: '✈️' };
  function watchUriIcon(uri) { return WATCH_ICON[String(uri).split(':')[0]] || '📌'; }
  function watchCatCls(cat) {
    const c = String(cat || '').toUpperCase();
    if (/WAR_DISPATCH|BATTLE_AAR|WAR|BATTLE|MILITARY|CARRIER|THEATER|COUP|REBEL/i.test(c)) return 'bg-rose-500/25 text-rose-300 border border-rose-500/40';
    if (/LEGISLATION|EXECUTIVE_POLICY|RETALIATION|LEGISLATIVE_HANSARD|CABINET|PARLIAMENT|POLIT|STATE|REGIONAL/i.test(c)) return 'bg-purple-500/25 text-purple-300 border border-purple-500/40';
    if (/SUMMIT|TREATY|STATE_VISIT|DIPLO|ALLI|RESISTANCE|PROXY/i.test(c)) return 'bg-sky-500/25 text-sky-300 border border-sky-500/40';
    if (/TRADE_WAR|ECON|CENTRAL_BANK|FINANCIAL|DEBT|COMPANY|TRADE/i.test(c)) return 'bg-emerald-500/25 text-emerald-300 border border-emerald-500/40';
    if (/MIGRATION|REFUGEE/i.test(c)) return 'bg-teal-500/25 text-teal-300 border border-teal-500/40';
    if (/SHADOW_INTEL|INTEL/i.test(c)) return 'bg-fuchsia-500/25 text-fuchsia-300 border border-fuchsia-500/40';
    if (/METROPOLIS|CITY|DEVELOP/i.test(c)) return 'bg-teal-500/25 text-teal-300 border border-teal-500/40';
    if (/HISTORICAL_ANNALS|STORY_HIGHLIGHT|DIGEST|FOUNDATION/i.test(c)) return 'bg-amber-500/25 text-amber-300 border border-amber-500/40';
    if (/OCCUPATION|UNREST|DISASTER/i.test(c)) return 'bg-orange-500/25 text-orange-300 border border-orange-500/40';
    return 'bg-slate-800 text-amber-300 border border-slate-700';
  }

  function renderRichChronicleItemHtmlV220(ev) {
    if (!ev) return '';
    // PR-304: pre-hydrated by Engine.hydrateAllWorldSubsystems (zero UI read-path mutation)
    const isCombat = !!(ev.isCombatReport || ev.battleId || /BATTLE|WAR|CARRIER_OPS|THEATER_COMMAND|WAR_DISPATCH|BATTLE_AAR/.test(ev.category));
    const badgesHtml = (ev.quickBadges && ev.quickBadges.length > 0)
      ? `<div class="flex flex-wrap gap-1.5 pt-0.5">
          ${ev.quickBadges.map((b) => `<span class="px-2 py-0.5 rounded-md bg-slate-900/95 border border-slate-700/80 text-[10px] text-sky-300 font-semibold">${escapeHtml(b)}</span>`).join('')}
        </div>`
      : '';

    const actionsHtml = isCombat
      ? `<div class="flex flex-wrap items-center gap-1.5 pt-1">
          <button type="button" data-open-chron-report="${ev.id}" data-report-mode="combat" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-600/25 hover:bg-rose-600 text-rose-200 hover:text-white border border-rose-500/50 text-[11px] font-bold transition shadow-sm">
            ⚔️ กดดูรายละเอียดการรบเชิงลึก (สมรภูมิ • 4 ระยะการรบ • ยุทโธปกรณ์ • ความสูญเสีย) ❯
          </button>
          ${ev.battleId && world.battles && world.battles[ev.battleId] ? `
            <button type="button" data-entity-link="battle:${ev.battleId}" class="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-300 border border-slate-700 text-[10px] font-semibold transition">
              📍 เปิดหน้าสมรภูมิ
            </button>
          ` : ''}
          <button type="button" data-open-chron-report="${ev.id}" data-report-mode="all" class="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-sky-600/20 hover:bg-sky-600 text-sky-200 hover:text-white border border-sky-500/40 text-[10px] font-semibold transition">
            📖 อ่านบทวิเคราะห์พงศาวดาร/ข่าวกรอง ❯
          </button>
        </div>`
      : `<div class="flex flex-wrap items-center gap-1.5 pt-1">
          <button type="button" data-open-chron-report="${ev.id}" data-report-mode="all" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-sky-600/25 hover:bg-sky-600 text-sky-200 hover:text-white border border-sky-500/50 text-[11px] font-bold transition shadow-sm">
            📖 กดอ่านรายงานฉบับเต็มแบบละเอียดสุดๆ (3 มุมมอง • เบื้องหลัง • คำแถลง • ตัวเลขผลกระทบ) ❯
          </button>
        </div>`;

    return `
      <div class="py-3 px-2.5 border-b border-slate-800/90 hover:bg-slate-900/50 transition text-xs flex items-start gap-2.5 sm:gap-3.5">
        <!-- Left Column: Date on top, Category & Sub-Badge stacked underneath so Report Text has maximum width -->
        <div class="w-[82px] sm:w-[98px] shrink-0 flex flex-col items-start gap-1 pt-0.5 select-none">
          <span class="text-sky-400 font-mono text-[11px] font-bold leading-none tracking-tight">[${ev.date}]</span>
          <span class="px-1.5 py-0.5 rounded ${watchCatCls(ev.category)} text-[9px] sm:text-[10px] font-bold leading-tight break-all max-w-full">${ev.category}</span>
          ${ev.subBadge ? `<span class="px-1.5 py-0.5 rounded bg-slate-900 text-slate-300 border border-slate-700/80 text-[9px] leading-tight max-w-full truncate" title="${escapeAttr(ev.categoryLabelTh || '')}">${escapeHtml(ev.subBadge)}</span>` : ''}
        </div>

        <!-- Right Column: Wide Detailed Report Body + Metrics + Deep Reader Links -->
        <div class="flex-1 min-w-0 space-y-1.5">
          ${ev.headline ? `
            <div class="font-bold text-amber-200 hover:text-amber-300 text-xs sm:text-[13px] leading-snug cursor-pointer transition" data-open-chron-report="${escapeAttr(ev.id)}">
              ${escapeHtml(ev.headline)}
            </div>
          ` : ''}
          <div class="text-slate-100 text-xs leading-relaxed break-words">
            ${linkifySimulationText(ev.text)}
          </div>
          ${badgesHtml}
          ${actionsHtml}
        </div>
      </div>`;
  }
  function watchEventsForUri(uri) {
    const saved = world.trackedEntities;
    world.trackedEntities = [uri];
    try { return Engine.getTrackedChronicleEvents(world); } finally { world.trackedEntities = saved; }
  }
  function watchEvKey(ev) { return `${ev.date}|${ev.category}|${String(ev.text || '').slice(0, 70)}`; }
  function ensureWatchlistReportChecksV210() {
    if (!uiState.watchCheckedGroups || typeof uiState.watchCheckedGroups !== 'object') {
      uiState.watchCheckedGroups = {};
      (Engine.WATCHLIST_REPORT_GROUPS_V210 || []).forEach((g) => {
        uiState.watchCheckedGroups[g.id] = true;
      });
    }
    if (!world.watchlistReportTypes || typeof world.watchlistReportTypes !== 'object') {
      world.watchlistReportTypes = { ...uiState.watchCheckedGroups };
    }
  }
  function watchFilteredEvents() {
    ensureWatchlistReportChecksV210();
    let evs = uiState.watchEntityFilter && (world.trackedEntities || []).includes(uiState.watchEntityFilter) ? watchEventsForUri(uiState.watchEntityFilter) : Engine.getTrackedChronicleEvents(world);
    if (Engine.filterChronicleByReportTypesV210) {
      evs = Engine.filterChronicleByReportTypesV210(evs, uiState.watchCheckedGroups);
    }
    if (uiState.watchCat && uiState.watchCat !== 'ALL') evs = evs.filter((e) => e.category === uiState.watchCat);
    const q = (uiState.watchSearch || '').trim().toLowerCase();
    if (q) evs = evs.filter((e) => String(e.text || '').toLowerCase().includes(q) || String(e.date).includes(q));
    return evs;
  }
  function watchChronicleShellHtml(trackedUris) {
    ensureWatchlistReportChecksV210();
    const evsAll = Engine.getTrackedChronicleEvents(world);
    const cats = {};
    const groupCounts = {};
    (Engine.WATCHLIST_REPORT_GROUPS_V210 || []).forEach((g) => { groupCounts[g.id] = 0; });
    evsAll.forEach((e) => {
      cats[e.category] = (cats[e.category] || 0) + 1;
      const gId = Engine.classifyChronicleEventGroupV210 ? Engine.classifyChronicleEventGroupV210(e) : 'INTEL_WORLD';
      groupCounts[gId] = (groupCounts[gId] || 0) + 1;
    });
    const chip = (attr, val, label, on) => `<button type="button" ${attr}="${escapeAttr(val)}" class="px-2.5 py-1 rounded-full text-[11px] whitespace-nowrap border ${on ? 'bg-emerald-600 border-emerald-400 text-white font-bold' : 'bg-slate-950 border-slate-700 text-slate-300 hover:bg-slate-800'}">${escapeHtml(label)}</button>`;
    const reportGroups = Engine.WATCHLIST_REPORT_GROUPS_V210 || [];
    return `
      <div class="bg-slate-900/95 border border-emerald-500/40 rounded-xl p-2.5 space-y-2.5">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h3 class="text-sm font-bold text-emerald-300">📜 เหตุการณ์ของสิ่งที่ติดตาม <span id="watchChronCount" class="font-mono text-[11px] text-slate-400"></span></h3>
          <div class="flex flex-wrap items-center gap-1.5">
            <button type="button" id="btnWatchPresetCombatPolitics" class="px-2 py-1 rounded-lg bg-rose-600/30 hover:bg-rose-600 text-rose-200 hover:text-white border border-rose-500/40 text-[11px] font-bold">⚔️🏛️ ดูเฉพาะการรบ + การเมืองในประเทศ</button>
            <button type="button" id="btnWatchCheckAll" class="px-2 py-1 rounded-lg bg-emerald-600/30 hover:bg-emerald-600 text-emerald-200 hover:text-white border border-emerald-500/40 text-[11px] font-bold">☑️ เลือกดูทั้งหมด</button>
            <button type="button" id="btnWatchUncheckAll" class="px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-600 text-[11px] text-slate-200">⬜ ล้างทั้งหมด</button>
            <button type="button" data-watch-sub="tracked" class="px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-600 text-[11px] text-slate-100">⚙️ จัดการรายการ</button>
          </div>
        </div>

        <!-- V2.1 Multi-Select Checkboxes for Report Categories (User Request #1) -->
        <div class="bg-slate-950/90 border border-slate-800 rounded-xl p-2.5 space-y-1.5">
          <div class="text-[11px] font-bold text-amber-300 flex items-center justify-between">
            <span>☑️ เลือกติ๊กประเภทรายงานที่ต้องการติดตาม (เลือกได้หลายหมวดพร้อมกัน หรือติ๊กเอาข้อมูลประเภทอื่นออกได้ตามต้องการ)</span>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1.5">
            ${reportGroups.map((g) => {
              const checked = uiState.watchCheckedGroups[g.id] !== false;
              return `
                <label class="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg border cursor-pointer transition text-xs select-none ${
                  checked
                    ? 'bg-emerald-950/40 border-emerald-500/50 text-white font-semibold'
                    : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:bg-slate-900'
                }">
                  <div class="flex items-center gap-2 min-w-0">
                    <input type="checkbox" data-watch-group-check="${g.id}" ${checked ? 'checked' : ''} class="w-4 h-4 accent-emerald-500 rounded cursor-pointer" />
                    <span class="truncate">${g.label}</span>
                  </div>
                  <span class="px-1.5 py-0.5 rounded bg-slate-900 text-[10px] font-mono text-sky-300 shrink-0">${groupCounts[g.id] || 0}</span>
                </label>`;
            }).join('')}
          </div>
        </div>

        <div class="flex gap-1.5 overflow-x-auto pb-1" style="scrollbar-width:thin">
          ${chip('data-watch-ent', '', 'ทั้งหมด', !uiState.watchEntityFilter)}
          ${trackedUris.map((uri) => { const r = Engine.resolveEntity(world, uri); return chip('data-watch-ent', uri, `${watchUriIcon(uri)} ${r ? r.title : uri}`, uiState.watchEntityFilter === uri); }).join('')}
        </div>
        <!-- V2.2 On-Demand Special Multi-Format Report Generator for Tracked Items -->
        <div class="bg-slate-950/90 border border-sky-500/30 rounded-xl p-2.5 space-y-1.5">
          <div class="flex flex-wrap items-center justify-between gap-1.5">
            <span class="text-[11px] font-bold text-sky-300">📰 ออกรายงานพิเศษเจาะลึกสิ่งที่ติดตาม (กดสร้างรายงานรูปแบบใหม่และเปิดอ่านฉบับเต็มได้ทันที)</span>
            <button type="button" data-gen-special-report="AUTO" class="px-2.5 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500 text-amber-200 hover:text-slate-950 border border-amber-500/40 text-[11px] font-bold transition">
              ✨ สุ่มออกรายงานเจาะลึกสิ่งที่ติดตามทันที
            </button>
          </div>
          <div class="flex flex-wrap gap-1.5">
            ${(Engine.CHRONICLE_REPORT_FORMATS_V220 || []).map((fmt) => `
              <button type="button" data-gen-special-report="${fmt.id}" title="${fmt.desc}" class="px-2 py-1 rounded-lg border text-[11px] font-semibold transition hover:brightness-125 ${fmt.colorCls}">
                ${fmt.icon} ${fmt.shortBadge}
              </button>
            `).join('')}
          </div>
        </div>

        <div class="flex gap-1.5 overflow-x-auto pb-1" style="scrollbar-width:thin">
          ${chip('data-watch-cat', 'ALL', 'ทุกหมวดย่อย', uiState.watchCat === 'ALL')}
          ${Object.keys(cats).sort().map((c) => chip('data-watch-cat', c, `${c} (${cats[c]})`, uiState.watchCat === c)).join('')}
        </div>
        <input id="inpWatchSearch" type="text" value="${escapeAttr(uiState.watchSearch || '')}" placeholder="🔎 ค้นหาในเหตุการณ์ (ข้อความ / วันที่ / หัวข้อรายงาน)..." class="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white" />
        <div class="relative">
          <button id="watchNewPill" type="button" class="hidden absolute z-10 left-1/2 -translate-x-1/2 top-1 px-3 py-1 rounded-full bg-sky-600 text-white text-[11px] font-bold shadow-lg"></button>
          <div id="watchChronList" class="rounded-xl border border-slate-800 bg-slate-950 px-2 overflow-y-auto" style="height:max(420px,calc(100dvh - 300px));overflow-y:auto;overflow-anchor:none;-webkit-overflow-scrolling:touch"></div>
        </div>
      </div>`;
  }
  function updateWatchChronicleList(force) {
    const list = document.getElementById('watchChronList');
    if (!list) return false;
    const evs = watchFilteredEvents();
    const topKey = evs.length ? watchEvKey(evs[0]) : '';
    const sig = `${evs.length}|${topKey}|${uiState.watchLimit}`;
    if (!force && list.dataset.sig === sig) return true;
    const oldTop = list.scrollTop;
    const oldH = list.scrollHeight;
    const prevKey = list.dataset.topKey || '';
    const shown = evs.slice(0, uiState.watchLimit);
    list.innerHTML = shown.map((ev) => renderRichChronicleItemHtmlV220(ev)).join('') +
      (evs.length > shown.length ? `<div class="py-3 text-center"><button type="button" id="btnWatchMore" class="px-4 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-600 text-xs text-slate-100">โหลดเพิ่ม (เหลืออีก ${evs.length - shown.length} รายการ)</button></div>` : '') ||
      '<div class="text-xs text-slate-500 py-4 text-center">ยังไม่มีเหตุการณ์ที่ตรงเงื่อนไข ลองกดเดินเวลา หรือเพิ่มรายการติดตามที่แท็บ “👁️ รายการติดตาม”</div>';
    list.dataset.sig = sig;
    let newCount = 0;
    if (!force && prevKey && topKey !== prevKey) { const idx = evs.findIndex((e) => watchEvKey(e) === prevKey); newCount = idx > 0 ? idx : 0; }
    list.dataset.topKey = topKey;
    if (force) list.scrollTop = 0;
    else if (oldTop > 24 && newCount > 0) {
      list.scrollTop = oldTop + (list.scrollHeight - oldH); // คงตำแหน่งที่กำลังอ่านไว้ ไม่ให้ถูกดันลง
      uiState.watchNewCount += newCount;
    } else list.scrollTop = oldTop;
    const pill = document.getElementById('watchNewPill');
    if (pill) {
      if (uiState.watchNewCount > 0 && list.scrollTop > 24) { pill.textContent = `⬆ มีเหตุการณ์ใหม่ ${uiState.watchNewCount} รายการ`; pill.classList.remove('hidden'); }
      else { pill.classList.add('hidden'); uiState.watchNewCount = 0; }
    }
    const cnt = document.getElementById('watchChronCount');
    if (cnt) cnt.textContent = `(${evs.length} รายการ)`;
    const tabCnt = document.getElementById('watchTabCount');
    if (tabCnt) tabCnt.textContent = `(${Engine.getTrackedChronicleEvents(world).length})`;
    bindDynamicDossierLinks(list);
    document.getElementById('btnWatchMore')?.addEventListener('click', () => { uiState.watchLimit += 150; updateWatchChronicleList(false); });
    return true;
  }
  function bindWatchChronicle(box, trackedUris) {
    const list = document.getElementById('watchChronList');
    const pill = document.getElementById('watchNewPill');
    updateWatchChronicleList(true);
    list?.addEventListener('scroll', () => { if (list.scrollTop <= 24 && pill) { pill.classList.add('hidden'); uiState.watchNewCount = 0; } });
    pill?.addEventListener('click', () => { list.scrollTo({ top: 0, behavior: 'smooth' }); pill.classList.add('hidden'); uiState.watchNewCount = 0; });
    box.querySelectorAll('[data-watch-ent]').forEach((b) => b.addEventListener('click', () => {
      uiState.watchEntityFilter = b.getAttribute('data-watch-ent') || null;
      uiState.watchLimit = 150;
      renderWatchlistWindow();
    }));
    box.querySelectorAll('[data-watch-cat]').forEach((b) => b.addEventListener('click', () => {
      uiState.watchCat = b.getAttribute('data-watch-cat');
      uiState.watchLimit = 150;
      renderWatchlistWindow();
    }));
    document.getElementById('inpWatchSearch')?.addEventListener('input', (e) => {
      uiState.watchSearch = e.target.value;
      uiState.watchLimit = 150;
      updateWatchChronicleList(true);
    });
    box.querySelectorAll('[data-watch-group-check]').forEach((chk) => {
      chk.addEventListener('change', () => {
        ensureWatchlistReportChecksV210();
        const gId = chk.getAttribute('data-watch-group-check');
        uiState.watchCheckedGroups[gId] = !!chk.checked;
        world.watchlistReportTypes = { ...uiState.watchCheckedGroups };
        renderWatchlistWindow();
      });
    });
    document.getElementById('btnWatchCheckAll')?.addEventListener('click', () => {
      ensureWatchlistReportChecksV210();
      (Engine.WATCHLIST_REPORT_GROUPS_V210 || []).forEach((g) => { uiState.watchCheckedGroups[g.id] = true; });
      world.watchlistReportTypes = { ...uiState.watchCheckedGroups };
      renderWatchlistWindow();
      showToast('☑️ เลือกแสดงรายงานทุกประเภทแล้ว');
    });
    document.getElementById('btnWatchUncheckAll')?.addEventListener('click', () => {
      ensureWatchlistReportChecksV210();
      (Engine.WATCHLIST_REPORT_GROUPS_V210 || []).forEach((g) => { uiState.watchCheckedGroups[g.id] = false; });
      world.watchlistReportTypes = { ...uiState.watchCheckedGroups };
      renderWatchlistWindow();
      showToast('⬜ ซ่อนรายงานทุกประเภทชั่วคราว (ติ๊กหมวดที่ต้องการดูได้ทันที)');
    });
    document.getElementById('btnWatchPresetCombatPolitics')?.addEventListener('click', () => {
      ensureWatchlistReportChecksV210();
      (Engine.WATCHLIST_REPORT_GROUPS_V210 || []).forEach((g) => {
        uiState.watchCheckedGroups[g.id] = (g.id === 'COMBAT' || g.id === 'DOMESTIC_POLITICS');
      });
      world.watchlistReportTypes = { ...uiState.watchCheckedGroups };
      renderWatchlistWindow();
      showToast('⚔️🏛️ กรองเฉพาะรายงานการรบ + การเมืองในประเทศเรียบร้อยแล้ว');
    });
    box.querySelectorAll('[data-gen-special-report]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const fmtId = btn.getAttribute('data-gen-special-report') || 'AUTO';
        const targetUri = uiState.watchEntityFilter || ((world.trackedEntities && world.trackedEntities[0]) || 'world:WORLD');
        if (Engine.generateSpecialChronicleReportV220) {
          const res = Engine.generateSpecialChronicleReportV220(world, fmtId, targetUri);
          if (res && res.ok && res.entry) {
            renderWatchlistWindow();
            openChronicleDeepReportModalV220(res.entry.id);
            showToast(`📰 ออกรายงานพิเศษ "${res.entry.headline}" เรียบร้อยแล้ว!`);
          }
        }
      });
    });
  }
  function watchFastPath(box) {
    const shell = box.querySelector('[data-watch-shell]');
    if (!shell) return false;
    const sub = uiState.watchSubTab || 'chronicle';
    if (shell.getAttribute('data-sub') !== sub) return false;
    if (shell.getAttribute('data-tracked') !== (world.trackedEntities || []).join(',')) return false;
    if (sub === 'chronicle') {
      return updateWatchChronicleList(false);
    }
    if (sub === 'tracked') return shell.getAttribute('data-evlen') === String(Engine.getTrackedChronicleEvents(world).length);
    return false;
  }

  function renderWatchlistWindow() {
    const box = document.getElementById('watchlistWindowBody');
    if (!box) return;
    if (!world.watchlistItems) world.watchlistItems = [];
    if (watchFastPath(box)) return;

    const cardsHtml = world.watchlistItems
      .map((item, idx) => {
        if (item.kind === 'state' && world.states[item.id]) {
          const m = Engine.getStateSummaryMetrics(world, item.id);
          const s = m.state;
          const pot = Engine.calculateStateCombatPotential(world, item.id);
          return `
            <div class="bg-slate-950 border border-sky-500/40 rounded-xl p-3.5 space-y-2 text-xs">
              <div class="flex justify-between items-start">
                <div>
                  <span class="px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 text-[10px] font-bold">👑 ติดตามรัฐ (State)</span>
                  <h4 class="text-sm font-bold text-white mt-1">${escapeHtml(s.flag || '')} ${escapeHtml(s.name)}</h4>
                </div>
                <button data-unpin-watch="${idx}" class="text-slate-400 hover:text-rose-400 text-xs">✕ เลิกติดตาม</button>
              </div>
              <div class="grid grid-cols-2 gap-1.5 bg-slate-900 p-2 rounded border border-slate-800 text-[11px]">
                <div>GDP / งบคงคลัง: <b class="text-emerald-400">$${s.gdpB}B / $${s.treasuryB}B</b></div>
                <div>เสถียรภาพ / นิยม: <b class="text-sky-300">${s.stability}% / ${s.approval}%</b></div>
                <div>ศักยภาพรบรวม: <b class="text-rose-400">${pot.totalPower.toLocaleString()}</b></div>
                <div>ความพร้อมเสบียง: <b class="text-amber-300">${pot.supplyReadinessPct}%</b></div>
              </div>
              <div class="flex gap-1.5">
                <button data-open-state="${s.id}" class="flex-1 py-1.5 rounded bg-sky-600 hover:bg-sky-500 text-white font-bold text-[11px]">เปิดแฟ้มรัฐ</button>
                              </div>
            </div>`;
        }
        if (item.kind === 'city' && world.cities[item.id]) {
          const c = world.cities[item.id];
          const st = world.states[c.stateId];
          return `
            <div class="bg-slate-950 border border-emerald-500/40 rounded-xl p-3.5 space-y-2 text-xs">
              <div class="flex justify-between items-start">
                <div>
                  <span class="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">🏙️ ติดตามเมือง (City)</span>
                  <h4 class="text-sm font-bold text-white mt-1">${escapeHtml(c.name)} (${escapeHtml(st ? st.shortName : c.stateId)})</h4>
                </div>
                <button data-unpin-watch="${idx}" class="text-slate-400 hover:text-rose-400 text-xs">✕ เลิกติดตาม</button>
              </div>
              <div class="grid grid-cols-2 gap-1.5 bg-slate-900 p-2 rounded border border-slate-800 text-[11px]">
                <div>ประชากร: <b>${c.popM}M</b></div>
                <div>Infra / Econ: <b class="text-emerald-400">${c.infrastructure} / ${c.economy}</b></div>
                <div>คลังเสบียงรวม: <b class="text-amber-300">${Engine.getTotalSupplyScore(c.supplies).toLocaleString()} ตัน</b></div>
                <div>กำลังพล: <b>${c.troops.toLocaleString()} นาย</b></div>
              </div>
              <button data-open-city="${c.id}" class="w-full py-1.5 rounded bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[11px]">เปิดแฟ้มเมือง</button>
            </div>`;
        }
        if (item.kind === 'npc' && world.npcs[item.id]) {
          const n = world.npcs[item.id];
          return `
            <div class="bg-slate-950 border border-purple-500/40 rounded-xl p-3.5 space-y-2 text-xs">
              <div class="flex justify-between items-start">
                <div>
                  <span class="px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 text-[10px] font-bold">🧑 ติดตามบุคคล (Character)</span>
                  <h4 class="text-sm font-bold text-white mt-1">${escapeHtml(n.name)} (${escapeHtml(n.stateId)})</h4>
                  <div class="text-[11px] text-slate-400">${escapeHtml(n.positionTitle)}</div>
                </div>
                <button data-unpin-watch="${idx}" class="text-slate-400 hover:text-rose-400 text-xs">✕ เลิกติดตาม</button>
              </div>
              <div class="bg-slate-900 p-2 rounded border border-slate-800 text-[11px] space-y-1">
                <div>IQ: <b>${n.intelligence}</b> • ทะเยอทะยาน: <b>${n.personality.ambition}</b> • พึงพอใจ: <b class="${n.satisfaction < 45 ? 'text-rose-400' : 'text-emerald-400'}">${n.satisfaction || 75}%</b></div>
                <div class="text-amber-300 truncate">💭 ${escapeHtml(n.humanThought || '-')}</div>
              </div>
              <button data-open-npc="${n.id}" class="w-full py-1.5 rounded bg-purple-600 hover:bg-purple-500 text-white font-bold text-[11px]">เปิดแฟ้มประวัติบุคคล</button>
            </div>`;
        }
        if ((item.kind === 'carrier' || item.kind === 'camp') && (world.carriers[item.id] || world.camps[item.id])) {
          const u = world.carriers[item.id] || world.camps[item.id];
          const isCsg = !!world.carriers[item.id];
          return `
            <div class="bg-slate-950 border border-amber-500/40 rounded-xl p-3.5 space-y-2 text-xs">
              <div class="flex justify-between items-start">
                <div>
                  <span class="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[10px] font-bold">⚓ ติดตามกองทัพ/กองเรือ</span>
                  <h4 class="text-sm font-bold text-white mt-1">${escapeHtml(u.name)} (${escapeHtml(u.stateId)})</h4>
                </div>
                <button data-unpin-watch="${idx}" class="text-slate-400 hover:text-rose-400 text-xs">✕ เลิกติดตาม</button>
              </div>
              <div class="bg-slate-900 p-2 rounded border border-slate-800 text-[11px]">
                ${isCsg ? `เครื่องบินบนเรือ: <b>${Engine.getCarrierAircraftTotal(u)}/${u.deckCapacity} ลำ</b> • เสบียง <b>${u.daysOfSupply} วัน</b>` : `กำลังพล: <b>${u.troops.toLocaleString()} นาย</b> • ความพร้อมรบ <b>${u.readiness}%</b>`}
              </div>
              <button data-open-${isCsg ? 'carrier' : 'camp'}="${u.id}" class="w-full py-1.5 rounded bg-amber-600 hover:bg-amber-500 text-white font-bold text-[11px]">ดูตำแหน่งบนแผนที่</button>
            </div>`;
        }
        return '';
      })
      .join('');

    // Multi-Front War & Combat Potential Overview inside Watchlist/Observer
    const activeWarsHtml =
      world.wars.length === 0
        ? `<div class="text-xs text-slate-400">ยังไม่มีสงครามเปิดฉาก สามารถกดปุ่มจำลองสงครามหลายแนวรบด้านขวาเพื่อดูระบบคำนวณศักยภาพแต่ละแนวรบได้ทันที</div>`
        : world.wars
            .map((w) => {
    // PR-304: pre-hydrated by Engine.hydrateAllWorldSubsystems (zero UI read-path mutation)
              const atk = w.attackerPotential || Engine.calculateStateCombatPotential(world, w.attackerId);
              const def = w.defenderPotential || Engine.calculateStateCombatPotential(world, w.defenderId);
              return `
                <div class="bg-slate-950 border border-rose-500/40 rounded-xl p-4 space-y-3">
                  <div class="flex flex-wrap justify-between items-center gap-2 border-b border-slate-800 pb-2">
                    <span class="text-sm font-bold text-rose-400">⚔️ ${w.name} — เปรียบเทียบศักยภาพรบจริง & แนวรบย่อย (${(w.fronts || []).length} แนวรบ)</span>
                    <span class="text-xs text-slate-300">ฝ่ายรุก <b>${atk.stateName} (${atk.totalPower.toLocaleString()})</b> vs ฝ่ายรับ <b>${def.stateName} (${def.totalPower.toLocaleString()})</b></span>
                  </div>
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                    <div class="bg-slate-900 p-2.5 rounded border border-slate-800">
                      <div class="font-bold text-sky-400">${atk.stateName} (ผบ. ${atk.commanderName})</div>
                      <div class="text-[11px] text-slate-300 mt-1">ทัพบก: <b>${atk.landPower.toLocaleString()}</b> • ทัพอากาศ: <b>${atk.airPower.toLocaleString()}</b> • ทัพเรือ/CSG: <b>${atk.navalPower.toLocaleString()}</b></div>
                      <div class="text-[10px] text-amber-300">ความพร้อมเสบียง: ${atk.supplyReadinessPct}% • โบนัสความสามารถแม่ทัพ: +${atk.commanderBonusPct}%</div>
                    </div>
                    <div class="bg-slate-900 p-2.5 rounded border border-slate-800">
                      <div class="font-bold text-rose-400">${def.stateName} (ผบ. ${def.commanderName})</div>
                      <div class="text-[11px] text-slate-300 mt-1">ทัพบก: <b>${def.landPower.toLocaleString()}</b> • ทัพอากาศ: <b>${def.airPower.toLocaleString()}</b> • ทัพเรือ/CSG: <b>${def.navalPower.toLocaleString()}</b></div>
                      <div class="text-[10px] text-amber-300">ความพร้อมเสบียง: ${def.supplyReadinessPct}% • โบนัสความสามารถแม่ทัพ: +${def.commanderBonusPct}%</div>
                    </div>
                  </div>
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    ${(w.fronts || [])
                      .map(
                        (fr) => `
                        <div class="bg-slate-900/90 p-2.5 rounded-lg border border-slate-800 text-xs space-y-1">
                          <div class="font-bold text-white">${fr.name}</div>
                          <div class="text-[11px] text-slate-400">ภูมิประเทศ: ${fr.terrain} • กำลังรุก ${fr.attackerPower.toLocaleString()} vs กำลังรับ ${fr.defenderPower.toLocaleString()}</div>
                          <div class="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                            <div class="bg-rose-500 h-full" style="width:${fr.controlPct}%"></div>
                          </div>
                          <div class="text-[10px] text-amber-300">${fr.statusText}</div>
                        </div>`
                      )
                      .join('')}
                  </div>
                </div>`;
            })
            .join('');

    const sub = uiState.watchSubTab || 'chronicle';
    const trackedUris = world.trackedEntities || [];
    const allTracked = Engine.getTrackedChronicleEvents(world);
    const tabBtn = (id, label) => `<button type="button" data-watch-sub="${id}" class="px-3 py-2 rounded-lg text-xs font-bold whitespace-nowrap border ${sub === id ? 'bg-emerald-600 border-emerald-400 text-white' : 'bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-800'}">${label}</button>`;
    let panel = '';
    if (sub === 'chronicle') {
      panel = watchChronicleShellHtml(trackedUris);
    } else if (sub === 'tracked') {
      panel = `
        <div class="bg-slate-900/95 border border-emerald-500/40 rounded-xl p-3 space-y-3">
          <div>
            <h3 class="text-sm font-bold text-emerald-300">👁️ รายการที่ติดตาม (${trackedUris.length})</h3>
            <p class="text-[11px] text-slate-400">ติดตามได้ทั้ง รัฐ เมือง บุคคล กองทัพ ค่าย กองเรือ เรือรบ สงคราม ยุทธการ บริษัท — เหตุการณ์ของสิ่งที่ติดตามจะไปรวมอยู่แท็บ “📜 เหตุการณ์”</p>
          </div>
          <div class="flex flex-wrap items-center gap-1.5">
            <input id="inpWatchEntitySearch" type="text" placeholder="🔎 ค้นหา Entity ที่จะติดตาม..." class="bg-slate-950 border border-slate-700 rounded px-2.5 py-1.5 text-xs text-white w-44" />
            <select id="selTrackEntityQuickAdd" class="bg-slate-950 border border-slate-700 rounded px-2.5 py-1.5 text-xs text-white max-w-[210px]">
              ${Engine.searchAllEntities(world, '', 60).map((it) => `<option value="${escapeAttr(it.uri)}">[${escapeHtml(it.type)}] ${escapeHtml(it.title)}</option>`).join('')}
            </select>
            <button id="btnAddTrackEntityUriNow" type="button" class="px-3 py-1.5 rounded bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold">+ ติดตาม</button>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
            ${trackedUris.map((uri) => {
              const res = Engine.resolveEntity(world, uri);
              const n = watchEventsForUri(uri).length;
              return `<div class="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-slate-950 border border-sky-500/30 text-xs">
                <div class="min-w-0"><span class="mr-1">${watchUriIcon(uri)}</span>${entLink(uri, res ? res.title : uri, 'font-bold text-sky-400 hover:underline')}<div class="text-[10px] text-slate-500">${uri.split(':')[0]} • ${n} เหตุการณ์</div></div>
                <div class="flex items-center gap-1 shrink-0">
                  <button type="button" data-watch-filter="${uri}" class="px-2 py-1 rounded bg-slate-800 hover:bg-emerald-700 text-[11px] text-slate-100">📜 ดู</button>
                  <button type="button" data-untrack-uri="${uri}" class="px-2 py-1 rounded bg-slate-800 hover:bg-rose-700 text-[11px] text-slate-100">✕</button>
                </div>
              </div>`;
            }).join('') || '<span class="text-xs text-slate-500">ยังไม่ได้เลือกติดตาม Entity ใด</span>'}
          </div>
        </div>`;
    } else if (sub === 'pins') {
      panel = `
        <div class="bg-slate-900/90 border border-slate-800 rounded-xl p-3 flex flex-wrap items-center justify-between gap-2">
          <div><h3 class="text-sm font-bold text-white">📌 การ์ดปักหมุด & What-If Sandbox</h3><p class="text-[11px] text-slate-400">ดูพัฒนาการระยะยาว หรือทดลองสถานการณ์สมมติ</p></div>
          <div class="flex flex-wrap items-center gap-1.5">
            <select id="selWatchAddState" class="bg-slate-950 border border-slate-700 rounded px-2.5 py-1.5 text-xs text-white">
              ${Object.values(world.states).map((s) => `<option value="${s.id}">${s.flag || ''} ${s.name}</option>`).join('')}
            </select>
            <button id="btnAddWatchStateNow" class="px-3 py-1.5 rounded bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold">+ ปักหมุดรัฐนี้</button>
          </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">${cardsHtml || '<div class="text-xs text-slate-400 p-4">ยังไม่มีรายการที่ปักหมุด</div>'}</div>`;
    } else {
      panel = `
        <div class="bg-slate-900/90 border border-slate-800 rounded-xl p-3 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
            <h3 class="text-sm font-bold text-rose-400">⚔️ ศูนย์วิเคราะห์แนวรบหลายแนว (Multi-Front Warfare)</h3>
                      </div>
          ${activeWarsHtml}
        </div>`;
    }
    box.innerHTML = `
      <div class="space-y-3" data-watch-shell data-sub="${sub}" data-tracked="${trackedUris.join(',')}" data-evlen="${allTracked.length}">
        <div class="flex gap-1.5 overflow-x-auto pb-1" style="scrollbar-width:thin">
          ${tabBtn('chronicle', `📜 เหตุการณ์ <span id="watchTabCount" class="font-mono">(${allTracked.length})</span>`)}
          ${tabBtn('tracked', `👁️ รายการติดตาม (${trackedUris.length})`)}
          ${tabBtn('pins', `📌 การ์ดปักหมุด (${world.watchlistItems.length})`)}
          ${tabBtn('war', `⚔️ แนวรบ (${(world.wars || []).length})`)}
        </div>
        ${panel}
      </div>
    `;
    bindDynamicDossierLinks(box);
    box.querySelectorAll('[data-watch-sub]').forEach((b) => b.addEventListener('click', () => {
      uiState.watchSubTab = b.getAttribute('data-watch-sub');
      renderWatchlistWindow();
    }));
    if (sub === 'chronicle') bindWatchChronicle(box, trackedUris);
    box.querySelectorAll('[data-untrack-uri]').forEach((btn) => btn.addEventListener('click', () => {
      const uri = btn.getAttribute('data-untrack-uri');
      Engine.toggleTrackEntityUri(world, uri);
      if (uiState.watchEntityFilter === uri) uiState.watchEntityFilter = null;
      renderWatchlistWindow();
      showToast('เลิกติดตามแล้ว');
    }));
    box.querySelectorAll('[data-watch-filter]').forEach((btn) => btn.addEventListener('click', () => {
      uiState.watchEntityFilter = btn.getAttribute('data-watch-filter');
      uiState.watchSubTab = 'chronicle';
      renderWatchlistWindow();
    }));
    document.getElementById('inpWatchEntitySearch')?.addEventListener('input', (e) => {
      const sel = document.getElementById('selTrackEntityQuickAdd');
      if (!sel) return;
      sel.innerHTML = Engine.searchAllEntities(world, e.target.value.trim(), 60).map((it) => `<option value="${escapeAttr(it.uri)}">[${escapeHtml(it.type)}] ${escapeHtml(it.title)}</option>`).join('');
    });
    document.getElementById('btnAddTrackEntityUriNow')?.addEventListener('click', () => {
      const uri = document.getElementById('selTrackEntityQuickAdd')?.value;
      if (!uri) return;
      if (!trackedUris.includes(uri)) Engine.toggleTrackEntityUri(world, uri);
      renderWatchlistWindow();
      showToast('👁️ เพิ่มเข้ารายการติดตามแล้ว');
    });

    box.querySelectorAll('button[data-unpin-watch]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-unpin-watch'));
        world.watchlistItems.splice(idx, 1);
        renderWatchlistWindow();
      });
    });


    document.getElementById('btnAddWatchStateNow')?.addEventListener('click', () => {
      const stId = document.getElementById('selWatchAddState')?.value;
      if (stId) toggleWatchlistItem('state', stId);
    });

      }

  function ensureChronicleReportChecksV230() {
    if (!uiState.chronicleCheckedGroups || typeof uiState.chronicleCheckedGroups !== 'object') {
      uiState.chronicleCheckedGroups = {};
      (Engine.WATCHLIST_REPORT_GROUPS_V210 || []).forEach((g) => {
        uiState.chronicleCheckedGroups[g.id] = true;
      });
    }
  }

  function renderChronicleView() {
    const box = document.getElementById('chronicleFullList');
    if (!box) return;
    ensureChronicleReportChecksV230();

    const filterCat = uiState.chronicleFilter || 'ALL';
    const q = (uiState.chronicleSearch || '').trim().toLowerCase();

    const catGroups = {
      WORLD: ['SYSTEM', 'WHAT_IF', 'FOUNDATION', 'WORLD', 'DIGEST', 'HISTORICAL_ANNALS'],
      OCCUPATION: ['OCCUPATION'],
      DIGEST: ['DIGEST', 'WORLD', 'HISTORICAL_ANNALS'],
      STATE: ['FOUNDATION', 'PARLIAMENT', 'COUP', 'UNREST', 'DIPLOMACY', 'CABINET_MINUTES', 'LEGISLATION', 'EXECUTIVE_POLICY', 'RETALIATION'],
      WAR: ['WAR', 'PROXY_WAR', 'BATTLE', 'OCCUPATION', 'WAR_DISPATCH', 'BATTLE_AAR', 'THEATER_COMMAND'],
      BATTLE: ['BATTLE', 'WAR', 'CARRIER_OPS', 'WAR_DISPATCH', 'BATTLE_AAR', 'THEATER_COMMAND'],
      CITY: ['DEVELOPMENT', 'REBELLION', 'EDIT', 'REGIONAL_ELECTION', 'METROPOLIS_PULSE', 'CITY', 'MIGRATION', 'REFUGEE_FIELD_REPORT'],
      MILITARY: ['MILITARY', 'CARRIER_OPS', 'ARMS_TRADE', 'BATTLE', 'WAR_DISPATCH', 'BATTLE_AAR', 'THEATER_COMMAND'],
      POLITICAL: ['PARLIAMENT', 'COUP', 'FOUNDATION', 'UNREST', 'POLITICAL', 'CABINET_MINUTES', 'REGIONAL_ELECTION', 'LEGISLATION', 'EXECUTIVE_POLICY', 'RETALIATION', 'LEGISLATIVE_HANSARD'],
      ECONOMIC: ['WHAT_IF', 'DEVELOPMENT', 'ARMS_TRADE', 'EDIT', 'ECONOMIC', 'CENTRAL_BANK', 'FINANCIAL_WARFARE', 'SOVEREIGN_DEBT', 'ECONOMIC_BULLETIN', 'TRADE_WAR', 'TRADE_WAR_BRIEF'],
      COMPANY: ['ARMS_TRADE', 'DEVELOPMENT', 'COMPANY', 'ECONOMIC_BULLETIN', 'TRADE_WAR'],
      PERSON: ['LIFECYCLE', 'COUP', 'FOUNDATION', 'REBELLION', 'PERSON', 'CABINET_MINUTES'],
      DISASTER: ['DISASTER', 'REBELLION', 'UNREST', 'MIGRATION'],
      DIPLOMACY: ['DIPLOMACY', 'ARMS_TRADE', 'PROXY_WAR', 'ALLIANCE', 'RESISTANCE_COALITION', 'DIPLOMATIC_CABLE', 'SUMMIT', 'TREATY', 'STATE_VISIT', 'SUMMIT_COMMUNIQUE'],
      INTEL: ['INTEL', 'SHADOW_INTEL_DOSSIER', 'PROXY_WAR', 'RETALIATION']
    };

    const groupCounts = {};
    (Engine.WATCHLIST_REPORT_GROUPS_V210 || []).forEach((g) => { groupCounts[g.id] = 0; });
    (world.chronicle || []).forEach((e) => {
      const gId = Engine.classifyChronicleEventGroupV210 ? Engine.classifyChronicleEventGroupV210(e) : 'INTEL_WORLD';
      groupCounts[gId] = (groupCounts[gId] || 0) + 1;
    });

    let evsByGroup = world.chronicle || [];
    if (Engine.filterChronicleByReportTypesV210) {
      evsByGroup = Engine.filterChronicleByReportTypesV210(evsByGroup, uiState.chronicleCheckedGroups);
    }

    const filtered = evsByGroup.filter((c) => {
    // PR-304: pre-hydrated by Engine.hydrateAllWorldSubsystems (zero UI read-path mutation)
      if (filterCat !== 'ALL') {
        const allowed = catGroups[filterCat] || [filterCat];
        if (!allowed.includes(c.category) && c.category !== filterCat) return false;
      }
      if (q && !c.text.toLowerCase().includes(q) && !(c.headline || '').toLowerCase().includes(q) && !(c.stateId || '').toLowerCase().includes(q)) return false;
      return true;
    });

    const reportGroups = Engine.WATCHLIST_REPORT_GROUPS_V210 || [];
    const specialGenToolbar = `
      <div class="bg-slate-950/90 border border-emerald-500/40 rounded-xl p-3 mb-2 space-y-2.5">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="text-xs font-bold text-emerald-300">☑️ ติ๊กเลือกประเภทข้อมูลที่ต้องการรับชมในพงศาวดารโลก (เลือกอ่านเฉพาะหมวดที่สนใจตามอารมณ์ได้อิสระ)</div>
          <div class="flex flex-wrap gap-1.5">
            <button type="button" id="btnChronPresetLawsPolitics" class="px-2 py-1 rounded-lg bg-violet-600/30 hover:bg-violet-600 text-violet-200 hover:text-white border border-violet-500/40 text-[11px] font-bold">⚖️🏛️ เฉพาะกฎหมาย/นโยบาย/การเมือง</button>
            <button type="button" id="btnChronPresetSummitTradeRefugee" class="px-2 py-1 rounded-lg bg-sky-600/30 hover:bg-sky-600 text-sky-200 hover:text-white border border-sky-500/40 text-[11px] font-bold">🕊️⚔️🚸 เฉพาะซัมมิต/การค้า/ผู้ลี้ภัย</button>
            <button type="button" id="btnChronCheckAllGroups" class="px-2 py-1 rounded-lg bg-emerald-600/30 hover:bg-emerald-600 text-emerald-200 hover:text-white border border-emerald-500/40 text-[11px] font-bold">☑️ เลือกทั้งหมด</button>
            <button type="button" id="btnChronUncheckAllGroups" class="px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-600 text-[11px] text-slate-200">⬜ ล้างทั้งหมด</button>
          </div>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1.5">
          ${reportGroups.map((g) => {
            const checked = uiState.chronicleCheckedGroups[g.id] !== false;
            return `
              <label class="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg border cursor-pointer transition text-xs select-none ${
                checked
                  ? 'bg-emerald-950/40 border-emerald-500/50 text-white font-semibold'
                  : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:bg-slate-900'
              }">
                <div class="flex items-center gap-2 min-w-0">
                  <input type="checkbox" data-chron-group-check="${g.id}" ${checked ? 'checked' : ''} class="w-4 h-4 accent-emerald-500 rounded cursor-pointer" />
                  <span class="truncate">${g.label}</span>
                </div>
                <span class="px-1.5 py-0.5 rounded bg-slate-900 text-[10px] font-mono text-sky-300 shrink-0">${groupCounts[g.id] || 0}</span>
              </label>`;
          }).join('')}
        </div>
      </div>

      <div class="bg-slate-950/90 border border-amber-500/30 rounded-xl p-3 mb-2 space-y-2">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div class="text-xs font-bold text-amber-300">📜 ศูนย์ออกรายงานพงศาวดารและสกู๊ปพิเศษระดับโลก (${(Engine.CHRONICLE_REPORT_FORMATS_V220 || []).length} รูปแบบรายงานเชิงลึก)</div>
            <div class="text-[11px] text-slate-400">คลิกปุ่มด้านล่างเพื่อออกรายงานพิเศษฉบับใหม่ล่าสุด หรือคลิกที่ปุ่ม <b>"⚔️ ดูรายละเอียดการรบเชิงลึก"</b> / <b>"📖 อ่านรายงานฉบับเต็ม"</b> ในแต่ละรายการ</div>
          </div>
          <span class="px-2.5 py-1 rounded-full bg-slate-900 border border-slate-700 text-[11px] font-mono text-sky-300">แสดงผล ${filtered.length} / ${world.chronicle.length} เหตุการณ์</span>
        </div>
        <div class="flex flex-wrap gap-1.5">
          ${(Engine.CHRONICLE_REPORT_FORMATS_V220 || []).map((fmt) => `
            <button type="button" data-chron-gen-special="${fmt.id}" title="${fmt.desc}" class="px-2.5 py-1 rounded-lg border text-[11px] font-semibold transition hover:brightness-125 ${fmt.colorCls}">
              ${fmt.icon} ออกรายงาน: ${fmt.shortBadge}
            </button>
          `).join('')}
        </div>
      </div>
    `;

    box.innerHTML = specialGenToolbar + (
      filtered.length === 0
        ? `<div class="py-8 text-center text-xs text-slate-400">ไม่พบเหตุการณ์ในหมวดที่ติ๊กเลือก ลองติ๊กเพิ่มหมวดรายงานด้านบนหรือกดปุ่มออกรายงานพิเศษ</div>`
        : filtered.map((c) => renderRichChronicleItemHtmlV220(c)).join('')
    );
    bindDynamicDossierLinks(box);

    box.querySelectorAll('[data-chron-group-check]').forEach((chk) => {
      chk.addEventListener('change', () => {
        ensureChronicleReportChecksV230();
        const gId = chk.getAttribute('data-chron-group-check');
        uiState.chronicleCheckedGroups[gId] = !!chk.checked;
        renderChronicleView();
      });
    });
    document.getElementById('btnChronCheckAllGroups')?.addEventListener('click', () => {
      ensureChronicleReportChecksV230();
      (Engine.WATCHLIST_REPORT_GROUPS_V210 || []).forEach((g) => { uiState.chronicleCheckedGroups[g.id] = true; });
      renderChronicleView();
      showToast('☑️ แสดงข้อมูลพงศาวดารทุกหมวดหมู่แล้ว');
    });
    document.getElementById('btnChronUncheckAllGroups')?.addEventListener('click', () => {
      ensureChronicleReportChecksV230();
      (Engine.WATCHLIST_REPORT_GROUPS_V210 || []).forEach((g) => { uiState.chronicleCheckedGroups[g.id] = false; });
      renderChronicleView();
      showToast('⬜ ซ่อนหมวดหมู่ทั้งหมดชั่วคราว (ติ๊กเลือกหมวดที่ต้องการอ่านได้ทันที)');
    });
    document.getElementById('btnChronPresetLawsPolitics')?.addEventListener('click', () => {
      ensureChronicleReportChecksV230();
      (Engine.WATCHLIST_REPORT_GROUPS_V210 || []).forEach((g) => {
        uiState.chronicleCheckedGroups[g.id] = (g.id === 'DOMESTIC_POLITICS');
      });
      uiState.chronicleFilter = 'ALL';
      renderChronicleView();
      showToast('⚖️🏛️ กรองเฉพาะรายงานกฎหมาย นโยบาย และการเมืองในประเทศแล้ว');
    });
    document.getElementById('btnChronPresetSummitTradeRefugee')?.addEventListener('click', () => {
      ensureChronicleReportChecksV230();
      (Engine.WATCHLIST_REPORT_GROUPS_V210 || []).forEach((g) => {
        uiState.chronicleCheckedGroups[g.id] = ['DIPLOMACY_ALLIANCE', 'FINANCE_ECONOMY', 'REGIONAL_POLITICS'].includes(g.id);
      });
      uiState.chronicleFilter = 'ALL';
      renderChronicleView();
      showToast('🕊️⚔️🚸 กรองเฉพาะซัมมิต สงครามการค้า และผู้ลี้ภัยแล้ว');
    });

    box.querySelectorAll('[data-chron-gen-special]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const fmtId = btn.getAttribute('data-chron-gen-special') || 'AUTO';
        if (Engine.generateSpecialChronicleReportV220) {
          const res = Engine.generateSpecialChronicleReportV220(world, fmtId, null);
          if (res && res.ok && res.entry) {
            renderChronicleView();
            openChronicleDeepReportModalV220(res.entry.id);
            showToast(`📜 บันทึกรายงานพิเศษ "${res.entry.headline}" ลงในพงศาวดารโลกแล้ว!`);
          }
        }
      });
    });
  }

  let _benchRunning = false;
  let _benchCancel = false;

  function renderBenchmarkView() {
    const tbody = document.getElementById('benchmarkTableBody');
    if (!tbody || tbody.children.length > 0) return;
    tbody.innerHTML = `
      <tr class="border-b border-slate-800 text-xs text-slate-300">
        <td colspan="9" class="py-4 px-3 text-center">
          <div class="mb-2">กดปุ่มด้านบนเพื่อเริ่มรันทดสอบความเร็วแบบ Async (ไม่ค้างหน้าจอ) หรือเลือกทดสอบช่วงสั้น</div>
          <button type="button" id="btnRunQuickBenchmarkUI" class="px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold">⚡ รันทดสอบแบบเร็ว (30d / 90d / 180d / 360d)</button>
        </td>
      </tr>`;
    document.getElementById('btnRunQuickBenchmarkUI')?.addEventListener('click', () => {
      populateBenchmarkRows([30, 90, 180, 360]);
    });
  }

  function formatBenchmarkRowHtml(r) {
    return `
      <tr class="border-b border-slate-800 text-xs">
        <td class="py-2 px-3 font-bold text-white">${r.label}</td>
        <td class="py-2 px-2 text-emerald-400 font-bold">${r.elapsedMs} ms</td>
        <td class="py-2 px-2 text-slate-400">${r.v16BaselineMs} ms (${r.speedupFactor})</td>
        <td class="py-2 px-2 text-sky-300">${r.activeNPCs} (Rec: ${r.totalNPCRecords})</td>
        <td class="py-2 px-2">${(Number(r.decisions) || 0).toLocaleString()}</td>
        <td class="py-2 px-2">${(Number(r.militaryCognition) || 0).toLocaleString()} / ${(Number(r.logisticsCognition) || 0).toLocaleString()}</td>
        <td class="py-2 px-2">${(Number(r.politicalCognition) || 0).toLocaleString()} / ${(Number(r.adminCognition) || 0).toLocaleString()}</td>
        <td class="py-2 px-2 text-amber-300 font-bold">${r.convoysDispatched} Convoys / ${r.carrierSorties} Sorties</td>
        <td class="py-2 px-2 text-emerald-300">${r.saveSizeKB} KB (-${r.cognitiveCallReductionPct}% calls)</td>
      </tr>`;
  }

  function populateBenchmarkRows(horizons, onDone) {
    const tbody = document.getElementById('benchmarkTableBody');
    if (!tbody) return;
    if (_benchRunning) {
      _benchCancel = true;
      showToast('⏹️ กำลังยกเลิกการรัน Benchmark รอบปัจจุบัน...');
      return;
    }
    _benchRunning = true;
    _benchCancel = false;
    const btnFull = document.getElementById('btnRunFullBenchmarkUI');
    const prevBtnText = btnFull ? btnFull.textContent : '';
    if (btnFull) btnFull.textContent = '⏹️ ยกเลิกการทดสอบ Benchmark (กำลังรัน...)';

    tbody.innerHTML = `<tr id="benchStatusRow" class="border-b border-slate-800 text-xs text-amber-300"><td colspan="9" class="py-2 px-3">⏳ กำลังเตรียมจำลอง Benchmark แบบแบ่งจังหวะ...</td></tr>`;

    const list = Array.isArray(horizons) && horizons.length > 0 ? horizons : [30, 90, 180, 360];
    let hIdx = 0;

    const finishAll = (cancelled) => {
      _benchRunning = false;
      _benchCancel = false;
      if (btnFull && prevBtnText) btnFull.textContent = prevBtnText;
      document.getElementById('benchStatusRow')?.remove();
      if (!cancelled && typeof onDone === 'function') onDone();
    };

    const runNextHorizon = () => {
      try {
        if (_benchCancel || hIdx >= list.length) {
          finishAll(_benchCancel);
          return;
        }
        const days = list[hIdx++];
        const w = Engine.createInitialWorld(202611717 + days);
        const rng = new Engine.SeededRNG(202611717 + days);
        const tStart = (typeof performance !== 'undefined' ? performance.now() : Date.now());
        let d = 0;
        const CHUNK = 30;

        const stepChunk = () => {
          try {
            if (_benchCancel) {
              finishAll(true);
              return;
            }
            const end = Math.min(days, d + CHUNK);
            for (; d < end; d++) Engine.stepDay(w, rng);
            const statusRow = document.getElementById('benchStatusRow');
            if (statusRow) statusRow.firstElementChild.textContent = `⏳ กำลังจำลอง ${days} วัน: ${d}/${days} วัน...`;
            if (d < days) {
              setTimeout(stepChunk, 0);
            } else {
              const elapsedMs = +(((typeof performance !== 'undefined' ? performance.now() : Date.now()) - tStart)).toFixed(2);
              const saveKB = +(Engine.serializeWorldForSave(w).length / 1024).toFixed(1);
              const activeNPCs = Object.values(w.npcs || {}).filter((n) => n && n.alive && !n.retired).length;
              const baselineMs = Math.round(days * 16.5);
              const speedupFactor = (baselineMs / Math.max(1, elapsedMs)).toFixed(2) + 'x';
              const row = {
                days,
                label: days >= 365 ? `${(days / 365).toFixed(0)} ปี (${days} วัน)` : `${days} วัน`,
                elapsedMs,
                v16BaselineMs: baselineMs,
                speedupFactor,
                activeNPCs,
                totalNPCRecords: Object.keys(w.npcs || {}).length,
                decisions: w.metrics?.npcDecisions || 0,
                militaryCognition: w.metrics?.militaryDecisions || 0,
                logisticsCognition: w.metrics?.logisticsDecisions || 0,
                politicalCognition: w.metrics?.politicalDecisions || 0,
                adminCognition: w.metrics?.adminDecisions || 0,
                convoysDispatched: w.metrics?.convoysDispatched || 0,
                carrierSorties: w.metrics?.carrierSorties || 0,
                saveSizeKB: saveKB,
                cognitiveCallReductionPct: w.metrics?.npcDecisions ? Math.min(92, Math.round((1 - (w.metrics.npcDecisions / Math.max(1, days * activeNPCs))) * 100)) : 80
              };
              const sr = document.getElementById('benchStatusRow');
              if (sr) sr.insertAdjacentHTML('beforebegin', formatBenchmarkRowHtml(row));
              else tbody.insertAdjacentHTML('beforeend', formatBenchmarkRowHtml(row));
              setTimeout(runNextHorizon, 0);
            }
          } catch (err) {
            console.error('[World2026UI] Benchmark chunk failed:', err);
            finishAll(true);
          }
        };
        setTimeout(stepChunk, 0);
      } catch (err) {
        console.error('[World2026UI] Benchmark start failed:', err);
        finishAll(true);
      }
    };
    setTimeout(runNextHorizon, 0);
  }


  // =========================================================================
  // UNIVERSAL TEXT AUTO-LINKER (Rule 4 & 10: Every Entity Mention = Navigable Link)
  // =========================================================================
  let _cachedLinkTokens = null;
  let _cachedLinkTick = -1;

  function buildEntityTokenDictionary() {
    if (_cachedLinkTokens && _cachedLinkTick === world.tick) return _cachedLinkTokens;
    // PR-304: pre-hydrated by Engine.hydrateAllWorldSubsystems (zero UI read-path mutation)
    const tokens = [];

    // 1. States (full name, Thai name part, shortName)
    Object.values(world.states).forEach((s) => {
      tokens.push({ text: s.name, uri: `state:${s.id}` });
      const cleanTh = s.name.split(' (')[0].trim();
      if (cleanTh.length >= 3) tokens.push({ text: cleanTh, uri: `state:${s.id}` });
      if (s.shortName && s.shortName.length >= 3) tokens.push({ text: s.shortName, uri: `state:${s.id}` });
    });

    // 2. Cities
    Object.values(world.cities).forEach((c) => {
      tokens.push({ text: c.name, uri: `city:${c.id}` });
      const shortC = c.name.split(' (')[0].trim();
      if (shortC.length >= 3) tokens.push({ text: shortC, uri: `city:${c.id}` });
    });

    // 3. Carriers & Camps
    Object.values(world.carriers).forEach((csg) => {
      tokens.push({ text: csg.name, uri: `carrier:${csg.id}` });
    });
    Object.values(world.camps).forEach((cp) => {
      tokens.push({ text: cp.name, uri: `camp:${cp.id}` });
      const shortCp = cp.name.split(' / ')[0].trim();
      if (shortCp.length >= 5) tokens.push({ text: shortCp, uri: `camp:${cp.id}` });
    });

    // 3B. Individual Commissioned Ships & Battles
    Object.values(world.ships || {}).forEach((sh) => {
      tokens.push({ text: sh.name, uri: `ship:${sh.id}` });
      const shortSh = sh.name.split(' (')[0].trim();
      if (shortSh.length >= 4) tokens.push({ text: shortSh, uri: `ship:${sh.id}` });
    });
    Object.values(world.battles || {}).forEach((bat) => {
      tokens.push({ text: bat.name, uri: `battle:${bat.id}` });
    });

    // 4. Armies & Companies
    Object.values(world.armies || {}).forEach((ar) => {
      tokens.push({ text: ar.name, uri: `army:${ar.id}` });
    });
    (world.companies || []).forEach((co) => {
      tokens.push({ text: co.name, uri: `company:${co.id}` });
    });

    // 5. Alive NPCs / Commanders
    Object.values(world.npcs).forEach((n) => {
      if (n.alive && n.name.length >= 4) {
        tokens.push({ text: n.name, uri: `person:${n.id}` });
      }
    });

    // 6. Equipment Models & Policies
    Object.keys(Engine.EQUIPMENT_CATALOG).forEach((cat) => {
      Object.values(Engine.EQUIPMENT_CATALOG[cat]).forEach((m) => {
        const rType = cat === 'ships' ? 'ship' : cat === 'aircraft' ? 'aircraft' : 'equipment';
        tokens.push({ text: m.id, uri: `${rType}:${m.id}` });
        tokens.push({ text: m.name, uri: `${rType}:${m.id}` });
      });
    });
    Engine.POLICIES.forEach((p) => {
      tokens.push({ text: p, uri: `policy:${p}` });
    });

    // Sort longest first so full names match before substrings
    tokens.sort((a, b) => b.text.length - a.text.length);
    _cachedLinkTokens = tokens;
    _cachedLinkTick = world.tick;
    return tokens;
  }

  function linkifySimulationText(rawText) {
    if (!rawText) return '';
    const tokens = buildEntityTokenDictionary();
    const placeholders = [];
    let working = String(rawText).replace(/\u0000/g, '');

    for (let i = 0; i < tokens.length; i++) {
      const tk = tokens[i];
      if (!tk.text || tk.text.length < 3) continue;
      const idx = working.indexOf(tk.text);
      if (idx !== -1) {
        const ph = `\u0000ENTLNK_${placeholders.length}\u0000`;
        placeholders.push(
          `<button type="button" data-entity-link="${escapeAttr(tk.uri)}" class="text-sky-400 hover:text-amber-300 underline font-semibold transition">${escapeHtml(tk.text)}</button>`
        );
        working = working.split(tk.text).join(ph);
        if (placeholders.length >= 10) break;
      }
    }

    working = escapeHtml(working);
    for (let j = 0; j < placeholders.length; j++) {
      working = working.split(`\u0000ENTLNK_${j}\u0000`).join(placeholders[j]);
    }
    return working;
  }

  function entLink(uri, label, extraCls = 'text-sky-400 hover:text-amber-300 hover:underline font-bold') {
    return `<button type="button" data-entity-link="${escapeAttr(uri)}" class="text-left transition ${extraCls}">${escapeHtml(label)}</button>`;
  }

  // =========================================================================
  // DEDICATED ENTITY PAGE RENDERER (Rule 1, 2, 3, 8, 9, 13, 14, 15)
  // =========================================================================
  function renderDedicatedEntityPage() {
    const box = document.getElementById('entityPageContainer');
    if (!box) return;

    // PR-304: pre-hydrated by Engine.hydrateAllWorldSubsystems (zero UI read-path mutation)
    const resolved = Engine.resolveEntity(world, uiState.currentEntityUri || 'world:WORLD');
    uiState.currentEntityUri = resolved.uri;
    const crumbs = Engine.getEntityBreadcrumbs(world, resolved.uri);

    const canBack = uiState.entityHistoryIndex > 0;
    const canFwd = uiState.entityHistoryIndex < uiState.entityHistoryStack.length - 1;
    const backTarget = canBack ? Engine.resolveEntity(world, uiState.entityHistoryStack[uiState.entityHistoryIndex - 1]) : null;

    const breadcrumbsHtml = crumbs
      .map(
        (c, i) => `
        ${i > 0 ? '<span class="text-slate-500 mx-1">❯</span>' : ''}
        <button type="button" data-entity-link="${c.uri}" class="px-2 py-0.5 rounded text-xs transition ${
          i === crumbs.length - 1
            ? 'bg-sky-600/30 border border-sky-500 text-white font-bold'
            : 'bg-slate-800/80 hover:bg-slate-700 text-sky-300'
        }">${c.label}</button>`
      )
      .join('');

    let bodyHtml = '';
    const d = resolved.data;

    // -----------------------------------------------------------------------
    // 1. WORLD PAGE (world:WORLD)
    // -----------------------------------------------------------------------
    if (resolved.type === 'world') {
      const states = Object.values(world.states);
      const wars = world.wars || [];
      const alliances = world.alliances || [];
      const chokepoints = Object.values(world.chokepoints || {});

      bodyHtml = `
        <div class="space-y-4">
          <div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-2.5 text-center">
            <div class="bg-slate-950 p-3 rounded-xl border border-slate-800"><div class="text-[11px] text-slate-400">รัฐอธิปไตยทั้งหมด</div><div class="text-base font-bold text-sky-400">${states.length} รัฐ</div></div>
            <div class="bg-slate-950 p-3 rounded-xl border border-slate-800"><div class="text-[11px] text-slate-400">เมืองยุทธศาสตร์</div><div class="text-base font-bold text-emerald-400">${Object.keys(world.cities).length} เมือง</div></div>
            <div class="bg-slate-950 p-3 rounded-xl border border-slate-800"><div class="text-[11px] text-slate-400">กองทัพ & กองพล</div><div class="text-base font-bold text-amber-300">${Object.keys(world.armies).length} / ${Object.keys(world.militaryUnits).length}</div></div>
            <div class="bg-slate-950 p-3 rounded-xl border border-slate-800"><div class="text-[11px] text-slate-400">ค่ายทหาร & กองเรือ CSG</div><div class="text-base font-bold text-purple-300">${Object.keys(world.camps).length} / ${Object.keys(world.carriers).length}</div></div>
            <div class="bg-slate-950 p-3 rounded-xl border border-slate-800"><div class="text-[11px] text-slate-400">บุคคลสำคัญ (Active NPCs)</div><div class="text-base font-bold text-white">${Object.values(world.npcs).filter((n) => n.alive).length} คน</div></div>
            <div class="bg-slate-950 p-3 rounded-xl border border-slate-800"><div class="text-[11px] text-slate-400">สงครามที่กำลังปะทะ</div><div class="text-base font-bold text-rose-400">${wars.length} สมรภูมิ</div></div>
          </div>

          <div class="bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-3">
            <h3 class="text-sm font-bold text-sky-300 border-b border-slate-800 pb-2">👑 รายชื่อรัฐทั้งหมดในโลก (คลิกเพื่อเปิดหน้า State Page ของรัฐนั้นทันที)</h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              ${states
                .map((s) => {
                  const m = Engine.getStateSummaryMetrics(world, s.id);
                  const head = s.positions.HEAD_OF_STATE ? world.npcs[s.positions.HEAD_OF_STATE] : null;
                  return `
                  <div class="bg-slate-950 p-3 rounded-xl border border-slate-800 hover:border-sky-500/50 transition text-xs space-y-1.5">
                    <div class="flex justify-between items-center">
                      ${entLink(`state:${s.id}`, `${s.flag || '🏳️'} ${s.name}`, 'text-sm font-bold text-sky-400 hover:underline')}
                      <span class="px-2 py-0.5 rounded bg-slate-900 text-amber-300 font-mono text-[10px]">⚔️${m.militaryPowerScore}</span>
                    </div>
                    <div class="text-[11px] text-slate-400">
                      ผู้นำ: ${head ? entLink(`person:${head.id}`, head.name, 'text-emerald-300 hover:underline') : '-'}
                      • นโยบาย: ${entLink(`policy:${s.policy}`, s.policy, 'text-purple-300 hover:underline')}
                    </div>
                    <div class="text-[11px] text-slate-300">GDP $${s.gdpB}B • เมือง ${m.cities.length} แห่ง • กองเรือ CSG ${m.carriers.length}</div>
                  </div>`;
                })
                .join('')}
            </div>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div class="bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-2.5">
              <h3 class="text-sm font-bold text-teal-300 border-b border-slate-800 pb-2">🌊 ช่องแคบและคลองยุทธศาสตร์โลก (Strategic Chokepoints)</h3>
              <div class="space-y-2 text-xs">
                ${chokepoints
                  .map(
                    (chk) => `
                  <div class="bg-slate-950 p-2.5 rounded-lg border border-slate-800 flex justify-between items-center">
                    <div>
                      ${entLink(`chokepoint:${chk.id}`, `🌊 ${chk.name}`, 'font-bold text-white hover:text-sky-400')}
                      <div class="text-[11px] text-slate-400">ควบคุมโดย: ${entLink(`state:${chk.controllerStateId}`, chk.controllerStateId)} • เมืองท่า: ${entLink(`city:${chk.cityId}`, chk.cityId)}</div>
                    </div>
                    <span class="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">$${chk.dailyTradeB}B/วัน</span>
                  </div>`
                  )
                  .join('')}
              </div>
            </div>

            <div class="bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-2.5">
              <h3 class="text-sm font-bold text-amber-300 border-b border-slate-800 pb-2">🤝 พันธมิตรพหุภาคี & สงครามปัจจุบัน (Alliances & Wars)</h3>
              <div class="space-y-2 text-xs">
                ${alliances
                  .map(
                    (al) => `
                  <div class="bg-slate-950 p-2.5 rounded-lg border border-slate-800 flex justify-between items-center">
                    <div>
                      ${entLink(`alliance:${al.id}`, `🤝 ${al.name}`, 'font-bold text-sky-300 hover:underline')}
                      <div class="text-[11px] text-slate-400">สมาชิก: ${al.members.map((mId) => entLink(`state:${mId}`, mId, 'text-emerald-300 hover:underline')).join(', ')}</div>
                    </div>
                    <span class="px-2 py-0.5 rounded bg-slate-800 text-slate-300 text-[10px]">${al.type}</span>
                  </div>`
                  )
                  .join('')}
                ${wars
                  .map(
                    (w) => `
                  <div class="bg-rose-950/40 p-2.5 rounded-lg border border-rose-500/40 flex justify-between items-center">
                    ${entLink(`war:${w.id}`, `⚔️ ${w.name}`, 'font-bold text-rose-300 hover:underline')}
                    <span class="text-[11px] text-slate-300">${entLink(`state:${w.attackerId}`, w.attackerId)} vs ${entLink(`state:${w.defenderId}`, w.defenderId)}</span>
                  </div>`
                  )
                  .join('')}
              </div>
            </div>
          </div>
        </div>
      `;
    }

    // -----------------------------------------------------------------------
    // 2. STATE PAGE (state:<id>)
    // -----------------------------------------------------------------------
    else if (resolved.type === 'state') {
      const st = d;
      const summary = Engine.getStateSummaryMetrics(world, st.id);
      const capCity = summary.cities.find((c) => c.isCapital) || summary.cities[0];
      const stateArmies = Object.values(world.armies || {}).filter((a) => a.stateId === st.id);
      const stateWars = (world.wars || []).filter((w) => w.attackerId === st.id || w.defenderId === st.id);
      const stateAlliances = (world.alliances || []).filter((a) => a.members.includes(st.id));
      const stateChronicle = world.chronicle.filter((c) => c.stateId === st.id || c.text.includes(st.shortName) || c.text.includes(st.name.split(' ')[0])).slice(0, 12);

      const editFormHtml = uiState.entityInlineEditMode
        ? `
        <div class="bg-indigo-950/60 border-2 border-indigo-500 rounded-xl p-4 space-y-3">
          <div class="text-xs font-bold text-indigo-300 uppercase">✏️ โหมดแก้ไขข้อมูลรัฐโดยตรง (Inline State Editor — บันทึกแล้วยังคงอยู่ที่หน้ารัฐ ${st.name})</div>
          <div class="grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs">
            <div><label class="text-slate-400 block mb-1">GDP ($B)</label><input id="inpInlineStGdp" type="number" value="${st.gdpB}" class="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1 text-white font-bold" /></div>
            <div><label class="text-slate-400 block mb-1">งบคงคลัง ($B)</label><input id="inpInlineStTreasury" type="number" value="${st.treasuryB}" class="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1 text-emerald-300 font-bold" /></div>
            <div><label class="text-slate-400 block mb-1">เสถียรภาพ (%)</label><input id="inpInlineStStab" type="number" value="${st.stability}" class="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1 text-white" /></div>
            <div><label class="text-slate-400 block mb-1">ความนิยม (%)</label><input id="inpInlineStApp" type="number" value="${st.approval}" class="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1 text-white" /></div>
            <div><label class="text-slate-400 block mb-1">นโยบายหลัก</label>
              <select id="selInlineStPolicy" class="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1 text-amber-300 font-bold">
                ${Engine.POLICIES.map((p) => `<option value="${p}" ${st.policy === p ? 'selected' : ''}>${p}</option>`).join('')}
              </select>
            </div>
          </div>
          <button id="btnSaveInlineState" type="button" class="px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow">💾 บันทึกการแก้ไขรัฐ ${st.name}</button>
        </div>`
        : '';

      bodyHtml = `
        <div class="space-y-4">
          ${editFormHtml}

          <!-- Top Executive & Macro Summary -->
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div class="lg:col-span-2 bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2 text-xs">
              <div class="text-slate-300">${st.lore || ''}</div>
              <div class="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-2">
                <div>🏛️ รัฐบาล/สภา: ${entLink(`government:${st.id}`, st.governmentType)}</div>
                <div>★ เมืองหลวง: ${capCity ? entLink(`city:${capCity.id}`, capCity.name) : '-'}</div>
                <div>📜 นโยบายชาติ: ${entLink(`policy:${st.policy}`, st.policy, 'text-amber-300 hover:underline font-bold')}</div>
                <div>👑 ผู้นำรัฐ: ${st.positions.HEAD_OF_STATE && world.npcs[st.positions.HEAD_OF_STATE] ? entLink(`person:${st.positions.HEAD_OF_STATE}`, world.npcs[st.positions.HEAD_OF_STATE].name) : '-'}</div>
                <div>🛡️ รมว.กลาโหม: ${st.positions.DEFENSE_MINISTER && world.npcs[st.positions.DEFENSE_MINISTER] ? entLink(`person:${st.positions.DEFENSE_MINISTER}`, world.npcs[st.positions.DEFENSE_MINISTER].name) : '-'}</div>
                <div>⚔️ ผบ.ทหารสูงสุด: ${st.positions.SUPREME_COMMANDER && world.npcs[st.positions.SUPREME_COMMANDER] ? entLink(`person:${st.positions.SUPREME_COMMANDER}`, world.npcs[st.positions.SUPREME_COMMANDER].name) : '-'}</div>
              </div>
                          </div>

            <div class="bg-slate-950 p-4 rounded-xl border border-slate-800 grid grid-cols-2 gap-2 text-center text-xs">
              <div class="bg-slate-900 p-2 rounded border border-slate-800"><div class="text-[10px] text-slate-400">GDP / งบคงคลัง</div><div class="font-bold text-emerald-400">$${st.gdpB}B / $${st.treasuryB}B</div></div>
              <div class="bg-slate-900 p-2 rounded border border-slate-800"><div class="text-[10px] text-slate-400">ประชากรรวม</div><div class="font-bold text-white">${summary.totalPopM}M (${summary.cities.length} เมือง)</div></div>
              <div class="bg-slate-900 p-2 rounded border border-slate-800"><div class="text-[10px] text-slate-400">กำลังพลรวม</div><div class="font-bold text-sky-300">${summary.totalTroops.toLocaleString()} นาย</div></div>
              <div class="bg-slate-900 p-2 rounded border border-slate-800"><div class="text-[10px] text-slate-400">ดัชนีแสนยานุภาพ</div><div class="font-bold text-amber-300">⚔️ ${summary.militaryPowerScore.toLocaleString()}</div></div>
              <div class="bg-slate-900 p-2 rounded border border-slate-800"><div class="text-[10px] text-slate-400">เสถียรภาพ / นิยม</div><div class="font-bold text-teal-300">${st.stability}% / ${st.approval}%</div></div>
              <div class="bg-slate-900 p-2 rounded border border-slate-800"><div class="text-[10px] text-slate-400">หัวรบนิวเคลียร์</div><div class="font-bold text-rose-400">☢️ ${st.nuclear?.warheads || 0} (DEFCON ${st.nuclear?.defcon || 5})</div></div>
            </div>
          </div>

          <!-- Cities & Armies / Military Units / Camps / Carriers -->
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div class="bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-2.5">
              <h3 class="text-sm font-bold text-emerald-300 border-b border-slate-800 pb-2">🏙️ เมืองในปกครองของ ${st.name} (${summary.cities.length} แห่ง — คลิกเพื่อเปลี่ยนไปหน้าเมือง)</h3>
              <div class="space-y-1.5 max-h-72 overflow-y-auto text-xs">
                ${summary.cities
                  .map((c) => {
                    const gov = c.governorId ? world.npcs[c.governorId] : null;
                    return `
                    <div class="bg-slate-950 p-2.5 rounded-lg border border-slate-800 flex justify-between items-center">
                      <div>
                        ${entLink(`city:${c.id}`, `${c.isCapital ? '★ ' : '🏙️ '}${c.name}`, 'font-bold text-sky-400 hover:underline')}
                        <div class="text-[11px] text-slate-400">ผู้ว่าฯ: ${gov ? entLink(`person:${gov.id}`, gov.name, 'text-emerald-300 hover:underline') : 'ว่าง'} • โครงการ: ${entLink(`project:${c.id}`, c.activeProject, 'text-amber-300 hover:underline')}</div>
                      </div>
                      <span class="text-[11px] text-slate-300">${c.popM}M • Econ ${c.economy}</span>
                    </div>`;
                  })
                  .join('')}
              </div>
            </div>

            <div class="bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-2.5">
              <h3 class="text-sm font-bold text-amber-300 border-b border-slate-800 pb-2">🪖 กองทัพ ค่ายทหาร ฐานบิน และกองเรือบรรทุกเครื่องบิน (คลิกเพื่อไล่สายบังคับบัญชา)</h3>
              <div class="space-y-2 max-h-72 overflow-y-auto text-xs">
                ${stateArmies
                  .map((ar) => {
                    const cmd = ar.commanderId ? world.npcs[ar.commanderId] : null;
                    return `
                    <div class="bg-slate-950 p-2.5 rounded-lg border border-amber-500/40 space-y-1">
                      <div class="flex justify-between items-center">
                        ${entLink(`army:${ar.id}`, `🪖 ${ar.name}`, 'font-bold text-amber-300 hover:underline')}
                        <span class="text-[11px] text-slate-400">ผบ.: ${cmd ? entLink(`person:${cmd.id}`, cmd.name) : '-'}</span>
                      </div>
                      <div class="text-[11px] text-slate-300">
                        กองพลในสังกัด: ${ar.unitIds.map((uId) => world.militaryUnits[uId] ? entLink(`unit:${uId}`, world.militaryUnits[uId].name.split(' ')[0], 'text-sky-300 hover:underline mr-1.5') : '').join('')}
                      </div>
                    </div>`;
                  })
                  .join('')}
                ${summary.camps
                  .map(
                    (cp) => `
                  <div class="bg-slate-950 p-2 rounded-lg border border-slate-800 flex justify-between items-center">
                    ${entLink(`camp:${cp.id}`, `${cp.type === 'airbase' ? '🛫' : '🛡️'} ${cp.name}`, 'font-semibold text-white hover:text-sky-400')}
                    <span class="text-[11px] text-slate-400">ผบ.: ${cp.commanderId && world.npcs[cp.commanderId] ? entLink(`person:${cp.commanderId}`, world.npcs[cp.commanderId].name) : '-'}</span>
                  </div>`
                  )
                  .join('')}
                ${summary.carriers
                  .map(
                    (csg) => `
                  <div class="bg-slate-950 p-2 rounded-lg border border-sky-500/40 flex justify-between items-center">
                    ${entLink(`carrier:${csg.id}`, `⚓ ${csg.name}`, 'font-bold text-sky-300 hover:underline')}
                    <span class="text-[11px] text-slate-400">ผบ.กองเรือ: ${csg.commanderId && world.npcs[csg.commanderId] ? entLink(`person:${csg.commanderId}`, world.npcs[csg.commanderId].name) : '-'}</span>
                  </div>`
                  )
                  .join('')}
              </div>
            </div>
          </div>

          <!-- Equipment Models, Companies, Alliances, Wars & Diplomacy -->
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div class="bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-2 text-xs">
              <h4 class="font-bold text-sky-300 border-b border-slate-800 pb-1.5">🚜 ยุทโธปกรณ์หลักและบริษัทป้องกันประเทศ</h4>
              <div>รถถังหลัก: ${entLink(`equipment:${st.primaryTank}`, st.primaryTank)} (${summary.eqTotals.tanks} คัน)</div>
              <div>ยานเกราะ: ${entLink(`equipment:${st.primaryAPC}`, st.primaryAPC)} (${summary.eqTotals.apcs} คัน)</div>
              <div>ปืนใหญ่/จรวด: ${entLink(`equipment:${st.primaryArtillery}`, st.primaryArtillery)} (${summary.eqTotals.artillery} ระบบ)</div>
              <div>ป้องกันภัยทางอากาศ: ${entLink(`equipment:${st.primarySAM}`, st.primarySAM)} (${summary.eqTotals.airDefense} ระบบ)</div>
              <div>เครื่องบินรบหลัก: ${entLink(`aircraft:${st.primaryFighter}`, st.primaryFighter)} (${summary.eqTotals.aircraft} ลำ)</div>
              <div class="border-t border-slate-800 pt-1.5">
                <div class="text-slate-400 mb-1">บริษัทในประเทศ:</div>
                ${summary.companies.map((co) => `<div class="py-0.5">${entLink(`company:${co.id}`, `🏭 ${co.name}`)} (CEO: ${co.ceoId && world.npcs[co.ceoId] ? entLink(`person:${co.ceoId}`, world.npcs[co.ceoId].name) : '-'})</div>`).join('') || '<div class="text-slate-500">ไม่มี</div>'}
              </div>
            </div>

            <div class="bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-2 text-xs">
              <h4 class="font-bold text-rose-300 border-b border-slate-800 pb-1.5">⚔️ สงคราม พันธมิตร และความสัมพันธ์ระหว่างประเทศ</h4>
              <div>พันธมิตร: ${stateAlliances.map((a) => entLink(`alliance:${a.id}`, a.name)).join(', ') || 'ไม่มี'}</div>
              <div>สงครามปัจจุบัน: ${stateWars.map((w) => entLink(`war:${w.id}`, w.name, 'text-rose-400 font-bold underline')).join(', ') || 'ภาวะสันติภาพ'}</div>
              <div class="max-h-40 overflow-y-auto space-y-1 pt-1 border-t border-slate-800">
                ${Object.entries(st.relations || {})
                  .map(([oId, rel]) => `<div class="flex justify-between"><span>${entLink(`state:${oId}`, world.states[oId]?.name || oId)}</span><span class="font-bold ${rel.status === 'War' ? 'text-rose-400' : rel.status === 'Alliance' ? 'text-emerald-400' : 'text-slate-400'}">${rel.status} (${rel.score})</span></div>`)
                  .join('')}
              </div>
            </div>

            <div class="bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-2 text-xs">
              <h4 class="font-bold text-amber-300 border-b border-slate-800 pb-1.5">📜 พงศาวดารของ ${st.shortName} (คลิกลิงก์ในข้อความได้ทุกจุด)</h4>
              <div class="max-h-52 overflow-y-auto space-y-1.5">
                ${stateChronicle.map((c) => `<div class="border-b border-slate-800 pb-1"><span class="text-sky-400 font-mono">[${c.date}]</span> ${linkifySimulationText(c.text)}</div>`).join('') || '<div class="text-slate-500">ยังไม่มีเหตุการณ์</div>'}
              </div>
            </div>
          </div>

          <!-- Patch v1.7.0 Deep State Systems: Politics & Factions, 12 Resources & 9 Industries, 12-Factor Readiness & Space/Cyber/Media -->
          ${(() => {
            const res12 = st.resources || {};
            const ind9 = st.industrialSectors || {};
            const mr = st.militaryReadiness || {};
            const pp = st.politicalPressures || {};
            const sp = st.spaceProgram || {};
            const info = st.informationOps || {};
            const facs = st.factions || [];
            const insts = Object.values(world.researchInstitutes || {}).filter((ri) => ri.stateId === st.id);
            return `
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-4 text-xs">
              <div class="bg-slate-900/90 border border-purple-500/30 rounded-xl p-4 space-y-2">
                <h4 class="font-bold text-purple-300 border-b border-slate-800 pb-1.5">🏛️ การเมืองภายใน กลุ่มอำนาจ (Factions) & แรงกดดัน</h4>
                <div class="text-[11px] text-slate-300">วัฒนธรรมการเมือง: <b>${st.politicalCulture || '-'}</b> • บุคลิกการทูต: <b class="text-sky-300">${st.diplomaticPersonality || '-'}</b></div>
                <div class="grid grid-cols-2 gap-1.5 bg-slate-950 p-2 rounded border border-slate-800 text-[11px]">
                  <div>พลังฝ่ายค้าน: <b class="text-rose-300">${pp.oppositionStrength || 35}%</b></div>
                  <div>อิทธิพลกองทัพ: <b class="text-amber-300">${pp.militaryInfluence || 45}%</b></div>
                  <div>อิทธิพลกลุ่มทุน: <b class="text-emerald-300">${pp.businessInfluence || 55}%</b></div>
                  <div>ความตึงเครียดชนชั้นนำ: <b class="text-purple-300">${100 - (pp.eliteSupport || 70)}%</b></div>
                </div>
                ${st.underground ? `<div class="p-2 rounded bg-rose-950/40 border border-rose-500/30 text-[11px] text-rose-200">🕵️ <b>เครือข่ายใต้ดิน (Authoritarian Underground):</b> ขบวนการต่อต้าน ${st.underground.dissidentNetwork}% • แผนลับในกองทัพ ${st.underground.militaryPlotLevel}% • ทุนต่างชาติ $${st.underground.secretFundingB ?? st.underground.foreignFundingB ?? 0}B</div>` : ''}
                ${st.democracyState ? `<div class="p-2 rounded bg-sky-950/40 border border-sky-500/30 text-[11px] text-sky-200">🗳️ <b>ระบบประชาธิปไตย & รัฐบาลผสม:</b> เสถียรภาพพรรคร่วม ${st.democracyState.coalitionStability}% • เลือกตั้งครั้งถัดไป ค.ศ. ${st.democracyState.nextElectionYear}</div>` : ''}
                <div class="space-y-1 pt-1">
                  ${facs.map((f) => `<div class="flex justify-between items-center bg-slate-950 px-2 py-1 rounded border border-slate-800">
                    <span><b>${f.name}</b> ${f.leaderNpcId && world.npcs[f.leaderNpcId] ? `(${entLink('person:' + f.leaderNpcId, world.npcs[f.leaderNpcId].name)})` : ''}</span>
                    <span class="text-amber-300 font-mono">อิทธิพล ${f.influence}%</span>
                  </div>`).join('')}
                </div>
              </div>

              <div class="bg-slate-900/90 border border-emerald-500/30 rounded-xl p-4 space-y-2">
                <h4 class="font-bold text-emerald-300 border-b border-slate-800 pb-1.5">🏭 อุตสาหกรรม 9 สาขา & ทรัพยากร 12 ชนิด (Supply Chain ${st.supplyChainHealthPct || 100}%)</h4>
                <div class="text-[11px] text-slate-300">ความเชี่ยวชาญ: <b>${st.industrialSpecialization || '-'}</b> • ภาระบริหาร/ส่งกำลัง: <b class="text-amber-300">${st.adminBurden || 8}% / ${st.logisticsBurden || 10}%</b></div>
                <div class="grid grid-cols-3 gap-1.5 bg-slate-950 p-2 rounded border border-slate-800 text-[10px]">
                  <div>พลเรือน: <b>${ind9.civilianIndustry || 75}</b></div>
                  <div>ป้องกันประเทศ: <b class="text-rose-300">${ind9.militaryIndustry || 75}</b></div>
                  <div>การบินอวกาศ: <b class="text-sky-300">${ind9.aerospaceIndustry || 70}</b></div>
                  <div>ต่อเรือ: <b>${ind9.shipbuilding || 70}</b></div>
                  <div>ยานยนต์: <b>${ind9.vehicleIndustry || 72}</b></div>
                  <div>อิเล็กทรอนิกส์: <b>${ind9.electronics || 75}</b></div>
                  <div>ชิป/เซมิฯ: <b class="text-cyan-300">${ind9.semiconductor || 68}</b></div>
                  <div>พลังงาน: <b class="text-amber-300">${ind9.energyIndustry ?? ind9.energy ?? 72}</b></div>
                  <div>เคมีภัณฑ์: <b>${ind9.chemicalIndustry || 70}</b></div>
                </div>
                <div class="grid grid-cols-4 gap-1 bg-slate-950 p-2 rounded border border-slate-800 text-[10px]">
                  <div>🛢️Oil: <b>${res12.oil || 50}</b></div>
                  <div>🔥Gas: <b>${res12.gas || 50}</b></div>
                  <div>⛏️Coal: <b>${res12.coal || 50}</b></div>
                  <div>⚙️Iron: <b>${res12.iron || 50}</b></div>
                  <div>🔌Cu: <b>${res12.copper || 50}</b></div>
                  <div>💎Rare: <b>${res12.rareEarths ?? res12.rareEarth ?? 50}</b></div>
                  <div>☢️U: <b>${res12.uranium || 40}</b></div>
                  <div>🌾Food: <b>${res12.foodGrain ?? res12.food ?? 70}</b></div>
                  <div>💧H2O: <b>${res12.water || 75}</b></div>
                  <div>🌲Wood: <b>${res12.timber || 60}</b></div>
                  <div>📟Chip: <b>${res12.semiconductors || 60}</b></div>
                  <div>🧪Chem: <b>${res12.chemicals ?? res12.industrialChemicals ?? 65}</b></div>
                </div>
              </div>

              <div class="bg-slate-900/90 border border-sky-500/30 rounded-xl p-4 space-y-2">
                <h4 class="font-bold text-sky-300 border-b border-slate-800 pb-1.5">🛰️ ความพร้อมรบ 12 มิติ · อวกาศ · ข่าวสาร & สถาบันวิจัย</h4>
                <div class="flex justify-between items-center bg-slate-950 p-2 rounded border border-slate-800">
                  <span>หลักนิยม: <b class="text-amber-300">${st.doctrineType || 'Combined Arms'}</b></span>
                  <span class="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">Readiness ${mr.overallScore || 88}%</span>
                </div>
                <div class="grid grid-cols-3 gap-1 bg-slate-950 p-2 rounded border border-slate-800 text-[10px]">
                  <div>กำลังพล: <b>${mr.personnelReadiness || 88}%</b></div>
                  <div>ยุทโธปกรณ์: <b>${mr.equipmentReadiness || 86}%</b></div>
                  <div>การฝึก: <b>${mr.training || 85}%</b></div>
                  <div>ขวัญ: <b>${mr.morale || 86}%</b></div>
                  <div>กระสุน: <b>${mr.ammunition || 85}%</b></div>
                  <div>เชื้อเพลิง: <b>${mr.fuel || 85}%</b></div>
                  <div>ซ่อมบำรุง: <b>${mr.maintenance || 86}%</b></div>
                  <div>บัญชาการ: <b>${mr.commandQuality || 85}%</b></div>
                  <div>ส่งกำลัง: <b>${mr.logisticsCapacity || 88}%</b></div>
                </div>
                <div class="bg-slate-950 p-2 rounded border border-slate-800 text-[11px] space-y-1">
                  <div>🛰️ <b>ดาวเทียมในวงโคจร:</b> ลาดตระเวน ${sp.reconSatellites || 0} • สื่อสาร ${sp.commsSatellites || 0} • นำร่อง ${sp.navSatellites || 0} • เตือนภัย ${sp.earlyWarningSatellites || 0} (โบนัสข่าวกรอง +${sp.intelBonusPct || 0}%)</div>
                  <div>📺 <b>ปฏิบัติการข่าวสาร:</b> แคมเปญ ${info.lastCampaignType || 'Standard'} • สนับสนุนสงคราม ${info.warSupport || 55}% • ชื่อเสียงการทูต ${info.diplomaticReputation || 70}</div>
                  ${insts.length > 0 ? `<div>🔬 <b>สถาบันวิจัย:</b> ${insts.map((ri) => entLink('institute:' + ri.id, ri.name)).join(', ')}</div>` : ''}
                </div>
                <div class="flex flex-wrap gap-1.5 pt-1">
                                    ${entLink(`powernet:${st.id}`, '🕸️ เปิดกราฟเครือข่ายอำนาจ (Power Network 2.0)', 'px-2.5 py-1 rounded bg-purple-600 hover:bg-purple-500 text-white font-bold text-[11px]')}
                </div>
              </div>
            </div>
            ${(() => {
    // PR-304: pre-hydrated by Engine.hydrateAllWorldSubsystems (zero UI read-path mutation)
              const net = Engine.analyzeStatePowerNetwork(world, st.id);
              const king = net?.kingmakerNpcId ? world.npcs[net.kingmakerNpcId] : null;
              const riv = net?.topRivalNpcId ? world.npcs[net.topRivalNpcId] : null;
              const brok = net?.brokerNpcId ? world.npcs[net.brokerNpcId] : null;
              const intelOps = (world.intelligenceOps || []).filter((op) => op.sponsorStateId === st.id || op.targetStateId === st.id).slice(0, 5);
              return `
              <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs mt-3">
                <div class="bg-slate-900/90 border border-purple-500/40 rounded-xl p-4 space-y-2">
                  <div class="flex justify-between items-center border-b border-slate-800 pb-1.5">
                    <h4 class="font-bold text-purple-300">🕸️ Power Network 2.0 & Government Stability 9 มิติ</h4>
                    ${entLink(`powernet:${st.id}`, 'ดูกราฟเต็ม ➔', 'text-sky-400 underline text-[11px]')}
                  </div>
                  <div class="grid grid-cols-2 gap-1.5 bg-slate-950 p-2.5 rounded border border-slate-800 text-[11px]">
                    <div>👑 ผู้นำทางการ (Formal/Real): <b>${net?.headFormalPower || 0} / <span class="text-emerald-400">${net?.headRealPower || 0}</span></b></div>
                    <div>🗝️ Kingmaker: ${king ? entLink(`person:${king.id}`, `${king.name} (${king.realInfluence})`) : '-'}</div>
                    <div>⚔️ คู่แข่งหลัก (Rival): ${riv ? entLink(`person:${riv.id}`, `${riv.name} (${riv.realInfluence})`) : '-'}</div>
                    <div>🤝 ตัวกลางประสาน (Broker): ${brok ? entLink(`person:${brok.id}`, `${brok.name}`) : '-'}</div>
                  </div>
                  <div class="grid grid-cols-3 gap-1 bg-slate-950 p-2 rounded border border-slate-800 text-[10px]">
                    <div>Gov Stab: <b>${st.stability}%</b></div>
                    <div>Coalition: <b>${st.coalitionStability || 75}%</b></div>
                    <div>Mil Loyalty: <b class="text-amber-300">${st.militaryLoyalty || 80}%</b></div>
                    <div>Bureaucracy: <b>${st.bureaucraticCompliance || 78}%</b></div>
                    <div>Approval: <b class="text-emerald-300">${st.approval}%</b></div>
                    <div>Legitimacy: <b class="text-sky-300">${st.legitimacy || 75}%</b></div>
                  </div>
                </div>
                <div class="bg-slate-900/90 border border-rose-500/40 rounded-xl p-4 space-y-2">
                  <h4 class="font-bold text-rose-300 border-b border-slate-800 pb-1.5">🕵️ ข่าวกรอง อิทธิพลต่างชาติ & ปฏิบัติการลับที่เกี่ยวข้อง</h4>
                  <div class="text-[11px] text-slate-300">ระดับต่อต้านข่าวกรอง (Counter-Intelligence): <b class="text-emerald-400">${st.counterIntelLevel || 68}%</b> • โครงสร้างกองทัพ: <b>${st.militaryScaleProfile || 'Regional Power'}</b></div>
                  <div class="space-y-1 max-h-32 overflow-y-auto">
                    ${intelOps.length === 0 ? '<div class="text-slate-500">ยังไม่มีปฏิบัติการข่าวกรองที่ตรวจพบ</div>' : intelOps.map((op) => `<div class="bg-slate-950 px-2.5 py-1.5 rounded border border-slate-800 flex justify-between items-center">
                      <span>${entLink(`intelop:${op.id}`, `🕵️ ${op.label}`)} (${op.sponsorStateId}➔${op.targetStateId})</span>
                      <span class="text-[10px] ${op.detected ? 'text-rose-400 font-bold' : 'text-emerald-400'}">${op.detected ? 'ถูกเปิดโปง!' : 'กำลังดำเนินการ'}</span>
                    </div>`).join('')}
                  </div>
                </div>
              </div>
              ${(() => {
    // PR-304: pre-hydrated by Engine.hydrateAllWorldSubsystems (zero UI read-path mutation)
                const cb = st.centralBank || {};
                const sd = st.sovereignDebt || {};
                const cbGov = cb.governorId ? world.npcs[cb.governorId] : null;
                return `
                <div class="bg-slate-900/90 border border-amber-500/40 rounded-xl p-4 space-y-2.5 text-xs mt-3">
                  <div class="flex flex-wrap justify-between items-center gap-2 border-b border-slate-800 pb-1.5">
                    <h4 class="font-bold text-amber-300">🏦 ระบบธนาคารกลาง อัตราดอกเบี้ย ค่าเงิน และหนี้สาธารณะ (${cb.bankName || cb.name || st.shortName})</h4>
                    <button type="button" data-jump-main-tab="finance" data-jump-state="${st.id}" class="px-2.5 py-1 rounded bg-amber-600 hover:bg-amber-500 text-white font-bold text-[11px]">🏦 เปิดหน้าต่างธนาคารกลาง & สงครามค่าเงินเต็มรูปแบบ ➔</button>
                  </div>
                  <div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-2 text-center">
                    <div class="bg-slate-950 p-2 rounded border border-slate-800"><div class="text-[10px] text-slate-400">สกุลเงิน / อัตราแลกเปลี่ยน</div><div class="font-bold text-emerald-400">${cb.currencyCode || 'USD'} (${cb.exchangeRateVsUSD || 1}/USD)</div></div>
                    <div class="bg-slate-950 p-2 rounded border border-slate-800"><div class="text-[10px] text-slate-400">ดัชนีความแข็งค่า</div><div class="font-bold ${(cb.exchangeRateIndex ?? cb.currencyStrengthIndex ?? 100) < 88 ? 'text-rose-400' : 'text-sky-300'}">${cb.exchangeRateIndex ?? cb.currencyStrengthIndex ?? 100} / 100</div></div>
                    <div class="bg-slate-950 p-2 rounded border border-slate-800"><div class="text-[10px] text-slate-400">ดอกเบี้ยนโยบาย / เงินเฟ้อ</div><div class="font-bold text-amber-300">${cb.interestRatePct || 3.5}% / ${cb.inflationPct || 2.5}%</div></div>
                    <div class="bg-slate-950 p-2 rounded border border-slate-800"><div class="text-[10px] text-slate-400">ทุนสำรอง FX / ทองคำ</div><div class="font-bold text-teal-300">$${cb.fxReservesB || 50}B / ${cb.goldTonnes ?? cb.goldReservesTons ?? 100}t</div></div>
                    <div class="bg-slate-950 p-2 rounded border border-slate-800"><div class="text-[10px] text-slate-400">หนี้สาธารณะ (%GDP)</div><div class="font-bold ${sd.debtToGdpPct > 100 ? 'text-rose-400' : 'text-white'}">$${sd.totalDebtB || 100}B (${sd.debtToGdpPct || 60}%)</div></div>
                    <div class="bg-slate-950 p-2 rounded border border-slate-800"><div class="text-[10px] text-slate-400">อันดับเครดิต / บอนด์ยีลด์</div><div class="font-bold text-purple-300">${sd.creditRating || 'A'} (${sd.bondYieldPct ?? sd.bondYield10YPct ?? 4.0}%)</div></div>
                  </div>
                  <div class="flex flex-wrap justify-between items-center gap-2 text-[11px] text-slate-300">
                    <div>ผู้ว่าการธนาคารกลาง: ${cbGov ? entLink(`person:${cbGov.id}`, `🏦 ${cbGov.name}`) : '-'} • ท่าทีการเงิน: <b class="text-sky-300">${cb.monetaryStance || 'NEUTRAL'}</b></div>
                    <div>เจ้าหนี้พันธบัตรรายใหญ่: ${Object.entries(sd.foreignCreditors || {}).map(([cId, amt]) => `${entLink(`state:${cId}`, world.states[cId]?.shortName || cId)} ($${amt}B)`).join(', ') || 'ในประเทศเป็นหลัก'}</div>
                  </div>
                </div>`;
              })()}`;
            })()}`;
          })()}
        </div>
      `;
    }

    // -----------------------------------------------------------------------
    // 3. CITY PAGE (city:<id>)
    // -----------------------------------------------------------------------
    else if (resolved.type === 'city') {
      const c = d;
      const st = world.states[c.stateId];
      const gov = c.governorId ? world.npcs[c.governorId] : null;
      const residents = Object.values(world.npcs).filter((n) => n.alive && (n.homeCityId === c.id || n.assignedNodeId === c.id));
      const cityCompanies = (world.companies || []).filter((co) => co.cityId === c.id);

      const editFormHtml = uiState.entityInlineEditMode
        ? `
        <div class="bg-indigo-950/60 border-2 border-indigo-500 rounded-xl p-4 space-y-3">
          <div class="text-xs font-bold text-indigo-300 uppercase">✏️ โหมดแก้ไขข้อมูลเมืองโดยตรง (Inline City Editor — บันทึกแล้วยังคงอยู่ที่หน้าเมือง ${c.name})</div>
          <div class="grid grid-cols-2 sm:grid-cols-6 gap-2.5 text-xs">
            <div><label class="text-slate-400 block mb-1">ประชากร (M)</label><input id="inpInlineCityPop" type="number" step="0.1" value="${c.popM}" class="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1 text-white" /></div>
            <div><label class="text-slate-400 block mb-1">Infra (0-100)</label><input id="inpInlineCityInfra" type="number" value="${c.infrastructure}" class="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1 text-sky-300 font-bold" /></div>
            <div><label class="text-slate-400 block mb-1">Econ (0-100)</label><input id="inpInlineCityEcon" type="number" value="${c.economy}" class="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1 text-emerald-300 font-bold" /></div>
            <div><label class="text-slate-400 block mb-1">กำลังพล</label><input id="inpInlineCityTroops" type="number" value="${c.troops}" class="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1 text-white" /></div>
            <div><label class="text-slate-400 block mb-1">เชื้อเพลิง (ตัน)</label><input id="inpInlineCityFuel" type="number" value="${c.supplies.fuel}" class="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1 text-amber-300" /></div>
            <div><label class="text-slate-400 block mb-1">กระสุน (ตัน)</label><input id="inpInlineCityAmmo" type="number" value="${c.supplies.ammo}" class="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1 text-rose-300" /></div>
          </div>
          <button id="btnSaveInlineCity" type="button" class="px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow">💾 บันทึกการแก้ไขเมือง ${c.name}</button>
        </div>`
        : '';

      bodyHtml = `
        <div class="space-y-4">
          ${editFormHtml}
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-4 text-xs">
            <div class="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
              <div>👑 รัฐต้นสังกัด: ${st ? entLink(`state:${st.id}`, `${st.flag || ''} ${st.name}`) : c.stateId}</div>
              <div>🧑 ผู้ปกครองเมือง (Governor): ${gov ? entLink(`person:${gov.id}`, gov.name) : 'ว่าง'}</div>
              <div>🏗️ โครงการพัฒนาเมือง: ${entLink(`project:${c.id}`, `${c.activeProject} (${c.projectProgress}%)`, 'text-emerald-300 hover:underline font-bold')}</div>
              <div>📍 พิกัดภูมิศาสตร์: (${c.x}, ${c.y}) • ภูมิประเทศ: ${c.terrain} • ${c.specialty || ''}</div>
                          </div>

            <div class="bg-slate-950 p-4 rounded-xl border border-slate-800 grid grid-cols-2 gap-2 text-center">
              <div class="bg-slate-900 p-2 rounded"><div class="text-[10px] text-slate-400">ประชากร</div><div class="font-bold text-white">${c.popM} ล้านคน</div></div>
              <div class="bg-slate-900 p-2 rounded"><div class="text-[10px] text-slate-400">Infra / Economy</div><div class="font-bold text-emerald-400">${c.infrastructure} / ${c.economy}</div></div>
              <div class="bg-slate-900 p-2 rounded"><div class="text-[10px] text-slate-400">กำลังพลรักษาเมือง</div><div class="font-bold text-sky-300">${c.troops.toLocaleString()} นาย</div></div>
              <div class="bg-slate-900 p-2 rounded"><div class="text-[10px] text-slate-400">เชื้อเพลิง / กระสุน</div><div class="font-bold text-amber-300">${c.supplies.fuel} / ${c.supplies.ammo} ตัน</div></div>
            </div>

            <div class="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-1.5">
              <div class="font-bold text-sky-300 border-b border-slate-800 pb-1">🧑 บุคคลและบริษัทในเมืองนี้ (${residents.length} คน)</div>
              <div class="max-h-36 overflow-y-auto space-y-1">
                ${residents.map((n) => `<div>${entLink(`person:${n.id}`, `🧑 ${n.name}`)} <span class="text-slate-400">(${n.positionTitle})</span></div>`).join('') || '<div class="text-slate-500">ไม่มี</div>'}
                ${cityCompanies.map((co) => `<div>${entLink(`company:${co.id}`, `🏭 ${co.name}`)}</div>`).join('')}
              </div>
            </div>
          </div>

          <!-- Patch v1.7.0 Deep City Profile: Tier, Archetype, 10 Facilities, Resource Output & Connected Trade/Logistics Routes -->
          ${(() => {
            const fac = c.facilities || {};
            const r = c.resources || c.resourceProduction || {};
            const routes = c.strategicRoutes || [];
            const linkedCamps = Object.values(world.camps).filter((cp) => cp.linkedCityId === c.id);
            return `
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-4 text-xs">
              <div class="bg-slate-950 p-4 rounded-xl border border-emerald-500/30 space-y-2">
                <div class="font-bold text-emerald-300 border-b border-slate-800 pb-1">🏙️ ระดับความสำคัญ & โครงสร้างเศรษฐกิจเมือง</div>
                <div>ระดับเมือง: <b class="text-amber-300">${c.tierLabel || ('Tier ' + (c.tier || 3))}</b></div>
                <div>รูปแบบเมือง (Archetype): <b class="text-sky-300">${c.archetype || 'Industrial City'}</b></div>
                <div>GDP เมือง: <b class="text-emerald-400">$${c.economicOutput || c.economy}B</b> • ความมั่นคงท้องถิ่น: <b>${c.stability || 82}%</b></div>
                <div>การเมืองท้องถิ่น: <b>${c.localFaction || 'กลุ่มบริหารพัฒนาเมือง'}</b> (ความไม่สงบ ${c.unrest || 10}%)</div>
                <div class="grid grid-cols-3 gap-1 bg-slate-900 p-2 rounded border border-slate-800 text-[10px]">
                  <div>อุตสาหกรรม: <b>${c.industry || 75}</b></div>
                  <div>การค้า: <b>${c.commerce || 75}</b></div>
                  <div>เกษตรกรรม: <b>${c.agriculture || 65}</b></div>
                  <div>การศึกษา: <b>${c.education || 78}</b></div>
                  <div>สาธารณสุข: <b>${c.health || 78}</b></div>
                  <div>พลังงาน: <b>${c.energy || 75}</b></div>
                </div>
              </div>

              <div class="bg-slate-950 p-4 rounded-xl border border-sky-500/30 space-y-2">
                <div class="font-bold text-sky-300 border-b border-slate-800 pb-1">🏭 นิคมอุตสาหกรรม ฐานการผลิต & คลังทรัพยากร</div>
                <div class="grid grid-cols-2 gap-1 bg-slate-900 p-2 rounded border border-slate-800 text-[11px]">
                  <div>✈️ สนามบิน: <b>ระดับ ${c.airport || 2}</b></div>
                  <div>⚓ ท่าเรือ: <b>${c.port ? 'ระดับ ' + c.port : 'ไม่มี (ทางบก)'}</b></div>
                  <div>🚄 รถไฟ/ราง: <b>ระดับ ${c.rail || 3}</b></div>
                  <div>🛣️ ถนนเชื่อมโยง: <b>${c.roadConnectivity || 80}/100</b></div>
                </div>
                <div class="flex flex-wrap gap-1 pt-1">
                  ${fac.university ? '<span class="px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 text-[10px]">🎓 มหาวิทยาลัยวิจัย</span>' : ''}
                  ${fac.semiconductorPlant ? '<span class="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 text-[10px]">📟 โรงงานเซมิคอนดักเตอร์</span>' : ''}
                  ${fac.tankFactory ? '<span class="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[10px]">🛡️ โรงงานรถถัง/ยานเกราะ</span>' : ''}
                  ${fac.aircraftFactory ? '<span class="px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 text-[10px]">✈️ โรงงานอากาศยาน</span>' : ''}
                  ${fac.shipyard ? '<span class="px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 text-[10px]">🚢 อู่ต่อเรือยุทธศาสตร์</span>' : ''}
                  ${fac.refinery ? '<span class="px-2 py-0.5 rounded bg-orange-500/20 text-orange-300 text-[10px]">🛢️ โรงกลั่นน้ำมัน</span>' : ''}
                  ${fac.logisticsHub ? '<span class="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px]">📦 ชุมทางโลจิสติกส์</span>' : ''}
                </div>
                <div class="text-[11px] text-slate-300 pt-1">
                  ⛏️ ผลผลิตทรัพยากรเด่น: น้ำมัน <b>${r.oil || 30}</b> • เหล็ก <b>${r.iron || 40}</b> • ชิป <b>${r.semiconductors || 40}</b> • อาหาร <b>${r.foodGrain ?? r.food ?? 65}</b>
                </div>
              </div>

              <div class="bg-slate-950 p-4 rounded-xl border border-amber-500/30 space-y-2">
                <div class="font-bold text-amber-300 border-b border-slate-800 pb-1">🛤️ โครงข่ายเส้นทางการค้า/ส่งกำลัง & ค่ายทหารที่เชื่อมโยง</div>
                <div class="space-y-1 max-h-28 overflow-y-auto">
                  ${routes.map((rt) => {
                    const dest = world.cities[rt.toCityId];
                    return `<div class="flex justify-between items-center bg-slate-900 px-2 py-1 rounded border border-slate-800 text-[11px]">
                      <span>➔ ${dest ? entLink('city:' + dest.id, dest.name.split(' (')[0]) : rt.toCityId}</span>
                      <span class="text-slate-400 text-[10px]">${rt.type} (${rt.distance} กม.)</span>
                    </div>`;
                  }).join('') || '<div class="text-slate-500">ไม่มีเส้นทางหลัก</div>'}
                </div>
                <div class="border-t border-slate-800 pt-1.5">
                  <div class="text-[11px] text-slate-400">🛡️ ฐานทัพที่พึ่งพาสายส่งกำลังจากเมืองนี้ (${linkedCamps.length} แห่ง):</div>
                  ${linkedCamps.map((cp) => `<div class="py-0.5">${entLink('camp:' + cp.id, '🛡️ ' + cp.name)}</div>`).join('') || '<div class="text-slate-500 text-[11px]">ไม่มีฐานทัพผูกตรง</div>'}
                </div>
              </div>
            </div>`;
          })()}
        </div>
      `;
    }

    // -----------------------------------------------------------------------
    // 4. PERSON / COMMANDER PAGE (person:<id>)
    // -----------------------------------------------------------------------
    else if (resolved.type === 'person') {
      const n = d;
      const st = world.states[n.stateId];
      const homeCity = n.homeCityId ? world.cities[n.homeCityId] : null;
      const assignedNode =
        (n.assignedNodeId && (world.cities[n.assignedNodeId] || world.camps[n.assignedNodeId] || world.carriers[n.assignedNodeId])) || null;
      const assignedUri = assignedNode
        ? world.cities[n.assignedNodeId]
          ? `city:${assignedNode.id}`
          : world.camps[n.assignedNodeId]
          ? `camp:${assignedNode.id}`
          : `carrier:${assignedNode.id}`
        : null;
      const dynId = `${n.stateId}_${n.lastName}`;

      const editFormHtml = uiState.entityInlineEditMode
        ? `
        <div class="bg-indigo-950/60 border-2 border-indigo-500 rounded-xl p-4 space-y-3">
          <div class="text-xs font-bold text-indigo-300 uppercase">✏️ โหมดแก้ไขตัวละครโดยตรง (Inline Person Editor — บันทึกแล้วยังคงอยู่ที่หน้า ${n.name})</div>
          <div class="grid grid-cols-2 sm:grid-cols-5 gap-2.5 text-xs">
            <div><label class="text-slate-400 block mb-1">อายุ</label><input id="inpInlineNpcAge" type="number" value="${n.age}" class="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1 text-white" /></div>
            <div><label class="text-slate-400 block mb-1">IQ (Intelligence)</label><input id="inpInlineNpcIq" type="number" value="${n.intelligence}" class="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1 text-sky-300 font-bold" /></div>
            <div><label class="text-slate-400 block mb-1">ความทะเยอทะยาน</label><input id="inpInlineNpcAmb" type="number" value="${n.personality.ambition}" class="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1 text-amber-300 font-bold" /></div>
            <div><label class="text-slate-400 block mb-1">ความรู้ทหาร</label><input id="inpInlineNpcMil" type="number" value="${n.knowledge.military}" class="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1 text-rose-300" /></div>
            <div><label class="text-slate-400 block mb-1">ความพึงพอใจ (%)</label><input id="inpInlineNpcSat" type="number" value="${n.satisfaction ?? 75}" class="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1 text-emerald-300" /></div>
          </div>
          <button id="btnSaveInlinePerson" type="button" class="px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow">💾 บันทึกข้อมูล ${n.name}</button>
        </div>`
        : '';

      bodyHtml = `
        <div class="space-y-4">
          ${editFormHtml}
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-4 text-xs">
            <div class="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
              <div class="text-sm font-bold text-amber-300 border-b border-slate-800 pb-1.5">🎖️ ข้อมูลสังกัดและเครือข่ายความสัมพันธ์</div>
              <div>👑 รัฐสังกัด: ${st ? entLink(`state:${st.id}`, `${st.flag || ''} ${st.name}`) : n.stateId}</div>
              <div>🏛️ ตำแหน่งปัจจุบัน: <b class="text-white">${n.positionTitle}</b> (Authority ${n.authority}/100, Tier ${n.tier})</div>
              <div>🏙️ เมืองภูมิลำเนา: ${homeCity ? entLink(`city:${homeCity.id}`, homeCity.name) : '-'}</div>
              <div>🛡️ หน่วย/สถานที่ประจำการ: ${assignedNode ? entLink(assignedUri, assignedNode.name) : '-'}</div>
              <div>👑 ตระกูลการเมือง: ${entLink(`dynasty:${dynId}`, `ตระกูล${n.lastName}`)}</div>
              <div>⚖️ กลุ่มอุดมการณ์: ${entLink(`faction:${n.faction}`, n.faction)}</div>
              <div class="pt-2 flex flex-wrap gap-1.5 border-t border-slate-800">
                                <button type="button" data-open-family-tree="${n.id}" class="px-2.5 py-1 rounded bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold">🌳 ผังตระกูล</button>
              </div>
            </div>

            <div class="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
              <div class="text-sm font-bold text-sky-300 border-b border-slate-800 pb-1.5">🧠 สมอง ความรู้ ประสบการณ์ & จิตวิทยามนุษย์</div>
              <div>💡 ความฉลาด (Intelligence): <b class="text-indigo-300">${n.intelligence}/100</b> • ผลงาน (Merit): <b class="text-emerald-400">${n.meritScore}/100</b></div>
              <div>📚 ความรู้: ทหาร <b>${n.knowledge.military}</b> | ส่งกำลัง <b>${n.knowledge.logistics}</b> | บริหาร <b>${n.knowledge.administration}</b> | การเมือง <b>${n.knowledge.politics}</b> | เศรษฐกิจ <b>${n.knowledge.economics}</b></div>
              <div>🎖️ ประสบการณ์ (${n.experience.yearsInService} ปี): รบจริง <b>${n.experience.combatExp}</b> | บัญชาการ <b>${n.experience.commandExp}</b> | บริหาร <b>${n.experience.governanceExp}</b></div>
              <div class="bg-slate-900 p-2.5 rounded border border-slate-800 space-y-1">
                <div>😊 ความพึงพอใจ: <b class="text-emerald-400">${n.satisfaction ?? 75}%</b> • 😠 ความคับข้องใจ: <b class="text-rose-400">${n.grievance ?? 25}%</b></div>
                <div class="text-amber-300">💭 <b>ความคิดในใจ:</b> "${n.humanThought || Engine.generateHumanThoughtText(world, n)}"</div>
              </div>
            </div>

            <div class="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
              <div class="text-sm font-bold text-emerald-300 border-b border-slate-800 pb-1.5">📜 ประวัติตำแหน่ง & ประวัติคดีและเหตุการณ์ชีวิต (Memories)</div>
              <div class="space-y-1 max-h-28 overflow-y-auto border-b border-slate-800 pb-2">
                ${(n.careerHistory || []).map((ch) => `<div class="text-[11px] flex justify-between bg-slate-900 px-2 py-1 rounded">
                  <span class="text-amber-300 font-mono">[ค.ศ. ${ch.year}]</span>
                  <span class="text-white font-semibold">${ch.title || ch.positionId}</span>
                </div>`).join('')}
              </div>
              <div class="max-h-32 overflow-y-auto space-y-1.5">
                ${(n.memories || []).map((m) => `<div class="border-l-2 border-sky-500 pl-2"><span class="text-sky-400 font-mono">[${m.year}]</span> ${linkifySimulationText(m.text)}</div>`).join('')}
              </div>
            </div>
          </div>

          ${renderHumanCoreInspectorV310(n)}

          <!-- Patch v1.7.0 Deep Person Dossier: 4 Career Tracks, Character Attributes, Ideologies & Personal Relationships -->
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-4 text-xs">
            <div class="bg-slate-950 p-4 rounded-xl border border-purple-500/30 space-y-2">
              <div class="font-bold text-purple-300 border-b border-slate-800 pb-1">📊 สายอาชีพทั้ง 4 ด้าน (Career Tracks) & คุณลักษณะผู้นำ</div>
              <div class="grid grid-cols-2 gap-1.5 bg-slate-900 p-2 rounded border border-slate-800">
                <div>🏛️ สายการเมือง: <b class="text-purple-300">${n.politicalTrack || 50}/100</b></div>
                <div>🪖 สายการทหาร: <b class="text-rose-300">${n.militaryTrack || 50}/100</b></div>
                <div>📋 สายบริหารรัฐกิจ: <b class="text-sky-300">${n.adminTrack || 50}/100</b></div>
                <div>💼 สายธุรกิจ/อุตสาหกรรม: <b class="text-emerald-300">${n.businessTrack || 50}/100</b></div>
              </div>
              <div class="grid grid-cols-4 gap-1 bg-slate-900 p-2 rounded border border-slate-800 text-[10px] text-center">
                <div>ภาวะผู้นำ<br><b class="text-white">${n.leadership || 70}</b></div>
                <div>การวางแผน<br><b class="text-sky-300">${n.planning || 70}</b></div>
                <div>บารมีจูงใจ<br><b class="text-amber-300">${n.charisma || 65}</b></div>
                <div>วินัย<br><b class="text-emerald-300">${n.discipline || 75}</b></div>
              </div>
            </div>

            <div class="bg-slate-950 p-4 rounded-xl border border-amber-500/30 space-y-2">
              <div class="font-bold text-amber-300 border-b border-slate-800 pb-1">🧭 อุดมการณ์ เป้าหมายชีวิต & สถานะครอบครัว</div>
              <div>อุดมการณ์การเมือง: <b class="text-white">${n.politicalIdeology || n.personality?.ideology || 'Realist'}</b></div>
              <div>หลักนิยมทางทหาร: <b class="text-rose-300">${n.militaryIdeology || 'Combined Arms'}</b></div>
              <div>แนวคิดเศรษฐกิจ: <b class="text-emerald-300">${n.economicIdeology || 'Industrial State-Guided'}</b></div>
              <div>🎓 การศึกษา: <b>${n.education?.academy || '-'}</b> (รุ่นปี ${n.education?.graduationYear || '-'})</div>
              <div>👨‍👩‍👧 ครอบครัว: ${n.family?.married ? `สมรสกับ <b>${n.family.spouseName}</b> (บุตร ${n.family.childrenCount || 0} คน)` : 'โสด'} • ทรัพย์สิน <b class="text-emerald-400">$${n.wealthM}M</b></div>
            </div>

            <div class="bg-slate-950 p-4 rounded-xl border border-sky-500/30 space-y-2">
              <div class="font-bold text-sky-300 border-b border-slate-800 pb-1">🤝 เครือข่ายความสัมพันธ์ส่วนบุคคล (Allies, Rivals & Mentors)</div>
              <div class="space-y-1.5 max-h-40 overflow-y-auto">
                ${(n.relationships || []).map((rel) => {
                  const target = world.npcs[rel.targetId];
                  if (!target) return '';
                  const isNeg = rel.strength < 0 || rel.type.includes('rival') || rel.type === 'enemy';
                  return `<div class="flex justify-between items-center bg-slate-900 px-2.5 py-1.5 rounded border border-slate-800">
                    <div>
                      ${entLink('person:' + target.id, '🧑 ' + target.name)}
                      <div class="text-[10px] text-slate-400">${target.positionTitle} • Trust ${rel.trust ?? 70}% • Loyalty ${rel.loyalty ?? 70}% (${rel.visibility || 'public'})</div>
                    </div>
                    <span class="px-2 py-0.5 rounded text-[10px] font-bold ${isNeg ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40' : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'}">${rel.type} (${rel.strength > 0 ? '+' : ''}${rel.strength})</span>
                  </div>`;
                }).join('') || '<div class="text-slate-500">ยังไม่มีข้อมูลความสัมพันธ์เด่นชัด</div>'}
              </div>
            </div>
          </div>

          <!-- Patch v2.0.0 Personal Power Model 2.0 (Formal Power != Real Power & 6 Power Sources Breakdown) -->
          ${(() => {
    // PR-304: pre-hydrated by Engine.hydrateAllWorldSubsystems (zero UI read-path mutation)
            const ps = n.powerSources || {};
            return `
            <div class="bg-slate-950 p-4 rounded-xl border border-rose-500/40 space-y-3 text-xs">
              <div class="flex flex-wrap justify-between items-center gap-2 border-b border-slate-800 pb-2">
                <div>
                  <span class="font-bold text-rose-300 text-sm">👑 Personal Power Network 2.0 (Formal Power ≠ Real Power)</span>
                  <span class="ml-2 text-slate-400">ตำแหน่งทางการ: <b class="text-white">${n.formalPosition}</b> (Formal Auth <b>${n.formalAuthority}</b>) vs อำนาจจริง (Real Influence <b class="text-emerald-400 text-sm">${n.realInfluence}</b>/100)</span>
                </div>
                <span class="px-2.5 py-0.5 rounded bg-slate-900 border border-slate-700 text-amber-300 font-mono">Sim LOD Tier ${n.simTier ?? 1}</span>
              </div>
              <div class="grid grid-cols-2 sm:grid-cols-6 gap-2 text-center">
                <div class="bg-slate-900 p-2 rounded border border-slate-800"><div class="text-[10px] text-slate-400">Political Power</div><div class="font-bold text-purple-300 text-sm">${n.politicalPower}</div></div>
                <div class="bg-slate-900 p-2 rounded border border-slate-800"><div class="text-[10px] text-slate-400">Military Influence</div><div class="font-bold text-rose-300 text-sm">${n.militaryInfluence}</div></div>
                <div class="bg-slate-900 p-2 rounded border border-slate-800"><div class="text-[10px] text-slate-400">Economic Influence</div><div class="font-bold text-emerald-300 text-sm">${n.economicInfluence}</div></div>
                <div class="bg-slate-900 p-2 rounded border border-slate-800"><div class="text-[10px] text-slate-400">Bureaucratic</div><div class="font-bold text-sky-300 text-sm">${n.bureaucraticInfluence}</div></div>
                <div class="bg-slate-900 p-2 rounded border border-slate-800"><div class="text-[10px] text-slate-400">Network Power</div><div class="font-bold text-amber-300 text-sm">${n.networkPower}</div></div>
                <div class="bg-slate-900 p-2 rounded border border-slate-800"><div class="text-[10px] text-slate-400">Faction Power</div><div class="font-bold text-cyan-300 text-sm">${n.factionPower}</div></div>
              </div>
              <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 bg-slate-900 p-2.5 rounded border border-slate-800 text-[11px]">
                <div>ความสามารถ (Competence): <b>${n.competence}</b></div>
                <div>ยุทธศาสตร์ (Strategic): <b>${n.strategicAbility}</b></div>
                <div>การทูต (Diplomatic): <b>${n.diplomaticAbility}</b></div>
                <div>ข่าวกรอง (Intelligence): <b>${n.intelligenceAbility}</b></div>
                <div>ชื่อเสียง (Reputation): <b class="text-amber-300">${n.reputation}</b></div>
                <div>ความชอบธรรม (Legitimacy): <b class="text-emerald-300">${n.legitimacy}</b></div>
                <div>ความกลัว (Fear): <b class="text-rose-300">${n.fear}</b></div>
                <div>ความเสี่ยงทุจริต: <b>${n.corruptionRisk}%</b></div>
              </div>
              <div class="bg-slate-900 p-2.5 rounded border border-slate-800 space-y-1">
                <div class="font-bold text-sky-300">🔍 ทำไม ${n.name} จึงมีอำนาจระดับนี้ & การตัดสินใจล่าสุด (Debug Breakdown):</div>
                ${(n.whyPowerBreakdown || []).map((line) => `<div class="text-slate-300">• ${line}</div>`).join('')}
                <div class="text-amber-300 pt-1">🎯 <b>การตัดสินใจล่าสุด (Decision Engine):</b> ${n.lastDecisionText || '-'}</div>
              </div>
            </div>`;
          })()}
        </div>
      `;
    }

    // -----------------------------------------------------------------------
    // 5. ARMY PAGE (Part 9 & Part 30: Sub-tabs Overview | Units | Command | Equipment | Logistics | Operations | History)
    // -----------------------------------------------------------------------
    else if (resolved.type === 'army') {
    // PR-304: pre-hydrated by Engine.hydrateAllWorldSubsystems (zero UI read-path mutation)
      const ar = d;
      const st = world.states[ar.stateId];
      const cmd = ar.commanderId ? world.npcs[ar.commanderId] : null;
      const depCmd = ar.deputyCommanderId ? world.npcs[ar.deputyCommanderId] : null;
      const cos = ar.chiefOfStaffId ? world.npcs[ar.chiefOfStaffId] : null;
      const logOff = ar.logisticsOfficerId ? world.npcs[ar.logisticsOfficerId] : null;
      const intOff = ar.intelOfficerId ? world.npcs[ar.intelOfficerId] : null;
      const units = (ar.unitIds || []).map((uId) => world.militaryUnits[uId]).filter(Boolean);
      const camps = (ar.campIds || []).map((cId) => world.camps[cId]).filter(Boolean);
      const carriers = (ar.carrierIds || []).map((cId) => world.carriers[cId]).filter(Boolean);
      const subTab = uiState.armyPageSubTab || 'overview';

      const inlineArmyEditHtml = uiState.entityInlineEditMode
        ? `
        <div class="bg-indigo-950/60 border-2 border-indigo-500 rounded-xl p-3.5 space-y-2.5 text-xs">
          <div class="font-bold text-indigo-300 uppercase">✏️ แก้ไขข้อมูลกองทัพ (${ar.name}) — บันทึกแล้วยังคงอยู่ที่หน้ากองทัพนี้</div>
          <div class="grid grid-cols-2 sm:grid-cols-5 gap-2">
            <div><label class="text-slate-400 block">กำลังพลหลัก</label><input id="inpInlineArmyTroops" type="number" value="${ar.troops}" class="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1 text-white font-bold" /></div>
            <div><label class="text-slate-400 block">ความพร้อมรบ (%)</label><input id="inpInlineArmyReadiness" type="number" value="${ar.readiness}" class="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1 text-emerald-300 font-bold" /></div>
            <div><label class="text-slate-400 block">ขวัญกำลังใจ (%)</label><input id="inpInlineArmyMorale" type="number" value="${ar.morale}" class="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1 text-sky-300 font-bold" /></div>
            <div><label class="text-slate-400 block">การฝึกศึกษา (%)</label><input id="inpInlineArmyTraining" type="number" value="${ar.training}" class="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1 text-amber-300 font-bold" /></div>
            <div><label class="text-slate-400 block">กำลังสำรอง</label><input id="inpInlineArmyReserve" type="number" value="${ar.reserveTroops}" class="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1 text-white" /></div>
          </div>
          <button id="btnSaveInlineArmy" type="button" class="px-4 py-1.5 rounded bg-emerald-600 hover:bg-emerald-500 text-white font-bold">💾 บันทึกการแก้ไขกองทัพ</button>
        </div>`
        : '';

      const tabsDef = [
        { id: 'overview', label: '📋 Overview' },
        { id: 'units', label: `🚩 Units (${units.length})` },
        { id: 'command', label: '🎖️ Command & Staff' },
        { id: 'equipment', label: '🧰 Equipment' },
        { id: 'logistics', label: '🚛 Logistics & Medical' },
        { id: 'operations', label: '⚔️ Operations & Recon' },
        { id: 'history', label: '📜 History' }
      ];

      let tabContentHtml = '';
      if (subTab === 'overview') {
        tabContentHtml = `
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-3">
            <div class="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-1.5">
              <div class="font-bold text-amber-300 border-b border-slate-800 pb-1">🪖 ข้อมูลหลักและผู้บังคับบัญชา</div>
              <div>ประเทศ/รัฐ: ${st ? entLink(`state:${st.id}`, `${st.flag || ''} ${st.name}`) : ar.stateId}</div>
              <div>เหล่าทัพ: <b>${ar.branch}</b> • กองทัพเรือ: ${entLink(`navy:${ar.stateId}`, `กองทัพเรือ ${ar.stateId}`)} • กองทัพอากาศ: ${entLink(`airforce:${ar.stateId}`, `กองทัพอากาศ ${ar.stateId}`)}</div>
              <div>ผู้บัญชาการ (Commander): ${cmd ? entLink(`person:${cmd.id}`, cmd.name) : '-'}</div>
              <div>รองผู้บัญชาการ (Deputy): ${depCmd ? entLink(`person:${depCmd.id}`, depCmd.name) : '-'}</div>
              <div>เสนาธิการ (Chief of Staff): ${cos ? entLink(`person:${cos.id}`, cos.name) : '-'}</div>
              <div>ที่ตั้งปัจจุบัน (Location): <b>${ar.currentLocationName}</b></div>
              <div>ค่ายทหารในควบคุม: ${camps.map((c) => entLink(`camp:${c.id}`, c.name)).join(', ') || '-'}</div>
            </div>
            <div class="bg-slate-950 p-3.5 rounded-xl border border-slate-800 grid grid-cols-2 gap-2 text-center">
              <div class="bg-slate-900 p-2 rounded"><div class="text-[10px] text-slate-400">กำลังพลประจำการ / สำรอง</div><div class="font-bold text-white">${(Number(ar.troops) || 0).toLocaleString()} / ${(Number(ar.reserveTroops) || 0).toLocaleString()}</div></div>
              <div class="bg-slate-900 p-2 rounded"><div class="text-[10px] text-slate-400">Readiness / Morale</div><div class="font-bold text-emerald-400">${ar.readiness ?? 90}% / ${ar.morale ?? 85}%</div></div>
              <div class="bg-slate-900 p-2 rounded"><div class="text-[10px] text-slate-400">Experience / Training</div><div class="font-bold text-sky-300">${ar.experience ?? 80}% / ${ar.training ?? 85}%</div></div>
              <div class="bg-slate-900 p-2 rounded"><div class="text-[10px] text-slate-400">Maintenance / Medical</div><div class="font-bold text-amber-300">${ar.maintenance ?? 90}% / ${ar.medicalSupport ?? 88}%</div></div>
              <div class="bg-slate-900 p-2 rounded"><div class="text-[10px] text-slate-400">Tanks / APC-IFV</div><div class="font-bold text-white">${ar.equipmentSummary?.tanks ?? 0} / ${ar.equipmentSummary?.apcs ?? 0}</div></div>
              <div class="bg-slate-900 p-2 rounded"><div class="text-[10px] text-slate-400">Artillery / SAM / Air</div><div class="font-bold text-rose-300">${ar.equipmentSummary?.artillery ?? 0} / ${ar.equipmentSummary?.airDefense ?? 0} / ${ar.equipmentSummary?.aircraft ?? 0}</div></div>
            </div>
            <div class="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-1.5">
              <div class="font-bold text-sky-300 border-b border-slate-800 pb-1">⚔️ ภารกิจ ยุทธการ และสถานะปัจจุบัน</div>
              <div>สถานะวางกำลัง: <span class="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">${ar.deploymentStatus || '-'}</span></div>
              <div>ภารกิจปัจจุบัน (Current Mission): <b class="text-white">${ar.currentMission || '-'}</b></div>
              <div>ยุทธการ (Operation): <b class="text-amber-300">${ar.currentOperation || '-'}</b></div>
              <div>สงครามที่เกี่ยวข้อง: ${ar.currentWarId ? entLink(`war:${ar.currentWarId}`, world.wars.find((w) => w.id === ar.currentWarId)?.name || ar.currentWarId, 'text-rose-400 font-bold underline') : '<span class="text-slate-400">ไม่ได้อยู่ในภาวะสงคราม</span>'}</div>
              <div>เชื้อเพลิง: <b>${(Number(ar.logisticsSummary?.fuel) || 0).toLocaleString()} ตัน</b> • กระสุน: <b>${(Number(ar.logisticsSummary?.ammo) || 0).toLocaleString()} ตัน</b></div>
            </div>
          </div>
        `;
      } else if (subTab === 'units') {
        tabContentHtml = `
          <div class="space-y-3">
            <div class="bg-slate-950 p-3 rounded-xl border border-slate-800">
              <div class="font-bold text-amber-300 mb-1">🏛️ โครงสร้างการจัดหน่วยตามหลักนิยมของ ${st ? st.name : ar.stateId} (${ar.doctrine})</div>
              <div class="flex flex-wrap gap-1.5 text-[11px]">
                ${(st?.militaryHierarchy || []).map((lvl, i) => `<span class="px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-slate-200">${i + 1}. ${lvl}</span>`).join(' ➔ ')}
              </div>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
              ${units.map((u) => `
                <div class="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-1.5">
                  <div class="flex justify-between items-center">
                    ${entLink(`unit:${u.id}`, `🚩 ${u.name}`, 'text-sm font-bold text-sky-400 hover:underline')}
                    <span class="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">${(Number(u.troops) || 0).toLocaleString()} นาย</span>
                  </div>
                  <div class="text-slate-400">สังกัด: <b>${u.corpsName || '-'}</b> • ค่ายที่ตั้ง: ${entLink(`camp:${u.campId}`, world.camps[u.campId]?.name || u.campId)}</div>
                  <div class="text-slate-300">ผบ.หน่วย: ${u.commanderId && world.npcs[u.commanderId] ? entLink(`person:${u.commanderId}`, world.npcs[u.commanderId].name) : '-'} • ยุทโธปกรณ์: ${entLink(`equipment:${u.primaryModelId}`, u.primaryModelId)} + ${entLink(`equipment:${u.secondaryModelId}`, u.secondaryModelId)}</div>
                  <div class="text-[11px] text-slate-400">หน่วยรอง: ${u.regimentsCount ?? 3} กรม (${(u.brigades || []).join(', ')}) • ${u.battalionsCount ?? 9} กองพัน • ${u.companiesCount ?? 27} กองร้อย • ${u.platoonsCount ?? 81} หมวด • ${u.squadsCount ?? 243} หมู่</div>
                </div>
              `).join('')}
            </div>
          </div>
        `;
      } else if (subTab === 'command') {
        tabContentHtml = `
          <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div class="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-2">
              <div class="font-bold text-amber-300">🎖️ คณะผู้บังคับบัญชาและเสนาธิการ (HQ Staff)</div>
              <div>ผู้บัญชาการกองทัพ: ${cmd ? entLink(`person:${cmd.id}`, `🎖️ ${cmd.name} (IQ ${cmd.intelligence}, Mil ${cmd.knowledge.military})`) : '-'}</div>
              <div>รองผู้บัญชาการ: ${depCmd ? entLink(`person:${depCmd.id}`, `🎖️ ${depCmd.name}`) : '-'}</div>
              <div>เสนาธิการกองทัพ (Chief of Staff): ${cos ? entLink(`person:${cos.id}`, `🎖️ ${cos.name}`) : '-'}</div>
              <div>ฝ่ายส่งกำลังบำรุง (G-4 Logistics): ${logOff ? entLink(`person:${logOff.id}`, `🚚 ${logOff.name}`) : '-'}</div>
              <div>ฝ่ายข่าวกรองและลาดตระเวน (G-2 Intel): ${intOff ? entLink(`person:${intOff.id}`, `🕵️ ${intOff.name}`) : '-'}</div>
            </div>
            <div class="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-2">
              <div class="font-bold text-sky-300">👥 กำลังพล กองหนุน และทหารช่าง/สารวัตรทหาร</div>
              <div>กำลังพลประจำการ (Active Manpower): <b class="text-white">${ar.troops.toLocaleString()} นาย</b></div>
              <div>กำลังพลสำรองพร้อมเรียกพล (Reserve Pool): <b class="text-emerald-400">${ar.reserveTroops.toLocaleString()} นาย</b></div>
              <div>กำลังพลทดแทน (Replacement Troops): <b class="text-sky-300">${ar.replacementPool.toLocaleString()} นาย</b></div>
              <div>หน่วยทหารช่างสนาม (Combat Engineers): <b>${ar.engineersCount.toLocaleString()} นาย</b></div>
              <div>สารวัตรทหาร (Military Police): <b>${ar.militaryPoliceCount.toLocaleString()} นาย</b></div>
            </div>
            <div class="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-2">
              <div class="font-bold text-emerald-300">📡 การสื่อสาร ข่าวกรอง และความพร้อม HQ</div>
              <div>ความสมบูรณ์ข่ายสื่อสาร (Comms Integrity): <b class="text-emerald-400">${ar.commsIntegrity}%</b></div>
              <div>ระดับการลาดตระเวน (Reconnaissance): <b class="text-sky-300">${ar.reconLevel}/100</b></div>
              <div>ความคลาดเคลื่อนข่าวกรองข้าศึก (Uncertainty): <b class="text-amber-300">±${ar.intelUncertaintyPct}%</b></div>
              <div>ความเหนื่อยล้าของหน่วย (Fatigue): <b>${ar.fatigue}%</b></div>
            </div>
          </div>
        `;
      } else if (subTab === 'equipment') {
        const eqCards = [];
        camps.forEach((cp) => {
          Object.keys(cp.equipment || {}).forEach((cat) => {
            Object.entries(cp.equipment[cat] || {}).forEach(([mId, cnt]) => {
              if (cnt > 0) {
                const sp = Engine.findEquipmentSpec(mId);
                const rType = cat === 'aircraft' ? 'aircraft' : cat === 'ships' ? 'ship' : 'equipment';
                eqCards.push(`<div class="bg-slate-900 p-2.5 rounded-lg border border-slate-800 flex justify-between items-center">
                  <div>
                    ${entLink(`${rType}:${mId}`, `${rType === 'aircraft' ? '✈️' : '🚜'} ${sp ? sp.name : mId}`)}
                    <div class="text-[10px] text-slate-400">ประจำการ ณ ${entLink(`camp:${cp.id}`, cp.name)}</div>
                  </div>
                  <span class="font-bold text-amber-300">${cnt} ระบบ/คัน</span>
                </div>`);
              }
            });
          });
        });
        tabContentHtml = `
          <div class="space-y-3">
            <div class="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center bg-slate-950 p-3 rounded-xl border border-slate-800">
              <div><div class="text-[10px] text-slate-400">Tanks</div><div class="font-bold text-white">${ar.equipmentSummary.tanks}</div></div>
              <div><div class="text-[10px] text-slate-400">APC / IFV</div><div class="font-bold text-white">${ar.equipmentSummary.apcs}</div></div>
              <div><div class="text-[10px] text-slate-400">Artillery</div><div class="font-bold text-white">${ar.equipmentSummary.artillery}</div></div>
              <div><div class="text-[10px] text-slate-400">Air Defense</div><div class="font-bold text-white">${ar.equipmentSummary.airDefense}</div></div>
              <div><div class="text-[10px] text-slate-400">Aircraft / Helo</div><div class="font-bold text-sky-400">${ar.equipmentSummary.aircraft}</div></div>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">${eqCards.join('') || '<div class="text-slate-500">ไม่มียุทโธปกรณ์</div>'}</div>
          </div>
        `;
      } else if (subTab === 'logistics') {
        tabContentHtml = `
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div class="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-2">
              <div class="font-bold text-amber-300">🚛 คลังยุทธปัจจัยและการซ่อมบำรุง (Supplies, Maintenance & Repair)</div>
              <div>⛽ เชื้อเพลิง (Fuel): <b class="text-amber-300">${ar.logisticsSummary.fuel.toLocaleString()} ตัน</b></div>
              <div>💣 กระสุนและจรวด (Ammunition): <b class="text-rose-300">${ar.logisticsSummary.ammo.toLocaleString()} ตัน</b></div>
              <div>🥫 เสบียงอาหาร (Supplies & Rations): <b class="text-emerald-300">${ar.logisticsSummary.supplies.toLocaleString()} ตัน</b></div>
              <div>🔧 อะไหล่ซ่อมบำรุง (Spare Parts): <b class="text-sky-300">${ar.logisticsSummary.spareParts.toLocaleString()} ตัน</b></div>
              <div>🏥 เวชภัณฑ์และการแพทย์สนาม (Medical Support): <b class="text-teal-300">${ar.medicalSupport}% (${ar.logisticsSummary.medicalSupplies} ตัน)</b></div>
              <div>🛠️ อัตราซ่อมบำรุงพร้อมรบ (Maintenance & Repair): <b>${ar.maintenance}%</b></div>
            </div>
            <div class="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-2">
              <div class="font-bold text-sky-300">🏕️ ค่ายทหารและฐานส่งกำลังบำรุงในสังกัด (${camps.length} แห่ง)</div>
              ${camps.map((c) => `<div class="p-2 bg-slate-900 rounded border border-slate-800 flex justify-between">
                ${entLink(`camp:${c.id}`, `🛡️ ${c.name}`)}
                <span class="text-emerald-400">เสบียง ${c.daysOfSupply} วัน (พร้อมรบ ${c.readiness}%)</span>
              </div>`).join('')}
            </div>
          </div>
        `;
      } else if (subTab === 'operations') {
        const stateBattles = Object.values(world.battles || {}).filter((b) => b.attackerArmyId === ar.id || b.defenderArmyId === ar.id);
        tabContentHtml = `
          <div class="space-y-3">
            <div class="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-1.5">
              <div class="font-bold text-rose-300">⚔️ แผนยุทธการ การวางกำลัง และการลาดตระเวน</div>
              <div>สถานะการวางกำลัง (Deployment Status): <b class="text-emerald-400">${ar.deploymentStatus}</b></div>
              <div>ภารกิจปัจจุบัน (Current Mission): <b>${ar.currentMission}</b></div>
              <div>แผนยุทธการ (Operation): <b>${ar.currentOperation}</b></div>
              <div>สงครามปัจจุบัน: ${ar.currentWarId ? entLink(`war:${ar.currentWarId}`, ar.currentWarId, 'text-rose-400 font-bold underline') : 'ไม่มี'}</div>
            </div>
            <div class="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-2">
              <div class="font-bold text-amber-300">💥 สมรภูมิและการรบที่กองทัพนี้เข้าร่วม (${stateBattles.length} ครั้ง)</div>
              ${stateBattles.map((b) => `<div class="p-2 bg-slate-900 rounded border border-slate-800 flex justify-between items-center">
                ${entLink(`battle:${b.id}`, `💥 ${b.name} (${b.date})`)}
                <span class="text-[11px] text-amber-300">${b.result}</span>
              </div>`).join('') || '<div class="text-slate-500">ยังไม่มีสมรภูมิที่เข้าร่วม</div>'}
            </div>
          </div>
        `;
      } else {
        tabContentHtml = `
          <div class="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-1.5">
            <div class="font-bold text-sky-300 mb-2">📜 ประวัติหน่วยและบันทึกปฏิบัติการของ ${ar.name}</div>
            ${(ar.historyLog || []).map((h) => `<div class="py-1 border-b border-slate-800">${linkifySimulationText(h)}</div>`).join('')}
          </div>
        `;
      }

      bodyHtml = `
        <div class="space-y-3 text-xs">
          ${inlineArmyEditHtml}
          <div class="flex flex-wrap gap-1.5 bg-slate-950 p-2 rounded-xl border border-slate-800">
            ${tabsDef.map((t) => `
              <button type="button" data-army-subtab="${t.id}" class="px-3 py-1.5 rounded-lg font-bold transition ${
                subTab === t.id ? 'bg-sky-600 text-white shadow' : 'bg-slate-900 hover:bg-slate-800 text-slate-300'
              }">${t.label}</button>
            `).join('')}
          </div>
          ${tabContentHtml}
        </div>
      `;
    } else if (resolved.type === 'unit') {
    // PR-304: pre-hydrated by Engine.hydrateAllWorldSubsystems (zero UI read-path mutation)
      const u = d;
      const st = world.states[u.stateId];
      const ar = world.armies[u.armyId];
      const cp = world.camps[u.campId];
      const cmd = u.commanderId ? world.npcs[u.commanderId] : null;

      bodyHtml = `
        <div class="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3 text-xs">
          <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div class="space-y-1.5">
              <div class="font-bold text-amber-300 border-b border-slate-800 pb-1">🚩 สายการบังคับบัญชาของหน่วย</div>
              <div>👑 รัฐต้นสังกัด: ${st ? entLink(`state:${st.id}`, `${st.flag || ''} ${st.name}`) : u.stateId}</div>
              <div>🪖 กองทัพต้นสังกัด: ${ar ? entLink(`army:${ar.id}`, ar.name) : u.armyId}</div>
              <div>🏛️ กองทัพน้อย (Corps): <b>${u.corpsName || '-'}</b></div>
              <div>🛡️ ค่ายทหาร/ฐานที่ตั้ง: ${cp ? entLink(`camp:${cp.id}`, cp.name) : u.campId}</div>
              <div>🎖️ ผู้บัญชาการกองพล: ${cmd ? entLink(`person:${cmd.id}`, cmd.name) : '-'}</div>
            </div>
            <div class="space-y-1.5">
              <div class="font-bold text-sky-300 border-b border-slate-800 pb-1">👥 กำลังพล ความพร้อม และยุทโธปกรณ์</div>
              <div>กำลังพลประจำกองพล: <b class="text-emerald-400">${u.troops.toLocaleString()} นาย</b> (${u.unitType})</div>
              <div>ความพร้อมรบ: <b>${u.readiness || 91}%</b> • ขวัญกำลังใจ: <b>${u.morale || 88}%</b> • การฝึก: <b>${u.training || 86}%</b></div>
              <div>ยุทโธปกรณ์หลัก: ${entLink(`equipment:${u.primaryModelId}`, u.primaryModelId)}</div>
              <div>ยุทโธปกรณ์รอง: ${entLink(`equipment:${u.secondaryModelId}`, u.secondaryModelId)}</div>
              <div>สถานะวางกำลัง: <b class="text-amber-300">${u.deploymentStatus || 'Ready'}</b></div>
            </div>
            <div class="space-y-1.5">
              <div class="font-bold text-emerald-300 border-b border-slate-800 pb-1">🛡️ หน่วยรองในสังกัด (Brigade ➔ Squad)</div>
              <div>กองพลน้อย/กรมผสม: <b>${(u.brigades || []).join(', ')}</b></div>
              <div>อัตราจัดหน่วยย่อย: <b>${u.regimentsCount || 3} กรม • ${u.battalionsCount || 9} กองพัน • ${u.companiesCount || 27} กองร้อย • ${u.platoonsCount || 81} หมวด • ${u.squadsCount || 243} หมู่</b></div>
              <div class="pt-1 border-t border-slate-800 text-amber-300">⚔️ <b>Combat Power 2.0: ${u.combatPower || 1200}</b> (${u.commanderEffectSummary || ''})</div>
              <div class="text-[11px] text-slate-300">คล่องตัว (Mobility): <b>${u.mobility || 82}%</b> • เสบียง/กระสุน/น้ำมัน: <b>${u.supply || 88}%/${u.ammunition || 88}%/${u.fuel || 88}%</b> • การสูญเสีย (Attrition): <b class="text-rose-300">${u.attritionRatePct || 0.2}%</b></div>
            </div>
          </div>
        </div>
      `;
    }

    // -----------------------------------------------------------------------
    // 5B. NAVY PAGE (navy:<stateId> — Part 11) & AIR FORCE PAGE (airforce:<stateId> — Part 12)
    // -----------------------------------------------------------------------
    else if (resolved.type === 'navy') {
    // PR-304: pre-hydrated by Engine.hydrateAllWorldSubsystems (zero UI read-path mutation)
      const nv = d;
      const st = world.states[nv.stateId];
      const cmd = nv.commanderId ? world.npcs[nv.commanderId] : null;
      const baseCity = nv.navalBaseCityId ? world.cities[nv.navalBaseCityId] : null;
      const csgs = (nv.carrierGroupIds || []).map((id) => world.carriers[id]).filter(Boolean);
      const ships = (nv.shipIds || []).map((id) => world.ships[id]).filter(Boolean);

      bodyHtml = `
        <div class="space-y-4 text-xs">
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-3">
            <div class="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-1.5">
              <div class="font-bold text-amber-300 border-b border-slate-800 pb-1">⚓ ข้อมูลกองทัพเรือและฐานทัพเรือ</div>
              <div>ประเทศ/รัฐ: ${st ? entLink(`state:${st.id}`, `${st.flag || ''} ${st.name}`) : nv.stateId}</div>
              <div>กองเรือหลัก (Fleet): <b class="text-white">${nv.fleetName}</b></div>
              <div>ผู้บัญชาการทหารเรือ: ${cmd ? entLink(`person:${cmd.id}`, cmd.name) : '-'}</div>
              <div>ฐานทัพเรือหลัก (Naval Base): ${baseCity ? entLink(`city:${baseCity.id}`, baseCity.name) : '-'}</div>
              <div>ภารกิจปัจจุบัน (Mission): <b class="text-sky-300">${nv.currentMission}</b></div>
            </div>
            <div class="bg-slate-950 p-3.5 rounded-xl border border-slate-800 grid grid-cols-3 gap-2 text-center">
              <div class="bg-slate-900 p-2 rounded"><div class="text-[10px] text-slate-400">Carriers (CSG)</div><div class="font-bold text-amber-300">${nv.summaryCounts.carriers}</div></div>
              <div class="bg-slate-900 p-2 rounded"><div class="text-[10px] text-slate-400">Destroyers / Frigates</div><div class="font-bold text-sky-300">${nv.summaryCounts.destroyers} / ${nv.summaryCounts.frigates}</div></div>
              <div class="bg-slate-900 p-2 rounded"><div class="text-[10px] text-slate-400">Submarines</div><div class="font-bold text-emerald-300">${nv.summaryCounts.submarines}</div></div>
              <div class="bg-slate-900 p-2 rounded"><div class="text-[10px] text-slate-400">Amphibious / Transport</div><div class="font-bold text-white">${nv.summaryCounts.amphibiousShips} / ${nv.summaryCounts.transportShips}</div></div>
              <div class="bg-slate-900 p-2 rounded"><div class="text-[10px] text-slate-400">Supply Ships (AOE)</div><div class="font-bold text-purple-300">${nv.summaryCounts.supplyShips}</div></div>
              <div class="bg-slate-900 p-2 rounded"><div class="text-[10px] text-slate-400">Readiness / Maint</div><div class="font-bold text-emerald-400">${nv.readiness}% / ${nv.maintenance}%</div></div>
            </div>
            <div class="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-1.5">
              <div class="font-bold text-sky-300 border-b border-slate-800 pb-1">⛽ ส่งกำลังบำรุงทางทะเล (Naval Logistics)</div>
              <div>เชื้อเพลิงกองเรือรวม: <b class="text-amber-300">${nv.fuel.toLocaleString()} ตัน</b></div>
              <div>อมภัณฑ์และขีปนาวุธเรือ: <b class="text-rose-300">${nv.ammo.toLocaleString()} ตัน</b></div>
              <div>กองเรือเฉพาะกิจ (Task Forces): <b>${csgs.length} กองเรือบรรทุกเครื่องบิน</b></div>
            </div>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div class="bg-slate-900/90 border border-slate-800 rounded-xl p-3.5 space-y-2">
              <h3 class="text-sm font-bold text-amber-300 border-b border-slate-800 pb-1.5">🛳️ กองเรือบรรทุกเครื่องบิน (Carrier Strike Groups — คลิกเพื่อเปิดหน้า CSG)</h3>
              ${csgs.map((c) => `<div class="p-2.5 bg-slate-950 rounded-lg border border-amber-500/40 flex justify-between items-center">
                <div>
                  ${entLink(`carrier:${c.id}`, `🛳️ ${c.name}`, 'font-bold text-amber-300 hover:underline')}
                  <div class="text-[11px] text-slate-400">ผบ.: ${c.commanderId && world.npcs[c.commanderId] ? entLink(`person:${c.commanderId}`, world.npcs[c.commanderId].name) : '-'} • เครื่องบิน ${Engine.getCarrierAircraftTotal(c)}/${c.deckCapacity} ลำ</div>
                </div>
                <span class="text-emerald-400 font-bold">พร้อมรบ ${c.hullIntegrity}%</span>
              </div>`).join('') || '<div class="text-slate-500">ไม่มีกองเรือบรรทุกเครื่องบินประจำการ</div>'}
            </div>

            <div class="bg-slate-900/90 border border-slate-800 rounded-xl p-3.5 space-y-2">
              <h3 class="text-sm font-bold text-sky-300 border-b border-slate-800 pb-1.5">🚢 เรือรบประจำการรายลำ (Commissioned Ships — คลิกเพื่อเปิดหน้า Ship Page)</h3>
              <div class="space-y-1.5 max-h-64 overflow-y-auto">
                ${ships.map((sh) => `<div class="p-2.5 bg-slate-950 rounded-lg border border-slate-800 flex justify-between items-center">
                  <div>
                    ${entLink(`ship:${sh.id}`, `🚢 ${sh.name} (${sh.hullNumber})`, 'font-bold text-sky-400 hover:underline')}
                    <div class="text-[11px] text-slate-400">${sh.type} • ชั้นเรือ: ${entLink(`equipment:${sh.classId}`, sh.className)}</div>
                  </div>
                  <span class="text-emerald-400 font-bold">Ready ${sh.readiness}%</span>
                </div>`).join('')}
              </div>
            </div>
          </div>
        </div>
      `;
    } else if (resolved.type === 'airforce') {
    // PR-304: pre-hydrated by Engine.hydrateAllWorldSubsystems (zero UI read-path mutation)
      const af = d;
      const st = world.states[af.stateId];
      const cmd = af.commanderId ? world.npcs[af.commanderId] : null;
      const airbases = (af.airbaseIds || []).map((id) => world.camps[id]).filter(Boolean);
      const c = af.countsByRole;

      bodyHtml = `
        <div class="space-y-4 text-xs">
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-3">
            <div class="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-1.5">
              <div class="font-bold text-sky-300 border-b border-slate-800 pb-1">✈️ ข้อมูลกองทัพอากาศและผู้บัญชาการ</div>
              <div>ประเทศ/รัฐ: ${st ? entLink(`state:${st.id}`, `${st.flag || ''} ${st.name}`) : af.stateId}</div>
              <div>ผู้บัญชาการทหารอากาศ: ${cmd ? entLink(`person:${cmd.id}`, cmd.name) : '-'}</div>
              <div>ความพร้อมรบอากาศยาน (Readiness): <b class="text-emerald-400">${af.readiness}%</b> • ซ่อมบำรุง (Maintenance): <b>${af.maintenance}%</b></div>
              <div>ภารกิจหลัก (Missions): <b class="text-amber-300">${af.currentMission}</b></div>
            </div>
            <div class="bg-slate-950 p-3.5 rounded-xl border border-slate-800 grid grid-cols-4 gap-2 text-center lg:col-span-2">
              <div class="bg-slate-900 p-2 rounded"><div class="text-[10px] text-slate-400">Fighters (ขับไล่)</div><div class="font-bold text-sky-400">${c.fighters}</div></div>
              <div class="bg-slate-900 p-2 rounded"><div class="text-[10px] text-slate-400">Attack (โจมตี)</div><div class="font-bold text-amber-300">${c.attackAircraft}</div></div>
              <div class="bg-slate-900 p-2 rounded"><div class="text-[10px] text-slate-400">Bombers (ทิ้งระเบิด)</div><div class="font-bold text-rose-400">${c.bombers}</div></div>
              <div class="bg-slate-900 p-2 rounded"><div class="text-[10px] text-slate-400">Transport (ลำเลียง)</div><div class="font-bold text-emerald-300">${c.transport}</div></div>
              <div class="bg-slate-900 p-2 rounded"><div class="text-[10px] text-slate-400">Helicopters (ฮ.)</div><div class="font-bold text-white">${c.helicopters}</div></div>
              <div class="bg-slate-900 p-2 rounded"><div class="text-[10px] text-slate-400">Recon (ลาดตระเวน)</div><div class="font-bold text-purple-300">${c.reconnaissance}</div></div>
              <div class="bg-slate-900 p-2 rounded"><div class="text-[10px] text-slate-400">AEW&C (แจ้งเตือน)</div><div class="font-bold text-cyan-300">${c.aewc}</div></div>
              <div class="bg-slate-900 p-2 rounded"><div class="text-[10px] text-slate-400">Tankers (เติมน้ำมัน)</div><div class="font-bold text-teal-300">${c.tankers}</div></div>
            </div>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div class="bg-slate-900/90 border border-slate-800 rounded-xl p-3.5 space-y-2">
              <h3 class="text-sm font-bold text-amber-300 border-b border-slate-800 pb-1.5">🛫 ฐานทัพอากาศ (Air Bases — คลิกเพื่อเปิดหน้าฐานบิน)</h3>
              ${airbases.map((ab) => `<div class="p-2.5 bg-slate-950 rounded-lg border border-slate-800 flex justify-between items-center">
                <div>
                  ${entLink(`camp:${ab.id}`, `🛫 ${ab.name}`, 'font-bold text-sky-400 hover:underline')}
                  <div class="text-[11px] text-slate-400">ผบ.ฐานบิน: ${ab.commanderId && world.npcs[ab.commanderId] ? entLink(`person:${ab.commanderId}`, world.npcs[ab.commanderId].name) : '-'}</div>
                </div>
                <span class="text-emerald-400 font-bold">Ready ${ab.readiness}%</span>
              </div>`).join('')}
            </div>
            <div class="bg-slate-900/90 border border-slate-800 rounded-xl p-3.5 space-y-2">
              <h3 class="text-sm font-bold text-sky-300 border-b border-slate-800 pb-1.5">🦅 ฝูงบินรบและอากาศยานประจำการ (Squadrons & Models)</h3>
              ${(af.squadrons || []).map((sq) => `<div class="p-2 bg-slate-950 rounded border border-slate-800 text-slate-200">✈️ ${linkifySimulationText(sq)}</div>`).join('')}
            </div>
          </div>
        </div>
      `;
    }

    // -----------------------------------------------------------------------
    // 6. CAMP / AIRBASE / FORWARD BASE PAGE (Part 10) & CARRIER PAGE (Part 13) & SHIP PAGE (Part 14)
    // -----------------------------------------------------------------------
    else if (resolved.type === 'camp') {
    // PR-304: pre-hydrated by Engine.hydrateAllWorldSubsystems (zero UI read-path mutation)
      const cp = d;
      const st = world.states[cp.stateId];
      const cmd = cp.commanderId ? world.npcs[cp.commanderId] : null;
      const parentArmy = world.armies[cp.assignedArmyId] || Object.values(world.armies || {}).find((a) => a.campIds.includes(cp.id));
      const stationedUnits = Object.values(world.militaryUnits || {}).filter((u) => u.campId === cp.id);

      const inlineCampEditHtml = uiState.entityInlineEditMode
        ? `
        <div class="bg-indigo-950/60 border-2 border-indigo-500 rounded-xl p-3.5 space-y-2.5 text-xs">
          <div class="font-bold text-indigo-300 uppercase">✏️ แก้ไขค่ายทหาร/ฐานทัพ (${cp.name}) — บันทึกแล้วยังคงอยู่ที่หน้าค่ายนี้</div>
          <div class="grid grid-cols-2 sm:grid-cols-5 gap-2">
            <div><label class="text-slate-400 block">กำลังพล</label><input id="inpInlineCampTroops" type="number" value="${cp.troops}" class="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1 text-white font-bold" /></div>
            <div><label class="text-slate-400 block">ความพร้อมรบ (%)</label><input id="inpInlineCampReady" type="number" value="${cp.readiness}" class="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1 text-emerald-300 font-bold" /></div>
            <div><label class="text-slate-400 block">เชื้อเพลิง (ตัน)</label><input id="inpInlineCampFuel" type="number" value="${cp.supplies.fuel}" class="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1 text-amber-300 font-bold" /></div>
            <div><label class="text-slate-400 block">กระสุน (ตัน)</label><input id="inpInlineCampAmmo" type="number" value="${cp.supplies.ammo}" class="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1 text-rose-300 font-bold" /></div>
            <div><label class="text-slate-400 block">เสบียง (ตัน)</label><input id="inpInlineCampRations" type="number" value="${cp.supplies.rations}" class="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1 text-sky-300 font-bold" /></div>
          </div>
          <button id="btnSaveInlineCamp" type="button" class="px-4 py-1.5 rounded bg-emerald-600 hover:bg-emerald-500 text-white font-bold">💾 บันทึกการแก้ไขค่าย ${cp.name}</button>
        </div>`
        : '';

      const eqRows = [];
      Object.keys(cp.equipment || {}).forEach((cat) => {
        Object.entries(cp.equipment[cat] || {}).forEach(([modelId, count]) => {
          if (count > 0) {
            const spec = Engine.findEquipmentSpec(modelId);
            const rType = cat === 'aircraft' ? 'aircraft' : cat === 'ships' ? 'ship' : 'equipment';
            eqRows.push(`<div class="bg-slate-900 p-2 rounded border border-slate-800 flex justify-between items-center">
              ${entLink(`${rType}:${modelId}`, `${rType === 'aircraft' ? '✈️' : '🚜'} ${spec ? spec.name : modelId}`)}
              <span class="font-bold text-amber-300">${count} ระบบ/ลำ</span>
            </div>`);
          }
        });
      });

      bodyHtml = `
        <div class="space-y-4 text-xs">
          ${inlineCampEditHtml}
          <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div class="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-1.5">
              <div class="font-bold text-amber-300 border-b border-slate-800 pb-1">🏕️ ข้อมูลค่าย สังกัด และความจุ (Part 10)</div>
              <div>👑 รัฐสังกัด: ${st ? entLink(`state:${st.id}`, `${st.flag || ''} ${st.name}`) : cp.stateId}</div>
              <div>🪖 กองทัพที่ควบคุมค่ายนี้: ${parentArmy ? entLink(`army:${parentArmy.id}`, parentArmy.name) : '-'}</div>
              <div>🎖️ ผู้บังคับการค่าย/ฐานทัพ: ${cmd ? entLink(`person:${cmd.id}`, cmd.name) : 'ว่าง'}</div>
              <div>📍 พิกัดที่ตั้ง (Location): (${cp.x}, ${cp.y}) • ภูมิประเทศ: <b>${cp.terrain}</b></div>
              <div>👥 กำลังพลประจำการ / ความจุค่าย: <b class="text-emerald-400">${cp.troops.toLocaleString()} / ${(cp.capacity || 45000).toLocaleString()} นาย</b></div>
              <div>🏗️ โครงสร้างพื้นฐาน: <b>${cp.infrastructure || 88}%</b> • สนามบินระดับ <b>${cp.airfieldLevel || 2}</b> • ท่าเรือระดับ <b>${cp.navalFacilityLevel || 1}</b></div>
            </div>

            <div class="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-1.5">
              <div class="font-bold text-sky-300 border-b border-slate-800 pb-1">⛽ คลังเสบียง การซ่อมบำรุง & การส่งกำลังเสริม</div>
              <div>ความพร้อมรบ (Readiness): <b class="text-emerald-400">${cp.readiness}%</b> • ซ่อมบำรุง (Maintenance): <b>${cp.maintenance || 91}%</b></div>
              <div>ป้อมสนาม (Fortification): <b>${cp.fortification}%</b> • เสบียงคงเหลือ: <b>${cp.daysOfSupply} วัน</b></div>
              <div>⛽ เชื้อเพลิง: <b class="text-amber-300">${cp.supplies.fuel.toLocaleString()} ตัน</b> • 💣 กระสุน: <b class="text-rose-300">${cp.supplies.ammo.toLocaleString()} ตัน</b></div>
              <div>🥫 เสบียงอาหาร: <b class="text-emerald-300">${cp.supplies.rations.toLocaleString()} ตัน</b> • 🔧 อะไหล่: <b class="text-sky-300">${cp.supplies.spareParts.toLocaleString()} ตัน</b></div>
              <div>การวางกำลัง: <b class="text-white">${cp.deploymentStatus}</b></div>
              <div>สถานะกำลังเสริม: <b class="text-teal-300">${cp.reinforcementStatus}</b></div>
            </div>

            <div class="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-2">
              <div class="font-bold text-emerald-300 border-b border-slate-800 pb-1">🚩 หน่วยที่ประจำการ (${stationedUnits.length}) & ยุทโธปกรณ์ในค่าย</div>
              ${stationedUnits.map((u) => `<div class="p-2 bg-slate-900 rounded border border-slate-800 flex justify-between">${entLink(`unit:${u.id}`, `🚩 ${u.name}`)} <span>${u.troops.toLocaleString()} นาย</span></div>`).join('') || '<div class="text-slate-500">ไม่มี</div>'}
              <div class="space-y-1 max-h-40 overflow-y-auto pt-1">${eqRows.join('') || '<div class="text-slate-500">ไม่มี</div>'}</div>
            </div>
          </div>
        </div>
      `;
    } else if (resolved.type === 'carrier') {
    // PR-304: pre-hydrated by Engine.hydrateAllWorldSubsystems (zero UI read-path mutation)
      const csg = d;
      const st = world.states[csg.stateId];
      const adm = csg.commanderId ? world.npcs[csg.commanderId] : null;
      const parentArmy = world.armies[`ARMY_${csg.stateId}_2`];
      const flagship = csg.flagshipId ? world.ships[csg.flagshipId] : null;
      const taskForceShips = Object.values(world.ships || {}).filter((sh) => sh.taskForceId === csg.id);
      const totalAircraft = Engine.getCarrierAircraftTotal(csg);
      const activeWar = (world.wars || []).find((w) => w.attackerId === csg.stateId || w.defenderId === csg.stateId);

      // Compute Aircraft counts by role (Part 13)
      const acBag = csg.embarkedAircraft || {};
      const fighterCount = (acBag.F35C || 0) + (acBag.J35_Gyrfalcon || 0);
      const attackCount = (acBag.FA18E_SuperHornet || 0) + (acBag.J15T_Flanker || 0) + (acBag.Rafale_M || 0);
      const aewCount = acBag.E2D_Hawkeye || 0;
      const heloCount = acBag.MH60R_Seahawk || 0;

      bodyHtml = `
        <div class="space-y-4 text-xs">
          <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div class="bg-slate-950 p-3.5 rounded-xl border border-amber-500/40 space-y-1.5">
              <div class="font-bold text-amber-300 border-b border-slate-800 pb-1">🛳️ ข้อมูลกองเรือบรรทุกเครื่องบิน (Part 13)</div>
              <div>👑 รัฐสังกัด: ${st ? entLink(`state:${st.id}`, `${st.flag || ''} ${st.name}`) : csg.stateId} • กองทัพเรือ: ${entLink(`navy:${csg.stateId}`, `กองทัพเรือ ${csg.stateId}`)}</div>
              <div>🚢 เรือธง (Flagship Carrier): ${flagship ? entLink(`ship:${flagship.id}`, `🚢 ${flagship.name} (${flagship.hullNumber})`) : entLink(`equipment:${csg.carrierClass}`, csg.carrierClass)}</div>
              <div>🎖️ ผู้บัญชาการกองเรือ (Commander): ${adm ? entLink(`person:${adm.id}`, adm.name) : 'ว่าง'}</div>
              <div>📍 ตำแหน่งปัจจุบัน: พิกัดทะเล (${csg.x}, ${csg.y}) • รัศมีโจมตี ${csg.combatRadius}</div>
              <div>🎯 ภารกิจ (Mission): <b class="text-white">${csg.currentMission || csg.posture}</b></div>
              <div>⚔️ ยุทธการ / สงคราม: <b>${csg.currentOperation}</b> ${activeWar ? `(${entLink(`war:${activeWar.id}`, activeWar.name, 'text-rose-400 underline')})` : ''}</div>
              <div>ความพร้อมรบ: <b class="text-emerald-400">${csg.hullIntegrity}%</b> • ความเสียหาย (Damage): <b class="text-rose-400">${100 - csg.hullIntegrity}%</b> • ซ่อมบำรุง: <b>${csg.maintenance || 95}%</b></div>
            </div>

            <div class="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-2">
              <div class="flex justify-between items-center border-b border-slate-800 pb-1">
                <span class="font-bold text-sky-300">✈️ อากาศยานประจำเรือจริง (Onboard Aircraft Inventory)</span>
                <span class="px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 font-bold">${totalAircraft} / ${csg.deckCapacity} ลำ</span>
              </div>
              <div class="grid grid-cols-4 gap-1.5 text-center bg-slate-900 p-2 rounded">
                <div><div class="text-[10px] text-slate-400">Fighters</div><div class="font-bold text-sky-400">${fighterCount}</div></div>
                <div><div class="text-[10px] text-slate-400">Attack</div><div class="font-bold text-amber-300">${attackCount}</div></div>
                <div><div class="text-[10px] text-slate-400">AEW&C</div><div class="font-bold text-emerald-300">${aewCount}</div></div>
                <div><div class="text-[10px] text-slate-400">Helicopters</div><div class="font-bold text-white">${heloCount}</div></div>
              </div>
              <div class="space-y-1">
                ${Object.entries(csg.embarkedAircraft || {})
                  .map(([m, cnt]) => {
                    const sp = Engine.findEquipmentSpec(m);
                    return `<div class="flex justify-between p-1.5 bg-slate-900 rounded border border-slate-800">
                      ${entLink(`aircraft:${m}`, `✈️ ${sp ? sp.name : m}`)}
                      <b class="text-sky-400">${m} × ${cnt} ลำ</b>
                    </div>`;
                  })
                  .join('')}
              </div>
            </div>

            <div class="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-2">
              <div class="font-bold text-emerald-300 border-b border-slate-800 pb-1">🛡️ หมู่เรือคุ้มกัน เรือรบในสังกัด & ยุทธปัจจัย</div>
              <div>⛽ เชื้อเพลิงอากาศยาน JP-5: <b class="text-amber-300">${csg.supplies.aviationFuel} ตัน</b> • เชื้อเพลิงกองเรือ: <b>${csg.supplies.fleetFuel} ตัน</b></div>
              <div>💣 อาวุธปล่อย/อมภัณฑ์ (Ammunition): <b class="text-rose-300">${csg.supplies.airOrdnance} ตัน</b> • เสบียง: <b>${csg.supplies.rations} ตัน (${csg.daysOfSupply} วัน)</b></div>
              <div class="font-semibold text-slate-300 pt-1">เรือรบรายลำใน Task Force นี้ (คลิกเพื่อเปิด Ship Page):</div>
              <div class="space-y-1 max-h-36 overflow-y-auto">
                ${taskForceShips.map((sh) => `<div class="p-1.5 bg-slate-900 rounded flex justify-between">${entLink(`ship:${sh.id}`, `🚢 ${sh.name}`)} <span class="text-slate-400">${sh.hullNumber}</span></div>`).join('')}
              </div>
            </div>
          </div>
        </div>
      `;
    } else if (resolved.type === 'ship_vessel') {
    // PR-304: pre-hydrated by Engine.hydrateAllWorldSubsystems (zero UI read-path mutation)
      const sh = d;
      const st = world.states[sh.stateId];
      const cmd = sh.commanderId ? world.npcs[sh.commanderId] : null;
      const tf = sh.taskForceId ? world.carriers[sh.taskForceId] : null;

      const inlineShipEditHtml = uiState.entityInlineEditMode
        ? `
        <div class="bg-indigo-950/60 border-2 border-indigo-500 rounded-xl p-3.5 space-y-2.5 text-xs">
          <div class="font-bold text-indigo-300 uppercase">✏️ แก้ไขข้อมูลเรือรบ (${sh.name})</div>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <div><label class="text-slate-400 block">ความพร้อมรบ (%)</label><input id="inpInlineShipReady" type="number" value="${sh.readiness}" class="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1 text-emerald-300 font-bold" /></div>
            <div><label class="text-slate-400 block">ความเสียหาย (%)</label><input id="inpInlineShipDmg" type="number" value="${sh.damage}" class="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1 text-rose-300 font-bold" /></div>
            <div><label class="text-slate-400 block">เชื้อเพลิง (ตัน)</label><input id="inpInlineShipFuel" type="number" value="${sh.fuel}" class="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1 text-amber-300" /></div>
            <div><label class="text-slate-400 block">กระสุน/ขีปนาวุธ (ตัน)</label><input id="inpInlineShipAmmo" type="number" value="${sh.ammo}" class="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1 text-sky-300" /></div>
          </div>
          <button id="btnSaveInlineShip" type="button" class="px-4 py-1.5 rounded bg-emerald-600 hover:bg-emerald-500 text-white font-bold">💾 บันทึกข้อมูลเรือ ${sh.name}</button>
        </div>`
        : '';

      bodyHtml = `
        <div class="space-y-4 text-xs">
          ${inlineShipEditHtml}
          <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div class="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-1.5">
              <div class="font-bold text-amber-300 border-b border-slate-800 pb-1">🚢 ข้อมูลเรือรบและสังกัด (Part 14 — Ship Page)</div>
              <div>ชื่อเรือ / หมายเลขตัวเรือ: <b class="text-white">${sh.name} (${sh.hullNumber})</b></div>
              <div>ประเภท (Type): <b class="text-sky-300">${sh.type}</b></div>
              <div>ชั้นเรือ (Class): ${entLink(`equipment:${sh.classId}`, sh.className)}</div>
              <div>ประเทศ (Nation): ${st ? entLink(`state:${st.id}`, `${st.flag || ''} ${st.name}`) : sh.stateId}</div>
              <div>กองเรือ (Fleet): ${entLink(`navy:${sh.stateId}`, sh.fleetName)}</div>
              <div>กองเรือเฉพาะกิจ (Task Force): ${tf ? entLink(`carrier:${tf.id}`, tf.name) : 'ปฏิบัติการอิสระ'}</div>
              <div>ผู้บังคับการเรือ (Commander): ${cmd ? entLink(`person:${cmd.id}`, cmd.name) : '-'}</div>
              <div>กำลังพลประจำเรือ (Crew): <b>${sh.crew.toLocaleString()} นาย</b></div>
            </div>

            <div class="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-1.5">
              <div class="font-bold text-sky-300 border-b border-slate-800 pb-1">🚀 ระบบอาวุธ เรดาร์ และอากาศยานประจำเรือ</div>
              <div>ความจุอากาศยาน (Aircraft Capacity): <b>${sh.aircraftCapacity} ลำ</b></div>
              <div class="space-y-1">
                ${Object.entries(sh.embarkedAircraft || {}).map(([m, cnt]) => `<div class="flex justify-between bg-slate-900 px-2 py-1 rounded">${entLink(`aircraft:${m}`, `✈️ ${m}`)} <b class="text-sky-400">× ${cnt}</b></div>`).join('') || '<div class="text-slate-500">ไม่มีอากาศยานประจำเรือ</div>'}
              </div>
              <div class="pt-1 font-semibold text-slate-300">ระบบอาวุธ (Weapons):</div>
              <div>${(sh.weapons || []).map((w) => `<span class="inline-block px-2 py-0.5 rounded bg-rose-500/15 text-rose-300 border border-rose-500/30 mr-1 mb-1">${w}</span>`).join('')}</div>
              <div class="pt-1 font-semibold text-slate-300">ระบบเรดาร์และโซนาร์ (Sensors):</div>
              <div>${(sh.sensors || []).map((s) => `<span class="inline-block px-2 py-0.5 rounded bg-sky-500/15 text-sky-300 border border-sky-500/30 mr-1 mb-1">${s}</span>`).join('')}</div>
            </div>

            <div class="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-1.5">
              <div class="font-bold text-emerald-300 border-b border-slate-800 pb-1">⛽ ความพร้อมรบ ยุทธปัจจัย และประวัติการรบ</div>
              <div>ความพร้อมรบ (Readiness): <b class="text-emerald-400">${sh.readiness}%</b> • ความเสียหาย (Damage): <b class="text-rose-400">${sh.damage}%</b></div>
              <div>การซ่อมบำรุง (Maintenance): <b>${sh.maintenance}%</b></div>
              <div>เชื้อเพลิง (Fuel): <b class="text-amber-300">${sh.fuel} ตัน</b> • กระสุน/อาวุธปล่อย (Ammo): <b class="text-rose-300">${sh.ammo} ตัน</b> • เสบียง: <b>${sh.supplies} ตัน</b></div>
              <div>ตำแหน่งปัจจุบัน: <b>${sh.locationText}</b></div>
              <div>ภารกิจปัจจุบัน: <b class="text-sky-300">${sh.currentMission}</b></div>
              <div class="border-t border-slate-800 pt-1.5">
                <div class="font-semibold text-slate-300">ประวัติปฏิบัติการ (Combat History):</div>
                ${(sh.combatHistory || []).map((h) => `<div class="text-slate-400">• ${linkifySimulationText(h)}</div>`).join('')}
              </div>
            </div>
          </div>
        </div>
      `;
    }

    // -----------------------------------------------------------------------
    // 7. EQUIPMENT / AIRCRAFT / SHIP MODEL PAGE (equipment:<id> | aircraft:<id> | ship:<id>)
    // -----------------------------------------------------------------------
    else if (resolved.type === 'equipment' || resolved.type === 'aircraft' || resolved.type === 'ship') {
      const spec = d;
      const operators = [];
      Object.values(world.camps).forEach((cp) => {
        const cnt = cp.equipment?.[spec.categoryKey]?.[spec.id] || 0;
        if (cnt > 0) operators.push({ uri: `camp:${cp.id}`, label: `🛡️ ${cp.name} (${cp.stateId})`, count: cnt });
      });
      Object.values(world.cities).forEach((c) => {
        const cnt = c.equipment?.[spec.categoryKey]?.[spec.id] || 0;
        if (cnt > 0) operators.push({ uri: `city:${c.id}`, label: `🏙️ ${c.name} (${c.stateId})`, count: cnt });
      });
      Object.values(world.carriers).forEach((csg) => {
        const cnt = (csg.embarkedAircraft?.[spec.id] || 0) + (csg.escorts?.[spec.id] || 0);
        if (cnt > 0) operators.push({ uri: `carrier:${csg.id}`, label: `⚓ ${csg.name} (${csg.stateId})`, count: cnt });
      });

      const inlineEqEditHtml = uiState.entityInlineEditMode
        ? `
        <div class="bg-indigo-950/60 border-2 border-indigo-500 rounded-xl p-3.5 space-y-2 text-xs">
          <div class="font-bold text-indigo-300 uppercase">✏️ แก้ไขสเปกยุทโธปกรณ์รุ่น ${spec.name}</div>
          <div class="grid grid-cols-3 gap-2">
            <div><label class="text-slate-400 block">ราคาต่อหน่วย ($M)</label><input id="inpInlineEqCost" type="number" step="0.1" value="${spec.costM}" class="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1 text-emerald-300 font-bold" /></div>
            <div><label class="text-slate-400 block">อัตราใช้เชื้อเพลิง</label><input id="inpInlineEqFuel" type="number" step="0.1" value="${spec.fuelUse || 1}" class="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1 text-amber-300" /></div>
            <div><label class="text-slate-400 block">ความต้องการซ่อมบำรุง</label><input id="inpInlineEqMaint" type="number" step="0.1" value="${spec.maintNeed || 1}" class="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1 text-sky-300" /></div>
          </div>
          <button id="btnSaveInlineEq" type="button" class="px-4 py-1.5 rounded bg-emerald-600 hover:bg-emerald-500 text-white font-bold">💾 บันทึกสเปก ${spec.name}</button>
        </div>`
        : '';

      bodyHtml = `
        <div class="space-y-3 text-xs">
          ${inlineEqEditHtml}
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
              <h3 class="text-sm font-bold text-amber-300 border-b border-slate-800 pb-1.5">⚙️ ข้อมูลจำเพาะทางเทคนิค (${spec.name})</h3>
              <div>ประเทศผู้ผลิตต้นแบบ: ${spec.origin && world.states[spec.origin] ? entLink(`state:${spec.origin}`, world.states[spec.origin].name) : spec.origin || 'Global'}</div>
              <div>หมวดหมู่: <b>${spec.categoryKey}</b> • ราคาต่อหน่วย: <b class="text-emerald-400">$${spec.costM}M</b></div>
              <div>อัตราสิ้นเปลืองเชื้อเพลิง: <b>${spec.fuelUse || 1}</b> • ค่าซ่อมบำรุง: <b>${spec.maintNeed || 1}</b></div>
            </div>

            <div class="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
              <h3 class="text-sm font-bold text-sky-300 border-b border-slate-800 pb-1.5">🌐 ฐานทัพ เมือง และกองเรือที่ประจำการรุ่นนี้ (${operators.length} แห่ง)</h3>
              <div class="max-h-60 overflow-y-auto space-y-1.5">
                ${operators.map((op) => `<div class="p-2 bg-slate-900 rounded flex justify-between">${entLink(op.uri, op.label)} <b class="text-amber-300">${op.count} หน่วย</b></div>`).join('') || '<div class="text-slate-500">ยังไม่มีหน่วยประจำการ</div>'}
              </div>
            </div>
          </div>
        </div>
      `;
    }

    // -----------------------------------------------------------------------
    // 8. WAR PAGE (Parts 15 & 17) & BATTLE PAGE (Part 16)
    // -----------------------------------------------------------------------
    else if (resolved.type === 'war') {
      const w = d;
      const atk = w.attackerPotential || Engine.calculateStateCombatPotential(world, w.attackerId);
      const def = w.defenderPotential || Engine.calculateStateCombatPotential(world, w.defenderId);
      const battles = (w.battleIds || []).map((id) => world.battles[id]).filter(Boolean);
      const totA = w.casualtiesTotal?.[w.attackerId] || { kia: 0, wounded: 0, missing: 0, captured: 0, tanksLost: 0, vehiclesLost: 0, aircraftLost: 0 };
      const totB = w.casualtiesTotal?.[w.defenderId] || { kia: 0, wounded: 0, missing: 0, captured: 0, tanksLost: 0, vehiclesLost: 0, aircraftLost: 0 };

      bodyHtml = `
        <div class="space-y-4 text-xs">
          ${(() => {
            const iaA = w.intelAssessment?.[w.attackerId];
            const iaB = w.intelAssessment?.[w.defenderId];
            return `
            <div class="flex flex-wrap justify-between items-center gap-2 bg-rose-950/40 border border-rose-500/40 p-3 rounded-xl">
              <div>
                <div class="font-bold text-rose-300">⚔️ ยุทธการปัจจุบัน (Active Campaign): ${w.campaigns?.[0]?.name || w.name} • ระดับ: <span class="text-amber-300">${w.escalationLabel || 'Regional War'}</span></div>
                <div class="text-slate-200">🎯 <b>เป้าหมายสงคราม (War Objective 2.0):</b> <span class="text-emerald-300 font-bold">${w.strategicObjective || 'Capture Strategic Territory'}</span></div>
              </div>
                          </div>
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-3">
              <div class="bg-slate-950 p-3.5 rounded-xl border border-amber-500/40 space-y-2">
                <div class="font-bold text-amber-300 border-b border-slate-800 pb-1">🔥 แนวรบหลายสมรภูมิ (Multi-Front System 2.0 — คลิกเพื่อเปิดหน้า Front Page)</div>
                ${(w.fronts || []).map((fr) => `<div class="bg-slate-900 p-2 rounded border border-slate-800 space-y-1">
                  <div class="flex justify-between items-center">
                    ${entLink(`front:${fr.id}`, `🔥 ${fr.name}`)}
                    <span class="px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 font-bold">พื้นที่ ${fr.controlPct}% | Momentum ${fr.momentum > 0 ? '+' : ''}${fr.momentum || 0}</span>
                  </div>
                  <div class="text-[11px] text-slate-400">ภูมิประเทศ ${fr.terrain} • อากาศ ${fr.weather || 'Clear'} • Pressure ${fr.pressure || 55} • เสบียง ${fr.supplyStatus?.attackerSupply || 85}%/${fr.supplyStatus?.defenderSupply || 85}%</div>
                </div>`).join('')}
              </div>
              <div class="bg-slate-950 p-3.5 rounded-xl border border-purple-500/40 space-y-2">
                <div class="font-bold text-purple-300 border-b border-slate-800 pb-1">📡 ข่าวกรองในสงคราม & หมอกแห่งสงคราม (Fog of War Assessment)</div>
                ${iaA ? `<div class="bg-slate-900 p-2 rounded border border-slate-800">
                  <div class="text-sky-300 font-bold">${w.attackerId} ประเมินกำลังของ ${w.defenderId} (ความแม่นยำข่าวกรอง ${iaA.intelQuality}%, Fog ±${iaA.uncertaintyPct}%):</div>
                  <div class="text-[11px] text-slate-300">Known Units: ${iaA.knownState.confirmedUnits.length} • Estimated Power: ~${iaA.estimatedState.estimatedTotalPower.toLocaleString()} • Suspected Reserves: ${iaA.suspectedState.suspectedReserveUnits} • Unknown in Fog: ${iaA.suspectedState.unknownUnitsFog}</div>
                </div>` : ''}
                ${iaB ? `<div class="bg-slate-900 p-2 rounded border border-slate-800">
                  <div class="text-rose-300 font-bold">${w.defenderId} ประเมินกำลังของ ${w.attackerId} (ความแม่นยำข่าวกรอง ${iaB.intelQuality}%, Fog ±${iaB.uncertaintyPct}%):</div>
                  <div class="text-[11px] text-slate-300">Known Units: ${iaB.knownState.confirmedUnits.length} • Estimated Power: ~${iaB.estimatedState.estimatedTotalPower.toLocaleString()} • Suspected Reserves: ${iaB.suspectedState.suspectedReserveUnits} • Unknown in Fog: ${iaB.suspectedState.unknownUnitsFog}</div>
                </div>` : ''}
              </div>
            </div>`;
          })()}

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="bg-slate-950 p-4 rounded-xl border border-sky-500/40 space-y-1.5">
              <div class="text-sm font-bold text-sky-400">⚔️ ฝ่ายรุก: ${entLink(`state:${w.attackerId}`, atk.stateName)}</div>
              <div>กองทัพหลัก: ${entLink(`army:ARMY_${w.attackerId}_1`, `กองทัพที่ 1 แห่ง ${w.attackerId}`)} • กองทัพเรือ: ${entLink(`navy:${w.attackerId}`, `กองทัพเรือ ${w.attackerId}`)}</div>
              <div>ศักยภาพรบรวม: <b>${atk.totalPower.toLocaleString()}</b> (บก ${atk.landPower} | อากาศ ${atk.airPower} | เรือ ${atk.navalPower})</div>
              <div class="bg-slate-900 p-2 rounded border border-slate-800 text-[11px]">
                ความสูญเสียสะสมของ ${w.attackerId}: KIA <b class="text-rose-400">${totA.kia.toLocaleString()}</b> • บาดเจ็บ <b>${totA.wounded.toLocaleString()}</b> • สูญหาย/เชลย <b>${totA.missing + totA.captured}</b> • รถถังพัง <b>${totA.tanksLost}</b> • เครื่องบินตก <b>${totA.aircraftLost}</b>
              </div>
            </div>
            <div class="bg-slate-950 p-4 rounded-xl border border-rose-500/40 space-y-1.5">
              <div class="text-sm font-bold text-rose-400">🛡️ ฝ่ายป้องกัน: ${entLink(`state:${w.defenderId}`, def.stateName)}</div>
              <div>กองทัพหลัก: ${entLink(`army:ARMY_${w.defenderId}_1`, `กองทัพที่ 1 แห่ง ${w.defenderId}`)} • กองทัพเรือ: ${entLink(`navy:${w.defenderId}`, `กองทัพเรือ ${w.defenderId}`)}</div>
              <div>ศักยภาพรบรวม: <b>${def.totalPower.toLocaleString()}</b> (บก ${def.landPower} | อากาศ ${def.airPower} | เรือ ${def.navalPower})</div>
              <div class="bg-slate-900 p-2 rounded border border-slate-800 text-[11px]">
                ความสูญเสียสะสมของ ${w.defenderId}: KIA <b class="text-rose-400">${totB.kia.toLocaleString()}</b> • บาดเจ็บ <b>${totB.wounded.toLocaleString()}</b> • สูญหาย/เชลย <b>${totB.missing + totB.captured}</b> • รถถังพัง <b>${totB.tanksLost}</b> • เครื่องบินตก <b>${totB.aircraftLost}</b>
              </div>
            </div>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div class="bg-slate-900/90 border border-slate-800 rounded-xl p-3.5 space-y-2">
              <h3 class="text-sm font-bold text-amber-300 border-b border-slate-800 pb-1.5">💥 รายชื่อสมรภูมิและการรบย่อยในสงครามนี้ (${battles.length} สมรภูมิ — คลิกเพื่อดู Battle Detail)</h3>
              <div class="space-y-2 max-h-64 overflow-y-auto">
                ${battles.map((b) => `<div class="p-2.5 bg-slate-950 rounded-lg border border-slate-800 space-y-1">
                  <div class="flex justify-between items-center">
                    ${entLink(`battle:${b.id}`, `💥 ${b.name}`, 'font-bold text-sky-400 hover:underline')}
                    <span class="text-[11px] font-mono text-slate-400">[${b.date} • ${b.durationHours} ชม.]</span>
                  </div>
                  <div class="text-[11px] text-amber-300">${b.result} — ${b.territoryChange}</div>
                </div>`).join('')}
              </div>
            </div>

            <div class="bg-slate-900/90 border border-slate-800 rounded-xl p-3.5 space-y-2">
              <h3 class="text-sm font-bold text-sky-300 border-b border-slate-800 pb-1.5">📜 พงศาวดารสงคราม (War Chronicle — Part 17: ทุก Entity กดลิงก์ได้)</h3>
              <div class="space-y-2 max-h-64 overflow-y-auto">
                ${(w.warChronicle || []).map((wc) => `<div class="p-2 bg-slate-950 rounded border border-slate-800">
                  <span class="text-sky-400 font-mono font-bold">[Day ${wc.day} • ${wc.date}]</span>
                  ${wc.battleId ? entLink(`battle:${wc.battleId}`, '[ดูสมรภูมิ]', 'text-amber-300 underline ml-1') : ''}
                  <div class="text-slate-200 mt-0.5 leading-relaxed">${linkifySimulationText(wc.text)}</div>
                </div>`).join('')}
              </div>
            </div>
          </div>
        </div>
      `;
    } else if (resolved.type === 'battle') {
      const b = d;
      const stA = world.states[b.attackerStateId];
      const stB = world.states[b.defenderStateId];
      const cmdA = b.attackerCommanderId ? world.npcs[b.attackerCommanderId] : null;
      const cmdB = b.defenderCommanderId ? world.npcs[b.defenderCommanderId] : null;
      const armyA = b.attackerArmyId ? world.armies[b.attackerArmyId] : null;
      const armyB = b.defenderArmyId ? world.armies[b.defenderArmyId] : null;
      const unitA = b.attackerUnitId ? world.militaryUnits[b.attackerUnitId] : null;
      const unitB = b.defenderUnitId ? world.militaryUnits[b.defenderUnitId] : null;

      bodyHtml = `
        <div class="space-y-4 text-xs">
          <div class="bg-slate-950 p-4 rounded-xl border border-rose-500/40 grid grid-cols-1 md:grid-cols-3 gap-3">
            <div>⚔️ สงครามต้นสังกัด: ${entLink(`war:${b.warId}`, b.warName, 'text-rose-400 font-bold underline')}</div>
            <div>📍 สถานที่ปะทะ (Location): ${b.locationCityId ? entLink(`city:${b.locationCityId}`, b.locationName) : b.locationCampId ? entLink(`camp:${b.locationCampId}`, b.locationName) : b.locationName}</div>
            <div>⏱️ วัน/เวลา และระยะเวลาการรบ: <b>${b.date} (ปะทะต่อเนื่อง ${b.durationHours} ชั่วโมง)</b></div>
            <div>✈️ การสนับสนุนทางอากาศ: <b>ฝ่ายรุก ${b.airSupportSorties.attacker} sorties vs ฝ่ายรับ ${b.airSupportSorties.defender} sorties</b></div>
            <div>⚓ การสนับสนุนทางทะเล: <b>${linkifySimulationText(b.navalSupportText)}</b></div>
            <div>🚚 การส่งกำลังบำรุง/กำลังเสริม: <b>${linkifySimulationText(b.reinforcementText)}</b></div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="bg-slate-950 p-4 rounded-xl border border-sky-500/40 space-y-2">
              <div class="text-sm font-bold text-sky-400 border-b border-slate-800 pb-1">⚔️ ฝ่ายโจมตี (Attacker): ${stA ? entLink(`state:${stA.id}`, `${stA.flag || ''} ${stA.name}`) : b.attackerStateId}</div>
              <div>ผู้บัญชาการรบ: ${cmdA ? entLink(`person:${cmdA.id}`, `🎖️ ${cmdA.name}`) : '-'}</div>
              <div>กองทัพที่เข้าร่วม: ${armyA ? entLink(`army:${armyA.id}`, armyA.name) : '-'}</div>
              <div>กองพล/หน่วยหลัก: ${unitA ? entLink(`unit:${unitA.id}`, unitA.name) : '-'}</div>
              <div>กำลังพลเข้าร่วม: <b>${(Number(b.troopsCommitted?.attacker) || 0).toLocaleString()} นาย</b> • ยุทโธปกรณ์หลัก: ${entLink(`equipment:${b.equipmentCommitted?.attackerModel}`, b.equipmentCommitted?.attackerModel || '-')} & ${entLink(`aircraft:${b.equipmentCommitted?.attackerAirModel}`, b.equipmentCommitted?.attackerAirModel || '-')}</div>
              <div class="bg-slate-900 p-2.5 rounded border border-slate-800 space-y-1">
                <div class="font-bold text-rose-300">ความสูญเสียฝ่ายโจมตี (Casualties & Equipment Losses):</div>
                <div>เสียชีวิต (KIA): <b>${b.casualties.attacker.kia.toLocaleString()}</b> • บาดเจ็บ (Wounded): <b>${b.casualties.attacker.wounded.toLocaleString()}</b> • สูญหาย (Missing): <b>${b.casualties.attacker.missing}</b> • ถูกจับ (Captured): <b>${b.casualties.attacker.captured}</b></div>
                <div>รถถังถูกทำลาย: <b>${b.equipmentLosses.attacker.tanksDestroyed} คัน</b> • ยานเกราะพัง: <b>${b.equipmentLosses.attacker.vehiclesDestroyed} คัน</b> • เครื่องบินตก: <b>${b.equipmentLosses.attacker.aircraftLost} ลำ</b> • เรือเสียหาย: <b>${b.equipmentLosses.attacker.shipsDamaged} ลำ</b></div>
                <div>กระสุนที่ใช้ไป: <b>${b.consumption.attacker.ammo} ตัน</b> • เชื้อเพลิงที่ใช้ไป: <b>${b.consumption.attacker.fuel} ตัน</b></div>
              </div>
            </div>

            <div class="bg-slate-950 p-4 rounded-xl border border-amber-500/40 space-y-2">
              <div class="text-sm font-bold text-amber-400 border-b border-slate-800 pb-1">🛡️ ฝ่ายป้องกัน (Defender): ${stB ? entLink(`state:${stB.id}`, `${stB.flag || ''} ${stB.name}`) : b.defenderStateId}</div>
              <div>ผู้บัญชาการป้องกัน: ${cmdB ? entLink(`person:${cmdB.id}`, `🎖️ ${cmdB.name}`) : '-'}</div>
              <div>กองทัพที่เข้าร่วม: ${armyB ? entLink(`army:${armyB.id}`, armyB.name) : '-'}</div>
              <div>กองพล/หน่วยหลัก: ${unitB ? entLink(`unit:${unitB.id}`, unitB.name) : '-'}</div>
              <div>กำลังพลเข้าร่วม: <b>${(Number(b.troopsCommitted?.defender) || 0).toLocaleString()} นาย</b> • ยุทโธปกรณ์หลัก: ${entLink(`equipment:${b.equipmentCommitted?.defenderModel}`, b.equipmentCommitted?.defenderModel || '-')} & ${entLink(`aircraft:${b.equipmentCommitted?.defenderAirModel}`, b.equipmentCommitted?.defenderAirModel || '-')}</div>
              <div class="bg-slate-900 p-2.5 rounded border border-slate-800 space-y-1">
                <div class="font-bold text-rose-300">ความสูญเสียฝ่ายป้องกัน (Casualties & Equipment Losses):</div>
                <div>เสียชีวิต (KIA): <b>${b.casualties.defender.kia.toLocaleString()}</b> • บาดเจ็บ (Wounded): <b>${b.casualties.defender.wounded.toLocaleString()}</b> • สูญหาย (Missing): <b>${b.casualties.defender.missing}</b> • ถูกจับ (Captured): <b>${b.casualties.defender.captured}</b></div>
                <div>รถถังถูกทำลาย: <b>${b.equipmentLosses.defender.tanksDestroyed} คัน</b> • ยานเกราะพัง: <b>${b.equipmentLosses.defender.vehiclesDestroyed} คัน</b> • เครื่องบินตก: <b>${b.equipmentLosses.defender.aircraftLost} ลำ</b> • เรือเสียหาย: <b>${b.equipmentLosses.defender.shipsDamaged} ลำ</b></div>
                <div>กระสุนที่ใช้ไป: <b>${b.consumption.defender.ammo} ตัน</b> • เชื้อเพลิงที่ใช้ไป: <b>${b.consumption.defender.fuel} ตัน</b></div>
              </div>
            </div>
          </div>

          <div class="bg-slate-950 p-3.5 rounded-xl border border-emerald-500/40 space-y-1">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="font-bold text-emerald-300">🏁 ผลการรบและการเปลี่ยนแปลงพื้นที่ (Result, Retreat/Advance & Territory Change)</div>
              <button type="button" data-open-chron-report="${b.id}" class="px-3 py-1 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold shadow">
                📖 เปิดแฟ้มรายงานการรบฉบับเต็ม (3 มุมมอง + คำแถลงการณ์แม่ทัพ) ❯
              </button>
            </div>
            <div>ผลการตัดสินสมรภูมิ: <b class="text-white">${b.result}</b></div>
            <div>การเคลื่อนกำลังหลังปะทะ: <b class="text-amber-300">${linkifySimulationText(b.retreatOrAdvance)}</b></div>
            <div>การเปลี่ยนแปลงดินแดน: <b class="text-sky-300">${linkifySimulationText(b.territoryChange)}</b></div>
          </div>

          ${(() => {
            const deep = Engine.getChronicleDeepReportV220 ? Engine.getChronicleDeepReportV220(world, b.id) : null;
            const cd = deep && deep.combatDetails ? deep.combatDetails : null;
            if (!cd) return '';
            return `
              <div class="bg-slate-950 p-4 rounded-xl border border-amber-500/40 space-y-2.5">
                <div class="font-bold text-amber-300 text-sm">⏱️ ลำดับเหตุการณ์ในการรบทั้ง 4 ระยะ (Hour-by-Hour Combat Breakdown)</div>
                <div class="space-y-2">
                  ${(cd.phases || []).map((ph) => `
                    <div class="p-2.5 rounded-lg bg-slate-900 border border-slate-800 space-y-1">
                      <div class="flex flex-wrap items-center justify-between gap-1">
                        <span class="font-bold text-sky-300 text-xs">${ph.title}</span>
                        <span class="px-2 py-0.5 rounded bg-slate-950 text-amber-300 font-mono text-[10px] border border-slate-700">${ph.timeWindow}</span>
                      </div>
                      <p class="text-xs text-slate-200 leading-relaxed">${linkifySimulationText(ph.detail)}</p>
                    </div>
                  `).join('')}
                </div>
              </div>
            `;
          })()}
        </div>
      `;
        } else if (resolved.type === 'alliance') {
    // PR-304: pre-hydrated by Engine.hydrateAllWorldSubsystems (zero UI read-path mutation)
      const al = d;
      const catMeta = (Engine.ALLIANCE_CATEGORIES_V210 || {})[al.category] || { label: al.type };
      const targetSt = al.targetHegemonId ? world.states[al.targetHegemonId] : null;
      bodyHtml = `
        <div class="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3 text-xs">
          <div class="flex flex-wrap justify-between items-center gap-2 border-b border-slate-800 pb-2">
            <div>
              <div class="font-bold text-sky-300 text-sm">${catMeta.label} • ความเหนียวแน่น (Cohesion): <b class="text-emerald-400">${al.cohesion}%</b></div>
              <div class="text-slate-300 mt-0.5">${al.sharedGoals || ''} • <span class="text-amber-300">${al.activationRule || ''}</span></div>
              ${targetSt ? `<div class="text-rose-400 font-bold mt-1">🎯 เป้าหมายต่อต้านเฉพาะเจาะจง (Targeted Hegemon): ${entLink(`state:${targetSt.id}`, `${targetSt.flag || ''} ${targetSt.name}`, 'underline text-rose-300')}</div>` : ''}
            </div>
            <button type="button" data-jump-main-tab="alliances" class="px-3 py-1.5 rounded bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs">🤝 เปิดหน้าต่างพันธมิตร & สั่งการช่วยเหลือ ➔</button>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-center">
            <div class="bg-slate-900 p-2.5 rounded border border-slate-800"><div class="text-[10px] text-slate-400">กองทุนพันธมิตรส่วนกลาง</div><div class="font-bold text-emerald-400">$${al.allianceFundB || 80}B</div></div>
            <div class="bg-slate-900 p-2.5 rounded border border-slate-800"><div class="text-[10px] text-slate-400">กองกำลังร่วมพร้อมส่ง</div><div class="font-bold text-amber-300">${(al.expeditionaryPoolTroops || 25000).toLocaleString()} นาย</div></div>
            <div class="bg-slate-900 p-2.5 rounded border border-slate-800"><div class="text-[10px] text-slate-400">ประเทศแกนนำ</div><div class="font-bold text-white">${al.leaderId && world.states[al.leaderId] ? entLink(`state:${al.leaderId}`, `${world.states[al.leaderId].flag || ''} ${world.states[al.leaderId].name}`) : '-'}</div></div>
          </div>
          <div class="font-bold text-white">ประเทศสมาชิกและการประเมินของผู้นำ/ประชาชน (${al.members.length} รัฐ):</div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            ${al.members.map((mId) => {
              const ms = al.memberStatesData?.[mId] || (Engine.evaluateStateAllianceCalculusV210 ? Engine.evaluateStateAllianceCalculusV210(world, mId, al) : {});
              const stM = world.states[mId];
              return `<div class="p-2.5 bg-slate-900 rounded border border-slate-800 space-y-1">
                <div class="flex justify-between items-center">
                  ${entLink(`state:${mId}`, stM ? `${stM.flag || ''} ${stM.name}` : mId, 'font-bold text-sky-400 hover:underline')}
                  <span class="text-[10px] px-1.5 py-0.5 rounded bg-slate-950 text-amber-300">${ms.stanceLabel || 'สมาชิก'}</span>
                </div>
                <div class="text-[11px] text-slate-300">ผู้นำหนุน: <b class="text-emerald-400">${ms.leaderSupportScore || 72}/100</b> • ประชาชนพอใจ: <b class="text-sky-300">${ms.publicApprovalPct || 70}%</b></div>
                <div class="text-[10px] text-slate-400">${ms.whyStance || ''}</div>
              </div>`;
            }).join('')}
          </div>
        </div>
      `;
    } else if (resolved.type === 'theater') {
      const tc = d;
      bodyHtml = `
        <div class="bg-slate-950 p-4 rounded-xl border border-amber-500/40 space-y-3 text-xs">
          <div class="flex justify-between items-center border-b border-slate-800 pb-2">
            <div>
              <div class="text-sm font-bold text-amber-300">🎖️ ${tc.name}</div>
              <div class="text-slate-300">ผู้บัญชาการกองกำลังผสมสูงสุด: ${tc.supremeCommanderId ? entLink(`person:${tc.supremeCommanderId}`, tc.supremeCommanderName) : tc.supremeCommanderName} • รอง ผบ.: ${tc.deputyCommanderId ? entLink(`person:${tc.deputyCommanderId}`, tc.deputyCommanderName) : tc.deputyCommanderName}</div>
            </div>
            <span class="px-2.5 py-1 rounded bg-emerald-500/20 text-emerald-300 font-bold">ตัวคูณอำนาจรบร่วม x${tc.combatMultiplier}</span>
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
            <div class="bg-slate-900 p-2 rounded"><div class="text-[10px] text-slate-400">กำลังพลผสมรวม</div><div class="font-bold text-white">${(tc.totalCoalitionTroops || 0).toLocaleString()} นาย</div></div>
            <div class="bg-slate-900 p-2 rounded"><div class="text-[10px] text-slate-400">อำนาจรบร่วมรวม</div><div class="font-bold text-rose-400">${(tc.totalCoalitionPower || 0).toLocaleString()}</div></div>
            <div class="bg-slate-900 p-2 rounded"><div class="text-[10px] text-slate-400">งบสงครามร่วม</div><div class="font-bold text-emerald-400">$${tc.totalFinancialPoolB || 0}B</div></div>
            <div class="bg-slate-900 p-2 rounded"><div class="text-[10px] text-slate-400">ความสอดคล้อง (Interoperability)</div><div class="font-bold text-sky-300">${tc.interoperability || 80}%</div></div>
          </div>
        </div>
      `;
    } else if (resolved.type === 'centralbank') {
      const st = d;
      const cb = st.centralBank || {};
      const sd = st.sovereignDebt || {};
      bodyHtml = `
        <div class="bg-slate-950 p-4 rounded-xl border border-amber-500/40 space-y-3 text-xs">
          <div class="font-bold text-amber-300 text-sm">🏦 ${cb.bankName || cb.name || 'ธนาคารกลาง'} — สกุลเงิน ${cb.currencyName} (${cb.currencyCode})</div>
          <div>ดอกเบี้ยนโยบาย: <b>${cb.interestRatePct}%</b> • เงินเฟ้อ: <b>${cb.inflationPct}%</b> • ทุนสำรอง: <b>$${cb.fxReservesB}B</b> • ทองคำ: <b>${cb.goldTonnes ?? cb.goldReservesTons ?? 0} ตัน</b> • หนี้สาธารณะ: <b>$${sd.totalDebtB}B (${sd.debtToGdpPct}% GDP, เครดิต ${sd.creditRating})</b></div>
        </div>
      `;
    } else if (resolved.type === 'company') {
      const co = d;
      bodyHtml = `
        <div class="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2.5 text-xs">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div class="space-y-1.5">
              <div>👑 รัฐสังกัด: ${entLink(`state:${co.stateId}`, world.states[co.stateId]?.name || co.stateId)}</div>
              <div>🏙️ เมืองฐานการผลิต: ${co.cityId ? entLink(`city:${co.cityId}`, world.cities[co.cityId]?.name || co.cityId) : '-'}</div>
              <div>🧑 ประธานบริหาร (CEO): ${co.ceoId && world.npcs[co.ceoId] ? entLink(`person:${co.ceoId}`, world.npcs[co.ceoId].name) : '-'}</div>
              <div>💼 CFO / CTO: ${co.cfoId && world.npcs[co.cfoId] ? entLink(`person:${co.cfoId}`, world.npcs[co.cfoId].name) : '-'} / ${co.ctoId && world.npcs[co.ctoId] ? entLink(`person:${co.ctoId}`, world.npcs[co.ctoId].name) : '-'}</div>
              <div>🚜 สายการผลิตยุทโธปกรณ์หลัก: ${entLink(`equipment:${co.specialty}`, co.specialty)}</div>
            </div>
            <div class="bg-slate-900 p-3 rounded-lg border border-slate-800 space-y-1.5">
              <div>💰 ทุนจดทะเบียน: <b class="text-emerald-400">$${co.capitalB}B</b> • รายได้ส่งออก: <b>$${co.exportRevenueB || 4}B/ปี</b></div>
              <div>🏛️ ความสัมพันธ์กับรัฐบาล (Gov Relations): <b class="text-sky-300">${co.governmentRelations || 75}/100</b></div>
              <div>📜 สัญญากองทัพ (Military Contracts): <b class="text-amber-300">${co.militaryContracts || co.contractsCount || 2} สัญญา</b></div>
              <div>⚖️ อิทธิพลทางการเมือง (Political Influence): <b class="text-purple-300">${co.politicalInfluence || 60}/100</b></div>
              <div>🔗 บทบาทในห่วงโซ่อุปทาน: <b>${co.supplyChainRole || co.sector}</b> (ความสำคัญเชิงยุทธศาสตร์ ${co.strategicImportance || 80}/100)</div>
              <div>👤 ผู้ก่อตั้ง/เหตุผล: <b>${(co.founderId && world.npcs[co.founderId]?.name) || (co.ceoId && world.npcs[co.ceoId]?.name) || "-"}</b> — ${co.motiveTh || "ตอบสนองอุปทานยุทธศาสตร์"}</div>
              <div>📊 ผู้ถือหุ้น (ownersV270): <b>${(co.ownersV270 || []).map(o => (o.npcId && world.npcs[o.npcId]?.name ? world.npcs[o.npcId].name : (o.houseId || o.fundType || "สถาบัน")) + " " + o.pct + "%").join(", ") || "ผู้บริหารและสถาบัน 100%"}</b></div>
            </div>
          </div>
        </div>
      `;
    } else if (resolved.type === 'powernet') {
      const net = d;
      const st = world.states[net.stateId];
      const head = net.headOfStateId ? world.npcs[net.headOfStateId] : null;
      const topP = net.mostPowerfulNpcId ? world.npcs[net.mostPowerfulNpcId] : null;
      const king = net.kingmakerNpcId ? world.npcs[net.kingmakerNpcId] : null;
      const riv = net.topRivalNpcId ? world.npcs[net.topRivalNpcId] : null;
      const brok = net.brokerNpcId ? world.npcs[net.brokerNpcId] : null;
      bodyHtml = `
        <div class="bg-slate-950 p-4 rounded-xl border border-purple-500/40 space-y-4 text-xs">
          <div class="flex justify-between items-center border-b border-slate-800 pb-2">
            <div>
              <h3 class="text-sm font-bold text-purple-300">🕸️ โครงข่ายอำนาจแห่งชาติ (Power Network Graph 2.0): ${st ? entLink(`state:${st.id}`, `${st.flag || ''} ${st.name}`) : net.stateId}</h3>
              <p class="text-[11px] text-slate-400">วิเคราะห์ผู้กุมอำนาจจริง (Real Power) ผู้ชี้ชะตา (Kingmaker) คู่แข่ง (Rival) ตัวกลางประสาน (Broker) และสายโซ่อิทธิพล</p>
            </div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
            <div class="bg-slate-900 p-3 rounded-lg border border-slate-800"><div class="text-[10px] text-slate-400">ผู้นำทางการ (Head of State)</div><div class="font-bold text-white mt-0.5">${head ? entLink(`person:${head.id}`, head.name) : '-'}</div><div class="text-[10px] text-amber-300">Formal ${net.headFormalPower} vs Real ${net.headRealPower}</div></div>
            <div class="bg-slate-900 p-3 rounded-lg border border-emerald-500/40"><div class="text-[10px] text-emerald-300">ผู้มีอำนาจจริงสูงสุด (Most Powerful)</div><div class="font-bold text-white mt-0.5">${topP ? entLink(`person:${topP.id}`, topP.name) : '-'}</div><div class="text-[10px] text-emerald-400">Real Power ${topP?.realInfluence || 0}</div></div>
            <div class="bg-slate-900 p-3 rounded-lg border border-purple-500/40"><div class="text-[10px] text-purple-300">ผู้ชี้ชะตาการเมือง (Kingmaker)</div><div class="font-bold text-white mt-0.5">${king ? entLink(`person:${king.id}`, king.name) : '-'}</div><div class="text-[10px] text-purple-300">Net ${king?.networkPower || 0} | Real ${king?.realInfluence || 0}</div></div>
            <div class="bg-slate-900 p-3 rounded-lg border border-rose-500/40"><div class="text-[10px] text-rose-300">คู่แข่งอันดับหนึ่ง (Primary Rival)</div><div class="font-bold text-white mt-0.5">${riv ? entLink(`person:${riv.id}`, riv.name) : '-'}</div><div class="text-[10px] text-rose-300">Real Power ${riv?.realInfluence || 0}</div></div>
            <div class="bg-slate-900 p-3 rounded-lg border border-sky-500/40"><div class="text-[10px] text-sky-300">ตัวกลางประสานกลุ่ม (Broker)</div><div class="font-bold text-white mt-0.5">${brok ? entLink(`person:${brok.id}`, brok.name) : '-'}</div><div class="text-[10px] text-sky-300">Diplomatic ${brok?.diplomaticAbility || 0}</div></div>
          </div>
          <div class="bg-slate-900 p-3 rounded-lg border border-slate-800 space-y-2">
            <div class="font-bold text-amber-300">⛓️ สายโซ่อำนาจและอิทธิพลในรัฐ (Power Network Chains):</div>
            ${(net.powerChains || []).map((ch) => `<div class="p-2 bg-slate-950 rounded border border-slate-800">
              <div class="text-sky-300 font-semibold">${ch.chainType}</div>
              <div class="text-slate-200 mt-0.5">${ch.summary}</div>
            </div>`).join('')}
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div class="bg-slate-900 p-3 rounded-lg border border-slate-800 space-y-1">
              <div class="font-bold text-emerald-300">✅ ผู้สนับสนุนผู้นำรัฐ (${(net.supportersOfLeader || []).length} คน):</div>
              <div class="flex flex-wrap gap-1.5">${(net.supportersOfLeader || []).slice(0, 12).map((id) => world.npcs[id] ? entLink(`person:${id}`, world.npcs[id].name, 'px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-500/30') : '').join('')}</div>
            </div>
            <div class="bg-slate-900 p-3 rounded-lg border border-slate-800 space-y-1">
              <div class="font-bold text-rose-300">⚔️ ผู้ต่อต้านและคู่แข่งของผู้นำรัฐ (${(net.opponentsOfLeader || []).length} คน):</div>
              <div class="flex flex-wrap gap-1.5">${(net.opponentsOfLeader || []).slice(0, 12).map((id) => world.npcs[id] ? entLink(`person:${id}`, world.npcs[id].name, 'px-2 py-0.5 rounded bg-rose-950 text-rose-300 border border-rose-500/30') : '').join('')}</div>
            </div>
          </div>
        </div>
      `;
    } else if (resolved.type === 'intelop') {
      const op = d;
      bodyHtml = `
        <div class="bg-slate-950 p-4 rounded-xl border border-purple-500/40 space-y-2.5 text-xs">
          <div>🕵️ ปฏิบัติการ: <b class="text-purple-300 text-sm">${op.label}</b> (${op.opType})</div>
          <div>🌍 รัฐผู้ดำเนินการ: ${entLink(`state:${op.sponsorStateId}`, op.sponsorStateId)} ➔ รัฐเป้าหมาย: ${entLink(`state:${op.targetStateId}`, op.targetStateId)}</div>
          <div>💰 ต้นทุน: <b>$${op.costB}B</b> • ระยะเวลา: <b>${op.duration} วัน</b> • โอกาสสำเร็จ: <b>${Math.round((op.successChance || 0.7) * 100)}%</b> • โอกาสถูกตรวจพบ: <b>${Math.round((op.discoveryChance || 0.2) * 100)}%</b></div>
          <div>📊 ผลลัพธ์ (Consequence): <b class="text-amber-300">${op.consequence}</b></div>
          <div>🔍 วิเคราะห์สาเหตุ (Why Succeeded/Failed): <span class="text-sky-300">${op.whyOutcome}</span></div>
        </div>
      `;
    } else if (resolved.type === 'front') {
      const { front: fr, war: w } = d;
      bodyHtml = `
        <div class="bg-slate-950 p-4 rounded-xl border border-rose-500/40 space-y-2.5 text-xs">
          <div>🔥 แนวรบ: <b class="text-rose-300 text-sm">${fr.name}</b> (ในสงคราม ${entLink(`war:${w.id}`, w.name)})</div>
          <div>⚔️ ฝ่ายรุก: ${entLink(`state:${fr.attacker || w.attackerId}`, fr.attacker || w.attackerId)} (กำลังรบแนวหน้า ${fr.attackerPower}) vs 🛡️ ฝ่ายรับ: ${entLink(`state:${fr.defender || w.defenderId}`, fr.defender || w.defenderId)} (กำลังรบแนวหน้า ${fr.defenderPower})</div>
          <div>📍 พื้นที่ควบคุมฝ่ายรุก: <b class="text-amber-300">${fr.controlPct}%</b> • แรงกดดัน (Pressure): <b>${fr.pressure || 55}</b> • โมเมนตัม (Momentum): <b>${fr.momentum || 0}</b></div>
          <div>🌦️ ภูมิประเทศ & สภาพอากาศ: <b>${fr.terrain} / ${fr.weather || 'Clear'}</b> • คุณค่าทางยุทธศาสตร์: <b>${fr.strategicValue || 90}/100</b></div>
          <div>🚚 สถานะเสบียงแนวรบ: ฝ่ายรุก <b>${fr.supplyStatus?.attackerSupply || 85}%</b> vs ฝ่ายรับ <b>${fr.supplyStatus?.defenderSupply || 85}%</b></div>
          <div class="bg-slate-900 p-2.5 rounded border border-slate-800 space-y-1">
            <div class="font-bold text-sky-300">🔍 วิเคราะห์การตัดสินใจในแนวรบ (Why Attack/Retreat/Supply):</div>
            ${(fr.whyWarDecision || []).map((line) => `<div>• ${line}</div>`).join('')}
          </div>
        </div>
      `;
    } else if (resolved.type === 'government') {
      const st = d;
    // PR-304: pre-hydrated by Engine.hydrateAllWorldSubsystems (zero UI read-path mutation)
      bodyHtml = `
        <div class="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3 text-xs">
          <div>👑 รัฐ: ${entLink(`state:${st.id}`, `${st.flag || ''} ${st.name}`)} • ระบอบ: <b>${st.governmentType}</b></div>
          <div>📜 นโยบายแห่งชาติ: ${entLink(`policy:${st.policy}`, st.policy)}</div>
          <div>🏛️ สภาผู้แทนราษฎร (${st.parliament.totalSeats} ที่นั่ง): ฝ่ายรัฐบาล <b class="text-emerald-400">${st.parliament.coalitionSeats}</b> vs ฝ่ายค้าน <b class="text-rose-400">${st.parliament.oppositionSeats}</b></div>
          <div>มติสภาล่าสุด: <b class="text-amber-300">${st.parliament.lastBillPassed}</b></div>
        </div>
      `;
    } else if (resolved.type === 'policy') {
      const polName = d.name;
      const statesWithPol = Object.values(world.states).filter((s) => s.policy === polName);
      bodyHtml = `
        <div class="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2 text-xs">
          <div class="font-bold text-white">รัฐที่ใช้นโยบาย [${polName}] ในปัจจุบัน (${statesWithPol.length} รัฐ):</div>
          <div class="flex flex-wrap gap-2">${statesWithPol.map((s) => entLink(`state:${s.id}`, `${s.flag || ''} ${s.name}`, 'px-3 py-1.5 rounded bg-slate-900 border border-slate-700 text-sky-400 font-bold')).join('') || '<span class="text-slate-500">ไม่มี</span>'}</div>
        </div>
      `;
    } else if (resolved.type === 'faction') {
      const facName = d.name;
      const members = Object.values(world.npcs).filter((n) => n.alive && n.faction === facName);
      bodyHtml = `
        <div class="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2 text-xs">
          <div class="font-bold text-white">สมาชิกกลุ่มอุดมการณ์ [${facName}] (${members.length} คน):</div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 max-h-80 overflow-y-auto">
            ${members.map((n) => `<div class="p-2 bg-slate-900 rounded border border-slate-800">${entLink(`person:${n.id}`, `🧑 ${n.name}`)} (${entLink(`state:${n.stateId}`, n.stateId)}) — ${n.positionTitle}</div>`).join('')}
          </div>
        </div>
      `;
    } else if (resolved.type === 'institute') {
      const ri = d;
      const st = world.states[ri.stateId];
      const city = world.cities[ri.cityId];
      bodyHtml = `
        <div class="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2 text-xs">
          <div>👑 รัฐสังกัด: ${st ? entLink('state:' + st.id, (st.flag || '') + ' ' + st.name) : ri.stateId}</div>
          <div>🏙️ เมืองที่ตั้ง: ${city ? entLink('city:' + city.id, city.name) : ri.cityId}</div>
          <div>🔬 ประเภทสถาบัน: <b class="text-sky-300">${ri.type}</b> • สาขาเชี่ยวชาญ: <b class="text-emerald-300">${ri.specialty}</b></div>
          <div>🏆 โครงการสำเร็จ: <b class="text-amber-300">${ri.projectsCompleted ?? 0} โครงการ</b> • อัตราผลผลิตวิจัย: <b>${ri.outputRate ?? ri.researchOutput ?? 60}/100</b></div>
        </div>
      `;
    } else if (resolved.type === 'technology') {
      const tech = d;
      bodyHtml = `
        <div class="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3 text-xs">
          <div class="font-bold text-sky-300">💻 ระดับความก้าวหน้าสาขา [${tech.name}] ของแต่ละมหาอำนาจ:</div>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
            ${Object.values(world.states)
              .filter((s) => !s.isExiled)
              .sort((a, b) => ((b.techBranches && b.techBranches[tech.key]) || 0) - ((a.techBranches && a.techBranches[tech.key]) || 0))
              .map((s) => `<div class="p-2 bg-slate-900 rounded border border-slate-800 flex justify-between items-center">
                ${entLink('state:' + s.id, (s.flag || '') + ' ' + s.shortName)}
                <span class="font-bold text-emerald-400">Lv.${(s.techBranches && s.techBranches[tech.key]) || 50}</span>
              </div>`).join('')}
          </div>
        </div>
      `;
    } else if (resolved.type === 'dynasty') {
      const dyn = d;
      const members = Object.values(world.npcs).filter((n) => n.alive && n.stateId === dyn.stateId && n.lastName === dyn.lastName);
      bodyHtml = `
        <div class="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2 text-xs">
          <div>รัฐสังกัด: ${entLink(`state:${dyn.stateId}`, world.states[dyn.stateId]?.name || dyn.stateId)} • บารมีตระกูล: <b class="text-purple-300">${dyn.prestige}</b> • ทรัพย์สินรวม: <b class="text-emerald-400">$${dyn.wealthM}M</b></div>
          <div class="font-bold text-white pt-1">สมาชิกในตระกูล (${members.length} คน):</div>
          <div class="space-y-1.5">${members.map((n) => `<div class="p-2 bg-slate-900 rounded border border-slate-800">${entLink(`person:${n.id}`, `🧑 ${n.name}`)} — ${n.positionTitle}</div>`).join('')}</div>
        </div>
      `;
    } else if (resolved.type === 'chronreport') {
      bodyHtml = renderChronicleDeepReportDossierHtmlV220(d, uiState.chronReportPerspective || 'ALL');
    } else {
      bodyHtml = `<div class="bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs">${JSON.stringify(d)}</div>`;
    }

    box.innerHTML = `
      <div class="bg-slate-900/95 border-2 border-sky-500/50 rounded-2xl p-4 space-y-4 shadow-2xl">
        <!-- Top Router Bar: Back / Forward / Breadcrumbs / Inline Edit -->
        <div class="flex flex-wrap items-center justify-between gap-2 bg-slate-950 p-2.5 rounded-xl border border-slate-800">
          <div class="flex flex-wrap items-center gap-1.5">
            <button id="btnEntityNavBack" type="button" ${!canBack ? 'disabled' : ''} class="px-2.5 py-1 rounded-lg text-xs font-bold ${canBack ? 'bg-slate-800 hover:bg-sky-600 text-white' : 'bg-slate-900 text-slate-600 cursor-not-allowed'}">
              ⬅️ ย้อนกลับ ${backTarget ? `(${backTarget.title.slice(0, 14)})` : ''}
            </button>
            <button id="btnEntityNavForward" type="button" ${!canFwd ? 'disabled' : ''} class="px-2.5 py-1 rounded-lg text-xs font-bold ${canFwd ? 'bg-slate-800 hover:bg-sky-600 text-white' : 'bg-slate-900 text-slate-600 cursor-not-allowed'}">
              ➡️ ไปข้างหน้า
            </button>
            <div class="h-4 border-l border-slate-700 mx-1"></div>
            <div class="flex flex-wrap items-center">${breadcrumbsHtml}</div>
          </div>

          <div class="flex flex-wrap items-center gap-1.5">
            <button id="btnToggleTrackEntity" type="button" class="px-2.5 py-1 rounded-lg text-xs font-bold ${Engine.isEntityTracked(world, resolved.uri) ? 'bg-emerald-600 text-white' : 'bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/40'}">
              ${Engine.isEntityTracked(world, resolved.uri) ? '👁️ กำลังติดตาม (Tracked ✓)' : '👁️+ ติดตาม (Track)'}
            </button>
            <button id="btnToggleInlineEntityEdit" type="button" class="px-2.5 py-1 rounded-lg text-xs font-bold ${uiState.entityInlineEditMode ? 'bg-amber-500 text-slate-950' : 'bg-indigo-600 hover:bg-indigo-500 text-white'}">
              ${uiState.entityInlineEditMode ? '✕ ปิดแก้ไข' : '✏️ Edit'}
            </button>
            <button id="btnEntityViewOnMap" type="button" class="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-sky-300 text-xs font-semibold border border-slate-700">
              🗺️ ดูบนแผนที่
            </button>
          </div>
        </div>

        <!-- Rule 14: Unmistakable Current Page Ownership Banner -->
        <div class="bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 border-y-2 border-sky-500/60 py-3 px-4 flex flex-wrap justify-between items-center gap-2">
          <div>
            <div class="text-[11px] font-mono font-bold text-amber-400 uppercase tracking-wider">━━━━━ ${escapeHtml(resolved.badge)} • URI: [${escapeHtml(resolved.uri)}] ━━━━━</div>
            <h2 class="text-xl font-bold text-white mt-0.5">${escapeHtml(resolved.title)}</h2>
          </div>
          <span class="px-3 py-1 rounded-full bg-sky-500/20 border border-sky-500/40 text-sky-300 text-xs font-bold">
            📍 Current Dedicated Page
          </span>
        </div>

        <!-- Dedicated Entity Body -->
        ${bodyHtml}
      </div>
    `;

    bindDynamicDossierLinks(box);

    document.getElementById('btnEntityNavBack')?.addEventListener('click', navigateHistoryBack);
    document.getElementById('btnEntityNavForward')?.addEventListener('click', navigateHistoryForward);
    document.getElementById('btnToggleInlineEntityEdit')?.addEventListener('click', () => {
      uiState.entityInlineEditMode = !uiState.entityInlineEditMode;
      renderDedicatedEntityPage();
    });
    document.getElementById('btnEntityViewOnMap')?.addEventListener('click', () => {
      switchMainTab('map');
    });

    // Inline State Save & Action Handlers
    if (resolved.type === 'state') {
      const st = resolved.data;
      document.getElementById('btnSaveInlineState')?.addEventListener('click', () => {
        st.gdpB = Engine.sanitizeEditNumber(document.getElementById('inpInlineStGdp').value, st.gdpB, 1, 1e6);
        st.treasuryB = Engine.sanitizeEditNumber(document.getElementById('inpInlineStTreasury').value, st.treasuryB, 0, 5e5);
        st.stability = Engine.sanitizeEditNumber(document.getElementById('inpInlineStStab').value, st.stability, 0, 100);
        st.approval = Engine.sanitizeEditNumber(document.getElementById('inpInlineStApp').value, st.approval, 0, 100);
        st.policy = document.getElementById('selInlineStPolicy').value;
        renderDedicatedEntityPage();
        renderTopBar();
        showToast(`✅ บันทึกข้อมูลรัฐ ${st.name} แล้ว (ยังคงอยู่ที่หน้ารัฐ ${st.name})`);
      });
          }

    if (resolved.type === 'city') {
      const c = resolved.data;
      document.getElementById('btnSaveInlineCity')?.addEventListener('click', () => {
        c.popM = Engine.sanitizeEditNumber(document.getElementById('inpInlineCityPop').value, c.popM, 0.01, 150);
        c.infrastructure = Engine.sanitizeEditNumber(document.getElementById('inpInlineCityInfra').value, c.infrastructure, 0, 100);
        c.economy = Engine.sanitizeEditNumber(document.getElementById('inpInlineCityEcon').value, c.economy, 0, 100);
        c.troops = Engine.sanitizeEditNumber(document.getElementById('inpInlineCityTroops').value, c.troops, 0, 5e7, true);
        c.supplies.fuel = Engine.sanitizeEditNumber(document.getElementById('inpInlineCityFuel').value, c.supplies.fuel, 0, 1e7, true);
        c.supplies.ammo = Engine.sanitizeEditNumber(document.getElementById('inpInlineCityAmmo').value, c.supplies.ammo, 0, 1e7, true);
        if (world.states[c.stateId]) world.states[c.stateId].logisticsDirty = true;
        renderDedicatedEntityPage();
        renderTopBar();
        showToast(`✅ บันทึกข้อมูลเมือง ${c.name} เรียบร้อยแล้ว`);
      });
          }

    if (resolved.type === 'person') {
      const n = resolved.data;
      document.getElementById('btnSaveInlinePerson')?.addEventListener('click', () => {
        n.age = Engine.sanitizeEditNumber(document.getElementById('inpInlineNpcAge').value, n.age, 16, 110, true);
        n.intelligence = Engine.sanitizeEditNumber(document.getElementById('inpInlineNpcIq').value, n.intelligence, 0, 100, true);
        n.personality.ambition = Engine.sanitizeEditNumber(document.getElementById('inpInlineNpcAmb').value, n.personality.ambition, 0, 100, true);
        n.ambition = n.personality.ambition;
        n.knowledge.military = Engine.sanitizeEditNumber(document.getElementById('inpInlineNpcMil').value, n.knowledge.military, 0, 100, true);
        n.satisfaction = Engine.sanitizeEditNumber(document.getElementById('inpInlineNpcSat').value, n.satisfaction, 0, 100, true);
        n.grievance = 100 - n.satisfaction;
        renderDedicatedEntityPage();
        showToast(`✅ บันทึกข้อมูลบุคคล ${n.name} เรียบร้อยแล้ว`);
      });
          }

    // Track button & Army sub-tabs & Inline Save for Army, Camp, Ship, Equipment, War
    document.getElementById('btnToggleTrackEntity')?.addEventListener('click', () => {
      const res = Engine.toggleTrackEntityUri(world, resolved.uri);
      renderDedicatedEntityPage();
      showToast(res.tracked ? `👁️ เพิ่ม [${resolved.title}] เข้าสู่ศูนย์ติดตาม (Tracking Center) แล้ว!` : `ยกเลิกการติดตาม [${resolved.title}]`);
    });

    box.querySelectorAll('[data-army-subtab]').forEach((b) => {
      b.addEventListener('click', () => {
        uiState.armyPageSubTab = b.getAttribute('data-army-subtab');
        renderDedicatedEntityPage();
      });
    });

    if (resolved.type === 'army') {
      const ar = resolved.data;
      document.getElementById('btnSaveInlineArmy')?.addEventListener('click', () => {
        ar.playerEdited = true;
        ar.troops = Engine.sanitizeEditNumber(document.getElementById('inpInlineArmyTroops').value, ar.troops, 0, 5e7, true);
        ar.readiness = Engine.sanitizeEditNumber(document.getElementById('inpInlineArmyReadiness').value, ar.readiness, 0, 100);
        ar.morale = Engine.sanitizeEditNumber(document.getElementById('inpInlineArmyMorale').value, ar.morale, 0, 100);
        ar.training = Engine.sanitizeEditNumber(document.getElementById('inpInlineArmyTraining').value, ar.training, 0, 100);
        ar.reserveTroops = Engine.sanitizeEditNumber(document.getElementById('inpInlineArmyReserve').value, ar.reserveTroops, 0, 5e7, true);
        renderDedicatedEntityPage();
        showToast(`✅ บันทึกการแก้ไขกองทัพ ${ar.name} เรียบร้อยแล้ว`);
      });
    }

    if (resolved.type === 'camp') {
      const cp = resolved.data;
      document.getElementById('btnSaveInlineCamp')?.addEventListener('click', () => {
        cp.troops = Engine.sanitizeEditNumber(document.getElementById('inpInlineCampTroops').value, cp.troops, 0, 5e7, true);
        cp.readiness = Engine.sanitizeEditNumber(document.getElementById('inpInlineCampReady').value, cp.readiness, 0, 100);
        cp.supplies.fuel = Engine.sanitizeEditNumber(document.getElementById('inpInlineCampFuel').value, cp.supplies.fuel, 0, 1e7, true);
        cp.supplies.ammo = Engine.sanitizeEditNumber(document.getElementById('inpInlineCampAmmo').value, cp.supplies.ammo, 0, 1e7, true);
        cp.supplies.rations = Engine.sanitizeEditNumber(document.getElementById('inpInlineCampRations').value, cp.supplies.rations, 0, 1e7, true);
        if (world.states[cp.stateId]) world.states[cp.stateId].logisticsDirty = true;
        renderDedicatedEntityPage();
        showToast(`✅ บันทึกข้อมูลค่าย ${cp.name} เรียบร้อยแล้ว`);
      });
    }

    if (resolved.type === 'ship_vessel') {
      const sh = resolved.data;
      document.getElementById('btnSaveInlineShip')?.addEventListener('click', () => {
        sh.readiness = Engine.sanitizeEditNumber(document.getElementById('inpInlineShipReady').value, sh.readiness, 0, 100);
        sh.damage = Engine.sanitizeEditNumber(document.getElementById('inpInlineShipDmg').value, sh.damage, 0, 100);
        sh.fuel = Engine.sanitizeEditNumber(document.getElementById('inpInlineShipFuel').value, sh.fuel, 0, 1e7, true);
        sh.ammo = Engine.sanitizeEditNumber(document.getElementById('inpInlineShipAmmo').value, sh.ammo, 0, 1e7, true);
        renderDedicatedEntityPage();
        showToast(`✅ บันทึกข้อมูลเรือรบ ${sh.name} เรียบร้อยแล้ว`);
      });
    }

    if (resolved.type === 'equipment' || resolved.type === 'aircraft' || resolved.type === 'ship') {
      const sp = resolved.data;
      document.getElementById('btnSaveInlineEq')?.addEventListener('click', () => {
        sp.costM = Engine.sanitizeEditNumber(document.getElementById('inpInlineEqCost').value, sp.costM, 0.1, 1e5);
        sp.fuelUse = Engine.sanitizeEditNumber(document.getElementById('inpInlineEqFuel').value, sp.fuelUse ?? 1, 0.1, 1e5);
        sp.maintNeed = Engine.sanitizeEditNumber(document.getElementById('inpInlineEqMaint').value, sp.maintNeed ?? 1, 0.1, 1e5);
        renderDedicatedEntityPage();
        showToast(`✅ บันทึกสเปกยุทโธปกรณ์ ${sp.name} เรียบร้อยแล้ว`);
      });
    }

      }


  // =========================================================================
  // NEW WINDOW: MILITARY HUB (Part 7, 8, 11, 12, 13 — 10 Sub-Categories)
  // =========================================================================
  function renderMilitaryHub() {
    const box = document.getElementById('militaryHubBody');
    if (!box) return;
    // PR-304: pre-hydrated by Engine.hydrateAllWorldSubsystems (zero UI read-path mutation)

    const sub = uiState.militaryHubSubTab || 'army';
    const stFilter = uiState.militaryHubStateFilter || 'ALL';

    const subTabs = [
      { id: 'army', label: '🪖 กองทัพบก (Army)' },
      { id: 'navy', label: '⚓ กองทัพเรือ (Navy)' },
      { id: 'airforce', label: '✈️ กองทัพอากาศ (Air Force)' },
      { id: 'csg', label: '🛳️ Carrier Strike Groups' },
      { id: 'camps', label: '🏕️ ค่าย / ฐานทัพ' },
      { id: 'units', label: '🛡️ หน่วยทหาร & โครงสร้าง' },
      { id: 'ships', label: '🚢 เรือรบรายลำ (Ships)' },
      { id: 'logistics', label: '🚛 Logistics' },
      { id: 'commanders', label: '🎖️ Commanders' },
      { id: 'equipment', label: '🧰 Equipment' },
      { id: 'readiness', label: '📊 Readiness / Strength' }
    ];

    let contentHtml = '';

    if (sub === 'army') {
      const armies = Object.values(world.armies || {}).filter((a) => stFilter === 'ALL' || a.stateId === stFilter);
      contentHtml = `
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
          ${armies.map((ar) => {
            const st = world.states[ar.stateId];
            const cmd = ar.commanderId ? world.npcs[ar.commanderId] : null;
            return `<div class="bg-slate-950 p-3.5 rounded-xl border border-slate-800 hover:border-sky-500/50 transition space-y-1.5 text-xs">
              <div class="flex justify-between items-center">
                ${entLink(`army:${ar.id}`, `🪖 ${ar.name}`, 'text-sm font-bold text-amber-300 hover:underline')}
                <span class="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">Ready ${ar.readiness}%</span>
              </div>
              <div class="text-slate-400">รัฐ: ${st ? entLink(`state:${st.id}`, `${st.flag || ''} ${st.name}`) : ar.stateId} • ผบ.: ${cmd ? entLink(`person:${cmd.id}`, cmd.name) : '-'}</div>
              <div class="grid grid-cols-4 gap-1.5 text-center bg-slate-900 p-2 rounded">
                <div><div class="text-[10px] text-slate-400">กำลังพล</div><div class="font-bold text-white">${(Number(ar.troops) || 0).toLocaleString()}</div></div>
                <div><div class="text-[10px] text-slate-400">กองหนุน</div><div class="font-bold text-emerald-300">${(Number(ar.reserveTroops) || 0).toLocaleString()}</div></div>
                <div><div class="text-[10px] text-slate-400">รถถัง/ปืนใหญ่</div><div class="font-bold text-sky-300">${ar.equipmentSummary?.tanks ?? 0}/${ar.equipmentSummary?.artillery ?? 0}</div></div>
                <div><div class="text-[10px] text-slate-400">Morale/Train</div><div class="font-bold text-amber-300">${ar.morale ?? 85}%/${ar.training ?? 85}%</div></div>
              </div>
              <div class="text-[11px] text-slate-300">ค่ายในสังกัด: ${ar.campIds.map((cId) => world.camps[cId] ? entLink(`camp:${cId}`, world.camps[cId].name) : '').join(', ')}</div>
            </div>`;
          }).join('')}
        </div>
      `;
    } else if (sub === 'navy') {
      const navies = Object.values(world.navies || {}).filter((n) => stFilter === 'ALL' || n.stateId === stFilter);
      contentHtml = `
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
          ${navies.map((nv) => {
            const st = world.states[nv.stateId];
            const cmd = nv.commanderId ? world.npcs[nv.commanderId] : null;
            return `<div class="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-2 text-xs">
              <div class="flex justify-between items-center">
                ${entLink(`navy:${nv.id}`, `⚓ ${nv.name}`, 'text-sm font-bold text-sky-400 hover:underline')}
                <span class="px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 font-bold">Ready ${nv.readiness}%</span>
              </div>
              <div class="text-slate-400">กองเรือหลัก: <b>${nv.fleetName}</b> • ผบ.ทร.: ${cmd ? entLink(`person:${cmd.id}`, cmd.name) : '-'}</div>
              <div class="grid grid-cols-4 gap-1.5 text-center bg-slate-900 p-2 rounded">
                <div><div class="text-[10px] text-slate-400">Carriers</div><div class="font-bold text-amber-300">${nv.summaryCounts.carriers}</div></div>
                <div><div class="text-[10px] text-slate-400">DDG / FFG</div><div class="font-bold text-sky-300">${nv.summaryCounts.destroyers}/${nv.summaryCounts.frigates}</div></div>
                <div><div class="text-[10px] text-slate-400">Submarines</div><div class="font-bold text-emerald-300">${nv.summaryCounts.submarines}</div></div>
                <div><div class="text-[10px] text-slate-400">LHD / AOE</div><div class="font-bold text-white">${nv.summaryCounts.amphibiousShips}/${nv.summaryCounts.supplyShips}</div></div>
              </div>
              <div class="text-[11px] text-slate-300">เรือธงและเรือรบหลัก: ${nv.shipIds.slice(0, 4).map((sId) => world.ships[sId] ? entLink(`ship:${sId}`, `🚢 ${world.ships[sId].name.split(' (')[0]}`) : '').join(' • ')}</div>
            </div>`;
          }).join('')}
        </div>
      `;
    } else if (sub === 'airforce') {
      const airForces = Object.values(world.airForces || {}).filter((af) => stFilter === 'ALL' || af.stateId === stFilter);
      contentHtml = `
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
          ${airForces.map((af) => {
            const cmd = af.commanderId ? world.npcs[af.commanderId] : null;
            const c = af.countsByRole;
            return `<div class="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-2 text-xs">
              <div class="flex justify-between items-center">
                ${entLink(`airforce:${af.id}`, `✈️ ${af.name}`, 'text-sm font-bold text-sky-400 hover:underline')}
                <span class="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">Ready ${af.readiness}%</span>
              </div>
              <div class="text-slate-400">ผบ.ทอ.: ${cmd ? entLink(`person:${cmd.id}`, cmd.name) : '-'} • ฐานบิน: ${af.airbaseIds.map((id) => world.camps[id] ? entLink(`camp:${id}`, world.camps[id].name) : '').join(', ')}</div>
              <div class="grid grid-cols-4 gap-1.5 text-center bg-slate-900 p-2 rounded">
                <div><div class="text-[10px] text-slate-400">Fighters</div><div class="font-bold text-sky-400">${c.fighters}</div></div>
                <div><div class="text-[10px] text-slate-400">Attack / Bomber</div><div class="font-bold text-rose-300">${c.attackAircraft}/${c.bombers}</div></div>
                <div><div class="text-[10px] text-slate-400">Helo / Trans</div><div class="font-bold text-emerald-300">${c.helicopters}/${c.transport}</div></div>
                <div><div class="text-[10px] text-slate-400">AEW&C / Tanker</div><div class="font-bold text-amber-300">${c.aewc}/${c.tankers}</div></div>
              </div>
            </div>`;
          }).join('')}
        </div>
      `;
    } else if (sub === 'csg') {
      const csgs = Object.values(world.carriers || {}).filter((c) => stFilter === 'ALL' || c.stateId === stFilter);
      contentHtml = `
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
          ${csgs.map((csg) => {
            const adm = csg.commanderId ? world.npcs[csg.commanderId] : null;
            const flag = csg.flagshipId ? world.ships[csg.flagshipId] : null;
            return `<div class="bg-slate-950 p-3.5 rounded-xl border border-amber-500/40 space-y-2 text-xs">
              <div class="flex justify-between items-center">
                ${entLink(`carrier:${csg.id}`, `🛳️ ${csg.name}`, 'text-sm font-bold text-amber-300 hover:underline')}
                <span class="px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 font-bold">✈️ ${Engine.getCarrierAircraftTotal(csg)} / ${csg.deckCapacity} ลำ</span>
              </div>
              <div class="text-slate-300">รัฐ: ${entLink(`state:${csg.stateId}`, csg.stateId)} • เรือธง: ${flag ? entLink(`ship:${flag.id}`, flag.name) : csg.carrierClass} • ผบ.กองเรือ: ${adm ? entLink(`person:${adm.id}`, adm.name) : '-'}</div>
              <div class="bg-slate-900 p-2 rounded border border-slate-800 flex flex-wrap gap-2">
                ${Object.entries(csg.embarkedAircraft || {}).map(([m, cnt]) => `<span class="px-2 py-0.5 rounded bg-slate-950 text-sky-300 font-mono">${entLink(`aircraft:${m}`, `${m} × ${cnt}`)}</span>`).join('')}
              </div>
              <div class="text-[11px] text-slate-400">เชื้อเพลิง JP-5: ${csg.supplies.aviationFuel} ตัน • อาวุธปล่อย: ${csg.supplies.airOrdnance} ตัน • ความพร้อมรบ ${csg.hullIntegrity}%</div>
            </div>`;
          }).join('')}
        </div>
      `;
    } else if (sub === 'camps') {
      const camps = Object.values(world.camps || {}).filter((c) => stFilter === 'ALL' || c.stateId === stFilter);
      contentHtml = `
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          ${camps.map((cp) => {
            const cmd = cp.commanderId ? world.npcs[cp.commanderId] : null;
            const ar = world.armies[cp.assignedArmyId];
            return `<div class="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-1.5 text-xs">
              <div class="flex justify-between items-center">
                ${entLink(`camp:${cp.id}`, `${cp.type === 'airbase' ? '🛫' : '🏕️'} ${cp.name}`, 'font-bold text-white hover:text-sky-400')}
                <span class="text-emerald-400 font-bold">Ready ${cp.readiness}%</span>
              </div>
              <div class="text-slate-400">สังกัด: ${ar ? entLink(`army:${ar.id}`, ar.name) : cp.stateId}</div>
              <div class="text-slate-300">ผบ.ค่าย: ${cmd ? entLink(`person:${cmd.id}`, cmd.name) : '-'} • กำลังพล: <b>${cp.troops.toLocaleString()}</b></div>
              <div class="text-[11px] text-amber-300">รถถัง ${Engine.sumCategory(cp.equipment, 'tanks')} | ปืนใหญ่ ${Engine.sumCategory(cp.equipment, 'artillery')} | เครื่องบิน ${Engine.sumCategory(cp.equipment, 'aircraft')} | เสบียง ${cp.daysOfSupply}d</div>
            </div>`;
          }).join('')}
        </div>
      `;
    } else if (sub === 'units') {
      const units = Object.values(world.militaryUnits || {}).filter((u) => stFilter === 'ALL' || u.stateId === stFilter);
      const sampleState = stFilter !== 'ALL' && world.states[stFilter] ? world.states[stFilter] : world.states.TH;
      const doc = Engine.getMilitaryDoctrineForState(sampleState.id);
      contentHtml = `
        <div class="space-y-3 text-xs">
          <div class="bg-slate-950 p-3.5 rounded-xl border border-amber-500/40 space-y-1.5">
            <div class="font-bold text-amber-300">🏛️ โครงสร้างลำดับชั้นทางทหาร (Military Organization Hierarchy — Part 8: ${sampleState.name})</div>
            <div class="text-slate-300">หลักนิยม (Doctrine): <b>${doc.doctrine}</b></div>
            <div class="flex flex-wrap gap-1.5 pt-1">
              ${doc.hierarchyLevels.map((lvl, idx) => `<span class="px-2.5 py-1 rounded bg-slate-900 border border-slate-700 text-sky-300 font-semibold">${idx + 1}. ${lvl}</span>`).join(' <span class="text-slate-500 self-center">➔</span> ')}
            </div>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            ${units.map((u) => `<div class="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-1">
              <div class="flex justify-between">
                ${entLink(`unit:${u.id}`, `🛡️ ${u.name}`, 'font-bold text-sky-400 hover:underline')}
                <span class="text-emerald-400 font-bold">${u.troops.toLocaleString()} นาย</span>
              </div>
              <div class="text-slate-400">กองทัพ: ${entLink(`army:${u.armyId}`, world.armies[u.armyId]?.name || u.armyId)}</div>
              <div class="text-slate-400">ค่าย: ${entLink(`camp:${u.campId}`, world.camps[u.campId]?.name || u.campId)} • รุ่นหลัก: ${entLink(`equipment:${u.primaryModelId}`, u.primaryModelId)}</div>
            </div>`).join('')}
          </div>
        </div>
      `;
    } else if (sub === 'ships') {
      const ships = Object.values(world.ships || {}).filter((s) => stFilter === 'ALL' || s.stateId === stFilter);
      contentHtml = `
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
          ${ships.map((sh) => `<div class="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-1">
            <div class="flex justify-between items-center">
              ${entLink(`ship:${sh.id}`, `🚢 ${sh.name}`, 'font-bold text-sky-400 hover:underline')}
              <span class="px-2 py-0.5 rounded bg-slate-900 text-amber-300 font-mono">${sh.hullNumber}</span>
            </div>
            <div class="text-slate-300">${sh.type} • รัฐ: ${entLink(`state:${sh.stateId}`, sh.stateId)}</div>
            <div class="text-slate-400">ผู้บังคับการเรือ: ${sh.commanderId && world.npcs[sh.commanderId] ? entLink(`person:${sh.commanderId}`, world.npcs[sh.commanderId].name) : '-'} • พร้อมรบ <b class="text-emerald-400">${sh.readiness}%</b></div>
          </div>`).join('')}
        </div>
      `;
    } else if (sub === 'logistics') {
      contentHtml = `<div id="milHubLogisticsEmbed"></div>`;
    } else if (sub === 'commanders') {
      const cmds = Object.values(world.npcs).filter((n) => n.alive && n.track === 'military' && (stFilter === 'ALL' || n.stateId === stFilter)).sort((a, b) => b.authority - a.authority);
      contentHtml = `
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
          ${cmds.map((c) => `<div class="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-1">
            <div class="flex justify-between">
              ${entLink(`person:${c.id}`, `🎖️ ${c.name} (${c.stateId})`, 'font-bold text-amber-300 hover:underline')}
              <span class="text-sky-300">Auth ${c.authority}</span>
            </div>
            <div class="text-slate-300">${c.positionTitle}</div>
            <div class="text-slate-400">IQ ${c.intelligence} • ทหาร ${c.knowledge.military} • ส่งกำลัง ${c.knowledge.logistics} • ประสบการณ์รบ ${c.experience.combatExp}</div>
          </div>`).join('')}
        </div>
      `;
    } else if (sub === 'equipment') {
      const eqList = [];
      Object.keys(Engine.EQUIPMENT_CATALOG).forEach((cat) => {
        Object.values(Engine.EQUIPMENT_CATALOG[cat]).forEach((m) => {
          const rType = cat === 'ships' ? 'ship' : cat === 'aircraft' ? 'aircraft' : 'equipment';
          eqList.push({ ...m, cat, uri: `${rType}:${m.id}` });
        });
      });
      contentHtml = `
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
          ${eqList.map((m) => `<div class="bg-slate-950 p-3 rounded-xl border border-slate-800 flex justify-between items-center">
            <div>
              ${entLink(m.uri, `🧰 ${m.name}`, 'font-bold text-sky-400 hover:underline')}
              <div class="text-[11px] text-slate-400">หมวด: ${m.cat} • ต้นแบบ: ${m.origin || 'Global'}</div>
            </div>
            <span class="font-bold text-emerald-400">$${m.costM}M</span>
          </div>`).join('')}
        </div>
      `;
    } else {
      const pots = Object.keys(world.states)
        .filter((id) => stFilter === 'ALL' || id === stFilter)
        .map((id) => Engine.calculateStateCombatPotential(world, id))
        .sort((a, b) => b.totalPower - a.totalPower);
      contentHtml = `
        <div class="overflow-x-auto bg-slate-950 rounded-xl border border-slate-800 p-3">
          <table class="w-full text-left border-collapse text-xs">
            <thead>
              <tr class="border-b border-slate-800 text-[11px] text-slate-400 uppercase">
                <th class="py-2 px-2">รัฐ</th>
                <th class="py-2 px-2">ผู้บัญชาการสูงสุด</th>
                <th class="py-2 px-2">กำลังพล</th>
                <th class="py-2 px-2">ทัพบก (Land)</th>
                <th class="py-2 px-2">ทัพอากาศ (Air)</th>
                <th class="py-2 px-2">ทัพเรือ (Naval)</th>
                <th class="py-2 px-2">ความพร้อมเสบียง</th>
                <th class="py-2 px-2">ศักยภาพรบรวม</th>
              </tr>
            </thead>
            <tbody>
              ${pots.map((p) => `<tr class="border-b border-slate-800/80 hover:bg-slate-900">
                <td class="py-2 px-2">${entLink(`state:${p.stateId}`, p.stateName)}</td>
                <td class="py-2 px-2 text-slate-300">${p.commanderName} (+${p.commanderBonusPct}%)</td>
                <td class="py-2 px-2">${p.troops.toLocaleString()}</td>
                <td class="py-2 px-2 text-emerald-300">${p.landPower.toLocaleString()}</td>
                <td class="py-2 px-2 text-sky-300">${p.airPower.toLocaleString()}</td>
                <td class="py-2 px-2 text-amber-300">${p.navalPower.toLocaleString()}</td>
                <td class="py-2 px-2 font-bold">${p.supplyReadinessPct}%</td>
                <td class="py-2 px-2 font-bold text-rose-400">${p.totalPower.toLocaleString()}</td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>
      `;
    }

    box.innerHTML = `
      <div class="bg-slate-900/95 border border-slate-800 rounded-xl p-3.5 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2.5">
          <div>
            <h2 class="text-base font-bold text-white">⚔️ MILITARY HUB — ศูนย์บัญชาการกองทัพโลกครบวงจร (บก · เรือ · อากาศ · กองเรือ CSG · ค่าย · ยุทโธปกรณ์)</h2>
            <p class="text-[11px] text-slate-400">คลิกที่กองทัพ กองทัพเรือ กองทัพอากาศ เรือรบ ค่ายทหาร หน่วยรบ ผู้บัญชาการ หรือยุทโธปกรณ์ เพื่อเปิดหน้า Dedicated Page ของสิ่งนั้นทันที</p>
          </div>
          <select id="selMilHubStateFilter" class="bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white font-semibold">
            <option value="ALL" ${stFilter === 'ALL' ? 'selected' : ''}>🌍 ทุกประเทศ (${Object.keys(world.states).length} รัฐ)</option>
            ${Object.values(world.states).map((s) => `<option value="${s.id}" ${stFilter === s.id ? 'selected' : ''}>${s.flag || ''} ${s.name}</option>`).join('')}
          </select>
        </div>

        <div class="flex flex-wrap gap-1.5">
          ${subTabs.map((t) => `<button type="button" data-mil-subtab="${t.id}" class="px-2.5 py-1.5 rounded-lg text-xs font-bold transition ${
            sub === t.id ? 'bg-sky-600 text-white shadow' : 'bg-slate-950 hover:bg-slate-800 text-slate-300 border border-slate-800'
          }">${t.label}</button>`).join('')}
        </div>

        ${contentHtml}
      </div>
    `;

    if (sub === 'logistics') {
      renderLogisticsView();
      const embed = document.getElementById('milHubLogisticsEmbed');
      const logBody = document.getElementById('logisticsDashboardBody');
      if (embed && logBody) embed.innerHTML = logBody.innerHTML;
    }

    bindDynamicDossierLinks(box);

    document.getElementById('selMilHubStateFilter')?.addEventListener('change', (e) => {
      uiState.militaryHubStateFilter = e.target.value;
      renderMilitaryHub();
    });

    box.querySelectorAll('[data-mil-subtab]').forEach((b) => {
      b.addEventListener('click', () => {
        uiState.militaryHubSubTab = b.getAttribute('data-mil-subtab');
        renderMilitaryHub();
      });
    });
  }


  // =========================================================================
  // V2.1 NEW WINDOW 1: หน้าต่างสงคราม & สมรภูมิ + กองบัญชาการกองกำลังผสมพหุชาติ (view_wars)
  // =========================================================================
  function renderWarsWindow() {
    const box = document.getElementById('warsWindowBody');
    if (!box) return;

    const wars = world.wars || [];
    const statesList = Object.values(world.states).filter((s) => !s.isExiled);
    const doctrines = Engine.THEATER_DOCTRINES_V210 || [];

    const flashpoints = [
      { id: 'TW_STRAIT', a: 'CN', b: 'TW', label: '🔥 ช่องแคบไต้หวัน (จีน vs ไต้หวัน + พันธมิตรต่อต้านอินโด-แปซิฟิก)' },
      { id: 'EAST_EUROPE', a: 'RU', b: 'UA', label: '🔥 แนวรบยุโรปตะวันออก (รัสเซีย vs ยูเครน + แนวร่วมต่อต้านบอลติก-ยุโรป)' },
      { id: 'KOREA_PENINSULA', a: 'KP', b: 'KR', label: '🔥 คาบสมุทรเกาหลี (เกาหลีเหนือ vs เกาหลีใต้ + สหรัฐฯ/ญี่ปุ่น)' },
      { id: 'MIDDLE_EAST', a: 'IR', b: 'IL', label: '🔥 ตะวันออกกลาง (อิหร่าน vs อิสราเอล + แนวร่วมอ่าวอาหรับ)' },
      { id: 'SOUTH_CHINA_SEA', a: 'CN', b: 'PH', label: '🔥 ทะเลจีนใต้ (จีน vs ฟิลิปปินส์ + แนวร่วมต่อต้านอินโด-แปซิฟิก)' }
    ];

    const warsHtml = wars.length === 0
      ? `<div class="bg-slate-900/90 border border-slate-800 rounded-xl p-6 text-center space-y-3">
          <div class="text-base font-bold text-emerald-400">🕊️ ปัจจุบันโลกอยู่ในสภาวะปลอดสงครามขนาดใหญ่ (No Active Inter-State Wars)</div>
          <p class="text-xs text-slate-400 max-w-2xl mx-auto">คุณสามารถกดปุ่มจำลองจุดปะทะยุทธศาสตร์ (Flashpoints) ด้านบน หรือเลือกคู่สงครามเพื่อทดสอบ <b>ระบบผู้บัญชาการกองกำลังผสมพหุชาติ (Multinational Coalition Theater Command)</b> และดูรายละเอียดสมรภูมิรบทั้งหมดได้ทันที</p>
        </div>`
      : wars.map((w) => {
          const stA = world.states[w.attackerId];
          const stB = world.states[w.defenderId];
          const atkCmd = w.attackerCoalitionCommand || (world.theaterCommands || {})[`THEATER_${w.id}_ATTACKER`];
          const defCmd = w.defenderCoalitionCommand || (world.theaterCommands || {})[`THEATER_${w.id}_DEFENDER`];
          const fronts = w.fronts || [];
          const battles = (w.battleIds || []).map((id) => world.battles[id]).filter(Boolean).slice(0, 6);
          const totA = w.casualtiesTotal?.[w.attackerId] || { kia: 0, wounded: 0, tanksLost: 0, aircraftLost: 0 };
          const totB = w.casualtiesTotal?.[w.defenderId] || { kia: 0, wounded: 0, tanksLost: 0, aircraftLost: 0 };

          const renderTheaterBox = (tc, sideColor, sideTitle) => {
            if (!tc) return '';
            const candidates = [];
            (tc.participatingStates || []).forEach((sId) => {
              const sObj = world.states[sId];
              if (!sObj) return;
              ['SUPREME_COMMANDER', 'ARMY_CHIEF', 'NAVY_CHIEF', 'AIR_FORCE_CHIEF'].forEach((rKey) => {
                const nId = sObj.positions?.[rKey];
                if (nId && world.npcs[nId] && !candidates.some((x) => x.id === nId)) {
                  candidates.push(world.npcs[nId]);
                }
              });
            });
            return `
              <div class="bg-slate-950 p-3.5 rounded-xl border border-${sideColor}-500/40 space-y-2.5 text-xs">
                <div class="flex flex-wrap justify-between items-start gap-2 border-b border-slate-800 pb-2">
                  <div>
                    <div class="text-[10px] font-bold uppercase text-${sideColor}-400">${sideTitle} — Multinational Coalition Theater Command</div>
                    <div class="text-sm font-bold text-white mt-0.5">🎖️ ${tc.name}</div>
                    <div class="text-[11px] text-slate-300 mt-0.5">
                      ผบ.กองกำลังผสมสูงสุด: ${tc.supremeCommanderId ? entLink(`person:${tc.supremeCommanderId}`, `🎖️ ${tc.supremeCommanderName}`, 'text-amber-300 font-bold hover:underline') : tc.supremeCommanderName}
                      • รอง ผบ.: ${tc.deputyCommanderId ? entLink(`person:${tc.deputyCommanderId}`, tc.deputyCommanderName, 'text-sky-300 hover:underline') : tc.deputyCommanderName}
                    </div>
                  </div>
                  <span class="px-2 py-1 rounded bg-${sideColor}-500/20 text-${sideColor}-300 font-bold text-[11px]">ตัวคูณรบร่วม x${tc.combatMultiplier}</span>
                </div>

                <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
                  <div class="bg-slate-900 p-2 rounded border border-slate-800"><div class="text-[10px] text-slate-400">กำลังพลกองกำลังผสม</div><div class="font-bold text-white">${(tc.totalCoalitionTroops || 0).toLocaleString()} นาย</div></div>
                  <div class="bg-slate-900 p-2 rounded border border-slate-800"><div class="text-[10px] text-slate-400">อำนาจรบร่วมรวม</div><div class="font-bold text-${sideColor}-400">${(tc.totalCoalitionPower || 0).toLocaleString()}</div></div>
                  <div class="bg-slate-900 p-2 rounded border border-slate-800"><div class="text-[10px] text-slate-400">กองทุนสงครามร่วม</div><div class="font-bold text-emerald-400">$${tc.totalFinancialPoolB || 0}B</div></div>
                  <div class="bg-slate-900 p-2 rounded border border-slate-800"><div class="text-[10px] text-slate-400">ประสานงาน / เอกภาพ</div><div class="font-bold text-sky-300">${tc.interoperability}% / ${tc.commandCohesion}%</div></div>
                </div>

                <div class="space-y-1">
                  <div class="text-[11px] font-bold text-slate-300">🌍 ประเทศที่ส่งกำลังเข้าร่วมกองบัญชาการผสม (${(tc.participatingStates || []).length} ประเทศ):</div>
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5 max-h-36 overflow-y-auto">
                    ${Object.values(tc.memberContributions || {}).map((mc) => `
                      <div class="bg-slate-900 px-2.5 py-1.5 rounded border border-slate-800 flex justify-between items-center text-[11px]">
                        <div>
                          ${entLink(`state:${mc.stateId}`, `${mc.flag || ''} ${mc.stateName}`, 'font-bold text-white hover:text-sky-400')}
                          <div class="text-[10px] text-slate-400">${mc.role}</div>
                        </div>
                        <div class="text-right font-mono text-[10px]">
                          <div class="text-emerald-300">${(mc.troopsCommitted || 0).toLocaleString()} นาย • ⚔️${(mc.powerCommitted || 0).toLocaleString()}</div>
                          <div class="text-amber-300">✈️${mc.aircraftCommitted || 0} • 🚢${mc.navalVesselsCommitted || 0} • $${mc.financialAidB || 0}B</div>
                        </div>
                      </div>
                    `).join('')}
                  </div>
                </div>

                              </div>
            `;
          };

          return `
            <div class="bg-slate-900/95 border-2 border-rose-500/50 rounded-2xl p-4 space-y-4 shadow-xl">
              <div class="flex flex-wrap justify-between items-start gap-3 border-b border-slate-800 pb-3">
                <div>
                  <div class="flex items-center gap-2">
                    <span class="px-2.5 py-0.5 rounded bg-rose-600 text-white text-xs font-bold">🔥 ACTIVE WAR</span>
                    <span class="px-2 py-0.5 rounded bg-slate-800 text-amber-300 text-xs font-semibold">${w.escalationLabel || 'สงครามระดับภูมิภาค'}</span>
                    <span class="text-xs text-slate-400">เริ่มเมื่อ: ${w.startDate || w.startYear}</span>
                  </div>
                  <h3 class="text-lg font-bold text-white mt-1">
                    ⚔️ ${entLink(`war:${w.id}`, w.name, 'hover:text-rose-400 underline')} — ${stA ? `${stA.flag || ''} ${stA.name}` : w.attackerId} ปะทะ ${stB ? `${stB.flag || ''} ${stB.name}` : w.defenderId}
                  </h3>
                  <div class="text-xs text-slate-300 mt-0.5">
                    🎯 เป้าหมายยุทธศาสตร์: <b class="text-emerald-300">${w.strategicObjective || 'ยึดครองพื้นที่ยุทธศาสตร์'}</b>
                    • ความสูญเสียสะสม: ฝ่ายรุก KIA <b class="text-rose-400">${(totA.kia || 0).toLocaleString()}</b> นาย | ฝ่ายรับ KIA <b class="text-rose-400">${(totB.kia || 0).toLocaleString()}</b> นาย
                  </div>
                </div>
                              </div>

              <!-- Multinational Coalition Theater Commands -->
              <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
                ${renderTheaterBox(atkCmd, 'sky', `⚔️ ฝ่ายรุก (${stA ? stA.shortName : w.attackerId})`)}
                ${renderTheaterBox(defCmd, 'rose', `🛡️ ฝ่ายป้องกัน (${stB ? stB.shortName : w.defenderId})`)}
              </div>

              <!-- All Battlefields / Fronts in this War (สมรภูมิทั้งหมด) -->
              <div class="bg-slate-950 p-3.5 rounded-xl border border-amber-500/40 space-y-2.5">
                <div class="flex justify-between items-center border-b border-slate-800 pb-1.5">
                  <h4 class="text-sm font-bold text-amber-300">🗺️ รายชื่อสมรภูมิและแนวรบย่อยในสงครามนี้ (${fronts.length} สมรภูมิ — บอกภูมิประเทศ อากาศ โมเมนตัม และกำลังพลทั้งสองฝ่าย)</h4>
                  <span class="text-[11px] text-slate-400">คลิกชื่อสมรภูมิเพื่อเปิดหน้า Front Page</span>
                </div>
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs">
                  ${fronts.map((fr) => `
                    <div class="bg-slate-900 p-3 rounded-xl border border-slate-800 space-y-1.5">
                      <div class="flex justify-between items-start gap-1">
                        ${entLink(`front:${fr.id}`, `🔥 ${fr.name}`, 'font-bold text-white hover:text-amber-300')}
                        <span class="px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300 text-[10px] font-bold shrink-0">${fr.controlPct}%</span>
                      </div>
                      <div class="text-[11px] text-slate-400">ภูมิประเทศ: <b class="text-slate-200">${fr.terrain}</b> • อากาศ: <b>${fr.weather || 'Clear'}</b></div>
                      <div class="text-[11px] text-slate-300">⚔️ รุก: <b class="text-sky-300">${(fr.attackerPower || 0).toLocaleString()}</b> vs 🛡️ รับ: <b class="text-rose-300">${(fr.defenderPower || 0).toLocaleString()}</b></div>
                      <div class="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                        <div class="bg-gradient-to-r from-sky-500 to-rose-500 h-full" style="width:${fr.controlPct}%"></div>
                      </div>
                      <div class="text-[10px] text-amber-300 flex justify-between">
                        <span>${fr.statusText || 'กำลังปะทะ'}</span>
                        <span>เสบียง ${fr.supplyStatus?.attackerSupply || 85}%/${fr.supplyStatus?.defenderSupply || 85}%</span>
                      </div>
                    </div>
                  `).join('')}
                </div>
              </div>

              <!-- Recent Tactical Battles in this War -->
              ${battles.length > 0 ? `
                <div class="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-2 text-xs">
                  <div class="font-bold text-sky-300">💥 บันทึกการรบและสมรภูมิปะทะล่าสุด (${battles.length} ครั้งล่าสุด — คลิกเพื่อดูรายละเอียดการรบ):</div>
                  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                    ${battles.map((b) => `
                      <div class="p-2.5 bg-slate-900 rounded-lg border border-slate-800 space-y-1">
                        <div class="flex justify-between items-start gap-1">
                          ${entLink(`battle:${b.id}`, `💥 ${b.name}`, 'font-bold text-sky-400 hover:underline')}
                          <span class="text-[10px] text-slate-400 font-mono shrink-0">${b.date}</span>
                        </div>
                        <div class="text-[11px] text-amber-300">${b.result}</div>
                        <div class="text-[10px] text-slate-400">${b.territoryChange}</div>
                        <div class="pt-1">
                          <button type="button" data-open-chron-report="${b.id}" class="px-2 py-0.5 rounded bg-rose-600/25 hover:bg-rose-600 text-rose-200 hover:text-white border border-rose-500/40 text-[10px] font-bold transition">
                            ⚔️ ดูรายละเอียดการรบเชิงลึก (4 ระยะ) ❯
                          </button>
                        </div>
                      </div>
                    `).join('')}
                  </div>
                </div>
              ` : ''}
            </div>
          `;
        }).join('');

    box.innerHTML = `
      <div class="space-y-4">
        <div class="bg-slate-900/90 border border-rose-500/40 rounded-xl p-4 space-y-3">
          <div class="flex flex-wrap justify-between items-center gap-3">
            <div>
              <h2 class="text-base font-bold text-white">🔥 ศูนย์บัญชาการสงคราม สมรภูมิรบ และกองกำลังผสมพหุชาติ (Global Wars, Battlefields & Coalition Theater Command)</h2>
              <p class="text-xs text-slate-400">ตรวจสอบว่าขณะนี้มีสงครามระหว่างประเทศใดบ้าง มีสมรภูมิย่อย (Battlefields/Fronts) ที่ไหนบ้าง และสั่งการผู้บัญชาการกองกำลังผสมพหุชาติ</p>
            </div>
            </div>
        </div>

        ${warsHtml}
      </div>
    `;

    bindDynamicDossierLinks(box);

  }

  // =========================================================================
  // V2.1 NEW WINDOW 2: หน้าต่างพันธมิตร & แนวร่วมต่อต้าน (view_alliances)
  // =========================================================================
  function renderAlliancesWindow() {
    const box = document.getElementById('alliancesWindowBody');
    if (!box) return;
    // PR-304: pre-hydrated by Engine.hydrateAllWorldSubsystems (zero UI read-path mutation)

    const catFilter = uiState.allianceCategoryFilter || 'ALL';
    const categories = Engine.ALLIANCE_CATEGORIES_V210 || {};
    const allAlliances = world.alliances || [];
    const filteredAlliances = catFilter === 'ALL'
      ? allAlliances
      : allAlliances.filter((a) => a.category === catFilter);

    const statesList = Object.values(world.states).filter((s) => !s.isExiled);
    const hegemons = ['CN', 'RU', 'US', 'IN', 'IR'].map((id) => world.states[id]).filter(Boolean);

    const catCounts = { ALL: allAlliances.length };
    Object.keys(categories).forEach((k) => {
      catCounts[k] = allAlliances.filter((a) => a.category === k).length;
    });

    const catBadgeColor = (cat) => {
      if (cat === 'RESISTANCE_COALITION') return 'bg-rose-600/20 text-rose-300 border-rose-500/40';
      if (cat === 'SUPRANATIONAL_UNION') return 'bg-blue-600/20 text-blue-300 border-blue-500/40';
      if (cat === 'MILITARY_DEFENSE') return 'bg-sky-600/20 text-sky-300 border-sky-500/40';
      if (cat === 'ECONOMIC_TRADE') return 'bg-emerald-600/20 text-emerald-300 border-emerald-500/40';
      return 'bg-purple-600/20 text-purple-300 border-purple-500/40';
    };

    const alliancesCardsHtml = filteredAlliances.map((al) => {
      const catMeta = categories[al.category] || { label: al.type, desc: al.sharedGoals };
      const targetSt = al.targetHegemonId ? world.states[al.targetHegemonId] : null;
      const leaderSt = al.leaderId ? world.states[al.leaderId] : null;
      const nonMembers = statesList.filter((s) => !al.members.includes(s.id));

      return `
        <div class="bg-slate-900/95 border ${al.category === 'RESISTANCE_COALITION' ? 'border-rose-500/50' : al.category === 'SUPRANATIONAL_UNION' ? 'border-blue-500/50' : 'border-slate-800'} rounded-2xl p-4 space-y-3.5 text-xs shadow-lg">
          <div class="flex flex-wrap justify-between items-start gap-2 border-b border-slate-800 pb-2.5">
            <div>
              <div class="flex flex-wrap items-center gap-1.5">
                <span class="px-2 py-0.5 rounded border text-[10px] font-bold ${catBadgeColor(al.category)}">${catMeta.label}</span>
                <span class="px-2 py-0.5 rounded bg-slate-800 text-slate-300 text-[10px] font-mono">ความเหนียวแน่น (Cohesion): <b class="text-emerald-400">${al.cohesion}%</b></span>
                <span class="px-2 py-0.5 rounded bg-slate-800 text-amber-300 text-[10px] font-mono">กองทุนร่วม: $${al.allianceFundB || 80}B • กองกำลังร่วม: ${(al.expeditionaryPoolTroops || 25000).toLocaleString()} นาย</span>
              </div>
              <h3 class="text-base font-bold text-white mt-1.5">🤝 ${entLink(`alliance:${al.id}`, al.name, 'hover:text-sky-400 underline')}</h3>
              <p class="text-[11px] text-slate-300 mt-0.5">${al.sharedGoals || catMeta.desc}</p>
              <div class="text-[11px] font-semibold ${al.category === 'RESISTANCE_COALITION' ? 'text-rose-300' : 'text-amber-300'} mt-1">${al.activationRule || ''}</div>
              ${targetSt ? `<div class="mt-1 inline-block px-2.5 py-1 rounded-lg bg-rose-950/70 border border-rose-500/40 text-rose-200 font-bold text-[11px]">🎯 เป้าหมายต่อต้านเฉพาะเจาะจง (Targeted Hegemon): ${entLink(`state:${targetSt.id}`, `${targetSt.flag || ''} ${targetSt.name}`, 'underline text-white')} (ทำงานเฉพาะเมื่อถูกประเทศนี้รุกรานเท่านั้น)</div>` : ''}
            </div>
            <div class="text-right text-[11px] text-slate-400">
              <div>แกนนำหลัก: ${leaderSt ? entLink(`state:${leaderSt.id}`, `${leaderSt.flag || ''} ${leaderSt.name}`, 'text-white font-bold hover:underline') : '-'}</div>
              <div>สมาชิกทั้งหมด: <b class="text-sky-300">${al.members.length} ประเทศ</b></div>
            </div>
          </div>

          <!-- Member States Grid with Leader Calculus & Public Approval -->
          <div class="space-y-1.5">
            <div class="text-[11px] font-bold text-slate-300">🏛️ ประเทศสมาชิก การคำนวณของผู้นำ (Leader Calculus) และความพึงพอใจของประชาชนในประเทศ (Public Approval):</div>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 max-h-64 overflow-y-auto pr-1">
              ${al.members.map((mId) => {
                const stM = world.states[mId];
                if (!stM) return '';
                const ms = al.memberStatesData?.[mId] || (Engine.evaluateStateAllianceCalculusV210 ? Engine.evaluateStateAllianceCalculusV210(world, mId, al) : {});
                const head = stM.positions?.HEAD_OF_STATE ? world.npcs[stM.positions.HEAD_OF_STATE] : null;
                const supColor = (ms.leaderSupportScore || 70) >= 65 ? 'text-emerald-400' : (ms.leaderSupportScore || 70) >= 45 ? 'text-amber-300' : 'text-rose-400';
                const pubColor = (ms.publicApprovalPct || 70) >= 60 ? 'text-sky-300' : (ms.publicApprovalPct || 70) >= 45 ? 'text-amber-300' : 'text-rose-400';
                return `
                  <div class="bg-slate-950 p-2.5 rounded-xl border border-slate-800 space-y-1">
                    <div class="flex justify-between items-center gap-1">
                      ${entLink(`state:${mId}`, `${stM.flag || ''} ${stM.name}`, 'font-bold text-white hover:text-sky-400 truncate')}
                                          </div>
                    <div class="text-[10px] text-slate-400">ผู้นำ: ${head ? entLink(`person:${head.id}`, head.name, 'text-slate-200 hover:underline') : '-'} (${stM.policy})</div>
                    <div class="flex justify-between text-[11px] bg-slate-900 px-2 py-1 rounded">
                      <span>ผู้นำหนุน: <b class="${supColor}">${ms.leaderSupportScore || 72}/100</b></span>
                      <span>ปชช. พอใจ: <b class="${pubColor}">${ms.publicApprovalPct || 70}%</b></span>
                    </div>
                    <div class="text-[10px] text-amber-300 truncate" title="${ms.whyStance || ''}">${ms.stanceLabel || 'สมาชิก'}</div>
                    <div class="text-[10px] text-slate-400 truncate">${ms.whyStance || ''}</div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>

          
          ${(al.recentActions && al.recentActions.length > 0) ? `
            <div class="bg-slate-950 p-2 rounded-lg border border-slate-800 text-[11px] space-y-1">
              <div class="font-bold text-amber-300">📜 ปฏิบัติการช่วยเหลือและเคลื่อนไหวล่าสุดของพันธมิตรนี้:</div>
              ${al.recentActions.slice(0, 3).map((act) => `<div class="text-slate-300">• <span class="text-sky-400 font-mono">[${act.date}]</span> ${linkifySimulationText(act.summary || act.text || '')}</div>`).join('')}
            </div>
          ` : ''}
        </div>
      `;
    }).join('');

    box.innerHTML = `
      <div class="space-y-4">
        <!-- Top Header & Category Filter Tabs -->
        <div class="bg-slate-900/90 border border-sky-500/40 rounded-xl p-4 space-y-3">
          <div class="flex flex-wrap justify-between items-start gap-3">
            <div>
              <h2 class="text-base font-bold text-white">🤝 ศูนย์บัญชาการพันธมิตรโลก สหภาพยุโรป (EU) และระบบพันธมิตรต่อต้านมหาอำนาจ (Alliances & Targeted Resistance Coalitions)</h2>
              <p class="text-xs text-slate-400">แยกหมวดหมู่พันธมิตรชัดเจน • สหภาพยุโรปประกอบด้วยประเทศยุโรปแยกอิสระที่ถอนตัวได้ตามนโยบาย • พันธมิตรต่อต้าน (Resistance Coalition) ตั้งขึ้นโดยประเทศเล็ก/กลางเพื่อต้านทานมหาอำนาจเป้าหมายเฉพาะเจาะจงเท่านั้น</p>
            </div>
          </div>

          <!-- Category Filter Buttons (Item 4b) -->
          <div class="flex flex-wrap gap-1.5 pt-1 border-t border-slate-800">
            <button type="button" data-al-cat-filter="ALL" class="px-3 py-1.5 rounded-lg text-xs font-bold border ${catFilter === 'ALL' ? 'bg-sky-600 border-sky-400 text-white' : 'bg-slate-950 border-slate-700 text-slate-300 hover:bg-slate-800'}">🌐 ทุกประเภท (${catCounts.ALL})</button>
            ${Object.entries(categories).map(([k, v]) => `
              <button type="button" data-al-cat-filter="${k}" class="px-3 py-1.5 rounded-lg text-xs font-bold border ${catFilter === k ? 'bg-sky-600 border-sky-400 text-white' : 'bg-slate-950 border-slate-700 text-slate-300 hover:bg-slate-800'}">
                ${v.label} (${catCounts[k] || 0})
              </button>
            `).join('')}
          </div>
        </div>

        <!-- Alliances List -->
        <div class="space-y-4">
          ${alliancesCardsHtml}
        </div>
      </div>
    `;

    bindDynamicDossierLinks(box);

    box.querySelectorAll('[data-al-cat-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        uiState.allianceCategoryFilter = btn.getAttribute('data-al-cat-filter');
        renderAlliancesWindow();
      });
    });

  }

  // =========================================================================
  // V2.1 NEW WINDOW 3: ระบบธนาคารกลาง อัตราดอกเบี้ย สงครามค่าเงิน และหนี้สาธารณะ (view_finance)
  // =========================================================================
  function renderFinanceWindow() {
    const box = document.getElementById('financeWindowBody');
    if (!box) return;
    // PR-304: pre-hydrated by Engine.hydrateAllWorldSubsystems (zero UI read-path mutation)

    const gf = world.globalFinance || { reserveCurrencyShares: { USD: 54.5, EUR: 19.8, CNY: 9.2, Gold: 10.5, BRICS_LOCAL: 6.0 }, recentCurrencyOps: [] };
    const shares = gf.reserveCurrencyShares || {};
    const statesList = Object.values(world.states).filter((s) => !s.isExiled);

    if (!uiState.financeSelectedStateId || !world.states[uiState.financeSelectedStateId]) {
      uiState.financeSelectedStateId = 'TH';
    }
    const selSt = world.states[uiState.financeSelectedStateId] || statesList[0];
    const cb = selSt.centralBank || {};
    const sd = selSt.sovereignDebt || {};
    const cbGov = cb.governorId ? world.npcs[cb.governorId] : null;

    const q = (uiState.financeSearch || '').trim().toLowerCase();
    const filteredStates = statesList.filter((s) => {
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        s.shortName.toLowerCase().includes(q) ||
        (s.centralBank?.currencyCode || '').toLowerCase().includes(q) ||
        (s.centralBank?.name || '').toLowerCase().includes(q)
      );
    });

    box.innerHTML = `
      <div class="space-y-4">
        <!-- Global Reserve Currency Hegemony & Macro Financial Bar -->
        <div class="bg-slate-900/90 border border-amber-500/40 rounded-xl p-4 space-y-3">
          <div class="flex flex-wrap justify-between items-start gap-3">
            <div>
              <h2 class="text-base font-bold text-white">🏦 ศูนย์บัญชาการธนาคารกลาง อัตราดอกเบี้ย สงครามค่าเงิน และหนี้สาธารณะระหว่างประเทศ (V2.1 Global Financial & Currency Warfare)</h2>
              <p class="text-xs text-slate-400">ควบคุมอัตราดอกเบี้ยนโยบาย แทรกแซงทุนสำรองเงินตราต่างประเทศ (FX Reserves) บริหารหนี้สาธารณะ/พันธบัตรรัฐบาล และเปิดปฏิบัติการสงครามค่าเงินข้ามชาติ</p>
            </div>
            <div class="text-xs bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800">
              ความผันผวนตลาดการเงินโลก: <b class="${(gf.globalFinancialVolatility || 18) > 40 ? 'text-rose-400' : 'text-amber-300'}">${gf.globalFinancialVolatility || 18}/100</b>
            </div>
          </div>

          <!-- Reserve Currency Share Bars -->
          <div class="grid grid-cols-2 sm:grid-cols-5 gap-2.5 text-xs text-center">
            <div class="bg-slate-950 p-2.5 rounded-xl border border-sky-500/30">
              <div class="text-[10px] text-slate-400">💵 สัดส่วนทุนสำรอง USD</div>
              <div class="text-sm font-bold text-sky-400">${shares.USD ?? 54.5}%</div>
            </div>
            <div class="bg-slate-950 p-2.5 rounded-xl border border-blue-500/30">
              <div class="text-[10px] text-slate-400">💶 สัดส่วนทุนสำรอง EUR (EU)</div>
              <div class="text-sm font-bold text-blue-400">${shares.EUR ?? 19.8}%</div>
            </div>
            <div class="bg-slate-950 p-2.5 rounded-xl border border-rose-500/30">
              <div class="text-[10px] text-slate-400">💴 สัดส่วนทุนสำรอง CNY (หยวน)</div>
              <div class="text-sm font-bold text-rose-400">${shares.CNY ?? 9.2}%</div>
            </div>
            <div class="bg-slate-950 p-2.5 rounded-xl border border-amber-500/30">
              <div class="text-[10px] text-slate-400">🪙 ทองคำสำรอง (Gold)</div>
              <div class="text-sm font-bold text-amber-300">${shares.Gold ?? 10.5}%</div>
            </div>
            <div class="bg-slate-950 p-2.5 rounded-xl border border-emerald-500/30">
              <div class="text-[10px] text-slate-400">🌐 สกุลเงินท้องถิ่น/BRICS Pay</div>
              <div class="text-sm font-bold text-emerald-400">${shares.BRICS_LOCAL ?? 6.0}%</div>
            </div>
          </div>
        </div>

        <!-- Selected State Central Bank Control & Currency Warfare Deck -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div class="lg:col-span-2 bg-slate-900/95 border border-emerald-500/40 rounded-2xl p-4 space-y-3 text-xs">
            <div class="flex flex-wrap justify-between items-center gap-2 border-b border-slate-800 pb-2">
              <div>
                <div class="text-[11px] font-bold text-emerald-300 uppercase">🏦 แผงควบคุมธนาคารกลางและนโยบายการเงิน (Central Bank Policy Console)</div>
                <h3 class="text-base font-bold text-white mt-0.5">${selSt.flag || ''} ${selSt.name} — ${cb.bankName || cb.name || 'ธนาคารกลาง'} (${cb.currencyCode})</h3>
                <div class="text-[11px] text-slate-300">
                  ผู้ว่าการธนาคารกลาง: ${cbGov ? entLink(`person:${cbGov.id}`, `🏦 ${cbGov.name}`, 'text-amber-300 font-bold hover:underline') : '-'}
                  • ท่าทีปัจจุบัน: <b class="text-sky-300">${cb.monetaryStance || 'NEUTRAL'}</b>
                  ${(Array.isArray(cb.underSpeculativeAttackBy) ? cb.underSpeculativeAttackBy.length > 0 : Boolean(cb.underSpeculativeAttack)) ? '<span class="ml-2 px-2 py-0.5 rounded bg-rose-600 text-white font-bold text-[10px]">⚠️ กำลังถูกโจมตีค่าเงิน!</span>' : ''}
                </div>
              </div>
              <select id="selFinanceActiveState" class="bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white font-bold">
                ${statesList.map((s) => `<option value="${s.id}" ${s.id === selSt.id ? 'selected' : ''}>${s.flag || ''} ${s.name} (${s.centralBank?.currencyCode || 'USD'})</option>`).join('')}
              </select>
            </div>

            <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 text-center">
              <div class="bg-slate-950 p-2.5 rounded-xl border border-slate-800"><div class="text-[10px] text-slate-400">อัตราแลกเปลี่ยน</div><div class="font-bold text-emerald-400">${cb.exchangeRateVsUSD} ${cb.currencyCode}/$</div></div>
              <div class="bg-slate-950 p-2.5 rounded-xl border border-slate-800"><div class="text-[10px] text-slate-400">ความแข็งค่าเงิน</div><div class="font-bold ${(cb.exchangeRateIndex ?? cb.currencyStrengthIndex ?? 100) < 88 ? 'text-rose-400' : 'text-sky-300'}">${cb.exchangeRateIndex ?? cb.currencyStrengthIndex ?? 100} / 100</div></div>
              <div class="bg-slate-950 p-2.5 rounded-xl border border-slate-800"><div class="text-[10px] text-slate-400">ดอกเบี้ยนโยบาย</div><div class="font-bold text-amber-300">${cb.interestRatePct}%</div></div>
              <div class="bg-slate-950 p-2.5 rounded-xl border border-slate-800"><div class="text-[10px] text-slate-400">อัตราเงินเฟ้อ</div><div class="font-bold ${cb.inflationPct > 6 ? 'text-rose-400' : 'text-white'}">${cb.inflationPct}%</div></div>
              <div class="bg-slate-950 p-2.5 rounded-xl border border-slate-800"><div class="text-[10px] text-slate-400">ทุนสำรอง FX / ทองคำ</div><div class="font-bold text-teal-300">$${cb.fxReservesB}B / ${cb.goldTonnes ?? cb.goldReservesTons ?? 0}t</div></div>
              <div class="bg-slate-950 p-2.5 rounded-xl border border-slate-800"><div class="text-[10px] text-slate-400">หนี้สาธารณะ / เครดิต</div><div class="font-bold ${sd.debtToGdpPct > 105 ? 'text-rose-400' : 'text-purple-300'}">${sd.debtToGdpPct}% GDP (${sd.creditRating})</div></div>
            </div>

            <div class="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-1.5">
              <div class="font-bold text-slate-200">📜 โครงสร้างหนี้สาธารณะและเจ้าหนี้พันธบัตรระหว่างประเทศของ ${selSt.name}:</div>
              <div class="text-[11px] text-slate-300">
                หนี้สาธารณะรวม: <b class="text-white">$${sd.totalDebtB}B (${sd.debtToGdpPct}% ของ GDP)</b>
                • ถือครองในประเทศ: <b>$${sd.domesticHeldB ?? Math.max(0, +(Number(sd.totalDebtB || 0) - Object.values(sd.foreignCreditors || {}).reduce((a, v) => a + Number(v || 0), 0)).toFixed(1))}B</b>
                • ต่างชาติถือครอง: <b class="text-amber-300">$${sd.foreignHeldB ?? +(Object.values(sd.foreignCreditors || {}).reduce((a, v) => a + Number(v || 0), 0)).toFixed(1)}B</b>
                • อัตราผลตอบแทนพันธบัตร 10 ปี (Bond Yield): <b class="text-rose-300">${sd.bondYieldPct ?? sd.bondYield10YPct ?? 4.0}%</b>
              </div>
              <div class="text-[11px] text-slate-400">
                เจ้าหนี้พันธบัตรรายใหญ่: ${Object.entries(sd.foreignCreditors || {}).map(([cId, amt]) => `${entLink(`state:${cId}`, `${world.states[cId]?.flag || ''} ${world.states[cId]?.name || cId}`, 'text-sky-400 font-bold hover:underline')} ($${amt}B)`).join(' • ') || 'ไม่มีเจ้าหนี้ต่างชาติรายใหญ่'}
              </div>
            </div>

                      </div>

          <!-- Currency Warfare & Sovereign Debt Operations Box -->
          <div class="bg-slate-900/95 border border-rose-500/40 rounded-2xl p-4 space-y-3 text-xs">
            <div class="font-bold text-rose-300 border-b border-slate-800 pb-1.5 text-sm">⚡ ปฏิบัติการสงครามค่าเงิน & อาวุธหนี้สาธารณะ (Currency & Debt Warfare)</div>
            <div class="text-[11px] text-slate-400">🤖 ธนาคารกลางและรัฐต่างๆ ตัดสินใจปรับดอกเบี้ย แทรกแซงค่าเงิน และทำสงครามการเงินเองโดยอัตโนมัติ</div>

            <div class="border-t border-slate-800 pt-2 space-y-1">
              <div class="font-bold text-amber-300">📜 บันทึกปฏิบัติการสงครามค่าเงินล่าสุด:</div>
              <div class="max-h-36 overflow-y-auto space-y-1">
                ${(gf.recentCurrencyOps || []).slice(0, 5).map((op) => `<div class="p-1.5 bg-slate-950 rounded border border-slate-800 text-[11px]"><span class="text-sky-400 font-mono">[${op.date}]</span> ${linkifySimulationText(op.summary || op.text || '')}</div>`).join('') || '<div class="text-slate-500">ยังไม่มีปฏิบัติการสงครามค่าเงิน</div>'}
              </div>
            </div>
          </div>
        </div>

        <!-- Global Central Banks & Sovereign Debt Directory Table (All 60 States) -->
        <div class="bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-3 text-xs">
          <div class="flex flex-wrap justify-between items-center gap-2">
            <h3 class="text-sm font-bold text-white">📊 ตารางเปรียบเทียบธนาคารกลาง สกุลเงิน อัตราดอกเบี้ย ทุนสำรอง และหนี้สาธารณะทั่วโลก (${filteredStates.length} ประเทศ)</h3>
            <input id="inpFinanceStateSearch" type="text" value="${escapeAttr(uiState.financeSearch || '')}" placeholder="🔍 ค้นหาประเทศ / สกุลเงิน / ธนาคารกลาง..." class="bg-slate-950 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white w-64" />
          </div>
          <div class="overflow-x-auto max-h-[420px] overflow-y-auto">
            <table class="w-full text-left border-collapse">
              <thead class="sticky top-0 bg-slate-900">
                <tr class="border-b border-slate-700 text-[11px] text-slate-400 uppercase">
                  <th class="py-2 px-2">ประเทศ</th>
                  <th class="py-2 px-2">ธนาคารกลาง & ผู้ว่าการ</th>
                  <th class="py-2 px-2">สกุลเงิน (อัตราต่อ USD)</th>
                  <th class="py-2 px-2 text-center">ความแข็งค่า</th>
                  <th class="py-2 px-2 text-center">ดอกเบี้ย / เงินเฟ้อ</th>
                  <th class="py-2 px-2 text-center">ทุนสำรอง FX / ทองคำ</th>
                  <th class="py-2 px-2 text-center">หนี้สาธารณะ (%GDP)</th>
                  <th class="py-2 px-2 text-center">เครดิต / บอนด์ยีลด์</th>
                  <th class="py-2 px-2">เจ้าหนี้พันธบัตรหลัก</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-800/80">
                ${filteredStates.map((s) => {
                  const c = s.centralBank || {};
                  const d = s.sovereignDebt || {};
                  const g = c.governorId ? world.npcs[c.governorId] : null;
                  const creds = Object.entries(d.foreignCreditors || {}).map(([k, v]) => `${k} ($${v}B)`).join(', ');
                  return `
                    <tr class="hover:bg-slate-800/60 cursor-pointer" data-select-finance-state="${s.id}">
                      <td class="py-2 px-2 font-bold text-white">${s.flag || ''} ${s.name}</td>
                      <td class="py-2 px-2">
                        <div class="text-slate-200 font-semibold">${c.bankName || c.name || '-'}</div>
                        <div class="text-[10px] text-slate-400">ผู้ว่าการ: ${g ? g.name : '-'}</div>
                      </td>
                      <td class="py-2 px-2 font-mono text-emerald-400"><b>${c.currencyCode}</b> (${c.exchangeRateVsUSD})</td>
                      <td class="py-2 px-2 text-center font-bold ${(c.exchangeRateIndex ?? c.currencyStrengthIndex ?? 100) < 88 ? 'text-rose-400' : 'text-sky-300'}">${c.exchangeRateIndex ?? c.currencyStrengthIndex ?? 100}/100</td>
                      <td class="py-2 px-2 text-center font-mono text-amber-300">${c.interestRatePct}% / ${c.inflationPct}%</td>
                      <td class="py-2 px-2 text-center font-mono text-teal-300">$${c.fxReservesB}B / ${c.goldTonnes ?? c.goldReservesTons ?? 0}t</td>
                      <td class="py-2 px-2 text-center font-mono ${d.debtToGdpPct > 105 ? 'text-rose-400 font-bold' : 'text-white'}">$${d.totalDebtB}B (${d.debtToGdpPct}%)</td>
                      <td class="py-2 px-2 text-center font-bold text-purple-300">${d.creditRating} (${d.bondYieldPct ?? d.bondYield10YPct ?? 4.0}%)</td>
                      <td class="py-2 px-2 text-[11px] text-slate-300">${creds || 'ในประเทศ'}</td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;

    bindDynamicDossierLinks(box);

    document.getElementById('selFinanceActiveState')?.addEventListener('change', (e) => {
      uiState.financeSelectedStateId = e.target.value;
      renderFinanceWindow();
    });

    document.getElementById('inpFinanceStateSearch')?.addEventListener('input', (e) => {
      const caret = e.target.selectionStart ?? e.target.value.length;
      uiState.financeSearch = e.target.value;
      renderFinanceWindow();
      const refreshed = document.getElementById('inpFinanceStateSearch');
      if (refreshed) {
        refreshed.focus();
        try { refreshed.setSelectionRange(caret, caret); } catch (_) {}
      }
    });

    box.querySelectorAll('[data-select-finance-state]').forEach((row) => {
      row.addEventListener('click', () => {
        uiState.financeSelectedStateId = row.getAttribute('data-select-finance-state');
        renderFinanceWindow();
      });
    });

      }



  // =========================================================================
  // V2.3.0 NEW WINDOWS:
  // 1) 🕊️ ซัมมิต, สงครามการค้า & ผู้ลี้ภัย (view_summit / renderSummitWindow)
  // 2) ⚖️ สภานิติบัญญัติ, กฎหมาย, นโยบายรัฐบาล & ศึกชิงระบอบ (view_legislation / renderLegislationWindow)
  // =========================================================================
  uiState.summitSubTab = 'summit'; // 'summit' | 'tradewar' | 'refugee'
  uiState.summitStateA = 'US';
  uiState.summitStateB = 'CN';
  uiState.summitType = 'TRADE_ACCORD';
  uiState.twImposerId = 'US';
  uiState.twTargetId = 'CN';
  uiState.twLevel = 2;
  uiState.migrationSelectedStateId = 'TH';
  uiState.migrationShowAllStates = false;

  uiState.legislationSubTab = 'bills'; // 'bills' | 'policies' | 'retaliation'
  uiState.legislationSelectedStateId = 'TH';
  uiState.legislationSelectedLawId = 'LAW_WEALTH_TAX_WELFARE';
  uiState.legislationSelectedPolicyId = 'POL_PRICE_CAP_ENERGY_SUBSIDY';
  uiState.legislationSponsorStateId = '';
  uiState.legislationTargetRegime = 'Democracy';
  uiState.legislationSearch = '';

  function openV230SyntheticDeepModal(category, stateId, secondStateId, headline, rawText) {
    if (!Engine.getChronicleDeepReportV220) return;
    // Find matching chronicle event first, or pass synthetic event object to getChronicleDeepReportV220
    const found = (world.chronicle || []).find((ev) =>
      ev.category === category &&
      (!stateId || ev.stateId === stateId || ev.secondStateId === stateId) &&
      (!headline || (ev.text && ev.text.includes(headline.slice(0, 16))))
    );
    if (found) {
      openChronicleDeepReportModalV220(found.id);
      return;
    }
    const synEv = {
      id: `SYN_${category}_${world.tick || 1}_${stateId || 'GLB'}`,
      tick: world.tick || 1,
      date: world.dateString || '2026-01-01',
      year: world.year || 2026,
      category,
      stateId: stateId || null,
      secondStateId: secondStateId || null,
      headline: headline || `แฟ้มวิเคราะห์เจาะลึก (${category})`,
      text: rawText || headline || 'รายงานวิเคราะห์สถานการณ์เชิงลึก',
      rawText: rawText || headline || 'รายงานวิเคราะห์สถานการณ์เชิงลึก',
      _ephemeral: true
    };
    openChronicleDeepReportModalV220(synEv);
  }

  function renderSummitWindow() {
    const box = document.getElementById('summitWindowBody');
    if (!box) return;
    // PR-304: pre-hydrated by Engine.hydrateAllWorldSubsystems (zero UI read-path mutation)

    const sub = uiState.summitSubTab || 'summit';
    const statesList = Object.values(world.states).filter((s) => s && !s.isExiled);
    const summitData = world.summitV230 || { talks: [], treaties: [], archive: [] };
    const twData = world.tradeWarV230 || { measures: [], history: [] };
    const refData = world.refugeeV230 || { flows: [], archive: [] };

    const activeTalksCount = (summitData.talks || []).length;
    const activeTreatiesCount = (summitData.treaties || []).filter((t) => t.status === 'ACTIVE' || t.status === 'EXTENDED').length;
    const activeMeasuresCount = (twData.measures || []).filter((m) => m.status === 'ACTIVE').length;
    const activeFlowsCount = (refData.flows || []).filter((f) => f.status !== 'ENDED').length;

    let bodyContentHtml = '';

    if (sub === 'summit') {
      const talks = summitData.talks || [];
      const treaties = summitData.treaties || [];
      const archive = summitData.archive || [];
      const activeTreaties = treaties.filter((t) => t.status === 'ACTIVE' || t.status === 'EXTENDED');
      const brokenThisYear = treaties.filter((t) => t.status === 'BROKEN').length;
      const avgTrust = statesList.length > 0
        ? (statesList.reduce((acc, s) => acc + (s.trustV230 ?? 70), 0) / statesList.length).toFixed(1)
        : '70.0';

      const sortedByTrust = statesList.slice().sort((a, b) => (b.trustV230 ?? 70) - (a.trustV230 ?? 70));
      const top5Trust = sortedByTrust.slice(0, 5);
      const low5Trust = sortedByTrust.slice().reverse().slice(0, 5);

      const stagesOrder = ['PREPARATION', 'OPENING', 'BARGAINING', 'DRAFTING', 'SIGNING'];
      const stageLabelsTh = {
        PREPARATION: '1. เตรียมการ',
        OPENING: '2. พิธีเปิด',
        BARGAINING: '3. ต่อรองรายข้อ',
        DRAFTING: '4. ร่างสัญญา',
        SIGNING: '5. ลงนาม'
      };
      const statusChipMap = {
        ACCEPTED: '<span class="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[10px] font-bold">✅ เห็นชอบ</span>',
        REJECTED: '<span class="px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-500/40 text-[10px] font-bold">❌ ปัดตก</span>',
        COUNTER: '<span class="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[10px] font-bold">🔁 ต่อรองสวน</span>',
        PROPOSED: '<span class="px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 border border-sky-500/40 text-[10px] font-bold">⏳ รอโหวต</span>'
      };

      bodyContentHtml = `
        <!-- (a) Summary Counters -->
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
          <div class="bg-slate-950 p-3 rounded-xl border border-sky-500/40 text-center">
            <div class="text-[11px] text-slate-400">🕊️ โต๊ะซัมมิตที่กำลังเจรจา</div>
            <div class="text-lg font-bold text-sky-300">${activeTalksCount} / 8</div>
          </div>
          <div class="bg-slate-950 p-3 rounded-xl border border-emerald-500/40 text-center">
            <div class="text-[11px] text-slate-400">📜 สนธิสัญญาที่มีผลบังคับใช้</div>
            <div class="text-lg font-bold text-emerald-300">${activeTreaties.length} ฉบับ</div>
          </div>
          <div class="bg-slate-950 p-3 rounded-xl border border-rose-500/40 text-center">
            <div class="text-[11px] text-slate-400">💔 สนธิสัญญาที่ถูกฉีก/ละเมิด</div>
            <div class="text-lg font-bold text-rose-400">${brokenThisYear} ฉบับ</div>
          </div>
          <div class="bg-slate-950 p-3 rounded-xl border border-amber-500/40 text-center">
            <div class="text-[11px] text-slate-400">⚖️ ความน่าเชื่อถือเฉลี่ยโลก (Trust)</div>
            <div class="text-lg font-bold text-amber-300">${avgTrust} / 100</div>
          </div>
        </div>

        <!-- (f) Observer Panel: Start Summit Immediately -->
        <div class="bg-slate-900/95 border border-sky-500/40 rounded-2xl p-4 space-y-3 text-xs">
          <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
            <div>
              <div class="font-bold text-sky-300 text-sm">🕊️ ศูนย์ควบคุมผู้สังเกตการณ์: เปิดโต๊ะประชุมซัมมิตและร่างสนธิสัญญาทันที (Observer Summit Launcher)</div>
              <div class="text-[11px] text-slate-400">เลือกประเทศคู่เจรจาและประเภทซัมมิต (PEACE_TREATY / CEASEFIRE ต้องอยู่ในภาวะสงครามต่อกัน) เพื่อเปิดโต๊ะต่อรอง 5 ระยะ</div>
            </div>
          </div>
          <div class="text-[11px] text-slate-400">🤖 รัฐต่างๆ เปิดโต๊ะเจรจาซัมมิต สันติภาพ และข้อตกลงการค้าเองโดยอัตโนมัติตามแรงกดดันของโลก</div>
        </div>

        <!-- (b) Active Talks Cards -->
        <div class="space-y-3">
          <h3 class="text-sm font-bold text-white">🕊️ โต๊ะเจรจาซัมมิตที่กำลังดำเนินการอยู่ทั่วโลก (${talks.length} โต๊ะ)</h3>
          ${talks.length === 0 ? `
            <div class="bg-slate-900/80 border border-slate-800 rounded-xl p-6 text-center text-xs text-slate-400">
              ขณะนี้ยังไม่มีโต๊ะเจรจาซัมมิตที่เปิดอยู่ กดปุ่ม <b>"🕊️ จัดซัมมิตทันที"</b> ด้านบน หรือเดินเวลาเพื่อให้ AI เปิดโต๊ะเจรจาอัตโนมัติเมื่อเกิดสงคราม/คว่ำบาตร
            </div>
          ` : talks.map((t) => {
            const stA = world.states[t.partyA] || statesList[0];
            const stB = world.states[t.partyB] || statesList[1] || stA;
            const hostSt = t.hostId ? world.states[t.hostId] : null;
            const venueCity = t.hostCityId ? world.cities[t.hostCityId] : null;
            const spec = Engine.SUMMIT_TYPES_V230?.[t.type] || { icon: '🕊️', labelTh: t.type };
            const negA = Engine.pickNegotiatorsV230 ? Engine.pickNegotiatorsV230(world, stA.id) : {};
            const negB = Engine.pickNegotiatorsV230 ? Engine.pickNegotiatorsV230(world, stB.id) : {};
            const wA = Engine.willingnessV230 ? Math.round(Engine.willingnessV230(world, stA, stB)) : 55;
            const wB = Engine.willingnessV230 ? Math.round(Engine.willingnessV230(world, stB, stA)) : 55;

            return `
              <div class="bg-slate-900/95 border-2 border-sky-500/40 rounded-2xl p-4 space-y-3 text-xs">
                <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2.5">
                  <div class="flex flex-wrap items-center gap-2">
                    <span class="px-2.5 py-1 rounded-lg bg-sky-500/20 border border-sky-500/40 text-sky-300 font-bold">${spec.icon} ${spec.labelTh}</span>
                    <span class="font-bold text-sm text-white">
                      ${entLink(`state:${stA.id}`, `${stA.flag || ''} ${stA.name}`)}
                      <span class="text-slate-400 mx-1">↔</span>
                      ${entLink(`state:${stB.id}`, `${stB.flag || ''} ${stB.name}`)}
                    </span>
                  </div>
                  <div class="flex flex-wrap items-center gap-2">
                    <span class="px-2 py-0.5 rounded bg-slate-950 border border-slate-700 text-amber-300">
                      📍 สถานที่: ${venueCity ? entLink(`city:${venueCity.id}`, venueCity.name) : 'เจนีวา'}
                      ${hostSt ? `(เจ้าภาพคนกลาง: ${entLink(`state:${hostSt.id}`, `${hostSt.flag || ''} ${hostSt.name}`)})` : '(เจรจาตรง)'}
                    </span>
                    <span class="px-2 py-0.5 rounded bg-purple-500/20 border border-purple-500/40 text-purple-300 font-mono font-bold">รอบที่ ${t.round}/${t.maxRounds || 4} • Spoilers: ${t.spoilers || 0}/2</span>
                    <button type="button" data-summit-deep="${t.id}" class="px-2.5 py-1 rounded-lg bg-sky-600/30 hover:bg-sky-600 text-sky-200 hover:text-white border border-sky-500/50 font-bold text-[11px]">📖 เจาะลึกโต๊ะซัมมิต ❯</button>
                  </div>
                </div>

                <!-- 5-Step Stage Stepper -->
                <div class="grid grid-cols-5 gap-1.5 text-center">
                  ${stagesOrder.map((stKey) => {
                    const isCurrent = t.stage === stKey;
                    const isPast = stagesOrder.indexOf(stKey) < stagesOrder.indexOf(t.stage);
                    return `
                      <div class="py-1.5 px-1 rounded-lg border text-[10px] sm:text-xs font-bold ${
                        isCurrent
                          ? 'bg-sky-600 border-sky-300 text-white shadow'
                          : isPast
                          ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-300'
                          : 'bg-slate-950 border-slate-800 text-slate-500'
                      }">
                        ${stageLabelsTh[stKey]} ${isCurrent ? `(วันที่ ${t.stageDay}/${t.stageTargetDays || 2})` : isPast ? '✓' : ''}
                      </div>
                    `;
                  }).join('')}
                </div>

                <!-- Negotiators for Both Sides -->
                <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5 bg-slate-950 p-3 rounded-xl border border-slate-800">
                  <div class="space-y-1">
                    <div class="font-bold text-sky-300">${stA.flag || ''} คณะผู้แทน ${stA.name} (ความพร้อมเจรจา ${wA}%):</div>
                    <div class="text-[11px] text-slate-300">
                      👑 ประมุข: ${negA.head ? entLink(`person:${negA.head.id}`, negA.head.name) : '-'}
                      • 🤝 หัวหน้าคณะทูต: ${negA.chief ? entLink(`person:${negA.chief.id}`, negA.chief.name) : '-'}
                      • 🪖 สายเหยี่ยว: ${negA.hardliner ? entLink(`person:${negA.hardliner.id}`, negA.hardliner.name) : '-'}
                    </div>
                  </div>
                  <div class="space-y-1">
                    <div class="font-bold text-amber-300">${stB.flag || ''} คณะผู้แทน ${stB.name} (ความพร้อมเจรจา ${wB}%):</div>
                    <div class="text-[11px] text-slate-300">
                      👑 ประมุข: ${negB.head ? entLink(`person:${negB.head.id}`, negB.head.name) : '-'}
                      • 🤝 หัวหน้าคณะทูต: ${negB.chief ? entLink(`person:${negB.chief.id}`, negB.chief.name) : '-'}
                      • 🪖 สายเหยี่ยว: ${negB.hardliner ? entLink(`person:${negB.hardliner.id}`, negB.hardliner.name) : '-'}
                    </div>
                  </div>
                </div>

                <!-- Clause Table -->
                <div class="overflow-x-auto">
                  <table class="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr class="border-b border-slate-800 text-[11px] text-slate-400">
                        <th class="py-1.5 px-2">มาตรา / เงื่อนไขข้อตกลง (Clause)</th>
                        <th class="py-1.5 px-2">ผู้เสนอ</th>
                        <th class="py-1.5 px-2">รายละเอียดข้อผูกพัน</th>
                        <th class="py-1.5 px-2 text-center">สถานะการต่อรอง</th>
                      </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-800/70">
                      ${(t.clauses || []).map((cl) => {
                        const propSt = world.states[cl.proposer] || stA;
                        const clSpec = Engine.CLAUSE_TYPES_V230?.[cl.type] || { labelTh: cl.type };
                        const valTxt = Engine.formatClauseValueTextV230 ? Engine.formatClauseValueTextV230(world, cl) : '';
                        return `
                          <tr>
                            <td class="py-1.5 px-2 font-bold text-slate-200">${clSpec.labelTh}</td>
                            <td class="py-1.5 px-2">${propSt.flag || ''} ${propSt.shortName}</td>
                            <td class="py-1.5 px-2 text-amber-200">${valTxt}</td>
                            <td class="py-1.5 px-2 text-center">${statusChipMap[cl.status] || statusChipMap.PROPOSED}</td>
                          </tr>
                        `;
                      }).join('')}
                    </tbody>
                  </table>
                </div>

                <!-- Last 3 Log Lines -->
                <div class="bg-slate-950 p-2.5 rounded-xl border border-slate-800 space-y-1">
                  <div class="text-[11px] font-bold text-slate-400">📋 บันทึกโต๊ะเจรจาล่าสุด:</div>
                  ${(t.log || []).slice(0, 3).map((l) => `<div class="text-[11px] text-slate-300">• <span class="text-sky-400 font-mono">[Tick ${l.tick}]</span> ${linkifySimulationText(l.text)}</div>`).join('')}
                </div>
              </div>
            `;
          }).join('')}
        </div>

        <!-- (c) Treaties in Force & (e) Diplomatic Trust League -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div class="lg:col-span-2 bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-2.5 text-xs">
            <h3 class="text-sm font-bold text-emerald-300">📜 ทะเบียนสนธิสัญญาระหว่างประเทศ (${treaties.length} ฉบับ)</h3>
            <div class="overflow-x-auto max-h-80 overflow-y-auto">
              <table class="w-full text-left border-collapse">
                <thead class="sticky top-0 bg-slate-900">
                  <tr class="border-b border-slate-700 text-[11px] text-slate-400">
                    <th class="py-1.5 px-2">ประเภทสนธิสัญญา</th>
                    <th class="py-1.5 px-2">รัฐคู่สัญญา</th>
                    <th class="py-1.5 px-2 text-center">อายุคงเหลือ</th>
                    <th class="py-1.5 px-2 text-center">สถานะ</th>
                    <th class="py-1.5 px-2">ผลผูกพันหลัก</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-800">
                  ${treaties.length === 0 ? `<tr><td colspan="5" class="py-4 text-center text-slate-500">ยังไม่มีสนธิสัญญาที่ลงนามแล้ว</td></tr>` : treaties.map((tr) => {
                    const sA = world.states[tr.partyA];
                    const sB = world.states[tr.partyB];
                    const remDays = Math.max(0, (tr.expiresTick || 0) - world.tick);
                    const stBadge = tr.status === 'ACTIVE' || tr.status === 'EXTENDED'
                      ? `<span class="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">${tr.status}</span>`
                      : tr.status === 'BROKEN'
                      ? `<span class="px-2 py-0.5 rounded bg-rose-500/25 text-rose-300 text-[10px] font-bold">BROKEN (โดย ${tr.breachBy || '-'})</span>`
                      : `<span class="px-2 py-0.5 rounded bg-slate-800 text-slate-400 text-[10px] font-bold">${tr.status}</span>`;
                    return `
                      <tr>
                        <td class="py-1.5 px-2 font-bold text-white">${Engine.SUMMIT_TYPES_V230?.[tr.type]?.labelTh || tr.type}</td>
                        <td class="py-1.5 px-2">${sA ? `${sA.flag || ''} ${sA.shortName}` : tr.partyA} ↔ ${sB ? `${sB.flag || ''} ${sB.shortName}` : tr.partyB}</td>
                        <td class="py-1.5 px-2 text-center font-mono text-sky-300">${remDays} วัน</td>
                        <td class="py-1.5 px-2 text-center">${stBadge}</td>
                        <td class="py-1.5 px-2 text-[11px] text-slate-300">${(tr.history || []).slice(0, 2).join(' • ') || '-'}</td>
                      </tr>
                    `;
                  }).join('')}
                </tbody>
              </table>
            </div>

            <!-- (d) Collapsed Archive -->
            <details class="bg-slate-950 rounded-xl border border-slate-800 p-2.5 mt-2">
              <summary class="cursor-pointer font-bold text-slate-300 text-xs">📂 แฟ้มประวัติซัมมิตที่สิ้นสุดแล้ว (Archive: ${archive.length} รายการ)</summary>
              <div class="mt-2 space-y-1 max-h-48 overflow-y-auto">
                ${archive.map((ar) => `<div class="p-1.5 rounded bg-slate-900 border border-slate-800 text-[11px] flex justify-between"><span><b>${ar.id}</b>: ${ar.type} (${ar.partyA} ↔ ${ar.partyB})</span><span class="${ar.outcome === 'SIGNED' ? 'text-emerald-400' : 'text-rose-400'} font-bold">${ar.outcome}</span></div>`).join('') || '<div class="text-slate-500 text-[11px]">ยังไม่มีรายการในแฟ้มประวัติ</div>'}
              </div>
            </details>
          </div>

          <!-- (e) Trust League: 5 Highest & 5 Lowest trustV230 -->
          <div class="bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-3 text-xs">
            <h3 class="text-sm font-bold text-amber-300">⚖️ ตารางอันดับความน่าเชื่อถือทางการทูต (Trust League)</h3>
            <div class="space-y-1.5">
              <div class="text-[11px] font-bold text-emerald-300">🏆 5 รัฐที่มีความน่าเชื่อถือสูงสุด:</div>
              ${top5Trust.map((s, i) => `
                <div class="flex items-center justify-between p-1.5 rounded bg-slate-950 border border-emerald-500/30">
                  <span>${i + 1}. ${entLink(`state:${s.id}`, `${s.flag || ''} ${s.name}`)}</span>
                  <span class="font-mono font-bold text-emerald-400">${Math.round(s.trustV230 ?? 70)}/100</span>
                </div>
              `).join('')}
            </div>
            <div class="space-y-1.5 pt-2 border-t border-slate-800">
              <div class="text-[11px] font-bold text-rose-300">⚠️ 5 รัฐที่มีความน่าเชื่อถือต่ำสุด:</div>
              ${low5Trust.map((s, i) => `
                <div class="flex items-center justify-between p-1.5 rounded bg-slate-950 border border-rose-500/30">
                  <span>${i + 1}. ${entLink(`state:${s.id}`, `${s.flag || ''} ${s.name}`)}</span>
                  <span class="font-mono font-bold text-rose-400">${Math.round(s.trustV230 ?? 70)}/100</span>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      `;
    } else if (sub === 'tradewar') {
      const measures = (twData.measures || []).filter((m) => m.status === 'ACTIVE').slice().sort((a, b) => (b.level || 1) - (a.level || 1));
      const dmgByState = {};
      measures.forEach((m) => {
        dmgByState[m.targetId] = (dmgByState[m.targetId] || 0) + (m.cumulativeDamagePct || 0);
      });
      const top3Damaged = Object.keys(dmgByState)
        .sort((a, b) => dmgByState[b] - dmgByState[a])
        .slice(0, 3)
        .map((id) => ({ state: world.states[id], dmg: dmgByState[id] }))
        .filter((x) => x.state);

      bodyContentHtml = `
        <!-- Top-3 Most Damaged States Summary & Observer Console -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-4 text-xs">
          <div class="bg-slate-900/95 border border-rose-500/40 rounded-2xl p-4 space-y-2.5">
            <h3 class="text-sm font-bold text-rose-300">📉 3 ประเทศที่ได้รับผลกระทบจากสงครามการค้าสูงสุด</h3>
            ${top3Damaged.length === 0 ? `<div class="text-slate-400 py-4">ยังไม่มีความเสียหายสะสมจากสงครามการค้า</div>` : top3Damaged.map((item, idx) => `
              <div class="p-2.5 rounded-xl bg-slate-950 border border-rose-500/30 flex items-center justify-between">
                <div>
                  <div class="font-bold text-white">${idx + 1}. ${entLink(`state:${item.state.id}`, `${item.state.flag || ''} ${item.state.name}`)}</div>
                  <div class="text-[11px] text-slate-400">เงินเฟ้อ ${item.state.centralBank?.inflationPct ?? 3.0}% • ค่าเงิน ${item.state.centralBank?.currencyStability ?? 75}/100 • แรงกดดัน ${Math.round(Engine.sanctionPainV230 ? Engine.sanctionPainV230(world, item.state) : 0)}/100</div>
                </div>
                <span class="px-2 py-1 rounded bg-rose-500/20 text-rose-300 font-mono font-bold">-${item.dmg.toFixed(2)}% GDP</span>
              </div>
            `).join('')}
          </div>

          <div class="lg:col-span-2 bg-slate-900/95 border border-amber-500/40 rounded-2xl p-4 space-y-3">
            <div class="font-bold text-amber-300 text-sm">⚔️ แผงควบคุมผู้สังเกตการณ์: ประกาศมาตรการสงครามการค้าและคว่ำบาตร (5 ระดับ)</div>
            <div class="text-[11px] text-slate-400">🤖 สงครามการค้า กำแพงภาษี และมาตรการคว่ำบาตรยกระดับหรือผ่อนปรนเองตามความสัมพันธ์ระหว่างรัฐ</div>
          </div>
        </div>

        <!-- Active Trade War Measures Sorted by Level Desc -->
        <div class="space-y-2.5 text-xs">
          <h3 class="text-sm font-bold text-white">⚔️ มาตรการสงครามการค้าและคว่ำบาตรที่มีผลบังคับใช้ทั่วโลก (${measures.length} รายการ)</h3>
          ${measures.length === 0 ? `
            <div class="bg-slate-900/80 border border-slate-800 rounded-xl p-6 text-center text-slate-400">
              ยังไม่มีมาตรการสงครามการค้าที่เปิดอยู่ กดปุ่ม <b>"⚔️ ประกาศมาตรการ"</b> ด้านบนเพื่อเริ่มทดสอบบันไดคว่ำบาตร 5 ระดับ
            </div>
          ` : `<div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            ${measures.map((m) => {
              const imp = world.states[m.imposerId] || statesList[0];
              const tgt = world.states[m.targetId] || statesList[1] || imp;
              const ageMonths = Math.max(0, Math.floor((world.tick - (m.startTick || 0)) / 30));
              const ladderSpec = Engine.TRADE_LADDER_V230?.[m.level] || { labelTh: `ระดับ ${m.level}` };
              return `
                <div class="bg-slate-900/95 border border-orange-500/40 rounded-2xl p-3.5 space-y-2.5">
                  <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
                    <div class="font-bold text-sm text-white">
                      ${entLink(`state:${imp.id}`, `${imp.flag || ''} ${imp.name}`)}
                      <span class="text-rose-400 mx-1">➔</span>
                      ${entLink(`state:${tgt.id}`, `${tgt.flag || ''} ${tgt.name}`)}
                    </div>
                    <span class="px-2 py-0.5 rounded bg-orange-500/20 border border-orange-500/40 text-orange-300 font-bold text-[10px]">
                      ระดับ ${m.level}/5 • ${m.reason} • ${m.status}
                    </span>
                  </div>

                  <!-- 5-Segment Level Bar -->
                  <div class="space-y-1">
                    <div class="flex justify-between text-[11px]">
                      <span class="text-amber-300 font-semibold">${ladderSpec.labelTh}</span>
                      <span class="text-slate-400 font-mono">อายุ ${ageMonths} เดือน</span>
                    </div>
                    <div class="grid grid-cols-5 gap-1">
                      ${[1, 2, 3, 4, 5].map((lv) => `
                        <div class="h-2 rounded ${lv <= m.level ? (m.level >= 4 ? 'bg-rose-500' : 'bg-amber-500') : 'bg-slate-800'}"></div>
                      `).join('')}
                    </div>
                  </div>

                  <!-- Sector Chips -->
                  <div class="flex flex-wrap gap-1">
                    ${(m.sectors || []).map((sec) => `<span class="px-2 py-0.5 rounded bg-slate-950 border border-slate-700 text-sky-300 text-[10px]">🏭 ${sec}</span>`).join('')}
                  </div>

                  <!-- Damage, Cost, Allies & Evasion Hubs -->
                  <div class="grid grid-cols-2 gap-2 bg-slate-950 p-2.5 rounded-xl border border-slate-800 text-[11px]">
                    <div>💥 เสียหายสะสม (${tgt.shortName}): <b class="text-rose-400">-${(m.cumulativeDamagePct || 0).toFixed(2)}% GDP</b></div>
                    <div>💸 ต้นทุนผู้ประกาศ (${imp.shortName}): <b class="text-amber-300">-${(m.cumulativeCostPct || 0).toFixed(2)}% GDP</b></div>
                    <div class="col-span-2">🤝 พันธมิตรที่ร่วมวง: ${(m.alliesJoined || []).length > 0 ? m.alliesJoined.map((id) => `<span class="px-1.5 py-0.5 rounded bg-slate-900 text-emerald-300 text-[10px] mr-1">${world.states[id]?.flag || ''}${id}</span>`).join('') : '<span class="text-slate-500">ไม่มี</span>'}</div>
                    <div class="col-span-2">🚢 เมืองท่าหลบเลี่ยง (Evasion Hubs): ${(m.evasionHubs || []).length > 0 ? m.evasionHubs.map((id) => `<span class="px-1.5 py-0.5 rounded bg-slate-900 text-purple-300 text-[10px] mr-1">${world.states[id]?.flag || ''}${id} (-15%)</span>`).join('') : '<span class="text-slate-500">ยังไม่พบ</span>'}</div>
                  </div>

                  <!-- Action Buttons -->
                  <div class="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <div></div>
                    <button type="button" data-tw-deep="${m.id}" data-tw-imp="${imp.id}" data-tw-tgt="${tgt.id}" class="px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-300 border border-slate-700 text-[11px] font-semibold">
                      📖 อ่านรายงานเจาะลึก ❯
                    </button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>`}
        </div>
      `;
    } else {
      // Sub-tab 3: 🚸 ผู้ลี้ภัย (Refugees & Migration)
      const refSummary = Engine.getRefugeeSummaryV230 ? Engine.getRefugeeSummaryV230(world) : { totalDisplacedInternalM: 0, totalHostedM: 0, totalStrandedM: 0, topHosts: [] };
      const flows = (refData.flows || []).filter((f) => f.status !== 'ENDED');
      const migChronicles = (world.chronicle || []).filter((e) => e.category === 'MIGRATION' || e.category === 'REFUGEE_FIELD_REPORT').slice(0, 10);
      const selMigState = world.states[uiState.migrationSelectedStateId] || statesList[0];

      bodyContentHtml = `
        <!-- Global Totals -->
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
          <div class="bg-slate-950 p-3 rounded-xl border border-amber-500/40 text-center">
            <div class="text-[11px] text-slate-400">🏚️ ผู้พลัดถิ่นภายในประเทศรวม (Displaced M)</div>
            <div class="text-lg font-bold text-amber-300">${refSummary.totalDisplacedInternalM.toFixed(3)} ล้านคน</div>
          </div>
          <div class="bg-slate-950 p-3 rounded-xl border border-emerald-500/40 text-center">
            <div class="text-[11px] text-slate-400">⛺ ผู้ลี้ภัยที่ได้รับที่พักพิงรวม (Hosted M)</div>
            <div class="text-lg font-bold text-emerald-300">${refSummary.totalHostedM.toFixed(3)} ล้านคน</div>
          </div>
          <div class="bg-slate-950 p-3 rounded-xl border border-rose-500/40 text-center">
            <div class="text-[11px] text-slate-400">🚧 ผู้ลี้ภัยตกค้างที่ชายแดนรวม (Stranded M)</div>
            <div class="text-lg font-bold text-rose-400">${refSummary.totalStrandedM.toFixed(3)} ล้านคน</div>
          </div>
        </div>

        
        <!-- Top-10 Host States Table & Active Flows -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
          <div class="bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-2.5">
            <h3 class="text-sm font-bold text-white">📊 ตาราง 10 ประเทศเจ้าบ้านที่รองรับผู้ลี้ภัยสูงสุด (Top-10 Host States)</h3>
            <div class="overflow-x-auto">
              <table class="w-full text-left border-collapse">
                <thead>
                  <tr class="border-b border-slate-700 text-[11px] text-slate-400">
                    <th class="py-1.5 px-2">ประเทศ</th>
                    <th class="py-1.5 px-2 text-center">นโยบาย</th>
                    <th class="py-1.5 px-2 text-center">ผู้ลี้ภัย (สัดส่วน)</th>
                    <th class="py-1.5 px-2">ต่อต้าน / เหนื่อยล้า / บูรณาการ</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-800">
                  ${(refSummary.topHosts || []).map((h) => `
                    <tr>
                      <td class="py-1.5 px-2 font-bold text-white">${entLink(`state:${h.stateId}`, `${h.flag} ${h.name}`)}</td>
                      <td class="py-1.5 px-2 text-center">
                        <span class="px-2 py-0.5 rounded text-[10px] font-bold ${h.policy === 'OPEN' ? 'bg-emerald-500/20 text-emerald-300' : h.policy === 'CLOSED' ? 'bg-rose-500/20 text-rose-300' : 'bg-amber-500/20 text-amber-300'}">${h.policy}</span>
                      </td>
                      <td class="py-1.5 px-2 text-center font-mono text-sky-300">${h.hostedM.toFixed(3)}M (${h.sharePct}%)</td>
                      <td class="py-1.5 px-2 space-y-1 text-[10px]">
                        <div class="flex items-center gap-1"><span class="w-14 text-rose-300">ต่อต้าน ${h.xenophobia}%</span><div class="flex-1 h-1.5 bg-slate-800 rounded"><div class="h-1.5 bg-rose-500 rounded" style="width:${Math.min(100, h.xenophobia)}%"></div></div></div>
                        <div class="flex items-center gap-1"><span class="w-14 text-amber-300">ล้า ${h.fatigue}%</span><div class="flex-1 h-1.5 bg-slate-800 rounded"><div class="h-1.5 bg-amber-500 rounded" style="width:${Math.min(100, h.fatigue)}%"></div></div></div>
                        <div class="flex items-center gap-1"><span class="w-14 text-emerald-300">กลมกลืน ${h.integrationPct}%</span><div class="flex-1 h-1.5 bg-slate-800 rounded"><div class="h-1.5 bg-emerald-500 rounded" style="width:${Math.min(100, h.integrationPct)}%"></div></div></div>
                      </td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>

          <div class="bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-2.5">
            <h3 class="text-sm font-bold text-sky-300">🌊 คลื่นผู้อพยพข้ามพรมแดนที่กำลังเคลื่อนไหว (${flows.length} สาย)</h3>
            <div class="max-h-80 overflow-y-auto space-y-1.5">
              ${flows.length === 0 ? `<div class="text-slate-500 py-4 text-center">ยังไม่มีคลื่นผู้อพยพข้ามพรมแดนในขณะนี้</div>` : flows.map((fl) => {
                const orig = world.states[fl.originId];
                const host = world.states[fl.hostId];
                const origCity = fl.originCityId ? world.cities[fl.originCityId] : null;
                return `
                  <div class="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <div class="font-bold text-white">
                        ${orig ? `${orig.flag || ''} ${orig.name}` : fl.originId} ${origCity ? `(${origCity.name.split(' (')[0]})` : ''}
                        <span class="text-sky-400 mx-1">➔</span>
                        ${host ? `${host.flag || ''} ${host.name}` : fl.hostId}
                      </div>
                      <div class="text-[11px] text-slate-400">สาเหตุ: <b class="text-amber-300">${fl.cause}</b> • ตั้งถิ่นฐาน ${(fl.settledM || 0).toFixed(3)}M • ตกค้างชายแดน ${(fl.strandedM || 0).toFixed(3)}M</div>
                    </div>
                    <div class="text-right">
                      <div class="font-mono font-bold text-sky-300">${(fl.sizeM || 0).toFixed(3)}M คน</div>
                      <span class="px-2 py-0.5 rounded text-[10px] font-bold ${fl.status === 'STRANDED' ? 'bg-rose-500/20 text-rose-300' : fl.status === 'RETURNING' ? 'bg-indigo-500/20 text-indigo-300' : 'bg-emerald-500/20 text-emerald-300'}">${fl.status}</span>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        </div>

        <!-- Last 10 MIGRATION Chronicle Entries -->
        <div class="bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-2 text-xs">
          <h3 class="text-sm font-bold text-amber-300">📜 บันทึกเหตุการณ์คลื่นผู้ลี้ภัยและวิกฤตพรมแดนล่าสุด (10 รายการล่าสุด)</h3>
          <div class="divide-y divide-slate-800">
            ${migChronicles.length === 0 ? `<div class="py-4 text-center text-slate-500">ยังไม่มีรายงานหมวดผู้ลี้ภัย</div>` : migChronicles.map((ev) => renderRichChronicleItemHtmlV220(ev)).join('')}
          </div>
        </div>
      `;
    }

    box.innerHTML = `
      <div class="space-y-4">
        <div class="bg-slate-900/90 border border-sky-500/40 rounded-xl p-4 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 class="text-base font-bold text-white">🕊️⚔️🚸 ศูนย์การประชุมซัมมิต สงครามการค้า และคลื่นผู้ลี้ภัยโลก (V2.3 Summits, Trade Wars & Refugees Hub)</h2>
              <p class="text-xs text-slate-400">โต๊ะเจรจาสันติภาพ 5 ระยะ (10 มาตราข้อตกลง) • บันไดสงครามการค้าและคว่ำบาตร 5 ระดับ • คลื่นผู้อพยพข้ามพรมแดนและการเมืองเรื่องพรมแดนครบทั้ง 60 ประเทศ</p>
            </div>
            <div class="flex flex-wrap gap-1.5">
              <button type="button" data-summit-subtab="summit" class="px-3 py-1.5 rounded-xl text-xs font-bold border transition ${sub === 'summit' ? 'bg-sky-600 border-sky-300 text-white shadow' : 'bg-slate-950 border-slate-700 text-slate-300 hover:bg-slate-800'}">
                🕊️ ซัมมิต & สนธิสัญญา (${activeTalksCount}/${activeTreatiesCount})
              </button>
              <button type="button" data-summit-subtab="tradewar" class="px-3 py-1.5 rounded-xl text-xs font-bold border transition ${sub === 'tradewar' ? 'bg-orange-600 border-orange-300 text-white shadow' : 'bg-slate-950 border-slate-700 text-slate-300 hover:bg-slate-800'}">
                ⚔️ สงครามการค้า (${activeMeasuresCount})
              </button>
              <button type="button" data-summit-subtab="refugee" class="px-3 py-1.5 rounded-xl text-xs font-bold border transition ${sub === 'refugee' ? 'bg-teal-600 border-teal-300 text-white shadow' : 'bg-slate-950 border-slate-700 text-slate-300 hover:bg-slate-800'}">
                🚸 ผู้ลี้ภัย (${activeFlowsCount})
              </button>
            </div>
          </div>
        </div>
        ${bodyContentHtml}
      </div>
    `;

    bindDynamicDossierLinks(box);

    box.querySelectorAll('[data-summit-subtab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        uiState.summitSubTab = btn.getAttribute('data-summit-subtab') || 'summit';
        renderSummitWindow();
      });
    });


    box.querySelectorAll('[data-summit-deep]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tId = btn.getAttribute('data-summit-deep');
        const talk = (world.summitV230?.talks || []).find((x) => x.id === tId);
        if (talk) {
          openV230SyntheticDeepModal('SUMMIT', talk.partyA, talk.partyB, `โต๊ะเจรจาซัมมิต ${talk.id}`, talk.log?.[0]?.text || '');
        }
      });
    });


    box.querySelectorAll('[data-tw-deep]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const imp = btn.getAttribute('data-tw-imp');
        const tgt = btn.getAttribute('data-tw-tgt');
        openV230SyntheticDeepModal('TRADE_WAR', imp, tgt, `สงครามการค้า ${imp} vs ${tgt}`, `มาตรการสงครามการค้าระหว่าง ${imp} และ ${tgt}`);
      });
    });

  }

  // =========================================================================
  // WINDOW 2: ⚖️ สภานิติบัญญัติ & กฎหมาย (Legislation & Regime Hub — view_legislation)
  // =========================================================================
  function renderLegislationWindow() {
    const box = document.getElementById('legislationWindowBody');
    if (!box) return;
    // PR-304: pre-hydrated by Engine.hydrateAllWorldSubsystems (zero UI read-path mutation)

    const sub = uiState.legislationSubTab || 'bills';
    const statesList = Object.values(world.states).filter((s) => s && !s.isExiled);
    if (!uiState.legislationSelectedStateId || !world.states[uiState.legislationSelectedStateId]) {
      uiState.legislationSelectedStateId = statesList[0]?.id || null;
    }
    const selSt = world.states[uiState.legislationSelectedStateId] || statesList[0];
    const legGlobal = world.legislationV230 || { activeBills: [], enactedLaws: [], executivePolicies: [], retaliations: [], regimeShifts: [], foreignInterferences: [] };
    const summary = Engine.getLegislationGlobalSummaryV230 ? Engine.getLegislationGlobalSummaryV230(world) : {};
    const lawsCat = Engine.LAW_CATALOGUE_V230 || [];
    const polsCat = Engine.EXECUTIVE_POLICY_CATALOGUE_V230 || [];
    const regimeRules = Engine.REGIME_POWER_RULES_V230 || {};

    const selLawSpec = lawsCat.find((l) => l.id === uiState.legislationSelectedLawId) || lawsCat[0];
    const selPolSpec = polsCat.find((p) => p.id === uiState.legislationSelectedPolicyId) || polsCat[0];
    const selStRegimeRule = regimeRules[selSt.regimeCategory] || regimeRules.Democracy || {};

    const q = (uiState.legislationSearch || '').trim().toLowerCase();
    const filteredStates = statesList.filter((s) => {
      if (!q) return true;
      const billTitle = s.legislationV230?.activeBill?.titleTh || s.parliament?.lastBillPassed || '';
      const polTitle = s.legislationV230?.activePolicies?.[0]?.titleTh || '';
      return (
        s.name.toLowerCase().includes(q) ||
        s.shortName.toLowerCase().includes(q) ||
        (s.regimeCategory || '').toLowerCase().includes(q) ||
        billTitle.toLowerCase().includes(q) ||
        polTitle.toLowerCase().includes(q)
      );
    });

    let tabBodyHtml = '';

    if (sub === 'bills') {
      tabBodyHtml = `
        <!-- Global Summary Counters -->
        <div class="grid grid-cols-2 sm:grid-cols-5 gap-2.5 text-xs text-center">
          <div class="bg-slate-950 p-3 rounded-xl border border-violet-500/40">
            <div class="text-[10px] text-slate-400">📜 ร่าง พ.ร.บ. กำลังพิจารณาในโลก</div>
            <div class="text-base font-bold text-violet-300">${(legGlobal.activeBills || []).length} ฉบับ</div>
          </div>
          <div class="bg-slate-950 p-3 rounded-xl border border-emerald-500/40">
            <div class="text-[10px] text-slate-400">✅ กฎหมายที่ประกาศใช้แล้ว</div>
            <div class="text-base font-bold text-emerald-300">${(legGlobal.enactedLaws || []).length} ฉบับ</div>
          </div>
          <div class="bg-slate-950 p-3 rounded-xl border border-amber-500/40">
            <div class="text-[10px] text-slate-400">🏛️ นโยบายรัฐบาล & ต่างประเทศ</div>
            <div class="text-base font-bold text-amber-300">${(legGlobal.executivePolicies || []).length} คำสั่ง</div>
          </div>
          <div class="bg-slate-950 p-3 rounded-xl border border-rose-500/40">
            <div class="text-[10px] text-slate-400">🔥 ปฏิกิริยาตอบโต้ผู้เสียประโยชน์</div>
            <div class="text-base font-bold text-rose-400">${(legGlobal.retaliations || []).length} เหตุการณ์</div>
          </div>
          <div class="bg-slate-950 p-3 rounded-xl border border-sky-500/40">
            <div class="text-[10px] text-slate-400">👑 การพลิกขั้วเปลี่ยนระบอบ</div>
            <div class="text-base font-bold text-sky-300">${(legGlobal.regimeShifts || []).length} ครั้ง</div>
          </div>
        </div>

        <!-- Interactive Bill Drafting & Zero-Sum Winner/Loser Inspector Console -->
        <div class="bg-slate-900/95 border-2 border-violet-500/40 rounded-2xl p-4 space-y-3 text-xs">
          <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
            <div>
              <div class="text-[11px] font-bold text-violet-300 uppercase">⚖️ โต๊ะร่างกฎหมายและวิเคราะห์ผู้ได้/เสียผลประโยชน์ (Zero-Sum Legislation Drafting Console — ทุกประเทศทั่วโลก)</div>
              <h3 class="text-sm sm:text-base font-bold text-white mt-0.5">${selSt.flag || ''} ${selSt.name} — ระบอบ: <span class="text-amber-300">${selStRegimeRule.labelTh || selSt.regimeCategory}</span></h3>
              <div class="text-[11px] text-slate-300">
                ผู้ถืออำนาจตัวจริงในระบอบนี้: <b class="text-sky-300">${selStRegimeRule.realHoldersTh || '-'}</b>
                • ที่นั่งในสภา: <b class="text-emerald-300">รัฐบาล ${selSt.parliament?.coalitionSeats || 280}</b> : <b class="text-rose-300">ฝ่ายค้าน ${selSt.parliament?.oppositionSeats || 220}</b>
              </div>
            </div>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-2 gap-3">
            <div class="space-y-2">
              <div>
                <label class="text-slate-400 block mb-1">1. เลือกประเทศที่ต้องการตรวจสอบหรือสั่งร่างกฎหมาย (ครบทั้ง ${statesList.length} ประเทศ):</label>
                <select id="selLegActiveState" class="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-white font-bold">
                  ${statesList.map((s) => `<option value="${s.id}" ${s.id === selSt.id ? 'selected' : ''}>${s.flag || ''} ${s.name} (${s.regimeCategory} • สภา ${s.parliament?.coalitionSeats || 280}:${s.parliament?.oppositionSeats || 220})</option>`).join('')}
                </select>
              </div>
              <div>
                <label class="text-slate-400 block mb-1">2. เลือกร่างพระราชบัญญัติ (อ้างอิงกฎหมายโลกจริง 12 ฉบับ 6 หมวดหมู่):</label>
                <select id="selLegLawCatalogue" class="w-full bg-slate-950 border border-violet-500/40 rounded-lg px-2.5 py-1.5 text-amber-300 font-bold">
                  ${lawsCat.map((l) => `<option value="${l.id}" ${l.id === selLawSpec.id ? 'selected' : ''}>[${l.categoryTh}] ${l.titleTh}</option>`).join('')}
                </select>
              </div>
              <div class="text-[11px] text-slate-400 pt-1">🤖 รัฐสภาและพรรคการเมืองเสนอและโหวตร่างกฎหมายเองตามอุดมการณ์และสถานการณ์บ้านเมือง</div>
            </div>

            <!-- Live Preview of Winners, Losers & Systemic Consequences -->
            <div class="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-2">
              <div class="font-bold text-amber-200 text-xs sm:text-sm">${selLawSpec.titleTh}</div>
              <div class="text-[11px] text-slate-400">${selLawSpec.realWorldRef} • บริบท: ${selLawSpec.contextDesc}</div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                <div class="p-2 rounded-lg bg-emerald-950/40 border border-emerald-500/40">
                  <div class="font-bold text-emerald-300 text-[11px]">🟢 กลุ่มที่ได้ผลประโยชน์ (Winners):</div>
                  <div class="text-slate-200 text-[11px] mt-0.5">${selLawSpec.winnersLabel}</div>
                </div>
                <div class="p-2 rounded-lg bg-rose-950/40 border border-rose-500/40">
                  <div class="font-bold text-rose-300 text-[11px]">🔴 กลุ่มที่เสียผลประโยชน์ & จะตอบโต้ (Losers):</div>
                  <div class="text-slate-200 text-[11px] mt-0.5">${selLawSpec.losersLabel}</div>
                </div>
              </div>
              <div class="p-2 rounded-lg bg-slate-900 border border-sky-500/30 text-[11px]">
                <span class="font-bold text-sky-300">⚡ ผลกระทบจริงต่อระบบเมื่อบังคับใช้:</span>
                <span class="text-slate-200"> ${selLawSpec.effectsDesc}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Active Bills Being Drafted Across the World -->
        <div class="bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-3 text-xs">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h3 class="text-sm font-bold text-violet-300">⏳ ร่างกฎหมายที่กำลังพิจารณาอยู่ในสภาทั่วโลก (${(legGlobal.activeBills || []).length} ฉบับ)</h3>
          </div>
          ${(legGlobal.activeBills || []).length === 0 ? `<div class="text-slate-400 py-3 text-center">ไม่มีร่างกฎหมายที่ค้างในสภา</div>` : `
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
              ${(legGlobal.activeBills || []).slice(0, 12).map((b) => {
                const st = world.states[b.stateId] || selSt;
                return `
                  <div class="p-3 rounded-xl bg-slate-950 border border-violet-500/30 space-y-1.5">
                    <div class="flex items-center justify-between gap-2">
                      <span class="font-bold text-white">${entLink(`state:${st.id}`, `${st.flag || ''} ${st.name}`)}</span>
                      <span class="px-2 py-0.5 rounded bg-violet-500/20 text-violet-300 text-[10px] font-bold">${b.stage} (${b.progressPct}%) • คาดการณ์ ${b.expectedYesVotes}/500 เสียง</span>
                    </div>
                    <div class="font-bold text-amber-200">${b.titleTh}</div>
                    <div class="text-[11px] text-emerald-300">🟢 ได้ประโยชน์: ${b.winnersLabel}</div>
                    <div class="text-[11px] text-rose-300">🔴 เสียประโยชน์: ${b.losersLabel}</div>
                    <div class="text-[11px] text-purple-300">🕵️ ผู้อยู่เบื้องหลัง: ${b.sponsorLabel}</div>
                    <div class="flex justify-between items-center pt-1">
                      <span></span>
                      <button type="button" data-leg-deep-state="${st.id}" data-leg-deep-title="${b.titleTh}" class="px-2.5 py-1 rounded bg-sky-600/25 hover:bg-sky-600 text-sky-200 hover:text-white border border-sky-500/40 font-bold text-[11px]">📖 กดดูรายละเอียดเจาะลึก ❯</button>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          `}
        </div>

        <!-- Global All-60-Countries Legislation, Regime & Policy Directory Table -->
        <div class="bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-3 text-xs">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 class="text-sm font-bold text-white">🌍 ตารางสภานิติบัญญัติ ระบอบการปกครอง การร่างกฎหมาย และนโยบายของทุกประเทศทั่วโลก (${filteredStates.length} ประเทศ)</h3>
              <p class="text-[11px] text-slate-400">คลิกที่ประเทศเพื่อเลือก หรือกดปุ่ม <b>"📖 เจาะลึก"</b> เพื่ออ่านแฟ้มวิเคราะห์ 3 มุมมองของกฎหมายและนโยบายในประเทศนั้น</p>
            </div>
            <input id="inpLegislationGlobalSearch" type="text" value="${escapeAttr(uiState.legislationSearch || '')}" placeholder="🔍 ค้นหาประเทศ / ระบอบ / ชื่อกฎหมาย..." class="bg-slate-950 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white w-64" />
          </div>
          <div class="overflow-x-auto max-h-[460px] overflow-y-auto">
            <table class="w-full text-left border-collapse">
              <thead class="sticky top-0 bg-slate-900">
                <tr class="border-b border-slate-700 text-[11px] text-slate-400">
                  <th class="py-2 px-2">ประเทศ</th>
                  <th class="py-2 px-2">ระบอบ & ผู้ถืออำนาจจริง</th>
                  <th class="py-2 px-2 text-center">สภา (รัฐบาล:ค้าน)</th>
                  <th class="py-2 px-2">กฎหมายที่กำลังร่าง / ประกาศใช้ล่าสุด</th>
                  <th class="py-2 px-2">นโยบายบริหาร / ต่างประเทศล่าสุด</th>
                  <th class="py-2 px-2 text-center">ดูเจาะลึก</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-800/80">
                ${filteredStates.map((s) => {
                  const parl = s.parliament || { coalitionSeats: 280, oppositionSeats: 220 };
                  const leg = s.legislationV230 || {};
                  const activeB = leg.activeBill;
                  const lastEnacted = (leg.enactedLaws && leg.enactedLaws[0]) || null;
                  const lastPol = (leg.activePolicies && leg.activePolicies[0]) || null;
                  const rRule = regimeRules[s.regimeCategory] || regimeRules.Democracy || {};
                  return `
                    <tr class="hover:bg-slate-800/60 cursor-pointer" data-select-leg-state="${s.id}">
                      <td class="py-2 px-2 font-bold text-white">${s.flag || ''} ${s.name}</td>
                      <td class="py-2 px-2">
                        <div class="font-bold text-amber-300">${s.regimeCategory || 'Democracy'}</div>
                        <div class="text-[10px] text-slate-400 truncate max-w-[180px]" title="${rRule.realHoldersTh || ''}">${rRule.realHoldersTh || '-'}</div>
                      </td>
                      <td class="py-2 px-2 text-center font-mono">
                        <span class="text-emerald-400 font-bold">${parl.coalitionSeats}</span> : <span class="text-rose-400 font-bold">${parl.oppositionSeats}</span>
                      </td>
                      <td class="py-2 px-2">
                        ${activeB
                          ? `<div class="text-violet-300 font-semibold">⏳ กำลังร่าง: ${activeB.titleTh} (${activeB.progressPct}%)</div>
                             <div class="text-[10px] text-slate-400">เบื้องหลัง: ${activeB.sponsorLabel}</div>`
                          : lastEnacted
                          ? `<div class="text-emerald-300 font-semibold">✅ บังคับใช้: ${lastEnacted.titleTh}</div>
                             <div class="text-[10px] text-slate-400">ได้: ${lastEnacted.winnersLabel.slice(0, 42)}...</div>`
                          : `<div class="text-slate-300">${parl.lastBillPassed || 'พ.ร.บ. งบประมาณประจำปี'}</div>`}
                      </td>
                      <td class="py-2 px-2">
                        ${lastPol
                          ? `<div class="text-sky-300 font-semibold">${lastPol.titleTh}</div>
                             <div class="text-[10px] text-slate-400">${lastPol.sponsorLabel.slice(0, 45)}...</div>`
                          : `<span class="text-slate-500">บริหารตามกรอบปกติ (${s.policy})</span>`}
                      </td>
                      <td class="py-2 px-2 text-center">
                        <button type="button" data-leg-deep-state="${s.id}" data-leg-deep-title="${activeB ? activeB.titleTh : (lastEnacted ? lastEnacted.titleTh : parl.lastBillPassed)}" class="px-2 py-1 rounded bg-sky-600/30 hover:bg-sky-600 text-sky-200 hover:text-white border border-sky-500/40 font-bold text-[10px]">
                          📖 เจาะลึก ❯
                        </button>
                      </td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
    } else if (sub === 'policies') {
      const superpowers = statesList.filter((s) => s.gdpB > 1200).sort((a, b) => b.gdpB - a.gdpB);
      tabBodyHtml = `
        <!-- Executive Policy & Foreign Policy Interference Console -->
        <div class="bg-slate-900/95 border-2 border-amber-500/40 rounded-2xl p-4 space-y-3 text-xs">
          <div>
            <div class="text-[11px] font-bold text-amber-300 uppercase">🏛️🌐 ศูนย์ประกาศนโยบายฝ่ายบริหาร & นโยบายต่างประเทศ (Executive Decrees & Foreign Interference Console)</div>
            <p class="text-[11px] text-slate-300 mt-0.5">
              <b>นโยบายต่างจากกฎหมาย:</b> รัฐบาลสามารถประกาศใช้นโยบายได้เลยโดยไม่ต้องรอมติสภา (โดยเฉพาะประเทศอำนาจนิยม/รัฐบาลทหารที่สั่งการได้ทันที) ทั้งนี้อาจมีกลุ่มทุน ข้าราชการ นายพล หรือ <b>มหาอำนาจต่างชาติ</b> คอยให้ผลประโยชน์และแทรกแซงการออกนโยบายอยู่เบื้องหลัง!
            </p>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-2 gap-3">
            <div class="space-y-2">
              <div>
                <label class="text-slate-400 block mb-1">1. เลือกประเทศที่ประกาศนโยบาย:</label>
                <select id="selPolState" class="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-white font-bold">
                  ${statesList.map((s) => `<option value="${s.id}" ${s.id === selSt.id ? 'selected' : ''}>${s.flag || ''} ${s.name} (ระบอบ ${s.regimeCategory} • GDP $${s.gdpB}B)</option>`).join('')}
                </select>
              </div>
              <div>
                <label class="text-slate-400 block mb-1">2. เลือกนโยบายในประเทศ หรือ นโยบายต่างประเทศ (12 รูปแบบ):</label>
                <select id="selPolCatalogue" class="w-full bg-slate-950 border border-amber-500/40 rounded-lg px-2.5 py-1.5 text-amber-300 font-bold">
                  ${polsCat.map((p) => `<option value="${p.id}" ${p.id === selPolSpec.id ? 'selected' : ''}>[${p.scopeTh}] ${p.titleTh}</option>`).join('')}
                </select>
              </div>
              <div>
                <label class="text-slate-400 block mb-1">3. มหาอำนาจผู้แทรกแซง/ให้ผลประโยชน์เบื้องหลัง (เว้นว่างเพื่อให้ AI เลือกตามบริบท):</label>
                <select id="selPolSponsorState" class="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-sky-300 font-bold">
                  <option value="">🤖 ให้ระบบจำลองผู้อยู่เบื้องหลังตามธรรมชาติของประเทศ</option>
                  ${superpowers.map((sp) => `<option value="${sp.id}" ${sp.id === uiState.legislationSponsorStateId ? 'selected' : ''}>🕵️ ${sp.flag || ''} ${sp.name} แทรกแซง/ให้ผลประโยชน์ลับเบื้องหลัง</option>`).join('')}
                </select>
              </div>
              <div class="text-[11px] text-slate-400">🤖 รัฐบาลประกาศใช้นโยบายฝ่ายบริหารและนโยบายต่างประเทศเองโดยอัตโนมัติ</div>
            </div>

            <div class="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-2">
              <div class="font-bold text-amber-200 text-xs sm:text-sm">${selPolSpec.titleTh}</div>
              <div class="text-[11px] text-purple-300">🕵️ กลไกเบื้องหลัง: ${selPolSpec.behindTheScenes}</div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div class="p-2 rounded-lg bg-emerald-950/40 border border-emerald-500/40 text-[11px]">
                  <b class="text-emerald-300">🟢 ผู้ได้ผลประโยชน์:</b> ${selPolSpec.winnersLabel}
                </div>
                <div class="p-2 rounded-lg bg-rose-950/40 border border-rose-500/40 text-[11px]">
                  <b class="text-rose-300">🔴 ผู้เสียผลประโยชน์:</b> ${selPolSpec.losersLabel}
                </div>
              </div>
              <div class="p-2 rounded-lg bg-slate-900 border border-sky-500/30 text-[11px] text-sky-200">
                <b>📊 ผลลัพธ์เชิงระบบ:</b> ${selPolSpec.effectsDesc}
              </div>
            </div>
          </div>
        </div>

        <!-- Recent Executive & Foreign Policies Worldwide -->
        <div class="bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-3 text-xs">
          <h3 class="text-sm font-bold text-white">🌐 รายงานการออกนโยบายรัฐบาลและดีลลับนโยบายต่างประเทศล่าสุดทั่วโลก (${(legGlobal.executivePolicies || []).length} รายการ)</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            ${(legGlobal.executivePolicies || []).slice(0, 14).map((pol) => {
              const st = world.states[pol.stateId] || selSt;
              const sp = pol.sponsorStateId ? world.states[pol.sponsorStateId] : null;
              return `
                <div class="p-3 rounded-xl bg-slate-950 border ${pol.scope === 'FOREIGN' ? 'border-sky-500/40' : 'border-amber-500/30'} space-y-1.5">
                  <div class="flex flex-wrap items-center justify-between gap-1">
                    <span class="font-bold text-white">${entLink(`state:${st.id}`, `${st.flag || ''} ${st.name}`)}</span>
                    <span class="px-2 py-0.5 rounded bg-slate-900 text-amber-300 text-[10px] font-bold">[${pol.date}] ${pol.scopeTh} ${pol.fastTrackedByRegime ? '• ⚡ ใช้อำนาจพิเศษ' : ''}</span>
                  </div>
                  <div class="font-bold text-amber-200">${pol.titleTh}</div>
                  <div class="text-[11px] text-purple-300">🕵️ ผู้อยู่เบื้องหลัง: ${pol.sponsorLabel} ${sp ? `(${entLink(`state:${sp.id}`, `${sp.flag || ''} ${sp.shortName}`)})` : ''}</div>
                  <div class="text-[11px] text-emerald-300">🟢 ได้ประโยชน์: ${pol.winnersLabel}</div>
                  <div class="text-[11px] text-rose-300">🔴 เสียประโยชน์: ${pol.losersLabel}</div>
                  <div class="flex justify-between items-center pt-1">
                    <span class="text-[10px] text-sky-300">${pol.effectsDesc}</span>
                    <button type="button" data-pol-deep-state="${st.id}" data-pol-deep-title="${pol.titleTh}" class="px-2.5 py-1 rounded bg-sky-600/25 hover:bg-sky-600 text-sky-200 hover:text-white border border-sky-500/40 font-bold text-[10px]">📖 อ่านเบื้องหลังเจาะลึก ❯</button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `;
    } else {
      // Sub-tab 3: 🔥 ปฏิกิริยาตอบโต้ & ศึกชิงระบอบ (Retaliation & Regime Struggle)
      const superpowers = statesList.filter((s) => s.gdpB > 1200).sort((a, b) => b.gdpB - a.gdpB);
      tabBodyHtml = `
        <!-- 4 Regime Power Archetypes Overview -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs">
          ${['Democracy', 'Oligarchy', 'Military_Junta', 'One_Party'].map((rKey) => {
            const r = regimeRules[rKey] || {};
            const cnt = statesList.filter((s) => s.regimeCategory === rKey || (rKey === 'Democracy' && s.regimeCategory === 'Constitutional_Monarchy')).length;
            return `
              <div class="bg-slate-950 border border-slate-800 rounded-xl p-3 space-y-1.5">
                <div class="flex items-center justify-between">
                  <span class="font-bold text-amber-300">${r.labelTh || rKey}</span>
                  <span class="px-2 py-0.5 rounded bg-slate-900 text-sky-300 font-mono text-[10px]">${cnt} รัฐ</span>
                </div>
                <div class="text-[11px] text-slate-200"><b>ผู้ถืออำนาจตัวจริง:</b> ${r.realHoldersTh}</div>
                <div class="text-[11px] text-emerald-300"><b>จุดแข็ง:</b> ${r.advantageTh}</div>
                <div class="text-[11px] text-rose-300"><b>จุดเปราะบาง:</b> ${r.vulnerabilityTh}</div>
              </div>
            `;
          }).join('')}
        </div>

        <!-- Pure Observer Regime Dynamics Notice -->
        <div class="bg-slate-900/95 border border-rose-500/30 rounded-2xl p-3 text-xs text-slate-300">
          🤖 <b class="text-rose-300">พลวัตการตอบโต้และการเปลี่ยนระบอบ:</b> เกิดขึ้นโดยอัตโนมัติตามแรงกดดันทางการเมือง เศรษฐกิจ และความสมดุลอำนาจภายในแต่ละรัฐ (หากต้องการทดลองตั้งค่าโลก ใช้ศูนย์แก้ไขโลก Edit Hub)
        </div>

        <!-- Live Retaliation Feed (NPCs, Corporations, Foreign Powers) -->
        <div class="bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-3 text-xs">
          <h3 class="text-sm font-bold text-rose-300">🔥 บันทึกปฏิกิริยาตอบโต้สดของผู้เสียผลประโยชน์ 3 ระดับ (บุคคล NPC • บริษัทกลุ่มทุน • มหาอำนาจต่างชาติ)</h3>
          ${(legGlobal.retaliations || []).length === 0 ? `<div class="text-slate-400 py-4 text-center">ยังไม่มีเหตุการณ์ตอบโต้</div>` : `
            <div class="space-y-2">
              ${(legGlobal.retaliations || []).slice(0, 15).map((r) => {
                const st = world.states[r.stateId] || selSt;
                const badgeCls = r.actorLevel === 'NPC' ? 'bg-purple-500/20 text-purple-300 border-purple-500/40' : r.actorLevel === 'CORPORATION' ? 'bg-amber-500/20 text-amber-300 border-amber-500/40' : 'bg-rose-500/20 text-rose-300 border-rose-500/40';
                return `
                  <div class="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5">
                    <div class="flex flex-wrap items-center justify-between gap-2">
                      <div class="flex items-center gap-2">
                        <span class="font-mono text-sky-400 font-bold">[${r.date}]</span>
                        <span class="px-2 py-0.5 rounded border text-[10px] font-bold ${badgeCls}">ระดับ ${r.actorLevel}</span>
                        <span class="font-bold text-white">${entLink(`state:${st.id}`, `${st.flag || ''} ${st.name}`)}</span>
                      </div>
                      <button type="button" data-ret-deep-state="${st.id}" data-ret-deep-title="${r.sourceTitleTh}" class="px-2.5 py-1 rounded bg-sky-600/25 hover:bg-sky-600 text-sky-200 hover:text-white border border-sky-500/40 font-bold text-[10px]">📖 อ่านแฟ้มข่าวกรองเจาะลึก ❯</button>
                    </div>
                    <div class="font-bold text-amber-200">ชนวนเหตุ: ${r.sourceTitleTh} ➔ ${r.summaryTh}</div>
                    <div class="text-slate-200 leading-relaxed">${linkifySimulationText(r.narrative)}</div>
                    <div class="text-[11px] text-rose-300 font-semibold">💥 ผลกระทบจริง: ${r.effectDetailTh}</div>
                  </div>
                `;
              }).join('')}
            </div>
          `}
        </div>
      `;
    }

    box.innerHTML = `
      <div class="space-y-4">
        <div class="bg-slate-900/90 border border-violet-500/40 rounded-xl p-4 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 class="text-base font-bold text-white">⚖️🏛️ สภานิติบัญญัติ กฎหมาย นโยบายรัฐบาล & ศึกชิงระบอบทั่วโลก (Legislation, Executive Policy & Regime Hub)</h2>
              <p class="text-xs text-slate-400">ระบบผลประโยชน์ทับซ้อน (Zero-Sum Winners & Losers) • การล็อบบี้และแทรกแซงจากมหาอำนาจ • ปฏิกิริยาตอบโต้สด 3 ระดับ • ครบทั้ง 60 ประเทศทั่วโลก</p>
            </div>
            <div class="flex flex-wrap gap-1.5">
              <button type="button" data-leg-subtab="bills" class="px-3 py-1.5 rounded-xl text-xs font-bold border transition ${sub === 'bills' ? 'bg-violet-600 border-violet-300 text-white shadow' : 'bg-slate-950 border-slate-700 text-slate-300 hover:bg-slate-800'}">
                ⚖️ ร่างกฎหมาย & สภาทั่วโลก (60 รัฐ)
              </button>
              <button type="button" data-leg-subtab="policies" class="px-3 py-1.5 rounded-xl text-xs font-bold border transition ${sub === 'policies' ? 'bg-amber-600 border-amber-300 text-white shadow' : 'bg-slate-950 border-slate-700 text-slate-300 hover:bg-slate-800'}">
                🏛️ นโยบายรัฐบาล & นโยบายต่างประเทศ (${(legGlobal.executivePolicies || []).length})
              </button>
              <button type="button" data-leg-subtab="retaliation" class="px-3 py-1.5 rounded-xl text-xs font-bold border transition ${sub === 'retaliation' ? 'bg-rose-600 border-rose-300 text-white shadow' : 'bg-slate-950 border-slate-700 text-slate-300 hover:bg-slate-800'}">
                🔥 การตอบโต้ & ศึกชิงระบอบ (${(legGlobal.retaliations || []).length})
              </button>
            </div>
          </div>
        </div>
        ${tabBodyHtml}
      </div>
    `;

    bindDynamicDossierLinks(box);

    box.querySelectorAll('[data-leg-subtab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        uiState.legislationSubTab = btn.getAttribute('data-leg-subtab') || 'bills';
        renderLegislationWindow();
      });
    });

    document.getElementById('selLegActiveState')?.addEventListener('change', (e) => {
      uiState.legislationSelectedStateId = e.target.value;
      renderLegislationWindow();
    });
    document.getElementById('selLegLawCatalogue')?.addEventListener('change', (e) => {
      uiState.legislationSelectedLawId = e.target.value;
      renderLegislationWindow();
    });
    document.getElementById('inpLegislationGlobalSearch')?.addEventListener('input', (e) => {
      uiState.legislationSearch = e.target.value;
      renderLegislationWindow();
    });

    box.querySelectorAll('[data-select-leg-state]').forEach((row) => {
      row.addEventListener('click', (e) => {
        if (e.target.closest('button')) return;
        uiState.legislationSelectedStateId = row.getAttribute('data-select-leg-state');
        renderLegislationWindow();
      });
    });


    box.querySelectorAll('[data-leg-deep-state]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const stId = btn.getAttribute('data-leg-deep-state');
        const title = btn.getAttribute('data-leg-deep-title');
        openV230SyntheticDeepModal('LEGISLATION', stId, null, title, `การพิจารณากฎหมาย "${title}" ในสภานิติบัญญัติแห่ง ${world.states[stId]?.name || stId}`);
      });
    });

    document.getElementById('selPolState')?.addEventListener('change', (e) => {
      uiState.legislationSelectedStateId = e.target.value;
      renderLegislationWindow();
    });
    document.getElementById('selPolCatalogue')?.addEventListener('change', (e) => {
      uiState.legislationSelectedPolicyId = e.target.value;
      renderLegislationWindow();
    });
    document.getElementById('selPolSponsorState')?.addEventListener('change', (e) => {
      uiState.legislationSponsorStateId = e.target.value;
    });


    box.querySelectorAll('[data-pol-deep-state]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const stId = btn.getAttribute('data-pol-deep-state');
        const title = btn.getAttribute('data-pol-deep-title');
        openV230SyntheticDeepModal('EXECUTIVE_POLICY', stId, null, title, `การประกาศใช้นโยบาย "${title}" ของรัฐบาล ${world.states[stId]?.name || stId}`);
      });
    });

    
    box.querySelectorAll('[data-ret-deep-state]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const stId = btn.getAttribute('data-ret-deep-state');
        const title = btn.getAttribute('data-ret-deep-title');
        openV230SyntheticDeepModal('RETALIATION', stId, null, title, `ปฏิกิริยาตอบโต้ของผู้เสียผลประโยชน์ต่อ "${title}" ใน ${world.states[stId]?.name || stId}`);
      });
    });
  }


  // =========================================================================
  // V2.2.0 DEEP CHRONICLE & BATTLE REPORT DOSSIER READER (MODAL + ENTITY PAGE)
  // =========================================================================
  uiState.chronReportPerspective = 'ALL';
  uiState.activeChronReportId = null;

  function renderChronicleDeepReportDossierHtmlV220(rep, perspectiveMode = 'ALL') {
    if (!rep) return `<div class="p-4 text-xs text-slate-400">ไม่พบข้อมูลรายงาน</div>`;
    const isCombat = !!(rep.isCombatReport && rep.combatDetails);
    const cd = rep.combatDetails;

    let combatSectionHtml = '';
    if (isCombat && cd) {
      const atk = cd.attacker;
      const def = cd.defender;
      combatSectionHtml = `
        <div class="space-y-3 bg-slate-950/95 border-2 border-rose-500/40 rounded-2xl p-3.5 sm:p-4">
          <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2.5">
            <div>
              <div class="text-[11px] font-mono font-bold text-rose-400 uppercase">⚔️ TACTICAL BATTLE & AFTER-ACTION REPORT (รายละเอียดการรบและสมรภูมิเชิงลึก)</div>
              <h3 class="text-sm sm:text-base font-bold text-white mt-0.5">${cd.battleName} — ${cd.warName}</h3>
            </div>
            <div class="flex flex-wrap gap-1.5">
              ${cd.battleId && world.battles && world.battles[cd.battleId] ? `<button type="button" data-entity-link="battle:${cd.battleId}" class="px-2.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold">📍 เปิดหน้าสมรภูมิ (${cd.battleId})</button>` : ''}
              ${cd.warId ? `<button type="button" data-entity-link="war:${cd.warId}" class="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-300 border border-slate-700 text-xs font-bold">🔥 เปิดหน้าสงครามหลัก</button>` : ''}
            </div>
          </div>

          <!-- Battlefield Environment & Context Grid -->
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 bg-slate-900/90 p-3 rounded-xl border border-slate-800 text-xs">
            <div><span class="text-slate-400">📍 พื้นที่สมรภูมิ:</span> <b class="text-sky-300">${cd.locationCityId ? entLink(`city:${cd.locationCityId}`, cd.locationName) : cd.locationName}</b></div>
            <div><span class="text-slate-400">⏱️ ระยะเวลาการรบ:</span> <b class="text-amber-300">ปะทะต่อเนื่อง ${cd.durationHours} ชั่วโมง</b></div>
            <div><span class="text-slate-400">✈️ การครองอากาศ (Sorties):</span> <b class="text-white">ฝ่ายรุก ${atk.airSorties} vs ฝ่ายรับ ${def.airSorties} เที่ยวบิน</b></div>
            <div class="sm:col-span-2 lg:col-span-3"><span class="text-slate-400">🗺️ สภาพภูมิประเทศและสภาพแวดล้อม:</span> <span class="text-slate-200">${cd.terrainDesc}</span></div>
            <div><span class="text-slate-400">⚓ กำลังทางทะเลสนับสนุน:</span> <span class="text-slate-200">${linkifySimulationText(cd.navalSupportText)}</span></div>
            <div class="sm:col-span-2"><span class="text-slate-400">🚚 สายพานส่งกำลังบำรุง:</span> <span class="text-slate-200">${linkifySimulationText(cd.reinforcementText)}</span></div>
          </div>

          <!-- Order of Battle: Attacker vs Defender Side-by-Side Comparison -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            <!-- Attacker Card -->
            <div class="bg-slate-900/95 border border-sky-500/40 rounded-xl p-3 space-y-2 text-xs">
              <div class="flex items-center justify-between border-b border-slate-800 pb-1.5">
                <div class="font-bold text-sky-300 text-sm">⚔️ ฝ่ายโจมตี: ${entLink(`state:${atk.stateId}`, `${atk.flag} ${atk.stateName}`)}</div>
                <span class="px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 text-[10px] font-bold">OFFENSIVE FORCE</span>
              </div>
              <div class="space-y-1 text-[11px] sm:text-xs">
                <div>🎖️ ผู้บัญชาการรบ: ${atk.commanderId ? entLink(`person:${atk.commanderId}`, atk.commanderName) : `<b>${atk.commanderName}</b>`} <span class="text-slate-400 text-[10px]">(${atk.commanderStats})</span></div>
                <div>🪖 กองทัพ/กองพลหลัก: ${atk.armyId ? entLink(`army:${atk.armyId}`, atk.armyName) : atk.armyName} • ${atk.unitId ? entLink(`unit:${atk.unitId}`, atk.unitName) : atk.unitName}</div>
                <div>👥 กำลังพลที่เข้าร่วมรบ: <b class="text-white">${(Number(atk.troopsCommitted) || 0).toLocaleString()} นาย</b></div>
                <div>🛡️ ยุทโธปกรณ์หลัก: รถถัง ${entLink(`equipment:${atk.primaryTank}`, atk.primaryTank)} • เครื่องบินขับไล่ ${entLink(`aircraft:${atk.primaryFighter}`, atk.primaryFighter)} (${atk.airSorties} sorties)</div>
                ${atk.carrierName ? `<div>⚓ กองเรือบรรทุกเครื่องบิน: ${entLink(`carrier:${atk.carrierId}`, atk.carrierName)}</div>` : ''}
              </div>
              <div class="bg-slate-950 p-2.5 rounded-lg border border-rose-500/30 space-y-1 text-[11px]">
                <div class="font-bold text-rose-300">💥 ความสูญเสียและการใช้เสบียง (ฝ่ายโจมตี):</div>
                <div class="grid grid-cols-2 gap-1">
                  <div>เสียชีวิต (KIA): <b class="text-rose-400">${atk.casualties.kia.toLocaleString()} นาย</b></div>
                  <div>บาดเจ็บ (Wounded): <b class="text-amber-300">${atk.casualties.wounded.toLocaleString()} นาย</b></div>
                  <div>สูญหาย (MIA): <b>${atk.casualties.missing} นาย</b></div>
                  <div>ถูกจับ (POW): <b>${atk.casualties.captured} นาย</b></div>
                  <div>รถถังถูกทำลาย: <b class="text-rose-300">${atk.equipmentLosses.tanksDestroyed} คัน</b></div>
                  <div>ยานเกราะพัง: <b>${atk.equipmentLosses.vehiclesDestroyed} คัน</b></div>
                  <div>เครื่องบินตก: <b class="text-rose-300">${atk.equipmentLosses.aircraftLost} ลำ</b></div>
                  <div>เรือรบเสียหาย: <b>${atk.equipmentLosses.shipsDamaged} ลำ</b></div>
                  <div>กระสุนที่ใช้: <b class="text-sky-300">${atk.consumption.ammo} ตัน</b></div>
                  <div>เชื้อเพลิงที่ใช้: <b class="text-sky-300">${atk.consumption.fuel} ตัน</b></div>
                </div>
              </div>
            </div>

            <!-- Defender Card -->
            <div class="bg-slate-900/95 border border-amber-500/40 rounded-xl p-3 space-y-2 text-xs">
              <div class="flex items-center justify-between border-b border-slate-800 pb-1.5">
                <div class="font-bold text-amber-300 text-sm">🛡️ ฝ่ายป้องกัน: ${entLink(`state:${def.stateId}`, `${def.flag} ${def.stateName}`)}</div>
                <span class="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[10px] font-bold">DEFENSIVE FORCE</span>
              </div>
              <div class="space-y-1 text-[11px] sm:text-xs">
                <div>🎖️ ผู้บัญชาการป้องกัน: ${def.commanderId ? entLink(`person:${def.commanderId}`, def.commanderName) : `<b>${def.commanderName}</b>`} <span class="text-slate-400 text-[10px]">(${def.commanderStats})</span></div>
                <div>🪖 กองทัพ/กองพลหลัก: ${def.armyId ? entLink(`army:${def.armyId}`, def.armyName) : def.armyName} • ${def.unitId ? entLink(`unit:${def.unitId}`, def.unitName) : def.unitName}</div>
                <div>👥 กำลังพลที่เข้าร่วมรบ: <b class="text-white">${(Number(def.troopsCommitted) || 0).toLocaleString()} นาย</b></div>
                <div>🛡️ ยุทโธปกรณ์หลัก: รถถัง ${entLink(`equipment:${def.primaryTank}`, def.primaryTank)} • เครื่องบินขับไล่ ${entLink(`aircraft:${def.primaryFighter}`, def.primaryFighter)} (${def.airSorties} sorties)</div>
                ${def.carrierName ? `<div>⚓ กองเรือบรรทุกเครื่องบิน: ${entLink(`carrier:${def.carrierId}`, def.carrierName)}</div>` : ''}
              </div>
              <div class="bg-slate-950 p-2.5 rounded-lg border border-rose-500/30 space-y-1 text-[11px]">
                <div class="font-bold text-rose-300">💥 ความสูญเสียและการใช้เสบียง (ฝ่ายป้องกัน):</div>
                <div class="grid grid-cols-2 gap-1">
                  <div>เสียชีวิต (KIA): <b class="text-rose-400">${def.casualties.kia.toLocaleString()} นาย</b></div>
                  <div>บาดเจ็บ (Wounded): <b class="text-amber-300">${def.casualties.wounded.toLocaleString()} นาย</b></div>
                  <div>สูญหาย (MIA): <b>${def.casualties.missing} นาย</b></div>
                  <div>ถูกจับ (POW): <b>${def.casualties.captured} นาย</b></div>
                  <div>รถถังถูกทำลาย: <b class="text-rose-300">${def.equipmentLosses.tanksDestroyed} คัน</b></div>
                  <div>ยานเกราะพัง: <b>${def.equipmentLosses.vehiclesDestroyed} คัน</b></div>
                  <div>เครื่องบินตก: <b class="text-rose-300">${def.equipmentLosses.aircraftLost} ลำ</b></div>
                  <div>เรือรบเสียหาย: <b>${def.equipmentLosses.shipsDamaged} ลำ</b></div>
                  <div>กระสุนที่ใช้: <b class="text-sky-300">${def.consumption.ammo} ตัน</b></div>
                  <div>เชื้อเพลิงที่ใช้: <b class="text-sky-300">${def.consumption.fuel} ตัน</b></div>
                </div>
              </div>
            </div>
          </div>

          <!-- 4-Phase Tactical Battle Breakdown (Hour-by-Hour) -->
          <div class="bg-slate-900/95 border border-slate-800 rounded-xl p-3 space-y-2.5">
            <div class="font-bold text-amber-300 text-xs sm:text-sm">⏱️ ลำดับเหตุการณ์ในการรบทั้ง 4 ระยะ (Hour-by-Hour Combat Timeline)</div>
            <div class="space-y-2">
              ${(cd.phases || []).map((ph) => `
                <div class="p-2.5 rounded-lg bg-slate-950 border border-slate-800/90 space-y-1">
                  <div class="flex flex-wrap items-center justify-between gap-1">
                    <span class="font-bold text-sky-300 text-xs">${ph.title}</span>
                    <span class="px-2 py-0.5 rounded bg-slate-900 text-amber-300 font-mono text-[10px] border border-slate-700">${ph.timeWindow}</span>
                  </div>
                  <p class="text-xs text-slate-200 leading-relaxed">${linkifySimulationText(ph.detail)}</p>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Key Battlefield Moments & Outcome -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div class="bg-slate-900/90 border border-slate-800 rounded-xl p-3 space-y-1.5 text-xs">
              <div class="font-bold text-rose-300">🔥 จุดเปลี่ยนสำคัญและเหตุการณ์เด่นในสมรภูมิ</div>
              <ul class="space-y-1.5 text-slate-200 list-disc list-inside leading-relaxed">
                ${(cd.fieldMoments || []).map((fm) => `<li>${linkifySimulationText(fm)}</li>`).join('')}
              </ul>
            </div>
            <div class="bg-slate-900/90 border border-emerald-500/40 rounded-xl p-3 space-y-1.5 text-xs">
              <div class="font-bold text-emerald-300">🏁 สรุปผลการตัดสินสมรภูมิและแนวรบ</div>
              <div>ผลการตัดสินสมรภูมิ: <b class="text-white">${cd.result}</b></div>
              <div>การเคลื่อนกำลังหลังปะทะ: <b class="text-amber-300">${linkifySimulationText(cd.retreatOrAdvance)}</b></div>
              <div>ผลต่อพื้นที่ยุทธศาสตร์: <b class="text-sky-300">${linkifySimulationText(cd.territoryChange)}</b></div>
            </div>
          </div>
        </div>
      `;
    }

    const perspList = ['chronicle', 'press', 'intel'].map((k) => rep.perspectives[k]).filter(Boolean);
    const shownPersp = perspectiveMode === 'ALL' ? perspList : perspList.filter((p) => p.id === perspectiveMode);

    return `
      <div class="space-y-4 text-xs" data-deep-report-root="${rep.id}">
        <!-- Header Banner -->
        <div class="bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 border border-sky-500/40 rounded-2xl p-3.5 sm:p-4 space-y-2">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex flex-wrap items-center gap-1.5">
              <span class="text-sky-400 font-mono text-xs font-bold">[${rep.date}]</span>
              <span class="px-2 py-0.5 rounded ${watchCatCls(rep.category)} text-[10px] font-bold">${rep.category}</span>
              ${rep.subBadge ? `<span class="px-2 py-0.5 rounded bg-slate-800 text-slate-200 text-[10px] font-semibold">${rep.subBadge}</span>` : ''}
            </div>
            <span class="px-2.5 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/40 text-amber-300 font-mono text-[10px] font-bold">${rep.classification}</span>
          </div>
          <h2 class="text-base sm:text-lg font-bold text-amber-200 leading-snug">${rep.headline}</h2>
          <div class="text-[11px] text-slate-400">${rep.subheadline}</div>
          <div class="p-3 rounded-xl bg-slate-950/90 border border-slate-800 text-slate-100 text-xs leading-relaxed">
            ${linkifySimulationText(rep.leadText)}
          </div>
          ${(rep.quickBadges && rep.quickBadges.length > 0) ? `
            <div class="flex flex-wrap gap-1.5 pt-1">
              ${rep.quickBadges.map((b) => `<span class="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 text-[11px] text-sky-300 font-semibold">${b}</span>`).join('')}
            </div>
          ` : ''}
        </div>

        <!-- Combat Tactical Breakdown (if Combat / Battle Report) -->
        ${combatSectionHtml}

        <!-- 3-Perspective Narrative Switcher & Full Text -->
        <div class="bg-slate-950/95 border border-slate-800 rounded-2xl p-3.5 sm:p-4 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2.5">
            <div class="font-bold text-sky-300 text-sm">📚 บทวิเคราะห์และบันทึกเจาะลึก 3 มุมมอง (เลือกอ่านทีละมุมมอง หรืออ่านรวดเดียวครบทั้ง 3 มุมมอง)</div>
            <div class="flex flex-wrap gap-1.5">
              <button type="button" data-switch-rep-persp="ALL" class="px-2.5 py-1 rounded-lg text-[11px] font-bold border transition ${perspectiveMode === 'ALL' ? 'bg-sky-600 border-sky-400 text-white' : 'bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-800'}">📚 แสดงครบทั้ง 3 มุมมอง</button>
              <button type="button" data-switch-rep-persp="chronicle" class="px-2.5 py-1 rounded-lg text-[11px] font-bold border transition ${perspectiveMode === 'chronicle' ? 'bg-amber-600 border-amber-400 text-white' : 'bg-slate-900 border-slate-700 text-amber-300 hover:bg-slate-800'}">📜 สำนวนพงศาวดารหลวง</button>
              <button type="button" data-switch-rep-persp="press" class="px-2.5 py-1 rounded-lg text-[11px] font-bold border transition ${perspectiveMode === 'press' ? 'bg-emerald-600 border-emerald-400 text-white' : 'bg-slate-900 border-slate-700 text-emerald-300 hover:bg-slate-800'}">📰 สกู๊ปข่าวสืบสวนภาคสนาม</button>
              <button type="button" data-switch-rep-persp="intel" class="px-2.5 py-1 rounded-lg text-[11px] font-bold border transition ${perspectiveMode === 'intel' ? 'bg-purple-600 border-purple-400 text-white' : 'bg-slate-900 border-slate-700 text-purple-300 hover:bg-slate-800'}">🕵️ แฟ้มลับข่าวกรอง & เบื้องหลัง</button>
            </div>
          </div>

          <div class="space-y-3">
            ${shownPersp.map((p) => `
              <div class="p-3 sm:p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2">
                <div class="font-bold text-amber-300 text-xs sm:text-sm border-b border-slate-800 pb-1.5">${p.title}</div>
                <div class="space-y-2 text-slate-100 text-xs leading-relaxed">
                  ${(p.paragraphs || []).map((para) => `<p>${linkifySimulationText(para)}</p>`).join('')}
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- NPC Quotes & Quantitative Impact Table -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
          <!-- Quotes -->
          <div class="bg-slate-950/95 border border-slate-800 rounded-2xl p-3.5 space-y-2.5">
            <div class="font-bold text-amber-300 text-sm border-b border-slate-800 pb-1.5">🎙️ คำแถลงการณ์และเสียงสะท้อนจากบุคคลในเหตุการณ์</div>
            <div class="space-y-2.5">
              ${(rep.quotes || []).map((q) => `
                <div class="p-3 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1.5">
                  <div class="flex flex-wrap items-center justify-between gap-1">
                    <div class="font-bold text-white">
                      ${q.flag || ''} ${q.personId ? entLink(`person:${q.personId}`, q.speakerName) : q.speakerName}
                      <span class="text-slate-400 font-normal text-[11px]"> — ${q.speakerRole}</span>
                    </div>
                    <span class="px-2 py-0.5 rounded bg-slate-950 text-sky-300 font-mono text-[10px] border border-slate-800">${q.stance}</span>
                  </div>
                  <blockquote class="text-slate-200 italic leading-relaxed border-l-2 border-amber-500/60 pl-2.5">
                    ${linkifySimulationText(q.quoteText)}
                  </blockquote>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Impact Table & Next Domino Forecast -->
          <div class="bg-slate-950/95 border border-slate-800 rounded-2xl p-3.5 space-y-3">
            <div class="font-bold text-emerald-300 text-sm border-b border-slate-800 pb-1.5">📊 ดัชนีผลกระทบและข้อมูลจำเพาะเชิงระบบ (Systemic Impact Snapshot)</div>
            <div class="space-y-1.5">
              ${(rep.impactTable || []).map((row) => `
                <div class="p-2 rounded-lg bg-slate-900/90 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <div>
                    <div class="font-bold text-slate-200">${row.label}</div>
                    <div class="text-[11px] text-slate-400">${row.detail}</div>
                  </div>
                  <div class="font-bold text-sky-300 sm:text-right">${row.value}</div>
                </div>
              `).join('')}
            </div>

            <div class="pt-2 border-t border-slate-800 space-y-1.5">
              <div class="font-bold text-rose-300 text-xs">🔮 คาดการณ์ผลกระทบลูกโซ่และฉากทัศน์ถัดไป (Next Domino Forecast)</div>
              <ul class="space-y-1 text-slate-200 list-disc list-inside leading-relaxed text-[11px] sm:text-xs">
                ${(rep.nextDominoes || []).map((nd) => `<li>${linkifySimulationText(nd)}</li>`).join('')}
              </ul>
            </div>
          </div>
        </div>

        <!-- Related Entities Bar -->
        <div class="bg-slate-950/95 border border-sky-500/30 rounded-2xl p-3.5 space-y-2">
          <div class="font-bold text-sky-300 text-xs">🔗 แฟ้มข้อมูลที่เกี่ยวข้องในรายงานนี้ (คลิกเพื่อเปิดดูแฟ้มข้อมูลเชิงลึกต่อได้ทันที)</div>
          <div class="flex flex-wrap gap-1.5">
            ${(rep.relatedEntities || []).map((rel) => `
              <button type="button" data-entity-link="${rel.uri}" class="px-2.5 py-1.5 rounded-xl bg-slate-900 hover:bg-sky-600/30 border border-slate-700 hover:border-sky-400 text-xs text-white font-semibold transition flex items-center gap-1.5">
                <span>${rel.label}</span>
                <span class="px-1.5 py-0.5 rounded bg-slate-950 text-sky-300 text-[10px]">${rel.badge}</span>
              </button>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  function closeChronicleDeepReportModalV220() {
    const modal = document.getElementById('chronicleDeepReportModal');
    if (modal) modal.classList.add('hidden');
  }

  function openChronicleDeepReportModalV220(evOrId, preferredMode = 'ALL') {
    if (!Engine.getChronicleDeepReportV220) return;
    let rep = null;
    try {
      rep = Engine.getChronicleDeepReportV220(world, evOrId);
    } catch (err) {
      console.error('[World2026UI] getChronicleDeepReportV220 failed:', err);
      showToast('⚠️ ไม่สามารถเปิดแฟ้มรายงานเชิงลึกได้ในขณะนี้');
      return;
    }
    if (!rep) return;

    const isEphemeral = Boolean(evOrId && typeof evOrId === 'object' && evOrId._ephemeral);
    const modalSource = (evOrId && typeof evOrId === 'object') ? evOrId : rep.id;
    uiState.activeChronReportId = rep.id;
    if (preferredMode && preferredMode !== 'combat' && preferredMode !== 'all') {
      uiState.chronReportPerspective = preferredMode;
    } else {
      uiState.chronReportPerspective = 'ALL';
    }

    let modal = document.getElementById('chronicleDeepReportModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'chronicleDeepReportModal';
      modal.className = 'fixed inset-0 z-[95] bg-slate-950/85 backdrop-blur-sm flex items-start justify-center p-2 sm:p-4 overflow-y-auto';
      document.body.appendChild(modal);
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeChronicleDeepReportModalV220();
      });
    }
    modal.classList.remove('hidden');

    const renderModalInner = () => {
      const currentRep = isEphemeral ? rep : (Engine.getChronicleDeepReportV220(world, modalSource) || rep);
      modal.innerHTML = `
        <div class="w-full max-w-5xl bg-slate-900 border-2 border-sky-500/60 rounded-2xl shadow-2xl overflow-hidden my-2 sm:my-6">
          <!-- Sticky Modal Top Bar -->
          <div class="sticky top-0 z-20 bg-slate-950/95 backdrop-blur border-b border-slate-800 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-2 min-w-0">
              <span class="px-2 py-0.5 rounded bg-sky-500/20 border border-sky-500/40 text-sky-300 text-xs font-bold">📖 แฟ้มรายงานเจาะลึกฉบับเต็ม</span>
              <span class="text-xs text-slate-300 truncate hidden sm:inline">${currentRep ? currentRep.headline : ''}</span>
            </div>
            <div class="flex items-center gap-1.5">
              ${isEphemeral ? '' : `<button type="button" id="btnOpenChronReportAsEntityPage" class="px-2.5 py-1 rounded-lg bg-indigo-600/30 hover:bg-indigo-600 text-indigo-200 hover:text-white border border-indigo-500/40 text-xs font-bold transition">
                📄 เปิดเป็นหน้าแฟ้มหลัก (Entity Page)
              </button>`}
              <button type="button" id="btnCloseChronReportModal" class="px-3 py-1 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold transition">
                ✕ ปิดหน้าต่างอ่าน
              </button>
            </div>
          </div>

          <!-- Modal Body -->
          <div id="chronicleDeepReportModalBody" class="p-3 sm:p-5 max-h-[84dvh] overflow-y-auto">
            ${renderChronicleDeepReportDossierHtmlV220(currentRep, uiState.chronReportPerspective)}
          </div>
        </div>
      `;

      document.getElementById('btnCloseChronReportModal')?.addEventListener('click', closeChronicleDeepReportModalV220);
      document.getElementById('btnOpenChronReportAsEntityPage')?.addEventListener('click', () => {
        closeChronicleDeepReportModalV220();
        navigateToEntity(`chronreport:${currentRep.id}`);
      });

      const bodyEl = document.getElementById('chronicleDeepReportModalBody');
      if (bodyEl) {
        bodyEl.querySelectorAll('[data-switch-rep-persp]').forEach((b) => {
          b.addEventListener('click', () => {
            uiState.chronReportPerspective = b.getAttribute('data-switch-rep-persp') || 'ALL';
            renderModalInner();
          });
        });
        bodyEl.querySelectorAll('[data-entity-link]').forEach((el) => {
          el.addEventListener('click', (e) => {
            e.stopPropagation();
            const uri = el.getAttribute('data-entity-link');
            closeChronicleDeepReportModalV220();
            navigateToEntity(uri);
          });
        });
      }
    };

    renderModalInner();
  }


  // =========================================================================
  // PATCH v2.4.0 UI: 🌪️ ภัยพิบัติ & การเมืองใต้เงา (view_shadow / renderShadowWindow)
  // =========================================================================
  if (!uiState.shadowSubTab) {
    uiState.shadowSubTab = 'disaster'; // 'disaster' | 'scandal' | 'defection'
    uiState.shadowDisStateId = 'JP';
    uiState.shadowDisTypeId = 'EARTHQUAKE';
    uiState.shadowDisSeverity = 3;
    uiState.shadowScandalStateId = 'TH';
    uiState.shadowScandalTypeId = 'BRIBERY_PROCUREMENT';
    uiState.shadowDefectOriginId = 'RU';
    uiState.shadowDefectNpcId = '';
    uiState.shadowDefectHostId = 'US';
    uiState.shadowDefectMotive = 'IDEOLOGICAL_DISILLUSION';
    uiState.shadowPlotSponsorId = 'IL';
    uiState.shadowPlotTargetStateId = 'IR';
    uiState.shadowPlotTargetNpcId = '';
    uiState.shadowPlotKind = 'FOREIGN_OP';
  }

  function renderShadowWindow() {
    const box = document.getElementById('shadowWindowBody');
    if (!box || !world) return;
    if (typeof Engine.ensureWorldSystemsV240 === 'function') {
    // PR-304: pre-hydrated by Engine.hydrateAllWorldSubsystems (zero UI read-path mutation)
    }

    const sub = uiState.shadowSubTab || 'disaster';
    const statesList = Object.values(world.states || {}).filter((s) => !s.isExiled);
    const disSummary = typeof Engine.getDisasterSummaryV240 === 'function'
      ? Engine.getDisasterSummaryV240(world)
      : { activeCount: 0, archiveCount: 0, totalDeadYTD: 0, totalAidB: 0, active: [], archive: [] };
    const scState = world.scandalV240 || { active: [], archive: [] };
    const defState = world.defectionV240 || { defectors: [], archive: [] };
    const plotState = world.assassinationV240 || { plots: [], archive: [] };

    let subBodyHtml = '';

    if (sub === 'disaster') {
      const disTypes = Engine.DISASTER_TYPES_V240 || [];
      const phasesOrder = ['IMPACT', 'RESCUE', 'RELIEF', 'RECONSTRUCTION', 'COMPLETE'];

      const activeCardsHtml = disSummary.active.length === 0
        ? `<div class="bg-slate-900/70 border border-slate-800 rounded-xl p-6 text-center text-xs text-slate-400">ขณะนี้ยังไม่มีภัยพิบัติที่กำลังดำเนินอยู่ในระบบโลก (สามารถกดปุ่ม "🌪️ สร้างภัยพิบัติ" ด้านบนเพื่อจำลองสถานการณ์ได้ทันที)</div>`
        : disSummary.active.map((d) => {
            const st = world.states[d.stateId];
            const cNames = (d.cityIds || []).map((cid) => world.cities[cid] ? world.cities[cid].name.split(' (')[0] : cid).join(', ');
            const sevColors = [
              'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
              'bg-sky-500/20 text-sky-300 border-sky-500/40',
              'bg-amber-500/20 text-amber-300 border-amber-500/40',
              'bg-orange-500/20 text-orange-300 border-orange-500/40',
              'bg-rose-500/20 text-rose-300 border-rose-500/40'
            ];
            const sevCls = sevColors[Math.min(4, Math.max(0, (d.severity || 1) - 1))];
            const rScore = Math.round(d.responseScore || 60);
            const rCls = rScore >= 75 ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' : rScore >= 55 ? 'bg-sky-500/20 text-sky-300 border-sky-500/40' : rScore >= 40 ? 'bg-amber-500/20 text-amber-300 border-amber-500/40' : 'bg-rose-500/20 text-rose-300 border-rose-500/40';
            const recPct = d.recoveryPct ?? (d.phase === 'COMPLETE' ? 96 : d.phase === 'RECONSTRUCTION' ? 68 : d.phase === 'RELIEF' ? 32 : 12);

            const stepperHtml = phasesOrder.map((ph) => {
              const reached = (d.phasesVisited || []).includes(ph) || d.phase === ph;
              const isCur = d.phase === ph;
              return `<span class="px-2 py-0.5 rounded text-[10px] font-bold border ${isCur ? 'bg-amber-500 text-slate-950 border-amber-300' : reached ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' : 'bg-slate-900 text-slate-500 border-slate-800'}">${ph}</span>`;
            }).join('<span class="text-slate-600 text-[10px]">→</span>');

            const donorChipsHtml = (d.aidOffers || []).length === 0
              ? `<span class="text-[11px] text-slate-500">รอข้อเสนอความช่วยเหลือ (Day 3–20)</span>`
              : (d.aidOffers || []).map((ao) => {
                  const dst = world.states[ao.fromId];
                  return `<span class="px-2 py-0.5 rounded-lg text-[10px] font-semibold border ${ao.accepted ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30' : 'bg-rose-500/15 text-rose-300 border-rose-500/30'}">${dst ? `${dst.flag || ''} ${dst.shortName}` : ao.fromId} $${ao.amountB}B ${ao.accepted ? (ao.isLoan ? '(เงินกู้)' : '(ให้เปล่า)') : '(ปฏิเสธ)'}</span>`;
                }).join(' ');

            let epidemicHtml = '';
            if (d.epidemic) {
              const ep = d.epidemic;
              const infEntries = Object.entries(ep.infectedM || {}).map(([sid, val]) => {
                const sObj = world.states[sid];
                return `<span class="px-2 py-0.5 rounded bg-fuchsia-500/20 border border-fuchsia-500/40 text-fuchsia-200 text-[10px]">${sObj ? `${sObj.flag || ''} ${sObj.shortName}` : sid}: ${(val * 1000).toFixed(1)}k คน</span>`;
              }).join(' ');
              const closedChips = (ep.borderClosedBy || []).length === 0
                ? `<span class="text-[10px] text-slate-500">ยังไม่มีการปิดพรมแดน</span>`
                : (ep.borderClosedBy || []).map((sid) => {
                    const sObj = world.states[sid];
                    return `<span class="px-1.5 py-0.5 rounded bg-rose-500/20 border border-rose-500/40 text-rose-300 text-[10px]">🛂 ${sObj ? sObj.shortName : sid}</span>`;
                  }).join(' ');
              epidemicHtml = `
                <div class="mt-2 bg-fuchsia-950/30 border border-fuchsia-500/40 rounded-xl p-2.5 space-y-1.5">
                  <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span class="font-bold text-fuchsia-300">🦠 สถานการณ์โรคระบาด: ระยะ <span class="underline">${ep.phase}</span> (อัตราแพร่ ${ep.contagion} • ความรุนแรง ${ep.lethalityPct}%)</span>
                    <span class="text-[11px] text-emerald-300 font-bold">💉 ความคืบหน้าวัคซีน: ${Math.round(ep.vaccineProgress || 0)}% ${ep.vaccineBy ? `(โดย ${ep.vaccineBy})` : ''}</span>
                  </div>
                  <div class="w-full h-2 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                    <div class="h-full bg-emerald-500" style="width:${Math.min(100, Math.round(ep.vaccineProgress || 0))}%"></div>
                  </div>
                  <div class="flex flex-wrap gap-1 items-center"><span class="text-[10px] text-slate-400">ผู้ติดเชื้อรายรัฐ:</span> ${infEntries}</div>
                  <div class="flex flex-wrap gap-1 items-center"><span class="text-[10px] text-slate-400">รัฐที่สั่งปิดพรมแดน:</span> ${closedChips}</div>
                </div>
              `;
            }

            return `
              <div class="bg-slate-950/90 border border-amber-500/40 rounded-2xl p-3.5 space-y-2.5 shadow-lg">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <div class="flex items-center gap-2">
                    <span class="text-xl">${d.icon || '🌪️'}</span>
                    <div>
                      <div class="font-bold text-white text-sm">${d.labelTh} — <button type="button" data-entity-link="state:${d.stateId}" class="text-sky-300 hover:underline">${st ? `${st.flag || ''} ${st.name}` : d.stateId}</button></div>
                      <div class="text-[11px] text-slate-400">พื้นที่ได้รับผลกระทบ: <span class="text-slate-200 font-semibold">${cNames}</span> • วันที่เริ่ม: Day +${d.phaseDay || 0}</div>
                    </div>
                  </div>
                  <div class="flex flex-wrap items-center gap-1.5">
                    <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${sevCls}">${d.severityLabelTh || `ระดับ ${d.severity}`}</span>
                    <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${rCls}">คะแนนรับมือ ${rScore}/100 (${d.responseLabel})</span>
                  </div>
                </div>

                <div class="flex flex-wrap items-center gap-1 bg-slate-900/80 px-2.5 py-1.5 rounded-xl border border-slate-800">
                  <span class="text-[10px] text-slate-400 mr-1">ระยะภัยพิบัติ:</span>
                  ${stepperHtml}
                </div>

                <div class="grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs">
                  <div class="bg-slate-900 p-2 rounded-xl border border-slate-800">
                    <div class="text-[10px] text-slate-400">ผู้เสียชีวิต</div>
                    <div class="font-bold text-rose-400 text-sm">${(d.casualties?.dead || 0).toLocaleString()} ราย</div>
                  </div>
                  <div class="bg-slate-900 p-2 rounded-xl border border-slate-800">
                    <div class="text-[10px] text-slate-400">ผู้บาดเจ็บ</div>
                    <div class="font-bold text-amber-300 text-sm">${(d.casualties?.injured || 0).toLocaleString()} ราย</div>
                  </div>
                  <div class="bg-slate-900 p-2 rounded-xl border border-slate-800">
                    <div class="text-[10px] text-slate-400">ไร้ที่อยู่อาศัย</div>
                    <div class="font-bold text-orange-300 text-sm">${Math.round((d.casualties?.homelessM || 0) * 1000).toLocaleString()} พันคน</div>
                  </div>
                  <div class="bg-slate-900 p-2 rounded-xl border border-slate-800">
                    <div class="text-[10px] text-slate-400">ความเสียหายเศรษฐกิจ</div>
                    <div class="font-bold text-rose-300 text-sm">$${(d.damageB || 0).toFixed(2)}B</div>
                  </div>
                  <div class="bg-slate-900 p-2 rounded-xl border border-slate-800">
                    <div class="text-[10px] text-slate-400">เงินช่วยเหลือนานาชาติ</div>
                    <div class="font-bold text-emerald-300 text-sm">$${(d.aidReceivedB || 0).toFixed(2)}B</div>
                  </div>
                </div>

                <div class="space-y-1">
                  <div class="flex justify-between text-[11px]">
                    <span class="text-slate-400">ความคืบหน้าการฟื้นฟูโครงสร้างพื้นฐานและเศรษฐกิจ (เป้าหมาย 95%):</span>
                    <span class="font-bold text-sky-300">${recPct}%</span>
                  </div>
                  <div class="w-full h-2 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                    <div class="h-full bg-sky-500" style="width:${Math.min(100, recPct)}%"></div>
                  </div>
                </div>

                <div class="flex flex-wrap items-center gap-1.5 text-xs">
                  <span class="text-[11px] text-slate-400 font-semibold">🤝 ประเทศผู้ให้ความช่วยเหลือ:</span>
                  ${donorChipsHtml}
                </div>

                ${epidemicHtml}

                <div class="bg-slate-900/70 rounded-xl p-2 border border-slate-800/80 space-y-1 text-[11px] text-slate-300">
                  ${(d.log || []).slice(0, 3).map((l) => `<div class="truncate">• ${l.text}</div>`).join('')}
                </div>
              </div>
            `;
          }).join('');

      const archiveRowsHtml = disSummary.archive.length === 0
        ? `<div class="text-xs text-slate-500 p-3">ยังไม่มีประวัติภัยพิบัติในแฟ้มจดหมายเหตุ</div>`
        : disSummary.archive.slice(0, 15).map((d) => {
            const st = world.states[d.stateId];
            return `
              <div class="flex flex-wrap items-center justify-between gap-2 px-3 py-2 bg-slate-900/80 rounded-xl border border-slate-800 text-xs">
                <div>
                  <span class="font-bold text-white">${d.icon || '🌪️'} ${d.labelTh}</span>
                  <span class="text-sky-300 ml-1">${st ? `${st.flag || ''} ${st.name}` : d.stateId}</span>
                  <span class="text-slate-400 ml-2">(${d.severityLabelTh || `ระดับ ${d.severity}`})</span>
                </div>
                <div class="text-[11px] text-slate-300">
                  เสียชีวิต <b>${(d.casualties?.dead || 0).toLocaleString()}</b> • เสียหาย <b>$${(d.damageB || 0).toFixed(2)}B</b> • ช่วยเหลือ <b>$${(d.aidReceivedB || 0).toFixed(2)}B</b> • ฟื้นฟูครบ 100%
                </div>
              </div>
            `;
          }).join('');

      subBodyHtml = `
        <!-- World Summary Row -->
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div class="bg-slate-900/90 border border-amber-500/30 rounded-2xl p-3.5">
            <div class="text-xs text-slate-400">🌪️ ภัยพิบัติที่กำลังดำเนินอยู่ (Active Disasters)</div>
            <div class="text-2xl font-extrabold text-amber-300 mt-1">${disSummary.activeCount} / 6 แห่ง</div>
          </div>
          <div class="bg-slate-900/90 border border-rose-500/30 rounded-2xl p-3.5">
            <div class="text-xs text-slate-400">🕯️ ผู้เสียชีวิตสะสมในรอบปี (Total Dead YTD)</div>
            <div class="text-2xl font-extrabold text-rose-400 mt-1">${disSummary.totalDeadYTD.toLocaleString()} ราย</div>
          </div>
          <div class="bg-slate-900/90 border border-emerald-500/30 rounded-2xl p-3.5">
            <div class="text-xs text-slate-400">🚑 เงินช่วยเหลือนานาชาติสะสม (Total Aid)</div>
            <div class="text-2xl font-extrabold text-emerald-300 mt-1">$${disSummary.totalAidB.toFixed(2)}B</div>
          </div>
        </div>

        <!-- Observer Panel -->
        
        <!-- Active Disasters List -->
        <div class="space-y-3">
          <div class="font-bold text-white text-sm">🔥 ภัยพิบัติที่กำลังอยู่ในวงจรชีวิต (${disSummary.active.length})</div>
          ${activeCardsHtml}
        </div>

        <!-- Archive List -->
        <div class="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 space-y-2">
          <div class="font-bold text-slate-300 text-xs sm:text-sm">📜 แฟ้มจดหมายเหตุภัยพิบัติที่ฟื้นฟูเสร็จสิ้นแล้ว (${disSummary.archive.length})</div>
          <div class="space-y-1.5 max-h-60 overflow-y-auto">
            ${archiveRowsHtml}
          </div>
        </div>
      `;
    } else if (sub === 'scandal') {
      const scTypes = Engine.SCANDAL_TYPES_V240 || [];
      const stagesOrder = ['LEAK', 'MEDIA_STORM', 'INVESTIGATION', 'HEARING', 'VERDICT', 'AFTERMATH'];

      // League of states with the most scandals this decade
      const countsByState = {};
      scState.active.concat(scState.archive).forEach((s) => {
        if (s && s.stateId) countsByState[s.stateId] = (countsByState[s.stateId] || 0) + 1;
      });
      const leagueList = Object.entries(countsByState)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 8);

      const leagueHtml = leagueList.length === 0
        ? `<span class="text-xs text-slate-500">ยังไม่มีสถิติเรื่องอื้อฉาวในทศวรรษนี้</span>`
        : leagueList.map(([sid, cnt], idx) => {
            const st = world.states[sid];
            return `<button type="button" data-entity-link="state:${sid}" class="px-2.5 py-1 rounded-xl bg-slate-900 border border-slate-700 hover:border-rose-400 text-xs text-white flex items-center gap-1.5"><span class="text-rose-400 font-bold">#${idx + 1}</span> <span>${st ? `${st.flag || ''} ${st.shortName}` : sid}</span> <span class="px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300 text-[10px] font-bold">${cnt} คดี</span></button>`;
          }).join(' ');

      const activeScandalCards = scState.active.length === 0
        ? `<div class="bg-slate-900/70 border border-slate-800 rounded-xl p-6 text-center text-xs text-slate-400">ขณะนี้ยังไม่มีเรื่องอื้อฉาวที่กำลังถูกไต่สวน (สามารถกดปุ่ม "📰 จุดชนวนเรื่องอื้อฉาว" ด้านบนเพื่อเปิดโปงคดีได้ทันที)</div>`
        : scState.active.map((sc) => {
            const st = world.states[sc.stateId];
            const subj = sc.subjectId && world.npcs[sc.subjectId];
            const whis = sc.whistleblowerId && world.npcs[sc.whistleblowerId];
            const inv = sc.investigatorId && world.npcs[sc.investigatorId];
            const stepper = stagesOrder.map((stg) => {
              const isCur = sc.stage === stg;
              const visited = (sc.stagesVisited || []).includes(stg);
              return `<span class="px-2 py-0.5 rounded text-[10px] font-bold border ${isCur ? 'bg-rose-500 text-white border-rose-300' : visited ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' : 'bg-slate-900 text-slate-500 border-slate-800'}">${stg}</span>`;
            }).join('<span class="text-slate-600 text-[10px]">→</span>');

            return `
              <div class="bg-slate-950/90 border border-rose-500/40 rounded-2xl p-3.5 space-y-2.5 shadow-lg">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div class="font-bold text-white text-sm">📰 ${sc.labelTh} — <button type="button" data-entity-link="state:${sc.stateId}" class="text-sky-300 hover:underline">${st ? `${st.flag || ''} ${st.name}` : sc.stateId}</button></div>
                    <div class="text-xs text-slate-300 mt-0.5">
                      ผู้ถูกกล่าวหา: <button type="button" data-entity-link="person:${sc.subjectId}" class="font-bold text-rose-300 hover:underline">${subj ? subj.name : sc.subjectId}</button> (${subj ? (subj.positionTitle || sc.subjectRole) : sc.subjectRole})
                      • ผู้เปิดโปง: <button type="button" data-entity-link="person:${sc.whistleblowerId}" class="font-semibold text-amber-300 hover:underline">${whis ? whis.name : 'แหล่งข่าวลับ'}</button>
                      • ผู้ไต่สวน: <button type="button" data-entity-link="person:${sc.investigatorId}" class="font-semibold text-sky-300 hover:underline">${inv ? inv.name : 'อัยการพิเศษ'}</button>
                    </div>
                  </div>
                  <span class="px-2.5 py-0.5 rounded-full bg-rose-500/20 border border-rose-500/40 text-rose-300 text-xs font-bold">ความรุนแรงระดับ ${sc.severity}/5 • ปกปิด ${sc.coverUpAttempts || 0} ครั้ง</span>
                </div>

                <div class="flex flex-wrap items-center gap-1 bg-slate-900/80 px-2.5 py-1.5 rounded-xl border border-slate-800">
                  <span class="text-[10px] text-slate-400 mr-1">ขั้นตอนคดี:</span>
                  ${stepper}
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div class="space-y-1">
                    <div class="flex justify-between text-[11px]">
                      <span class="text-slate-400">🔍 น้ำหนักพยานหลักฐาน (Evidence):</span>
                      <span class="font-bold text-sky-300">${Math.round(sc.evidence || 0)} / 100</span>
                    </div>
                    <div class="w-full h-2 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                      <div class="h-full bg-sky-500" style="width:${Math.min(100, Math.round(sc.evidence || 0))}%"></div>
                    </div>
                  </div>
                  <div class="space-y-1">
                    <div class="flex justify-between text-[11px]">
                      <span class="text-slate-400">🔥 ความโกรธแค้นของสังคม (Public Outrage):</span>
                      <span class="font-bold text-rose-400">${Math.round(sc.publicOutrage || 0)} / 100</span>
                    </div>
                    <div class="w-full h-2 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                      <div class="h-full bg-rose-500" style="width:${Math.min(100, Math.round(sc.publicOutrage || 0))}%"></div>
                    </div>
                  </div>
                </div>

                <div class="bg-slate-900/70 rounded-xl p-2 border border-slate-800/80 space-y-1 text-[11px] text-slate-300">
                  ${(sc.log || []).slice(0, 3).map((l) => `<div class="truncate">• ${l.text}</div>`).join('')}
                </div>
              </div>
            `;
          }).join('');

      const archiveScandalRows = scState.archive.length === 0
        ? `<div class="text-xs text-slate-500 p-3">ยังไม่มีคดีที่ตัดสินเสร็จสิ้นในแฟ้มจดหมายเหตุ</div>`
        : scState.archive.slice(0, 20).map((sc) => {
            const st = world.states[sc.stateId];
            const subj = sc.subjectId && world.npcs[sc.subjectId];
            const vBadge = sc.verdict === 'CONVICTED'
              ? '<span class="px-2 py-0.5 rounded bg-rose-500/20 border border-rose-500/40 text-rose-300 text-[10px] font-bold">⚖️ จำคุก</span>'
              : sc.verdict === 'RESIGNED_OR_DISMISSED'
                ? '<span class="px-2 py-0.5 rounded bg-amber-500/20 border border-amber-500/40 text-amber-300 text-[10px] font-bold">🚪 ลาออก</span>'
                : '<span class="px-2 py-0.5 rounded bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-[10px] font-bold">✅ พ้นผิด</span>';
            return `
              <div class="flex flex-wrap items-center justify-between gap-2 px-3 py-2 bg-slate-900/80 rounded-xl border border-slate-800 text-xs">
                <div class="flex flex-wrap items-center gap-2">
                  ${vBadge}
                  <span class="font-bold text-white">${sc.labelTh}</span>
                  <span class="text-sky-300">${st ? `${st.flag || ''} ${st.shortName}` : sc.stateId}</span>
                  <button type="button" data-entity-link="person:${sc.subjectId}" class="text-rose-300 hover:underline">${subj ? subj.name : sc.subjectId}</button>
                </div>
                <div class="text-[11px] text-slate-400">หลักฐาน ${Math.round(sc.evidence || 0)}/100 • ความโกรธสังคม ${Math.round(sc.publicOutrage || 0)}/100</div>
              </div>
            `;
          }).join('');

      subBodyHtml = `
        <!-- League of States with Most Scandals -->
        <div class="bg-slate-900/90 border border-rose-500/30 rounded-2xl p-3.5 space-y-2">
          <div class="text-xs font-bold text-rose-300">🏆 อันดับประเทศที่เกิดเรื่องอื้อฉาวสูงสุดในทศวรรษนี้ (Scandal League)</div>
          <div class="flex flex-wrap gap-1.5">${leagueHtml}</div>
        </div>

        <!-- Observer Panel -->
        
        <!-- Active Scandals -->
        <div class="space-y-3">
          <div class="font-bold text-white text-sm">⚖️ คดีอื้อฉาวที่กำลังอยู่ในกระบวนการไต่สวน (${scState.active.length})</div>
          ${activeScandalCards}
        </div>

        <!-- Archive Scandals -->
        <div class="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 space-y-2">
          <div class="font-bold text-slate-300 text-xs sm:text-sm">📜 แฟ้มคำพิพากษาและคดีอื้อฉาวที่ปิดสำนวนแล้ว (${scState.archive.length})</div>
          <div class="space-y-1.5 max-h-60 overflow-y-auto">
            ${archiveScandalRows}
          </div>
        </div>
      `;
    } else {
      // Sub-tab 3: 🕵️ แปรพักตร์ & ลอบสังหาร
      const originSt = world.states[uiState.shadowDefectOriginId] || statesList[0];
      const tier2Npcs = Object.values(world.npcs || {}).filter(
        (n) => n && n.alive && !n.retired && n.stateId === originSt.id && (n.tier >= 2 || n.stage >= 5)
      );
      if (!uiState.shadowDefectNpcId || !tier2Npcs.some((n) => n.id === uiState.shadowDefectNpcId)) {
        uiState.shadowDefectNpcId = tier2Npcs[0]?.id || '';
      }

      const targetPlotSt = world.states[uiState.shadowPlotTargetStateId] || statesList[1] || statesList[0];
      const targetPlotNpcs = Object.values(world.npcs || {}).filter(
        (n) => n && n.alive && !n.retired && n.stateId === targetPlotSt.id && (n.tier >= 2 || n.stage >= 5)
      );
      if (!uiState.shadowPlotTargetNpcId || !targetPlotNpcs.some((n) => n.id === uiState.shadowPlotTargetNpcId)) {
        uiState.shadowPlotTargetNpcId = targetPlotSt.positions?.HEAD_OF_STATE || targetPlotNpcs[0]?.id || '';
      }

      const defRowsHtml = defState.defectors.length === 0
        ? `<tr><td colspan="5" class="py-4 text-center text-slate-500">ยังไม่มีเจ้าหน้าที่ระดับสูงแปรพักตร์</td></tr>`
        : defState.defectors.slice(0, 25).map((df) => {
            const orig = world.states[df.fromStateId];
            const host = world.states[df.toStateId];
            return `
              <tr class="border-b border-slate-800/80 hover:bg-slate-900/60">
                <td class="py-2 px-2"><button type="button" data-entity-link="person:${df.npcId}" class="font-bold text-sky-300 hover:underline">${df.npcName}</button></td>
                <td class="py-2 px-2 text-slate-300">${df.oldPostTitle || df.oldPost}</td>
                <td class="py-2 px-2">${orig ? `${orig.flag || ''} ${orig.shortName}` : df.fromStateId} → ${host ? `${host.flag || ''} ${host.shortName}` : df.toStateId}</td>
                <td class="py-2 px-2 text-amber-300">${df.motiveLabelTh || df.motive}</td>
                <td class="py-2 px-2 text-slate-400 font-mono">${df.date || `Tick ${df.tick}`}</td>
              </tr>
            `;
          }).join('');

      const allPlots = plotState.plots.concat(plotState.archive.slice(0, 15));
      const plotsHtml = allPlots.length === 0
        ? `<div class="text-xs text-slate-500 p-3">ยังไม่มีแผนลอบสังหารในระบบ</div>`
        : allPlots.map((p) => {
            const tNpc = world.npcs[p.targetId];
            const vSt = world.states[p.targetStateId];
            const spSt = p.sponsorStateId ? world.states[p.sponsorStateId] : null;
            const accSt = p.attributedTo ? world.states[p.attributedTo] : null;
            let outChip = `<span class="px-2 py-0.5 rounded bg-amber-500/20 border border-amber-500/40 text-amber-300 text-[10px] font-bold">⏳ ${p.stage}</span>`;
            if (p.stage === 'RESOLVED') {
              if (p.outcome === 'SUCCESS') outChip = `<span class="px-2 py-0.5 rounded bg-rose-500/20 border border-rose-500/40 text-rose-300 text-[10px] font-bold">💀 สำเร็จ (SUCCESS)</span>`;
              else if (p.outcome === 'FAILED_CAUGHT') outChip = `<span class="px-2 py-0.5 rounded bg-sky-500/20 border border-sky-500/40 text-sky-300 text-[10px] font-bold">🛡️ ถูกจับกุม (CAUGHT)</span>`;
              else outChip = `<span class="px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-300 text-[10px] font-bold">🕳️ หลบหนี/ยกเลิก (${p.outcome})</span>`;
            }
            const attrChip = p.stage === 'RESOLVED'
              ? `<span class="px-2 py-0.5 rounded bg-fuchsia-500/20 border border-fuchsia-500/40 text-fuchsia-300 text-[10px]">ชี้เป้า: ${p.attributionKind || 'UNKNOWN'} ${accSt ? `(${accSt.flag || ''} ${accSt.shortName})` : ''}</span>`
              : '';
            return `
              <div class="flex flex-wrap items-center justify-between gap-2 px-3 py-2 bg-slate-900/80 rounded-xl border border-slate-800 text-xs">
                <div class="flex flex-wrap items-center gap-2">
                  ${outChip}
                  <span class="font-bold text-white">[${p.kind}] เป้าหมาย: <button type="button" data-entity-link="person:${p.targetId}" class="text-rose-300 hover:underline">${tNpc ? tNpc.name : p.targetId}</button></span>
                  <span class="text-slate-300">(${vSt ? `${vSt.flag || ''} ${vSt.shortName}` : p.targetStateId})</span>
                  ${spSt ? `<span class="text-slate-400">• ผู้บงการ: ${spSt.flag || ''} ${spSt.shortName}</span>` : ''}
                </div>
                <div class="flex items-center gap-1.5">${attrChip}</div>
              </div>
            `;
          }).join('');

      subBodyHtml = `
        

        <!-- Defectors Table -->
        <div class="bg-slate-950/90 border border-slate-800 rounded-2xl p-4 space-y-2">
          <div class="font-bold text-sky-300 text-sm">🕵️ ทะเบียนผู้แปรพักตร์และลี้ภัยความมั่นคง (${defState.defectors.length})</div>
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
              <thead>
                <tr class="border-b border-slate-800 text-slate-400">
                  <th class="py-1.5 px-2">ชื่อบุคคล</th>
                  <th class="py-1.5 px-2">ตำแหน่งเดิม</th>
                  <th class="py-1.5 px-2">ต้นทาง → ปลายทาง</th>
                  <th class="py-1.5 px-2">แรงจูงใจ</th>
                  <th class="py-1.5 px-2">วันที่</th>
                </tr>
              </thead>
              <tbody>${defRowsHtml}</tbody>
            </table>
          </div>
        </div>

        <!-- Assassination Plots List -->
        <div class="bg-slate-950/90 border border-slate-800 rounded-2xl p-4 space-y-2">
          <div class="font-bold text-fuchsia-300 text-sm">🗡️ แฟ้มแผนลอบสังหารและปฏิบัติการเด็ดหัว (Active ${plotState.plots.length} / Archive ${plotState.archive.length})</div>
          <div class="space-y-1.5 max-h-72 overflow-y-auto">${plotsHtml}</div>
        </div>
      `;
    }

    box.innerHTML = `
      <div class="bg-slate-900/90 border border-amber-500/40 rounded-2xl p-4 space-y-4 shadow-xl">
        <div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
          <div>
            <h2 class="text-base sm:text-lg font-extrabold text-amber-300 flex items-center gap-2">
              <span>🌪️ ภัยพิบัติ & การเมืองใต้เงา (Living Disasters, Scandals & Shadow Ops — v2.4.0)</span>
            </h2>
            <p class="text-xs text-slate-400">ติดตามวงจรชีวิตภัยพิบัติ 8 ประเภท การทูตภัยพิบัติ โรคระบาด เรื่องอื้อฉาวและการไต่สวนในสภา/ศาล การแปรพักตร์ และแผนลอบสังหาร</p>
          </div>
          <div class="flex flex-wrap gap-1.5">
            <button type="button" data-shadow-subtab="disaster" class="px-3 py-1.5 rounded-xl text-xs font-bold border transition ${sub === 'disaster' ? 'bg-amber-500 text-slate-950 border-amber-300 shadow' : 'bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800'}">
              🌪️ ภัยพิบัติ (${disSummary.activeCount})
            </button>
            <button type="button" data-shadow-subtab="scandal" class="px-3 py-1.5 rounded-xl text-xs font-bold border transition ${sub === 'scandal' ? 'bg-rose-600 text-white border-rose-400 shadow' : 'bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800'}">
              📰 เรื่องอื้อฉาว & การไต่สวน (${scState.active.length})
            </button>
            <button type="button" data-shadow-subtab="defection" class="px-3 py-1.5 rounded-xl text-xs font-bold border transition ${sub === 'defection' ? 'bg-fuchsia-600 text-white border-fuchsia-400 shadow' : 'bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800'}">
              🕵️ แปรพักตร์ & ลอบสังหาร (${defState.defectors.length + plotState.plots.length})
            </button>
          </div>
        </div>

        ${subBodyHtml}
      </div>
    `;

    // Bind subtab buttons
    box.querySelectorAll('[data-shadow-subtab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        uiState.shadowSubTab = btn.getAttribute('data-shadow-subtab') || 'disaster';
        renderShadowWindow();
      });
    });

    // Bind entity links inside shadow window
    box.querySelectorAll('[data-entity-link]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        navigateToEntity(el.getAttribute('data-entity-link'));
      });
    });

  }


  // =========================================================================
  // PATCH v2.5.0 UI: 👑 ตระกูล & การเมืองใต้ดิน (view_kin / renderKinWindow)
  // =========================================================================
  if (!uiState.kinSubTab) {
    uiState.kinSubTab = 'dynasty'; // 'dynasty' | 'referendum' | 'underground'
    uiState.kinHouseTypeFilter = 'ALL';
    uiState.kinHouseStateFilter = 'ALL';
    uiState.kinMarryNpcA = '';
    uiState.kinMarryNpcB = '';
    uiState.kinRefStateId = 'ES';
    uiState.kinRefTypeId = 'AUTONOMY';
    uiState.kinMovStateId = 'TH';
    uiState.kinSelectedMovId = '';
    uiState.kinTerrorStateId = 'FR';
    uiState.kinTerrorKindId = 'CAR_BOMB_MARKET';
  }

  function npcStatusIconsV250(npc) {
    if (!npc) return '👤';
    const icons = [];
    if (!npc.alive) icons.push('💀');
    if (npc.positionId === 'HEAD_OF_STATE' || npc.positionId === 'PRIME_MINISTER') icons.push('👑');
    if (npc.track === 'political' || npc.track === 'civilian') icons.push('🏛️');
    if (npc.track === 'military') icons.push('🪖');
    if ((npc.experience && npc.experience.combatExp > 40) || (npc.secessionDesire && npc.secessionDesire >= 70)) icons.push('⚔️');
    return icons.length > 0 ? icons.join('') : '👤';
  }

  function openFamilyTreeModalV250(npcId = null, houseId = null) {
    if (typeof Engine.ensureWorldSystemsV250 === 'function') {
    // PR-304: pre-hydrated by Engine.hydrateAllWorldSubsystems (zero UI read-path mutation)
    }
    const houses = (world.kinV250 && world.kinV250.houses) || {};
    let focusNpc = npcId && world.npcs ? world.npcs[npcId] : null;
    let house = houseId && houses[houseId] ? houses[houseId] : (focusNpc && focusNpc.kinV250 ? houses[focusNpc.kinV250.houseId] : null);
    if (!focusNpc && house) {
      focusNpc = (house.headOfHouseId && world.npcs[house.headOfHouseId]) || (house.memberIds || []).map((id) => world.npcs[id]).find(Boolean) || null;
    }
    if (!focusNpc && !house) return;
    if (!house && focusNpc) {
      house = houses[`${focusNpc.stateId}_${focusNpc.lastName}`] || null;
    }

    const kin = focusNpc && typeof Engine.getKinOfV250 === 'function' ? Engine.getKinOfV250(world, focusNpc.id) : { father: null, mother: null, spouse: null, children: [], siblings: [], house };
    const st = world.states[(house && house.stateId) || (focusNpc && focusNpc.stateId)];

    // Generation 1: Grandparents / Parents
    const father = kin.father;
    const grandfather = father && father.kinV250 && father.kinV250.fatherId ? world.npcs[father.kinV250.fatherId] : null;
    const motherLabel = kin.mother ? kin.mother.name : (father && father.kinV250 && father.kinV250.spouse ? father.kinV250.spouse.name : 'มารดาประจำตระกูล');

    const renderPersonNode = (p, roleBadge, highlight = false) => {
      if (!p) return '';
      const isReal = !!p.id && !!world.npcs[p.id];
      const icons = isReal ? npcStatusIconsV250(p) : (p.alive === false ? '💀' : '🌱');
      const ageTxt = p.age !== undefined ? `${p.age} ปี` : (p.birthYear ? `${Math.max(0, (world.year || 2026) - p.birthYear)} ปี` : '');
      const borderCls = highlight ? 'border-amber-400 bg-amber-500/15' : 'border-slate-700 bg-slate-900/95';
      return `
        <div class="px-3 py-2 rounded-xl border ${borderCls} text-xs min-w-[150px] text-center shadow-md space-y-0.5">
          <div class="text-[10px] font-bold text-amber-300 uppercase">${roleBadge}</div>
          <div class="font-bold text-white flex items-center justify-center gap-1">
            <span>${icons}</span>
            ${isReal ? `<button type="button" data-tree-open-npc="${p.id}" class="text-sky-300 hover:underline font-extrabold">${p.name}</button>` : `<span>${p.name}</span>`}
          </div>
          <div class="text-[10px] text-slate-400">${ageTxt}${p.positionTitle ? ` • ${p.positionTitle}` : ''}</div>
        </div>
      `;
    };

    const gen1Html = `
      <div class="flex flex-wrap items-center justify-center gap-3">
        ${grandfather ? renderPersonNode(grandfather, 'รุ่นปู่/บรรพบุรุษ (Gen 0)') : ''}
        ${father ? renderPersonNode(father, 'บิดา/มารดาหลัก (Gen 1)') : `<div class="px-3 py-2 rounded-xl border border-slate-800 bg-slate-950 text-slate-400 text-xs">🌳 บรรพบุรุษผู้ก่อตั้ง ${house ? house.name : ''}</div>`}
        ${kin.mother ? `<div class="px-3 py-2 rounded-xl border border-slate-800 bg-slate-900 text-xs text-center"><div class="text-[10px] text-pink-300 font-bold">คู่สมรส/มารดา</div><div class="text-white font-semibold">💍 ${motherLabel}</div></div>` : ''}
      </div>
    `;

    const gen2Html = `
      <div class="flex flex-wrap items-center justify-center gap-3">
        ${focusNpc ? renderPersonNode(focusNpc, focusNpc.kinV250?.role || 'ศูนย์กลางตระกูล (Gen 2)', true) : ''}
        ${kin.spouse ? renderPersonNode(kin.spouse.npc || kin.spouse, `💍 คู่สมรส (${kin.spouse.originHouseName || 'ตระกูลพันธมิตร'})`) : ''}
        ${(kin.siblings || []).slice(0, 4).map((sib) => renderPersonNode(sib, 'พี่น้องร่วมสายเลือด')).join('')}
      </div>
    `;

    const childrenList = kin.children || [];
    const gen3Html = childrenList.length > 0
      ? `<div class="flex flex-wrap items-center justify-center gap-3">
          ${childrenList.map((ch, idx) => renderPersonNode(ch.npc || ch, idx === 0 ? '👑 ทายาทสายตรง (Gen 3 - Heir)' : 'ทายาทรุ่นบุตร (Gen 3)')).join('')}
         </div>`
      : `<div class="text-center text-xs text-slate-500 py-2">ยังไม่มีบันทึกบุตร/ทายาทสายตรงในรุ่นที่ 3</div>`;

    const allHouseMembersHtml = house
      ? (house.memberIds || [])
          .map((id) => world.npcs[id])
          .filter(Boolean)
          .map((m) => `
            <button type="button" data-tree-focus-npc="${m.id}" class="px-2.5 py-1 rounded-lg border ${focusNpc && m.id === focusNpc.id ? 'bg-amber-500/20 border-amber-400 text-amber-200 font-bold' : 'bg-slate-950 border-slate-800 text-slate-300 hover:bg-slate-800'} text-[11px] flex items-center gap-1">
              <span>${npcStatusIconsV250(m)}</span>
              <span>${m.name} (${m.age} ปี)</span>
            </button>
          `).join('')
      : '';

    let modal = document.getElementById('kinFamilyTreeModalV250');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'kinFamilyTreeModalV250';
      modal.className = 'fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-3 overflow-y-auto';
      document.body.appendChild(modal);
    }
    modal.classList.remove('hidden');

    modal.innerHTML = `
      <div class="w-full max-w-4xl bg-slate-900 border-2 border-amber-500/60 rounded-2xl p-4 sm:p-5 space-y-4 shadow-2xl">
        <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
          <div>
            <h3 class="text-base sm:text-lg font-extrabold text-amber-300 flex items-center gap-2">
              <span>🌳 ผังตระกูลและสายโลหิต 3 รุ่น — ${house ? house.name : (focusNpc ? `ตระกูล${focusNpc.lastName}` : 'ทำเนียบตระกูล')}</span>
              ${house ? `<span class="px-2 py-0.5 rounded bg-amber-500/20 text-amber-200 border border-amber-500/40 text-xs">${house.type} • เกียรติยศ ${Math.round(house.prestige)}/100</span>` : ''}
            </h3>
            <p class="text-xs text-slate-400">รัฐสังกัด: ${st ? `${st.flag || ''} ${st.name}` : '-'} • ทรัพย์สินตระกูลรวม $${house ? (house.wealthM || 0).toFixed(1) : '0.0'}M • คลิกชื่อตัวละครเพื่อเปิดแฟ้มประวัติ (Dossier)</p>
          </div>
          <button type="button" id="btnCloseFamilyTreeModalV250" class="px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold shadow">✕ ปิดหน้าต่าง</button>
        </div>

        <!-- CSS 3-Generation Family Tree -->
        <div class="bg-slate-950/90 border border-slate-800 rounded-2xl p-4 space-y-3">
          <div class="text-[11px] font-bold text-slate-400 text-center uppercase tracking-wider">รุ่นที่ 1: บรรพบุรุษ / บิดามารดา (Ancestors & Parents)</div>
          ${gen1Html}
          <div class="flex justify-center"><div class="w-0.5 h-5 bg-amber-500/50"></div></div>
          <div class="text-[11px] font-bold text-amber-300 text-center uppercase tracking-wider">รุ่นที่ 2: เจ้าบ้าน / คู่สมรส / พี่น้อง (Current Generation & Siblings)</div>
          ${gen2Html}
          <div class="flex justify-center"><div class="w-0.5 h-5 bg-sky-500/50"></div></div>
          <div class="text-[11px] font-bold text-sky-300 text-center uppercase tracking-wider">รุ่นที่ 3: บุตรและทายาทสืบตระกูล (Children & Heirs)</div>
          ${gen3Html}
        </div>

        <!-- Switch member within house -->
        <div class="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-2">
          <div class="text-xs font-bold text-slate-300">👥 สมาชิกทั้งหมดใน ${house ? house.name : 'ตระกูล'} (แตะเพื่อสลับจุดศูนย์กลางผังเครือญาติ):</div>
          <div class="flex flex-wrap gap-1.5">${allHouseMembersHtml}</div>
        </div>
      </div>
    `;

    document.getElementById('btnCloseFamilyTreeModalV250')?.addEventListener('click', () => {
      modal.classList.add('hidden');
    });
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.add('hidden');
    });
    modal.querySelectorAll('[data-tree-open-npc]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-tree-open-npc');
        modal.classList.add('hidden');
        navigateToEntity(`person:${id}`);
      });
    });
    modal.querySelectorAll('[data-tree-focus-npc]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-tree-focus-npc');
        openFamilyTreeModalV250(id, house ? house.id : null);
      });
    });
  }

  function renderPollSparklineSvgV250(polls = []) {
    const pts = Array.isArray(polls) && polls.length > 0 ? polls : [{ tick: 0, yesPct: 50 }];
    const w = 140;
    const h = 36;
    if (pts.length === 1) {
      const y = Math.round(h - (clamp(pts[0].yesPct || 50, 0, 100) / 100) * (h - 6) - 3);
      return `<svg width="${w}" height="${h}" class="bg-slate-950 rounded border border-slate-800"><line x1="0" y1="${h / 2}" x2="${w}" y2="${h / 2}" stroke="#334155" stroke-dasharray="2,2"/><line x1="8" y1="${y}" x2="${w - 8}" y2="${y}" stroke="#38bdf8" stroke-width="2"/><circle cx="${w / 2}" cy="${y}" r="3" fill="#38bdf8"/></svg>`;
    }
    const coords = pts.map((p, idx) => {
      const x = Math.round(6 + (idx / (pts.length - 1)) * (w - 12));
      const y = Math.round(h - (clamp(p.yesPct || 50, 0, 100) / 100) * (h - 8) - 4);
      return `${x},${y}`;
    });
    const last = coords[coords.length - 1].split(',');
    return `
      <svg width="${w}" height="${h}" class="bg-slate-950 rounded border border-slate-800">
        <line x1="0" y1="${h / 2}" x2="${w}" y2="${h / 2}" stroke="#334155" stroke-dasharray="2,2"/>
        <polyline fill="none" stroke="#38bdf8" stroke-width="2" points="${coords.join(' ')}" />
        <circle cx="${last[0]}" cy="${last[1]}" r="3" fill="#f59e0b" />
      </svg>
    `;
  }

  function renderKinWindow() {
    const box = document.getElementById('kinWindowBody');
    if (!box) return;
    if (typeof Engine.ensureWorldSystemsV250 === 'function') {
    // PR-304: pre-hydrated by Engine.hydrateAllWorldSubsystems (zero UI read-path mutation)
    }

    const sub = uiState.kinSubTab || 'dynasty';
    const kinData = world.kinV250 || { houses: {}, marriages: [], crises: [], archiveCrises: [] };
    const ugData = world.undergroundV250 || { movements: [], movementArchive: [], referendums: [], referendumArchive: [], attacks: [], hostageCrises: [] };
    const statesList = Object.values(world.states || {}).filter((s) => s && !s.isExiled);

    let subBodyHtml = '';

    // =======================================================================
    // SUB-TAB 1: 👑 ตระกูล & ราชวงศ์ (DYNASTY & ROYAL COURT)
    // =======================================================================
    if (sub === 'dynasty') {
      const monarchies = statesList.filter((s) => s.regimeCategory === 'Constitutional_Monarchy');
      const monarchyCardsHtml = monarchies.map((st) => {
        const monarch = st.positions?.HEAD_OF_STATE ? world.npcs[st.positions.HEAD_OF_STATE] : null;
        const rule = st.successionRuleV250 || 'PRIMOGENITURE';
        const ruleTh = (Engine.SUCCESSION_RULE_LABELS_TH_V250 && Engine.SUCCESSION_RULE_LABELS_TH_V250[rule]) || rule;
        const line = typeof Engine.getLineOfSuccessionV250 === 'function' ? Engine.getLineOfSuccessionV250(world, st.id, 5) : [];
        const heirApparent = line[0] || null;
        const activeCrisis = (kinData.crises || []).find((c) => c.stateId === st.id);

        return `
          <div class="bg-slate-950/90 border border-amber-500/40 rounded-2xl p-3.5 space-y-2 shadow-lg text-xs">
            <div class="flex items-center justify-between border-b border-slate-800 pb-2">
              <div class="font-bold text-amber-300 text-sm">${st.flag || '👑'} ${st.name}</div>
              <span class="px-2 py-0.5 rounded bg-amber-500/20 text-amber-200 border border-amber-500/40 text-[10px] font-bold">${rule}</span>
            </div>
            <div class="text-[11px] text-slate-400">📜 กฎมณเฑียรบาล: <b class="text-slate-200">${ruleTh}</b></div>
            <div class="flex items-center justify-between bg-slate-900 px-2.5 py-1.5 rounded-lg border border-slate-800">
              <span class="text-slate-400">👑 ประมุของค์ปัจจุบัน:</span>
              <span>${monarch ? `<button type="button" data-entity-link="person:${monarch.id}" class="text-amber-300 hover:underline font-extrabold">${monarch.name} (${monarch.age} ปี)</button>` : '<span class="text-rose-400">ว่างลง</span>'}</span>
            </div>
            <div class="flex items-center justify-between bg-slate-900 px-2.5 py-1.5 rounded-lg border border-slate-800">
              <span class="text-slate-400">🌟 รัชทายาทอันดับ 1:</span>
              <span>${heirApparent ? `<button type="button" data-entity-link="person:${heirApparent.id}" class="text-sky-300 hover:underline font-bold">${heirApparent.name} (${heirApparent.age} ปี)</button>` : '<span class="text-rose-400 font-bold">ไร้รัชทายาทสายตรง</span>'}</span>
            </div>
            <div class="space-y-1">
              <div class="text-[10px] font-bold text-slate-400">ลำดับการสืบราชสันตติวงศ์ (5 ลำดับแรก):</div>
              <div class="flex flex-wrap gap-1">
                ${line.length > 0
                  ? line.map((hNpc, idx) => `<button type="button" data-entity-link="person:${hNpc.id}" class="px-2 py-0.5 rounded bg-slate-900 hover:bg-slate-800 border border-slate-700 text-[10px] text-slate-200">#${idx + 1} ${hNpc.name} (${hNpc.age}ปี)</button>`).join('')
                  : '<span class="text-[10px] text-rose-400">ไม่มีทายาทที่มีสิทธิ์ตามกฎ</span>'}
              </div>
            </div>
            ${activeCrisis ? `
              <div class="bg-rose-950/70 border border-rose-500 rounded-xl p-2 space-y-1">
                <div class="font-bold text-rose-300 text-[11px]">⚔️ วิกฤตสืบราชสมบัติกำลังปะทุ! (ระยะ ${activeCrisis.stage} • วันที่ ${activeCrisis.stageDay})</div>
                <div class="flex flex-wrap gap-1">
                  ${(activeCrisis.claimants || []).map((cl) => `<span class="px-2 py-0.5 rounded bg-rose-500/25 border border-rose-400/40 text-rose-200 text-[10px]">⚔️ ${cl.name} (ชอบธรรม ${cl.legitimacy}/กองทัพ ${cl.militarySupport})</span>`).join('')}
                </div>
              </div>
            ` : ''}
            <div class="pt-1 flex justify-end">
              ${monarch ? `<button type="button" data-open-family-tree="${monarch.id}" class="px-2.5 py-1 rounded-lg bg-amber-600/30 hover:bg-amber-600 text-amber-200 hover:text-white border border-amber-500/50 text-[11px] font-bold">🌳 เปิดผังราชตระกูล</button>` : ''}
            </div>
          </div>
        `;
      }).join('');

      // Houses list sorted by prestige with filters
      const allHouses = Object.values(kinData.houses || {})
        .filter((h) => !h.extinct && (h.memberIds || []).length > 0)
        .filter((h) => (uiState.kinHouseTypeFilter === 'ALL' ? true : h.type === uiState.kinHouseTypeFilter))
        .filter((h) => (uiState.kinHouseStateFilter === 'ALL' ? true : h.stateId === uiState.kinHouseStateFilter))
        .sort((a, b) => (b.prestige || 0) - (a.prestige || 0));

      const houseCardsHtml = allHouses.slice(0, 24).map((h) => {
        const st = world.states[h.stateId];
        const head = h.headOfHouseId ? world.npcs[h.headOfHouseId] : null;
        const typeBadgeCls = h.type === 'ROYAL'
          ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
          : h.type === 'MILITARY'
          ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
          : h.type === 'BUSINESS'
          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
          : 'bg-sky-500/20 text-sky-300 border-sky-500/40';

        const feudChips = (h.feuds || []).map((f) => {
          const other = kinData.houses[f.houseId];
          return `<span class="px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-500/40 text-[10px]">🗡️ แค้น ${other ? other.name : f.houseId} (${Math.round(f.intensity)})</span>`;
        }).join('');

        const allianceChips = (h.alliances || []).map((a) => {
          const other = kinData.houses[a.houseId];
          return `<span class="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[10px]">💍 พันธมิตร ${other ? other.name : a.houseId} (+${Math.round(a.bond)})</span>`;
        }).join('');

        const claimChips = (h.claims || []).map((cl) => {
          const cSt = world.states[cl.stateId];
          return `<span class="px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/40 text-[10px]">👑 อ้างสิทธิ์บัลลังก์ ${cSt ? cSt.shortName : cl.stateId} (${cl.legitimacy})</span>`;
        }).join('');

        return `
          <div class="bg-slate-950 border border-slate-800 hover:border-amber-500/50 rounded-xl p-3 space-y-2 text-xs transition">
            <div class="flex items-center justify-between gap-2">
              <button type="button" data-open-house-tree="${h.id}" class="font-extrabold text-white hover:text-amber-300 text-sm text-left flex items-center gap-1.5">
                <span>🌳 ${h.name}</span>
                <span class="text-[11px] text-slate-400">(${st ? `${st.flag || ''} ${st.shortName}` : h.stateId})</span>
              </button>
              <span class="px-2 py-0.5 rounded border text-[10px] font-bold ${typeBadgeCls}">${h.type}</span>
            </div>
            <div class="space-y-1">
              <div class="flex justify-between text-[11px]">
                <span class="text-slate-400">เกียรติยศตระกูล (Prestige):</span>
                <span class="font-bold text-amber-300">${Math.round(h.prestige || 50)} / 100</span>
              </div>
              <div class="w-full h-2 bg-slate-900 rounded-full overflow-hidden">
                <div class="h-full bg-gradient-to-r from-amber-500 to-yellow-300" style="width:${clamp(h.prestige || 50, 0, 100)}%"></div>
              </div>
            </div>
            <div class="grid grid-cols-2 gap-2 text-[11px] bg-slate-900/90 p-2 rounded-lg border border-slate-800">
              <div>💰 ทรัพย์สินรวม: <b class="text-emerald-400">$${(h.wealthM || 0).toFixed(1)}M</b></div>
              <div>👥 สมาชิกที่มีชีวิต: <b class="text-white">${(h.memberIds || []).length} คน</b></div>
              <div class="col-span-2">👑 ประมุขตระกูล: ${head ? `<button type="button" data-entity-link="person:${head.id}" class="text-sky-300 hover:underline font-bold">${head.name}</button>` : '-'}</div>
            </div>
            <div class="flex flex-wrap gap-1">
              ${feudChips}
              ${allianceChips}
              ${claimChips}
            </div>
            <div class="flex justify-end pt-1">
              <button type="button" data-open-house-tree="${h.id}" class="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-amber-600 text-amber-300 hover:text-white border border-amber-500/40 text-[11px] font-bold">🌳 ดูผังตระกูล 3 รุ่น</button>
            </div>
          </div>
        `;
      }).join('');

      // Unmarried adult NPCs for Observer Marriage trigger
      const unmarriedNpcs = Object.values(world.npcs || {})
        .filter((n) => n && n.alive && (n.age || 0) >= 18 && !(n.family && n.family.married))
        .slice(0, 80);
      if (!uiState.kinMarryNpcA && unmarriedNpcs[0]) uiState.kinMarryNpcA = unmarriedNpcs[0].id;
      if (!uiState.kinMarryNpcB && unmarriedNpcs[1]) uiState.kinMarryNpcB = unmarriedNpcs[1].id;

      const dynastyChronicles = (world.chronicle || []).filter((e) => e.category === 'DYNASTY' || e.category === 'ROYAL_COURT_CHRONICLE').slice(0, 10);

      subBodyHtml = `
        

        <!-- (a) ราชวงศ์ปกครอง (Ruling Royal Houses) -->
        <div class="space-y-2">
          <div class="text-sm font-bold text-amber-300">👑 ราชวงศ์ปกครองและลำดับการสืบราชสันตติวงศ์ (${monarchies.length} ราชอาณาจักร)</div>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">${monarchyCardsHtml}</div>
        </div>

        <!-- (b) ทำเนียบตระกูลใหญ่ (Houses Directory) -->
        <div class="space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="text-sm font-bold text-white">🏛️ ทำเนียบตระกูลการเมือง ทหาร ราชวงศ์ และกลุ่มทุน (${allHouses.length} ตระกูล)</div>
            <div class="flex flex-wrap items-center gap-1.5 text-xs">
              ${['ALL', 'ROYAL', 'POLITICAL', 'MILITARY', 'BUSINESS'].map((tp) => `
                <button type="button" data-kin-house-type="${tp}" class="px-2.5 py-1 rounded-lg font-bold border ${uiState.kinHouseTypeFilter === tp ? 'bg-amber-500 text-slate-950 border-amber-300' : 'bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800'}">${tp}</button>
              `).join('')}
              <select id="selKinHouseStateFilter" class="bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1 text-xs text-white">
                <option value="ALL">🌍 ทุกรัฐ</option>
                ${statesList.map((s) => `<option value="${s.id}" ${uiState.kinHouseStateFilter === s.id ? 'selected' : ''}>${s.flag || ''} ${s.name}</option>`).join('')}
              </select>
            </div>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">${houseCardsHtml}</div>
        </div>

        <!-- (d) Latest 10 DYNASTY Chronicle Entries -->
        <div class="bg-slate-950 border border-slate-800 rounded-2xl p-3.5 space-y-2">
          <div class="text-xs font-bold text-amber-300 uppercase">📜 บันทึกพงศาวดารตระกูลและราชสำนักล่าสุด (10 รายการล่าสุด)</div>
          <div class="space-y-1.5 max-h-64 overflow-y-auto text-xs">
            ${dynastyChronicles.length > 0
              ? dynastyChronicles.map((ev) => `<div class="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-200"><span class="text-amber-300 font-mono">[${ev.date}]</span> ${ev.text}</div>`).join('')
              : '<div class="text-slate-500">ยังไม่มีบันทึกเหตุการณ์ตระกูลในรอบนี้</div>'}
          </div>
        </div>
      `;
    }

    // =======================================================================
    // SUB-TAB 2: 🗳️ ประชามติ (REFERENDUMS)
    // =======================================================================
    else if (sub === 'referendum') {
      const activeRefs = ugData.referendums || [];
      const archiveRefs = ugData.referendumArchive || [];
      const refStages = ['CALLED', 'CAMPAIGN', 'VOTE', 'RESULT', 'AFTERMATH'];

      const activeRefsHtml = activeRefs.length > 0
        ? activeRefs.map((ref) => {
            const st = world.states[ref.stateId];
            const cities = (ref.cityIds || []).map((cid) => world.cities[cid]).filter(Boolean);
            const legalCls = ref.legal === 'LEGAL'
              ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
              : ref.legal === 'CONTESTED'
              ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
              : 'bg-rose-500/20 text-rose-300 border-rose-500/40';
            return `
              <div class="bg-slate-950 border border-sky-500/40 rounded-2xl p-4 space-y-3 text-xs shadow-lg">
                <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
                  <div class="font-extrabold text-white text-sm">${st ? `${st.flag || ''} ${st.name}` : ref.stateId} — <span class="text-sky-300">${ref.typeId}</span></div>
                  <div class="flex items-center gap-1.5">
                    <span class="px-2 py-0.5 rounded border text-[10px] font-bold ${legalCls}">${ref.legal}</span>
                    <span class="px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-slate-300 text-[10px]">เรียกจัดโดย: ${ref.calledBy}</span>
                  </div>
                </div>
                <div class="flex flex-wrap gap-1">
                  ${cities.length > 0 ? cities.map((c) => `<span class="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-[10px] text-slate-300">🏙️ ${c.name.split(' (')[0]}</span>`).join('') : '<span class="text-[11px] text-slate-400">🌐 ประชามติระดับประเทศ</span>'}
                </div>
                <!-- Stage Stepper -->
                <div class="flex items-center gap-1 overflow-x-auto py-1">
                  ${refStages.map((stg) => `<span class="px-2 py-0.5 rounded text-[10px] font-bold ${ref.stage === stg ? 'bg-sky-600 text-white' : 'bg-slate-900 text-slate-500 border border-slate-800'}">${stg}</span>`).join('<span>→</span>')}
                </div>
                <div class="flex items-center justify-between gap-3 bg-slate-900/90 p-2.5 rounded-xl border border-slate-800">
                  <div class="flex-1 space-y-1.5">
                    <div class="flex justify-between text-[11px]"><span>คะแนนเห็นชอบ (YES):</span><b class="text-emerald-400">${Math.round(ref.yesPct)}%</b></div>
                    <div class="w-full h-2 bg-slate-950 rounded-full overflow-hidden"><div class="h-full bg-emerald-500" style="width:${clamp(ref.yesPct, 0, 100)}%"></div></div>
                    <div class="flex justify-between text-[11px]"><span>ผู้มาใช้สิทธิ์คาดการณ์ (Turnout):</span><b class="text-sky-300">${Math.round(ref.turnoutPct)}%</b></div>
                    <div class="w-full h-2 bg-slate-950 rounded-full overflow-hidden"><div class="h-full bg-sky-500" style="width:${clamp(ref.turnoutPct, 0, 100)}%"></div></div>
                  </div>
                  <div class="text-center">
                    <div class="text-[10px] text-slate-400 mb-1">กราฟโพลสำรวจ (Sparkline)</div>
                    ${renderPollSparklineSvgV250(ref.polls)}
                  </div>
                </div>
              </div>
            `;
          }).join('')
        : '<div class="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-400">ยังไม่มีประชามติที่กำลังเปิดหีบในขณะนี้ (สามารถสั่งจัดประชามติได้จากแผง Observer ด้านบน)</div>';

      const archiveRefsHtml = archiveRefs.slice(0, 15).map((r) => {
        const st = world.states[r.stateId];
        const passCls = r.result === 'PASSED' ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' : 'bg-rose-500/20 text-rose-300 border-rose-500/40';
        return `
          <div class="flex flex-wrap items-center justify-between gap-2 bg-slate-900/90 px-3 py-2 rounded-xl border border-slate-800 text-xs">
            <div><b>${st ? `${st.flag || ''} ${st.name}` : r.stateId}</b> • <span class="text-sky-300 font-semibold">${r.typeId}</span> (${r.legal})</div>
            <div class="flex items-center gap-2">
              <span class="text-slate-300">YES <b>${Math.round(r.yesPct)}%</b> • Turnout <b>${Math.round(r.turnoutPct)}%</b></span>
              <span class="px-2 py-0.5 rounded border text-[10px] font-bold ${passCls}">${r.result || 'DONE'} (${r.path || '-'})</span>
            </div>
          </div>
        `;
      }).join('');

      subBodyHtml = `
        

        <div class="space-y-2">
          <div class="text-sm font-bold text-sky-300">🗳️ ประชามติที่กำลังดำเนินการ (${activeRefs.length} รายการ)</div>
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-3">${activeRefsHtml}</div>
        </div>

        <div class="bg-slate-950 border border-slate-800 rounded-2xl p-3.5 space-y-2">
          <div class="text-xs font-bold text-slate-300 uppercase">📚 ประวัติและผลลัพธ์ประชามติย้อนหลัง (${archiveRefs.length} รายการ)</div>
          <div class="space-y-1.5 max-h-64 overflow-y-auto">${archiveRefsHtml || '<div class="text-xs text-slate-500">ยังไม่มีประวัติประชามติในคลัง</div>'}</div>
        </div>
      `;
    }

    // =======================================================================
    // SUB-TAB 3: 🔥 ขบวนการ & ก่อการร้าย (SEPARATISM & TERRORISM)
    // =======================================================================
    else {
      const movs = ugData.movements || [];
      if (!uiState.kinSelectedMovId && movs[0]) uiState.kinSelectedMovId = movs[0].id;
      const phases = ['LATENT', 'AGITATION', 'MOBILIZED', 'ARMED'];

      const hostageBannerHtml = (ugData.hostageCrises || []).length > 0
        ? `<div class="bg-rose-950/85 border-2 border-rose-500 rounded-2xl p-3.5 space-y-1.5 text-xs shadow-lg">
            <div class="font-extrabold text-rose-300 text-sm">🚨 วิกฤตจับตัวประกันกำลังดำเนินอยู่ (${ugData.hostageCrises.length} แห่ง)!</div>
            ${ugData.hostageCrises.map((hc) => {
              const st = world.states[hc.stateId];
              const c = world.cities[hc.cityId];
              return `<div class="text-slate-200">🏢 เมือง <b>${c ? c.name : hc.cityId}</b> (${st ? st.name : hc.stateId}) • ผู้ก่อเหตุ: <b class="text-rose-300">${hc.perpetratorName}</b> • ยืดเยื้อวันที่ ${hc.daysElapsed}/${hc.maxDuration}</div>`;
            }).join('')}
          </div>`
        : '';

      const movCardsHtml = movs.length > 0
        ? movs.map((m) => {
            const st = world.states[m.stateId];
            const leader = m.leaderId ? world.npcs[m.leaderId] : null;
            const spSt = m.sponsorId ? world.states[m.sponsorId] : null;
            const cities = (m.cityIds || []).map((cid) => world.cities[cid]).filter(Boolean);
            return `
              <div class="bg-slate-950 border border-rose-500/40 rounded-2xl p-3.5 space-y-2.5 text-xs shadow-lg">
                <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
                  <div class="font-extrabold text-white text-sm">${st ? `${st.flag || ''} ` : ''}${m.name}</div>
                  <div class="flex items-center gap-1">
                    <span class="px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-500/40 text-[10px] font-bold">${m.ideology}</span>
                    <span class="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[10px] font-bold">ท่าทีรัฐ: ${m.response ? m.response.kind : 'IGNORE'}</span>
                    ${spSt ? `<span class="px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/40 text-[10px]">🕵️ หนุนโดย ${spSt.flag || ''} ${spSt.shortName}</span>` : ''}
                  </div>
                </div>
                <!-- Phase Stepper -->
                <div class="flex items-center gap-1">
                  ${phases.map((ph) => `<span class="px-2 py-0.5 rounded text-[10px] font-bold ${m.phase === ph ? 'bg-rose-600 text-white' : 'bg-slate-900 text-slate-500 border border-slate-800'}">${ph}</span>`).join('<span>→</span>')}
                </div>
                <div class="grid grid-cols-3 gap-2 bg-slate-900 p-2 rounded-lg border border-slate-800 text-[11px]">
                  <div>
                    <div class="text-slate-400">ความแข็งแกร่ง: <b class="text-rose-400">${Math.round(m.strength)}/100</b></div>
                    <div class="w-full h-1.5 bg-slate-950 rounded mt-1"><div class="h-full bg-rose-500" style="width:${clamp(m.strength, 0, 100)}%"></div></div>
                  </div>
                  <div>
                    <div class="text-slate-400">แนวร่วมมวลชน: <b class="text-amber-300">${Math.round(m.popularSupport)}/100</b></div>
                    <div class="w-full h-1.5 bg-slate-950 rounded mt-1"><div class="h-full bg-amber-500" style="width:${clamp(m.popularSupport, 0, 100)}%"></div></div>
                  </div>
                  <div>
                    <div class="text-slate-400">สายพิราบ: <b class="text-sky-300">${Math.round((m.moderateShare || 0.5) * 100)}%</b></div>
                    <div class="w-full h-1.5 bg-slate-950 rounded mt-1"><div class="h-full bg-sky-500" style="width:${clamp((m.moderateShare || 0.5) * 100, 0, 100)}%"></div></div>
                  </div>
                </div>
                <div class="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                  <div>👤 ผู้นำขบวนการ: ${leader ? `<button type="button" data-entity-link="person:${leader.id}" class="text-sky-300 hover:underline font-bold">${leader.name}</button>` : '-'} (${m.fighters || 500} นักรบ)</div>
                  <div class="flex flex-wrap gap-1">${cities.map((c) => `<span class="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-[10px]">🏙️ ${c.name.split(' (')[0]}</span>`).join('')}</div>
                </div>
                <div class="border-t border-slate-800 pt-1.5 space-y-1 text-[10px] text-slate-400">
                  ${(m.log || []).slice(0, 3).map((l) => `<div>• ${l}</div>`).join('')}
                </div>
              </div>
            `;
          }).join('')
        : '<div class="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-400">ยังไม่มีขบวนการแบ่งแยกดินแดนที่กำลังเคลื่อนไหว (สามารถกด "🔥 จุดชนวนขบวนการ" ด้านบนเพื่อจำลองได้ทันที)</div>';

      // Top 10 terrorThreatV250 states table
      const topTerrorStates = statesList
        .slice()
        .sort((a, b) => (b.terrorThreatV250 || 0) - (a.terrorThreatV250 || 0))
        .slice(0, 10);

      const terrorRowsHtml = topTerrorStates.map((st) => {
        const lastAtk = (ugData.attacks || []).find((a) => a.stateId === st.id);
        return `
          <tr class="border-b border-slate-800/80">
            <td class="py-1.5 px-2 font-bold text-white">${st.flag || ''} ${st.name}</td>
            <td class="py-1.5 px-2 text-rose-400 font-bold">${Math.round(st.terrorThreatV250 || 0)}/100</td>
            <td class="py-1.5 px-2">
              <div class="flex items-center gap-2">
                <div class="w-24 h-2 bg-slate-900 rounded-full overflow-hidden"><div class="h-full bg-sky-500" style="width:${clamp(st.securityPostureV250 || 40, 0, 100)}%"></div></div>
                <span class="text-sky-300 font-semibold">${Math.round(st.securityPostureV250 || 40)}/100</span>
              </div>
            </td>
            <td class="py-1.5 px-2 text-slate-300">${lastAtk ? `${lastAtk.kind} ที่ ${lastAtk.cityName.split(' (')[0]} (เสียชีวิต ${lastAtk.dead})` : '-'}</td>
          </tr>
        `;
      }).join('');

      const recentAttacksHtml = (ugData.attacks || []).slice(0, 12).map((a) => {
        const st = world.states[a.stateId];
        return `
          <div class="flex flex-wrap items-center justify-between gap-2 bg-slate-900/90 px-3 py-2 rounded-xl border border-slate-800 text-xs">
            <div>💣 <b>${st ? `${st.flag || ''} ${st.shortName}` : a.stateId}</b> • เมือง <b>${a.cityName.split(' (')[0]}</b> • <span class="text-rose-300 font-bold">${a.kind}</span> (${a.perpetratorName})</div>
            <div class="text-rose-400 font-bold">เสียชีวิต ${a.dead} • บาดเจ็บ ${a.injured} (${a.date})</div>
          </div>
        `;
      }).join('');

      subBodyHtml = `
        ${hostageBannerHtml}

        

        <!-- Movements Cards -->
        <div class="space-y-2">
          <div class="text-sm font-bold text-rose-300">🚩 ขบวนการแบ่งแยกดินแดนและปกครองตนเอง (${movs.length} ขบวนการ)</div>
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-3">${movCardsHtml}</div>
        </div>

        <!-- Top 10 State Terror Threat Table -->
        <div class="bg-slate-950 border border-slate-800 rounded-2xl p-3.5 space-y-2 text-xs">
          <div class="font-bold text-amber-300">📊 ตารางดัชนีภัยคุกคามก่อการร้ายและรัฐความมั่นคง (Top 10 States)</div>
          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
              <thead>
                <tr class="border-b border-slate-800 text-slate-400 text-[11px]">
                  <th class="py-1.5 px-2">รัฐ</th>
                  <th class="py-1.5 px-2">Terror Threat</th>
                  <th class="py-1.5 px-2">Security Posture</th>
                  <th class="py-1.5 px-2">เหตุโจมตีล่าสุด</th>
                </tr>
              </thead>
              <tbody>${terrorRowsHtml}</tbody>
            </table>
          </div>
        </div>

        <!-- Recent Terror Attacks -->
        <div class="bg-slate-950 border border-slate-800 rounded-2xl p-3.5 space-y-2">
          <div class="text-xs font-bold text-rose-300 uppercase">💣 บันทึกเหตุวินาศกรรมและก่อการร้ายล่าสุด (${(ugData.attacks || []).length} เหตุการณ์)</div>
          <div class="space-y-1.5 max-h-60 overflow-y-auto">${recentAttacksHtml || '<div class="text-xs text-slate-500">ยังไม่มีเหตุก่อการร้ายในรอบนี้</div>'}</div>
        </div>
      `;
    }

    box.innerHTML = `
      <div class="bg-slate-900/90 border border-amber-500/40 rounded-2xl p-4 space-y-4 shadow-xl">
        <div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
          <div>
            <h2 class="text-base sm:text-lg font-extrabold text-amber-300 flex items-center gap-2">
              <span>👑 ตระกูล & การเมืองใต้ดิน (Houses & Bloodlines, Referendums, Separatists & Terror — v2.5.0)</span>
            </h2>
            <p class="text-xs text-slate-400">ติดตามผังตระกูล 3 รุ่น ราชวงศ์และการสืบราชสมบัติ ความแค้นสายเลือด ประชามติชี้ชะตา ขบวนการแบ่งแยกดินแดน และภัยก่อการร้าย</p>
          </div>
          <div class="flex flex-wrap gap-1.5">
            <button type="button" data-kin-subtab="dynasty" class="px-3 py-1.5 rounded-xl text-xs font-bold border transition ${sub === 'dynasty' ? 'bg-amber-500 text-slate-950 border-amber-300 shadow' : 'bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800'}">
              👑 ตระกูล & ราชวงศ์ (${Object.keys(kinData.houses || {}).length})
            </button>
            <button type="button" data-kin-subtab="referendum" class="px-3 py-1.5 rounded-xl text-xs font-bold border transition ${sub === 'referendum' ? 'bg-sky-600 text-white border-sky-400 shadow' : 'bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800'}">
              🗳️ ประชามติ (${(ugData.referendums || []).length})
            </button>
            <button type="button" data-kin-subtab="underground" class="px-3 py-1.5 rounded-xl text-xs font-bold border transition ${sub === 'underground' ? 'bg-rose-600 text-white border-rose-400 shadow' : 'bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800'}">
              🔥 ขบวนการ & ก่อการร้าย (${(ugData.movements || []).length + (ugData.attacks || []).length})
            </button>
          </div>
        </div>
        ${subBodyHtml}
      </div>
    `;

    // Bind subtabs
    box.querySelectorAll('[data-kin-subtab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        uiState.kinSubTab = btn.getAttribute('data-kin-subtab') || 'dynasty';
        renderKinWindow();
      });
    });

    // Bind entity links
    box.querySelectorAll('[data-entity-link]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        navigateToEntity(el.getAttribute('data-entity-link'));
      });
    });

    // Bind family tree modal buttons
    box.querySelectorAll('[data-open-house-tree]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openFamilyTreeModalV250(null, btn.getAttribute('data-open-house-tree'));
      });
    });
    box.querySelectorAll('[data-open-family-tree]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openFamilyTreeModalV250(btn.getAttribute('data-open-family-tree'), null);
      });
    });

    // Bind Sub-tab 1 filters & observer marriage
    box.querySelectorAll('[data-kin-house-type]').forEach((btn) => {
      btn.addEventListener('click', () => {
        uiState.kinHouseTypeFilter = btn.getAttribute('data-kin-house-type') || 'ALL';
        renderKinWindow();
      });
    });
    document.getElementById('selKinHouseStateFilter')?.addEventListener('change', (e) => {
      uiState.kinHouseStateFilter = e.target.value;
      renderKinWindow();
    });
      }



  // =========================================================================
  // PATCH v2.6.0 UI: 🏛️ พรรคการเมือง & ใยอำนาจ (view_parties / renderPartiesWindow)
  // =========================================================================


  // =========================================================================
  // PATCH v2.7.0 UI: 📉 ความต้องการของโลก (view_needs), 🏭 บริษัทและผู้ก่อตั้ง (view_founders), 🌱 คนรุ่นใหม่ (view_nextgen)
  // =========================================================================

  function renderNpcProfileTabsV270(n) {
    if (!n || !world) return '';
    // PR-304: pre-hydrated by Engine.hydrateAllWorldSubsystems (zero UI read-path mutation)

    const activeTab = uiState.npcProfileTabV270 || 'actions';
    const actionLogs = Array.isArray(n.actionLogV270) ? n.actionLogV270.slice(0, 20) : [];
    const myComps = (world.companies || []).filter((c) => c && !c.bankruptV270 && (c.founderId === n.id || c.ceoId === n.id || (c.ownersV270 || []).some((o) => o.npcId === n.id)));
    const lp = n.lifePathV270 || (typeof Engine.decideLifePathV270 === 'function' ? Engine.decideLifePathV270(world, n, null, { silent: true, readOnly: true }) : null);
    const parentIds = n.parentIds || n.kinV250?.parentIds || [];
    const childIds = n.kinV250?.childrenIds || [];

    const tabBtn = (id, label) => `
      <button type="button" data-npc-v270-tab="${id}" class="px-3 py-1.5 rounded-lg text-xs font-bold transition ${
        activeTab === id ? 'bg-emerald-600 text-white shadow' : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-700'
      }">${label}</button>`;

    let bodyHtml = '';
    if (activeTab === 'actions') {
      bodyHtml = `
        <div class="space-y-2">
          <div class="flex justify-between items-center text-[11px] text-slate-400">
            <span>📋 บันทึกการกระทำล่าสุดของ <b>${n.name}</b> (สูงสุด 20 รายการจาก Action Ledger)</span>
            <span class="text-emerald-300 font-semibold">${actionLogs.length} รายการ</span>
          </div>
          ${
            actionLogs.length === 0
              ? '<div class="text-xs text-slate-500 bg-slate-900/70 p-3 rounded border border-slate-800">ยังไม่มีบันทึกการกระทำโดยตรงในขณะนี้</div>'
              : `<div class="space-y-1.5 max-h-60 overflow-y-auto">${actionLogs
                  .map(
                    (row) => `
                    <div class="bg-slate-900/90 p-2.5 rounded-lg border border-slate-800 text-xs space-y-1">
                      <div class="flex justify-between items-center">
                        <span class="px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 text-[10px] font-bold">${row.category}</span>
                        <span class="text-[10px] text-slate-400">ปี ${row.year} (Tick ${row.tick})</span>
                      </div>
                      <div class="text-white font-semibold">${row.headline || '-'}</div>
                      <div class="text-[11px] text-amber-300">💡 แรงจูงใจ: เพราะ${row.motiveTh || 'ดำเนินการตามบทบาทหน้าที่'}</div>
                    </div>`
                  )
                  .join('')}</div>`
          }
        </div>`;
    } else if (activeTab === 'business') {
      bodyHtml = `
        <div class="space-y-2">
          <div class="flex justify-between items-center text-[11px] text-slate-400">
            <span>🏭 ธุรกิจของฉัน (บริษัทที่ก่อตั้ง บริหาร หรือถือหุ้นโดย <b>${n.name}</b>) • ทรัพย์สินส่วนตัว: <b class="text-emerald-400">${(n.wealthM ?? 25).toFixed(1)}M</b></span>
                      </div>
          ${
            myComps.length === 0
              ? '<div class="text-xs text-slate-500 bg-slate-900/70 p-3 rounded border border-slate-800">ยังไม่ได้ก่อตั้งหรือถือหุ้นบริษัทเอกชน</div>'
              : `<div class="grid grid-cols-1 md:grid-cols-2 gap-2.5">${myComps
                  .map((c) => {
                    const ow = (c.ownersV270 || []).find((o) => o.npcId === n.id);
                    return `
                      <div class="bg-slate-900 p-3 rounded-lg border border-amber-500/30 space-y-1 text-xs">
                        <div class="flex justify-between items-center">
                          <button type="button" data-entity-link="company:${c.id}" class="font-bold text-amber-300 hover:underline text-left">${c.name}</button>
                          <span class="px-1.5 py-0.5 rounded bg-slate-800 text-emerald-300 text-[10px] font-bold">${c.stage || 'MATURE'} • ${c.capitalB}B</span>
                        </div>
                        <div class="text-[11px] text-slate-300">ตอบโจทย์ความต้องการ: <b>${c.needNameTh || c.sector}</b> • สัดส่วนถือหุ้น: <b>${ow ? ow.pct + '%' : 'ผู้บริหาร'}</b></div>
                        <div class="text-[10px] text-slate-400">เหตุผลก่อตั้ง: ${c.motiveTh || c.supplyChainRole || '-'}</div>
                      </div>`;
                  })
                  .join('')}</div>`
          }
        </div>`;
    } else {
      const scores = (lp && lp.scores) || {};
      const maxS = Math.max(100, ...Object.values(scores).map((v) => Number(v) || 0));
      bodyHtml = `
        <div class="space-y-3 text-xs">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div class="bg-slate-900 p-3 rounded-lg border border-emerald-500/30 space-y-1.5">
              <div class="font-bold text-emerald-300">🌱 เส้นทางชีวิตที่เลือก: ${lp ? lp.labelTh || lp.choice : n.track} (เมื่ออายุ ${lp ? lp.chosenAtAge : 22} ปี)</div>
              <div class="text-[11px] text-amber-300">เหตุผลหลัก: ${(lp?.reasonsTh || []).join(' • ') || 'เลือกตามความถนัดและความต้องการของประเทศ'}</div>
              <div class="text-[11px] text-slate-300">👨‍👩‍👧 บิดา/มารดา: ${
                parentIds.length > 0
                  ? parentIds.map((pid) => (world.npcs[pid] ? `<button type="button" data-entity-link="person:${pid}" class="text-sky-300 hover:underline">${world.npcs[pid].name}</button>` : pid)).join(', ')
                  : 'รุ่นบุกเบิก'
              } • บุตร/ทายาท: ${
                childIds.length > 0
                  ? childIds.map((cid) => (world.npcs[cid] ? `<button type="button" data-entity-link="person:${cid}" class="text-emerald-300 hover:underline">${world.npcs[cid].name}</button>` : cid)).join(', ')
                  : 'ยังไม่มี'
              }</div>
              ${
                n.politicsLadderV270
                  ? `<div class="text-[11px] text-purple-300">🏛️ บันไดการเมือง: <b>${n.politicsLadderV270.stage}</b> (ลงสมัครเลือกตั้งแล้ว ${(n.politicsLadderV270.candidateInElections || []).length} ครั้ง)</div>`
                  : ''
              }
            </div>
            <div class="bg-slate-900 p-3 rounded-lg border border-slate-800 space-y-1">
              <div class="font-bold text-sky-300 mb-1">📊 คะแนนประเมินทั้ง 8 เส้นทางชีวิต (Softmax T=12)</div>
              ${Object.entries(scores)
                .map(
                  ([k, v]) => `
                  <div class="space-y-0.5">
                    <div class="flex justify-between text-[10px]">
                      <span class="${lp && lp.choice === k ? 'text-emerald-300 font-bold' : 'text-slate-400'}">${k}</span>
                      <span class="font-mono text-white">${v}</span>
                    </div>
                    <div class="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                      <div class="${lp && lp.choice === k ? 'bg-emerald-500' : 'bg-sky-500/70'} h-full" style="width:${clamp(Math.round((v / maxS) * 100), 4, 100)}%"></div>
                    </div>
                  </div>`
                )
                .join('')}
            </div>
          </div>
          <div class="bg-slate-900 p-2.5 rounded-lg border border-slate-800 space-y-1 max-h-36 overflow-y-auto">
            <div class="font-bold text-slate-300 text-[11px]">📜 ประวัติการเลือกเส้นทางชีวิตและการเปลี่ยนสายอาชีพ (Life-Path History)</div>
            ${(lp?.history || [])
              .map(
                (h) => `<div class="text-[11px] text-slate-300 border-l-2 border-emerald-500 pl-2 py-0.5">[ปี ${h.year} • อายุ ${h.age} ปี] <b>${h.switchTh || h.choice}</b> — ${h.reasonTh || ''}</div>`
              )
              .join('')}
          </div>
        </div>`;
    }

    return `
      <div class="bg-slate-950 border border-emerald-500/40 rounded-xl p-4 space-y-3 mt-3">
        <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
          <div class="text-xs font-extrabold text-emerald-300 uppercase">🧭 แฟ้มเจาะลึกตัวละคร v2.7.0: การกระทำ • ธุรกิจ • เส้นทางชีวิต</div>
          <div class="flex flex-wrap gap-1.5">
            ${tabBtn('actions', '⚡ การกระทำล่าสุด')}
            ${tabBtn('business', '🏭 ธุรกิจของฉัน')}
            ${tabBtn('lifepath', '🌱 เส้นทางชีวิต')}
          </div>
        </div>
        ${bodyHtml}
      </div>`;
  }

  function bindNpcProfileTabsV270(container) {
    if (!container) return;
    container.querySelectorAll('[data-npc-v270-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        uiState.npcProfileTabV270 = btn.getAttribute('data-npc-v270-tab') || 'actions';
        if (uiState.mainTab === 'entity') renderDedicatedEntityPage();
        else renderNPCMindsView();
      });
    });
  }

  function renderNeedsWindowV270() {
    const box = document.getElementById('needsWindowBody');
    if (!box || !world) return;
    // PR-304: pre-hydrated by Engine.hydrateAllWorldSubsystems (zero UI read-path mutation)

    const selStateId = uiState.needsSelectedStateId || Object.keys(world.states).sort()[0];
    const st = world.states[selStateId] || world.states.TH || Object.values(world.states)[0];
    const globalTop = Engine.getTopNeedsV270(world, 'GLOBAL', 16);
    const stateNeeds = Engine.getTopNeedsV270(world, st.id, 16);
    const stComps = (world.companies || []).filter((c) => c && c.stateId === st.id && !c.bankruptV270);

    box.innerHTML = `
      <div class="space-y-4 text-xs">
        <div class="flex flex-wrap items-center justify-between gap-2 bg-slate-950 p-3 rounded-xl border border-sky-500/40">
          <div>
            <h3 class="text-sm font-extrabold text-sky-300">📉 ความต้องการของโลกและรายประเทศ (16-Needs Strategic Matrix)</h3>
            <p class="text-[11px] text-slate-400">คำนวณจากทรัพยากร สงคราม คว่ำบาตร ภัยพิบัติ ผู้ลี้ภัย และกำลังการผลิตของบริษัทจริงในระบบ</p>
          </div>
          <div class="flex items-center gap-2">
            <select id="selNeedsStateV270" class="bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white font-bold">
              ${Object.values(world.states)
                .filter((s) => s && !s.isExiled)
                .map((s) => `<option value="${s.id}" ${s.id === st.id ? 'selected' : ''}>${s.flag || ''} ${s.name} (${s.id})</option>`)
                .join('')}
            </select>
            <button id="btnRefreshNeedsV270" type="button" class="px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white font-bold">🔄 คำนวณใหม่</button>
          </div>
        </div>

        <div class="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2.5">
          <div class="font-bold text-amber-300 text-sm">🌐 8 อันดับความขาดแคลนสูงสุดของโลก (ถ่วงน้ำหนักตาม GDP)</div>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            ${globalTop
              .slice(0, 8)
              .map(
                (gn) => `
                <div class="bg-slate-900 p-2.5 rounded-lg border border-slate-800 space-y-1">
                  <div class="flex justify-between items-center">
                    <span class="font-bold text-white truncate">${gn.nameTh}</span>
                    <span class="px-1.5 py-0.5 rounded bg-sky-500/20 text-sky-300 font-mono text-[10px]">${gn.intensity}/100</span>
                  </div>
                  <div class="text-[10px] text-amber-300">ช่องว่างตลาดโลก (Unmet): <b>${gn.unmetPct}%</b> (${gn.trend})</div>
                  <div class="text-[10px] text-slate-400 truncate">${(gn.driversTh || [])[0] || ''}</div>
                </div>`
              )
              .join('')}
          </div>
        </div>

        <div class="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-3">
          <div class="font-bold text-sky-300 text-sm">📊 ตารางความต้องการทั้ง 16 ด้านของ ${st.flag || ''} ${st.name} และผู้ประกอบการที่กำลังตอบสนอง</div>
          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse text-xs">
              <thead>
                <tr class="border-b border-slate-800 text-slate-400 text-[11px]">
                  <th class="py-2 px-2">ด้านความต้องการ (Need)</th>
                  <th class="py-2 px-2">ระดับความรุนแรง</th>
                  <th class="py-2 px-2">ช่องว่างอุปทาน (Unmet)</th>
                  <th class="py-2 px-2">แนวโน้ม</th>
                  <th class="py-2 px-2">สาเหตุหลัก (Drivers)</th>
                  <th class="py-2 px-2">บริษัท/ผู้ก่อตั้งที่รองรับ</th>
                </tr>
              </thead>
              <tbody>
                ${stateNeeds
                  .map((sn) => {
                    const respComps = stComps.filter((c) => (c.needId || Engine.mapSectorToNeedIdV270(c.sector)) === sn.id);
                    return `
                      <tr class="border-b border-slate-800/70 hover:bg-slate-900/50">
                        <td class="py-2 px-2 font-bold text-white">${sn.nameTh}<div class="text-[10px] text-slate-500">${sn.id}</div></td>
                        <td class="py-2 px-2 font-bold ${sn.intensity >= 75 ? 'text-rose-400' : sn.intensity >= 50 ? 'text-amber-300' : 'text-emerald-300'}">${sn.intensity}/100</td>
                        <td class="py-2 px-2 font-mono text-sky-300">${sn.unmetPct}%</td>
                        <td class="py-2 px-2">${sn.trend === 'UP' ? '🔺 เพิ่มขึ้น' : sn.trend === 'DOWN' ? '🔻 ลดลง' : '➖ ทรงตัว'}</td>
                        <td class="py-2 px-2 text-[11px] text-slate-300">${(sn.driversTh || []).join(' • ')}</td>
                        <td class="py-2 px-2 text-[11px]">
                          ${
                            respComps.length === 0
                              ? '<span class="text-rose-400">ยังไร้ผู้ผลิตหลัก</span>'
                              : respComps
                                  .slice(0, 3)
                                  .map((c) => {
                                    const ceo = c.ceoId && world.npcs[c.ceoId] ? world.npcs[c.ceoId] : null;
                                    return `<div><button type="button" data-entity-link="company:${c.id}" class="text-amber-300 hover:underline font-semibold">${c.name}</button>${ceo ? ` (${ceo.name})` : ''}</div>`;
                                  })
                                  .join('')
                          }
                        </td>
                      </tr>`;
                  })
                  .join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>`;

    document.getElementById('selNeedsStateV270')?.addEventListener('change', (e) => {
      uiState.needsSelectedStateId = e.target.value;
      renderNeedsWindowV270();
    });
    document.getElementById('btnRefreshNeedsV270')?.addEventListener('click', () => {
      Engine.computeWorldNeedsV270(world);
      renderNeedsWindowV270();
      showToast('📊 คำนวณดัชนีความต้องการ 16 ด้านทั่วโลกเรียบร้อยแล้ว');
    });
    bindDynamicDossierLinks(box);
  }

  function renderFoundersWindowV270() {
    const box = document.getElementById('foundersWindowBody');
    if (!box || !world) return;
    // PR-304: pre-hydrated by Engine.hydrateAllWorldSubsystems (zero UI read-path mutation)

    const ent = world.entrepreneurV270 || { foundedFeed: [], stats: {} };
    const feed = ent.foundedFeed || [];
    const comps = (world.companies || []).filter((c) => c && !c.bankruptV270);
    const selCompId = uiState.selectedFounderCompIdV270 || (feed[0]?.companyId) || (comps[0]?.id);
    const selComp = comps.find((c) => c.id === selCompId) || comps[0];

    box.innerHTML = `
      <div class="space-y-4 text-xs">
        <div class="flex flex-wrap items-center justify-between gap-2 bg-slate-950 p-3 rounded-xl border border-amber-500/40">
          <div>
            <h3 class="text-sm font-extrabold text-amber-300">🏭 บริษัทและผู้ก่อตั้ง (Entrepreneurs, Startups & Corporate Lifecycle)</h3>
            <p class="text-[11px] text-slate-400">รวมบริษัทเปิดดำเนินการ <b>${comps.length}/220</b> แห่ง • ก่อตั้งใหม่: <b class="text-emerald-400">${ent.stats?.founded || 0}</b> • IPO: <b class="text-sky-300">${ent.stats?.ipos || 0}</b> • ควบรวม: <b class="text-amber-300">${ent.stats?.mergers || 0}</b> • ล้มละลาย: <b class="text-rose-400">${ent.stats?.bankruptcies || 0}</b></p>
          </div>
                  </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div class="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2.5">
            <div class="font-bold text-emerald-300 text-sm">🆕 ฟีดบริษัทเกิดใหม่และความต้องการที่จุดชนวน</div>
            <div class="space-y-2 max-h-96 overflow-y-auto">
              ${
                feed.length === 0
                  ? '<div class="text-slate-400 p-3 bg-slate-900 rounded border border-slate-800">ยังไม่มีบริษัทเกิดใหม่ในรอบนี้ กดปุ่มด้านบนหรือเดินเวลาเพื่อให้ผู้ประกอบการก่อตั้งบริษัท</div>'
                  : feed
                      .slice(0, 30)
                      .map(
                        (f) => `
                        <div data-select-comp-v270="${f.companyId}" class="cursor-pointer bg-slate-900 hover:bg-slate-800/80 p-3 rounded-lg border border-slate-800 space-y-1">
                          <div class="flex justify-between items-center">
                            <span class="font-bold text-amber-300">${f.companyName}</span>
                            <span class="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold text-[10px]">${f.capitalB}B • ${f.stateName}</span>
                          </div>
                          <div class="text-[11px] text-slate-300">ผู้ก่อตั้ง: <button type="button" data-entity-link="person:${f.founderId}" class="text-sky-300 hover:underline font-bold">${f.founderName}</button> • ตอบโจทย์: <b>${f.needNameTh}</b></div>
                          <div class="text-[10px] text-amber-200">ดัชนีความต้องการ: <b>${f.needIntensityBefore} ➔ ${f.needIntensityAfter}/100</b> • ช่องว่างตลาด (Unmet): <b>${f.unmetPctBefore}% ➔ ${f.unmetPctAfter}%</b></div>
                          <div class="text-[10px] text-slate-400">เหตุผล: ${f.motiveTh}</div>
                        </div>`
                      )
                      .join('')
              }
            </div>
          </div>

          <div class="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-3">
            <div class="flex justify-between items-center border-b border-slate-800 pb-2">
              <span class="font-bold text-sky-300 text-sm">🏢 แฟ้มเจาะลึกบริษัท: ผู้ก่อตั้ง / เหตุผล / ผู้ถือหุ้น / ไทม์ไลน์</span>
              <select id="selInspectCompV270" class="bg-slate-900 border border-slate-700 rounded px-2 py-1 text-xs text-white">
                ${comps
                  .map((c) => `<option value="${c.id}" ${selComp && c.id === selComp.id ? 'selected' : ''}>${c.name} (${c.stateId})</option>`)
                  .join('')}
              </select>
            </div>
            ${
              !selComp
                ? '<div class="text-slate-500">ไม่พบบริษัท</div>'
                : (() => {
                    const fNpc = (selComp.founderId && world.npcs[selComp.founderId]) || (selComp.ceoId && world.npcs[selComp.ceoId]);
                    const ceoNpc = selComp.ceoId && world.npcs[selComp.ceoId];
                    const owners = Array.isArray(selComp.ownersV270) && selComp.ownersV270.length > 0
                      ? selComp.ownersV270
                      : [{ npcId: selComp.ceoId, pct: 60 }, { fundType: 'INSTITUTIONAL', pct: 40 }];
                    const hist = Array.isArray(selComp.historyV270) ? selComp.historyV270 : [];
                    return `
                      <div class="space-y-2.5">
                        <div class="bg-slate-900 p-3 rounded-lg border border-slate-800 space-y-1">
                          <div class="text-sm font-bold text-white">${selComp.name} <span class="text-xs text-emerald-400">(${selComp.stage || 'MATURE'} • ${selComp.capitalB}B)</span></div>
                          <div>👤 ผู้ก่อตั้ง: ${fNpc ? `<button type="button" data-entity-link="person:${fNpc.id}" class="text-sky-300 hover:underline font-bold">${fNpc.name}</button>` : 'ผู้บุกเบิกยุคเริ่มต้น'} • ซีอีโอปัจจุบัน: ${ceoNpc ? `<button type="button" data-entity-link="person:${ceoNpc.id}" class="text-amber-300 hover:underline font-bold">${ceoNpc.name}</button>` : '-'}</div>
                          <div>🎯 เหตุผล/พันธกิจ: <span class="text-amber-200">${selComp.motiveTh || selComp.supplyChainRole || 'รองรับอุปทานยุทธศาสตร์ของประเทศ'}</span></div>
                          <div>📊 ความสามารถชำระหนี้ (Solvency): <b>${selComp.solvency}/100</b> • ประสิทธิภาพ: <b>${selComp.productivity}/100</b> • R&D: <b>${selComp.rndLevel}/100</b></div>
                        </div>
                        <div class="bg-slate-900 p-3 rounded-lg border border-slate-800 space-y-1">
                          <div class="font-bold text-purple-300">📊 โครงสร้างผู้ถือหุ้น (Shareholders)</div>
                          ${owners
                            .map((o) => {
                              const label = o.npcId && world.npcs[o.npcId]
                                ? `ผู้ถือหุ้นบุคคล: ${world.npcs[o.npcId].name}`
                                : o.houseId && world.kinV250?.houses?.[o.houseId]
                                ? `ตระกูลอุปถัมภ์: ${world.kinV250.houses[o.houseId].name}`
                                : o.partyId && world.partyV260?.parties?.[o.partyId]
                                ? `กองทุนพรรค: ${world.partyV260.parties[o.partyId].name}`
                                : o.stateId
                                ? `รัฐวิสาหกิจแห่งรัฐ (${o.stateId})`
                                : `กองทุนร่วมลงทุน (${o.fundType || 'Institutional'})`;
                              return `<div class="flex justify-between text-[11px]"><span>${label}</span><b class="text-emerald-300">${o.pct}%</b></div>`;
                            })
                            .join('')}
                        </div>
                        <div class="bg-slate-900 p-3 rounded-lg border border-slate-800 space-y-1 max-h-40 overflow-y-auto">
                          <div class="font-bold text-sky-300">📜 ไทม์ไลน์เหตุการณ์บริษัท (Corporate Timeline)</div>
                          ${
                            hist.length === 0
                              ? '<div class="text-slate-500 text-[11px]">ดำเนินการปกติตั้งแต่ก่อตั้ง</div>'
                              : hist.map((h) => `<div class="text-[11px] border-l-2 border-amber-500 pl-2 py-0.5">[ปี ${h.year}] <b>${h.event}</b> — ${h.textTh}</div>`).join('')
                          }
                        </div>
                      </div>`;
                  })()
            }
          </div>
        </div>
      </div>`;

        document.getElementById('selInspectCompV270')?.addEventListener('change', (e) => {
      uiState.selectedFounderCompIdV270 = e.target.value;
      renderFoundersWindowV270();
    });
    box.querySelectorAll('[data-select-comp-v270]').forEach((el) => {
      el.addEventListener('click', (e) => {
        if (e.target.closest('[data-entity-link]')) return;
        uiState.selectedFounderCompIdV270 = el.getAttribute('data-select-comp-v270');
        renderFoundersWindowV270();
      });
    });
    bindDynamicDossierLinks(box);
  }

  function renderNextGenWindowV270() {
    const box = document.getElementById('nextgenWindowBody');
    if (!box || !world) return;
    // PR-304: pre-hydrated by Engine.hydrateAllWorldSubsystems (zero UI read-path mutation)

    const lp = world.lifePathV270 || { trackCounts: {}, recentDecisions: [], switchFeed: [] };
    const youths = (world.youthV270 || []).filter((y) => y && !y.convertedNpcId);
    const topGlobalNeed = Engine.getTopNeedsV270(world, 'GLOBAL', 1)[0];

    box.innerHTML = `
      <div class="space-y-4 text-xs">
        <div class="flex flex-wrap items-center justify-between gap-2 bg-slate-950 p-3 rounded-xl border border-emerald-500/40">
          <div>
            <h3 class="text-sm font-extrabold text-emerald-300">🌱 คนรุ่นใหม่และเส้นทางชีวิต (Youth Pipeline, Softmax Life-Paths & Mid-Life Switches)</h3>
            <p class="text-[11px] text-slate-400">เยาวชนรอตัดสินใจ: <b>${youths.length}/400</b> คน • ความต้องการอันดับ 1 ของโลกขณะนี้: <b class="text-sky-300">${topGlobalNeed ? topGlobalNeed.nameTh + ' (' + topGlobalNeed.intensity + '/100)' : '-'}</b></p>
          </div>
                  </div>

        <div class="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2.5">
          <div class="font-bold text-sky-300 text-sm">📊 สถิติการเลือกเส้นทางชีวิตสะสมทั่วโลก (เทียบกับความต้องการสูงสุด: ${topGlobalNeed ? topGlobalNeed.nameTh : '-'})</div>
          <div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
            ${(Engine.LIFE_PATHS_V270 || ['MILITARY', 'POLITICS', 'BUSINESS', 'ACADEMIA', 'CIVIL_SERVICE', 'MEDIA', 'UNDERGROUND', 'EMIGRATE'])
              .map(
                (k) => `
                <div class="bg-slate-900 p-2.5 rounded-lg border border-slate-800 text-center">
                  <div class="text-[10px] text-slate-400 font-bold">${k}</div>
                  <div class="text-base font-extrabold text-emerald-400 mt-0.5">${lp.trackCounts?.[k] || 0}</div>
                  <div class="text-[9px] text-slate-500 truncate">${(Engine.LIFE_PATH_LABELS_TH_V270 && Engine.LIFE_PATH_LABELS_TH_V270[k]) || k}</div>
                </div>`
              )
              .join('')}
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div class="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2.5">
            <div class="font-bold text-amber-300 text-sm">🧒 เยาวชนและทายาทที่กำลังจะตัดสินใจเลือกอนาคต (อายุ 15–21 ปี)</div>
            <div class="space-y-2 max-h-80 overflow-y-auto">
              ${
                youths.slice(0, 30).map((y) => {
                  const p1 = y.parentIds?.[0] && world.npcs[y.parentIds[0]];
                  const h = y.houseId && world.kinV250?.houses?.[y.houseId];
                  return `
                    <div class="bg-slate-900 p-2.5 rounded-lg border border-slate-800 space-y-1">
                      <div class="flex justify-between items-center">
                        <span class="font-bold text-white">${y.name} (อายุ ${y.age} ปี • ${y.stateId})</span>
                        <span class="px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 text-[10px] font-bold">${y.educationChoiceV270 ? 'สายศึกษา: ' + y.educationChoiceV270 : 'รอเลือกตอนอายุ 18'}</span>
                      </div>
                      <div class="text-[11px] text-slate-300">บิดา/มารดา: ${p1 ? p1.name : '-'} ${h ? `• ตระกูล: <b class="text-amber-300">${h.name}</b>` : ''}</div>
                      <div class="text-[10px] text-slate-400">สติปัญญา: <b>${y.traits?.intelligence}</b> • ทะเยอทะยาน: <b>${y.traits?.ambition}</b> • เสน่ห์: <b>${y.traits?.charisma}</b> • อุดมการณ์: <b>${y.traits?.ideology}</b></div>
                    </div>`;
                }).join('')
              }
            </div>
          </div>

          <div class="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2.5">
            <div class="font-bold text-emerald-300 text-sm">🔄 การตัดสินใจเลือกเส้นทางชีวิตและการผันตัวกลางคันล่าสุด</div>
            <div class="space-y-2 max-h-80 overflow-y-auto">
              ${(lp.switchFeed || [])
                .slice(0, 12)
                .map(
                  (sw) => `
                  <div class="bg-slate-900 p-2.5 rounded-lg border border-purple-500/30 space-y-1">
                    <div class="flex justify-between items-center">
                      <button type="button" data-entity-link="person:${sw.npcId}" class="font-bold text-purple-300 hover:underline">${sw.npcName} (วัย ${sw.age} ปี • ${sw.stateName})</button>
                      <span class="px-1.5 py-0.5 rounded bg-purple-500/20 text-purple-300 text-[10px] font-bold">ผันตัวกลางคัน</span>
                    </div>
                    <div class="text-[11px] text-white font-semibold">${sw.switchTh}</div>
                    <div class="text-[10px] text-amber-300">เพราะ${sw.reasonTh}</div>
                  </div>`
                )
                .join('')}
              ${(lp.recentDecisions || [])
                .slice(0, 18)
                .map(
                  (d) => `
                  <div class="bg-slate-900 p-2.5 rounded-lg border border-slate-800 space-y-1">
                    <div class="flex justify-between items-center">
                      <button type="button" data-entity-link="person:${d.npcId}" class="font-bold text-emerald-300 hover:underline">${d.npcName} (วัย ${d.age} ปี • ${d.stateName})</button>
                      <span class="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">${d.choice} (${d.score} คะแนน)</span>
                    </div>
                    <div class="text-[10px] text-slate-300">เพราะ${d.reasonTh}</div>
                  </div>`
                )
                .join('')}
            </div>
          </div>
        </div>
      </div>`;

        bindDynamicDossierLinks(box);
  }

  function renderWatchlistWhoDidWhatV270() {
    if (!world) return '';
    const watchedNpcIds = new Set();
    (world.watchlistItems || []).forEach((it) => {
      if (it && it.kind === 'npc' && world.npcs?.[it.id]) watchedNpcIds.add(it.id);
    });
    (world.trackedEntities || []).forEach((uri) => {
      if (typeof uri === 'string' && (uri.startsWith('person:') || uri.startsWith('npc:'))) {
        const id = uri.split(':')[1];
        if (world.npcs?.[id]) watchedNpcIds.add(id);
      }
    });
    // Include up to 4 notable national/party/company actors if user hasn't pinned NPCs yet
    if (watchedNpcIds.size === 0 && Array.isArray(world.actionLedgerV270)) {
      for (let i = 0; i < world.actionLedgerV270.length && watchedNpcIds.size < 4; i++) {
        const pid = world.actionLedgerV270[i]?.personId;
        if (pid && world.npcs?.[pid]) watchedNpcIds.add(pid);
      }
    }

    const npcList = [...watchedNpcIds].map((id) => world.npcs[id]).filter(Boolean);
    return `
      <div class="bg-slate-950 border border-emerald-500/40 rounded-xl p-4 space-y-3 mt-4 text-xs">
        <div class="flex justify-between items-center border-b border-slate-800 pb-2">
          <span class="text-sm font-bold text-emerald-300">🕵️ ใครทำอะไร (บันทึก 5 การกระทำล่าสุดของตัวละครที่ติดตาม)</span>
          <span class="text-[11px] text-slate-400">ติดตาม ${npcList.length} บุคลากร</span>
        </div>
        ${
          npcList.length === 0
            ? '<div class="text-slate-400">ยังไม่มีตัวละครที่ติดตาม</div>'
            : `<div class="grid grid-cols-1 md:grid-cols-2 gap-3">${npcList
                .map((n) => {
                  const acts = Array.isArray(n.actionLogV270) ? n.actionLogV270.slice(0, 5) : [];
                  return `
                    <div class="bg-slate-900 p-3 rounded-lg border border-slate-800 space-y-1.5">
                      <div class="flex justify-between items-center">
                        <button type="button" data-entity-link="person:${n.id}" class="font-bold text-sky-300 hover:underline">${n.name} (${n.stateId})</button>
                        <span class="text-[10px] text-amber-300">${n.positionTitle || n.positionId}</span>
                      </div>
                      ${
                        acts.length === 0
                          ? '<div class="text-[11px] text-slate-500">ยังไม่มีการกระทำใหม่</div>'
                          : acts
                              .map(
                                (a) => `
                                <div class="text-[11px] border-l-2 border-emerald-500 pl-2 py-0.5">
                                  <div class="text-white truncate">[${a.category}] ${a.headline}</div>
                                  <div class="text-[10px] text-amber-300 truncate">เพราะ${a.motiveTh}</div>
                                </div>`
                              )
                              .join('')
                      }
                    </div>`;
                })
                .join('')}</div>`
        }
      </div>`;
  }


  function openPartyDetailModalV260(partyId) {
    if (!world || !world.partyV260) return;
    const p = world.partyV260.parties[partyId] || (world.partyV260.archive || []).find((a) => a.id === partyId);
    if (!p) return;
    const st = world.states[p.stateId];
    const ldr = p.leaderId ? world.npcs[p.leaderId] : null;
    const dep = p.deputyId ? world.npcs[p.deputyId] : null;
    const members = (p.memberIds || []).map((id) => world.npcs[id]).filter(Boolean);
    const infSummary = Engine.getInfluenceSummaryV260 ? Engine.getInfluenceSummaryV260(world, { type: 'party', id: p.id }, 10) : [];

    let modal = document.getElementById('partyDetailModalV260');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'partyDetailModalV260';
      modal.className = 'fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-3 overflow-y-auto';
      document.body.appendChild(modal);
    }

    const billsProposed = (p.record?.billsProposedIds || []).length;
    const billsPassed = (p.record?.billsPassedIds || []).length;
    const billsBlocked = (p.record?.billsBlockedIds || []).length;

    modal.innerHTML = `
      <div class="bg-slate-900 border border-sky-500/50 rounded-2xl max-w-4xl w-full p-4 sm:p-5 space-y-4 text-xs shadow-2xl max-h-[90vh] overflow-y-auto">
        <div class="flex justify-between items-start gap-3 border-b border-slate-800 pb-3">
          <div>
            <div class="flex items-center gap-2">
              <span class="w-3.5 h-3.5 rounded-full inline-block" style="background:${p.color || '#38bdf8'}"></span>
              <h3 class="text-base sm:text-lg font-bold text-white">${p.name} <span class="text-slate-400 font-normal text-xs">(${p.nameEn})</span></h3>
              <span class="px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 border border-sky-500/40 font-bold text-[11px]">${p.status}</span>
            </div>
            <p class="text-[11px] text-slate-400 mt-1">
              รัฐ: <b class="text-white">${st ? st.flag + ' ' + st.name : p.stateId}</b> • สายอุดมการณ์: <b class="text-amber-300">${p.archetype}</b> • ก่อตั้ง ค.ศ. ${p.foundedYear} (${p.foundedBy})
              ${p.legacyName ? `• เดิม: <span class="text-slate-300">${p.legacyName}</span>` : ''}
            </p>
          </div>
          <button type="button" id="btnClosePartyModalV260" class="px-3 py-1 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-bold">✕ ปิด</button>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div class="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-1.5">
            <div class="font-bold text-sky-300 border-b border-slate-800 pb-1">👤 ผู้นำและสถิติพรรค</div>
            <div>หัวหน้าพรรค: <b class="text-white">${ldr ? ldr.name : '-'}</b></div>
            <div>รองหัวหน้า: <b class="text-slate-200">${dep ? dep.name : '-'}</b></div>
            <div>ที่นั่งสภาแห่งชาติ: <b class="text-emerald-400">${p.seats || 0} ที่นั่ง</b> (${(p.voteShare || 0).toFixed(1)}%)</div>
            <div>ความนิยมปัจจุบัน: <b class="text-sky-400">${Math.round(p.popularity || 0)}%</b> • เอกภาพ: <b class="text-amber-300">${Math.round(p.cohesion || 0)}%</b></div>
            <div>กองทุนพรรค: <b class="text-emerald-300">${(p.funding?.totalB || 0).toFixed(3)}B</b> • ข่าวฉาว: <b class="text-rose-400">${Math.round(p.scandalLoad || 0)}/100</b></div>
          </div>

          <div class="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-1.5">
            <div class="font-bold text-amber-300 border-b border-slate-800 pb-1">📊 นโยบายที่กำลังส่งผล & สถิติกฎหมาย</div>
            <div>จุดยืนภาษี: <b>${p.platform?.taxStance || 'MODERATE'}</b> • งบทหาร: <b>${p.platform?.militaryBudgetStance || 'MODERATE'}</b></div>
            <div>การค้า: <b>${p.platform?.tradeStance || 'MIXED'}</b> • พรมแดน: <b>${p.platform?.migrationStance || 'QUOTA'}</b></div>
            <div>การทูต: <b>${p.platform?.foreignStance || 'BALANCED'}</b> • ธนาคารกลาง: <b>${p.platform?.centralBankStance || 'INDEPENDENT'}</b></div>
            <div>กระจายอำนาจ: <b>${p.platform?.autonomyStance || 'CENTRALIST'}</b></div>
            <div class="pt-1 border-t border-slate-800 text-[11px] text-violet-300">
              ⚖️ เสนอร่างกฎหมาย: <b>${billsProposed}</b> • ผ่านสภา: <b class="text-emerald-400">${billsPassed}</b> • ตกสภา: <b class="text-rose-400">${billsBlocked}</b>
            </div>
          </div>

          <div class="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-1.5 max-h-44 overflow-y-auto">
            <div class="font-bold text-emerald-300 border-b border-slate-800 pb-1">👥 สมาชิกพรรค (${members.length}/60 คน)</div>
            ${members.map((m) => `
              <div class="flex justify-between items-center py-0.5 border-b border-slate-900">
                <span class="text-white">${m.name} <span class="text-[10px] text-slate-400">(${m.positionTitle || m.positionId})</span></span>
                <span class="px-1.5 py-0.5 rounded bg-slate-800 text-[10px] text-sky-300">${m.partyRole || 'MEMBER'}</span>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div class="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-1.5 max-h-52 overflow-y-auto">
            <div class="font-bold text-indigo-300 border-b border-slate-800 pb-1">🕸️ สรุปใยอำนาจของพรรค (${infSummary.length} เส้นเชื่อมโยงหลัก)</div>
            ${infSummary.length === 0 ? '<div class="text-slate-500">ไม่มีข้อมูลเส้นเชื่อมโยง</div>' : infSummary.map((e) => `
              <div class="p-1.5 rounded bg-slate-900/90 border border-slate-800">
                <div class="flex justify-between">
                  <span class="font-bold text-sky-300">${e.directionLabelTh}</span>
                  <span class="text-amber-300 font-mono">Strength ${e.strength}/100</span>
                </div>
                <div class="text-[11px] text-slate-300">${e.whyTh}</div>
              </div>
            `).join('')}
          </div>

          <div class="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-1.5 max-h-52 overflow-y-auto">
            <div class="font-bold text-amber-300 border-b border-slate-800 pb-1">📜 ประวัติพรรค (Party History)</div>
            ${(p.history || []).map((h) => `
              <div class="py-1 border-b border-slate-900 text-[11px]">
                <span class="text-sky-400 font-mono">[ค.ศ. ${h.year}]</span> <span class="text-slate-200">${h.text}</span>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
    modal.classList.remove('hidden');
    document.getElementById('btnClosePartyModalV260')?.addEventListener('click', () => {
      modal.classList.add('hidden');
    });
  }

  function renderPartiesWindow() {
    const box = document.getElementById('partiesWindowBody');
    if (!box || !world) return;
    // PR-304: pre-hydrated by Engine.hydrateAllWorldSubsystems (zero UI read-path mutation)

    const sub = uiState.partiesSubTab || 'parliament';
    const allStates = Object.values(world.states).filter((s) => s && !s.isExiled);
    const selStateId = (uiState.partiesSelectedStateId && world.states[uiState.partiesSelectedStateId]) ? uiState.partiesSelectedStateId : 'TH';
    uiState.partiesSelectedStateId = selStateId;
    const st = world.states[selStateId] || allStates[0];
    const ps = st.partySystemV260 || {};
    const stParties = Engine.getActivePartiesOfStateV260 ? Engine.getActivePartiesOfStateV260(world, st.id, true) : [];
    const totalSeats = st.parliament?.totalSeats || 500;

    const statusBadgeMap = {
      RULING: { label: '👑 แกนนำรัฐบาล', cls: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' },
      COALITION_PARTNER: { label: '🤝 พรรคร่วมรัฐบาล', cls: 'bg-sky-500/20 text-sky-300 border-sky-500/40' },
      OPPOSITION: { label: '📢 ฝ่ายค้าน', cls: 'bg-amber-500/20 text-amber-300 border-amber-500/40' },
      BANNED: { label: '🚫 ถูกสั่งแบน', cls: 'bg-rose-500/20 text-rose-300 border-rose-500/40' },
      UNDERGROUND: { label: '🕶️ ใต้ดิน', cls: 'bg-fuchsia-500/20 text-fuchsia-300 border-fuchsia-500/40' },
      EXILE: { label: '✈️ พลัดถิ่น', cls: 'bg-purple-500/20 text-purple-300 border-purple-500/40' }
    };

    let subHtml = '';

    if (sub === 'parliament') {
      // Horizontal stacked seat bar + legend + party cards
      const seated = stParties.filter((p) => (p.seats || 0) > 0).sort((a, b) => (b.seats || 0) - (a.seats || 0));
      const seatBarSegments = seated.map((p) => {
        const pct = Math.max(1, ((p.seats || 0) / Math.max(1, totalSeats)) * 100);
        return `<div style="width:${pct.toFixed(2)}%;background:${p.color || '#38bdf8'}" class="h-6 flex items-center justify-center text-[10px] font-bold text-slate-950 overflow-hidden whitespace-nowrap px-1" title="${p.name}: ${p.seats} ที่นั่ง (${(p.voteShare || 0).toFixed(1)}%)">${p.seats >= 25 ? `${p.shortName} (${p.seats})` : ''}</div>`;
      }).join('');

      const partyCardsHtml = stParties.map((p) => {
        const ldr = p.leaderId ? world.npcs[p.leaderId] : null;
        const dep = p.deputyId ? world.npcs[p.deputyId] : null;
        const sb = statusBadgeMap[p.status] || statusBadgeMap.OPPOSITION;
        const archObj = (Engine.PARTY_ARCHETYPES_V260 || []).find((a) => a.id === p.archetype);
        const popHist = Array.isArray(p.popHistory) && p.popHistory.length > 0 ? p.popHistory : [Math.round(p.popularity || 20)];
        const sparkPts = popHist.map((v, idx) => `${idx * 10},${28 - clamp(Math.round((v / 100) * 26), 2, 26)}`).join(' ');
        const houses = (p.patronHouseIds || []).map((hid) => world.kinV250?.houses?.[hid]?.name || hid);
        const movs = (p.links?.movementIds || []).map((mid) => (world.undergroundV250?.movements || []).find((m) => m.id === mid)?.name || mid);
        const fSp = p.links?.foreignSponsorStateId && world.states[p.links.foreignSponsorStateId];

        return `
          <div data-open-party-modal="${p.id}" class="bg-slate-950 border border-slate-800 hover:border-sky-500/60 rounded-xl p-3.5 space-y-2.5 text-xs cursor-pointer transition">
            <div class="flex justify-between items-start gap-2">
              <div>
                <div class="flex items-center gap-1.5">
                  <span class="w-3 h-3 rounded-full inline-block shrink-0" style="background:${p.color || '#38bdf8'}"></span>
                  <span class="font-bold text-sm text-white">${p.name}</span>
                  <span class="text-[10px] text-slate-400">(${p.nameEn})</span>
                </div>
                <div class="flex flex-wrap items-center gap-1.5 mt-1">
                  <span class="px-2 py-0.5 rounded bg-slate-900 text-sky-300 border border-slate-700 text-[10px] font-semibold">${archObj ? archObj.labelTh : p.archetype}</span>
                  <span class="px-2 py-0.5 rounded border text-[10px] font-bold ${sb.cls}">${sb.label}</span>
                  ${fSp ? `<span class="px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-500/40 text-[10px]">🕵️ หนุนโดย ${fSp.flag || ''} ${fSp.shortName}</span>` : ''}
                </div>
              </div>
              <div class="text-right">
                <div class="text-sm font-extrabold text-emerald-400">${p.seats || 0} ที่นั่ง</div>
                <div class="text-[10px] text-slate-400">โหวต ${(p.voteShare || 0).toFixed(1)}% • นิยม ${Math.round(p.popularity || 0)}%</div>
              </div>
            </div>

            <div class="grid grid-cols-2 gap-2 bg-slate-900/80 p-2 rounded-lg border border-slate-800/80 text-[11px]">
              <div>หัวหน้า: ${ldr ? `<button type="button" data-entity-link="person:${ldr.id}" class="text-sky-400 hover:underline font-bold">${ldr.name}</button>` : '-'}</div>
              <div>รองหัวหน้า: ${dep ? `<button type="button" data-entity-link="person:${dep.id}" class="text-indigo-300 hover:underline font-semibold">${dep.name}</button>` : '-'}</div>
              <div>สมาชิก: <b class="text-white">${(p.memberIds || []).length}/60 คน</b></div>
              <div class="flex items-center gap-1">
                <span>แนวโน้มนิยม:</span>
                <svg width="110" height="28" class="bg-slate-950 rounded border border-slate-800 px-1">
                  <polyline fill="none" stroke="${p.color || '#38bdf8'}" stroke-width="2" points="${sparkPts}" />
                </svg>
              </div>
            </div>

            <!-- 4 Ideological Axes Bars -->
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-1.5 text-[10px]">
              <div class="bg-slate-900 p-1.5 rounded border border-slate-800">
                <div class="flex justify-between text-slate-400"><span>เศรษฐกิจ (ซ้าย/ขวา)</span><b class="text-white">${p.axes?.economic || 0}</b></div>
                <div class="w-full h-1.5 bg-slate-800 rounded mt-1 overflow-hidden"><div class="h-full bg-sky-400" style="width:${clamp(((p.axes?.economic || 0) + 100) / 2, 2, 98)}%"></div></div>
              </div>
              <div class="bg-slate-900 p-1.5 rounded border border-slate-800">
                <div class="flex justify-between text-slate-400"><span>สังคม (ก้าวหน้า/จารีต)</span><b class="text-white">${p.axes?.social || 0}</b></div>
                <div class="w-full h-1.5 bg-slate-800 rounded mt-1 overflow-hidden"><div class="h-full bg-purple-400" style="width:${clamp(((p.axes?.social || 0) + 100) / 2, 2, 98)}%"></div></div>
              </div>
              <div class="bg-slate-900 p-1.5 rounded border border-slate-800">
                <div class="flex justify-between text-slate-400"><span>ชาตินิยม</span><b class="text-white">${p.axes?.nationalism || 0}</b></div>
                <div class="w-full h-1.5 bg-slate-800 rounded mt-1 overflow-hidden"><div class="h-full bg-amber-400" style="width:${clamp(p.axes?.nationalism || 0, 2, 98)}%"></div></div>
              </div>
              <div class="bg-slate-900 p-1.5 rounded border border-slate-800">
                <div class="flex justify-between text-slate-400"><span>อำนาจนิยม</span><b class="text-white">${p.axes?.authoritarian || 0}</b></div>
                <div class="w-full h-1.5 bg-slate-800 rounded mt-1 overflow-hidden"><div class="h-full bg-rose-400" style="width:${clamp(p.axes?.authoritarian || 0, 2, 98)}%"></div></div>
              </div>
            </div>

            <!-- Funding & Scandal & Patron Chips -->
            <div class="flex flex-wrap items-center justify-between gap-1.5 pt-1 border-t border-slate-800 text-[10px]">
              <div class="flex flex-wrap gap-1">
                <span class="px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">💰 ทุน ${(p.funding?.totalB || 0).toFixed(3)}B</span>
                <span class="px-1.5 py-0.5 rounded bg-rose-500/15 text-rose-300 border border-rose-500/30">📰 ข่าวฉาว ${Math.round(p.scandalLoad || 0)}/100</span>
                ${houses.map((hn) => `<span class="px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/30">👑 ${hn}</span>`).join('')}
                ${movs.map((mn) => `<span class="px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-500/40">🚩 ${mn}</span>`).join('')}
              </div>
              <div class="flex flex-wrap gap-1 text-slate-300">
                <span class="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800">ภาษี:${p.platform?.taxStance}</span>
                <span class="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800">การค้า:${p.platform?.tradeStance}</span>
                <span class="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800">พรมแดน:${p.platform?.migrationStance}</span>
              </div>
            </div>
          </div>
        `;
      }).join('');

      subHtml = `
        <div class="space-y-4">
          <div class="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-2.5">
            <div class="flex flex-wrap justify-between items-center gap-2">
              <div class="text-xs font-bold text-white">
                🏛️ แผนผังที่นั่งรัฐสภาแห่ง ${st.flag || ''} ${st.name} (รวม ${totalSeats} ที่นั่ง • รัฐบาล ${st.parliament?.coalitionSeats || 280} : ฝ่ายค้าน ${st.parliament?.oppositionSeats || 220})
              </div>
              <div class="text-[11px] text-slate-400">
                ระบบเลือกตั้ง: <b class="text-sky-300">${ps.electoralSystem || 'PR'}</b> • บริหาร: <b class="text-amber-300">${ps.executiveType || 'PARLIAMENTARY'}</b> • ความสุจริต: <b class="text-emerald-400">${ps.electionIntegrity ?? 80}%</b>
              </div>
            </div>
            <div class="w-full h-6 rounded-lg overflow-hidden flex border border-slate-700 bg-slate-900">
              ${seatBarSegments}
            </div>
            <div class="flex flex-wrap gap-2 pt-1 text-[11px]">
              ${seated.map((p) => `
                <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-900 border border-slate-800">
                  <span class="w-2.5 h-2.5 rounded-full inline-block" style="background:${p.color || '#38bdf8'}"></span>
                  <b class="text-white">${p.name}</b>: <span class="text-emerald-400">${p.seats}</span> (${(p.voteShare || 0).toFixed(1)}%)
                </span>
              `).join('')}
            </div>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-2 gap-3">
            ${partyCardsHtml}
          </div>
        </div>
      `;
    } else if (sub === 'elections') {
      const lastEl = ps.lastElection;
      const coal = (world.partyV260.coalitions || []).find((c) => c.stateId === st.id);
      const pmParty = coal && world.partyV260.parties[coal.pmPartyId];
      const pmNpc = pmParty && pmParty.leaderId ? world.npcs[pmParty.leaderId] : (st.positions?.PRIME_MINISTER ? world.npcs[st.positions.PRIME_MINISTER] : null);
      const upcomingList = allStates
        .slice()
        .sort((a, b) => (a.partySystemV260?.nextElectionYear || 2028) - (b.partySystemV260?.nextElectionYear || 2028))
        .slice(0, 12);
      const regFeed = (world.chronicle || []).filter((e) => e.category === 'REGIONAL_ELECTION' || e.subKind === 'MIDTERM_SWING').slice(0, 8);

      subHtml = `
        <div class="space-y-4 text-xs">
          

          <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <!-- Last Election Results & Coalition Card -->
            <div class="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800 pb-2">
                <span class="font-bold text-white">🗳️ ผลการเลือกตั้งล่าสุดของ ${st.name} (ค.ศ. ${lastEl?.year || 2025})</span>
                <span class="text-[11px] text-sky-300">ผู้มาใช้สิทธิ์: <b>${lastEl?.turnoutPct !== null && lastEl?.turnoutPct !== undefined ? lastEl.turnoutPct + '%' : 'แต่งตั้งโดยสภาความมั่นคง'}</b></span>
              </div>
              <table class="w-full text-left border-collapse text-[11px]">
                <thead>
                  <tr class="border-b border-slate-800 text-slate-400">
                    <th class="py-1">พรรคการเมือง</th>
                    <th class="py-1 text-right">คะแนนเสียง</th>
                    <th class="py-1 text-right">ที่นั่งสภา</th>
                    <th class="py-1 text-right">สถานะ</th>
                  </tr>
                </thead>
                <tbody>
                  ${stParties.map((p) => `
                    <tr class="border-b border-slate-900">
                      <td class="py-1 font-semibold text-white">${p.name}</td>
                      <td class="py-1 text-right font-mono text-sky-300">${(p.voteShare || 0).toFixed(1)}%</td>
                      <td class="py-1 text-right font-mono font-bold text-emerald-400">${p.seats || 0}</td>
                      <td class="py-1 text-right text-[10px]">${p.status}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>

              <div class="bg-slate-900 p-3 rounded-lg border border-slate-800 space-y-1.5">
                <div class="flex justify-between items-center">
                  <span class="font-bold text-emerald-300">🤝 รัฐบาลผสมปัจจุบัน (${coal ? coal.id : 'รัฐบาลพรรคเดียว'})</span>
                  <span class="text-[11px] text-amber-300">เสถียรภาพ: <b>${coal ? coal.stability : (st.democracyState?.coalitionStability || 75)}%</b></span>
                </div>
                <div>นายกรัฐมนตรี/ผู้นำบริหาร: ${pmNpc ? `<button type="button" data-entity-link="person:${pmNpc.id}" class="text-sky-400 hover:underline font-bold">${pmNpc.name}</button>` : '-'}</div>
                <div>พรรคร่วมรัฐบาล: <b class="text-white">${(coal?.partyIds || []).map((pid) => world.partyV260.parties[pid]?.name || pid).join(' + ') || '-'}</b></div>
                <div>นโยบายร่วมที่ตกลงกัน: <span class="text-slate-300">${(coal?.agreedPolicies || []).join(' • ') || 'บริหารราชการตามกรอบหลัก'}</span></div>
              </div>
            </div>

            <!-- Upcoming Elections & Regional Feed -->
            <div class="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-3">
              <div class="font-bold text-amber-300 border-b border-slate-800 pb-1.5">📅 ปฏิทินการเลือกตั้งระดับชาติที่กำลังจะมาถึง</div>
              <div class="grid grid-cols-2 gap-1.5 max-h-44 overflow-y-auto">
                ${upcomingList.map((s) => `
                  <div class="p-2 rounded bg-slate-900 border border-slate-800 flex justify-between items-center text-[11px]">
                    <span>${s.flag || ''} <b>${s.shortName}</b> (${s.partySystemV260?.electoralSystem || 'PR'})</span>
                    <span class="px-1.5 py-0.5 rounded bg-sky-500/20 text-sky-300 font-mono font-bold">ค.ศ. ${s.partySystemV260?.nextElectionYear || 2028}</span>
                  </div>
                `).join('')}
              </div>

              <div class="font-bold text-teal-300 border-b border-slate-800 pb-1.5 pt-2">🏙️ ความเคลื่อนไหวการเลือกตั้งผู้ว่าฯ และสภาท้องถิ่น</div>
              <div class="space-y-1.5 max-h-44 overflow-y-auto">
                ${regFeed.length === 0 ? '<div class="text-slate-500">ยังไม่มีรายการเลือกตั้งท้องถิ่นล่าสุด</div>' : regFeed.map((ev) => `
                  <div class="p-2 rounded bg-slate-900 border border-slate-800 text-[11px] text-slate-200">
                    <span class="text-sky-400 font-mono">[${ev.date}]</span> ${ev.text}
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        </div>
      `;
    } else if (sub === 'web') {
      // Sub-tab 3: 🕸️ ใยอำนาจ (Entity selector, radial SVG graph, explainInfluenceV260 pathfinder, 14 links fire table)
      const focusType = uiState.partiesWebEntityType || 'party';
      const defaultPartyId = (stParties[0] && stParties[0].id) || Object.keys(world.partyV260.parties)[0];
      const focusId = uiState.partiesWebEntityId || defaultPartyId;
      const topEdges = Engine.getInfluenceSummaryV260 ? Engine.getInfluenceSummaryV260(world, { type: focusType, id: focusId }, 12) : [];

      const centerLabel = stParties.find((p) => p.id === focusId)?.shortName || focusId;
      const radialNodesSvg = topEdges.map((e, idx) => {
        const angle = (idx / Math.max(1, topEdges.length)) * Math.PI * 2 - Math.PI / 2;
        const r = 115;
        const nx = Math.round(180 + Math.cos(angle) * r);
        const ny = Math.round(145 + Math.sin(angle) * r);
        const other = (e.from.id === focusId) ? e.to : e.from;
        const lbl = String(other.label || other.id).slice(0, 16);
        return `
          <line x1="180" y1="145" x2="${nx}" y2="${ny}" stroke="#38bdf8" stroke-opacity="${clamp((e.strength || 50) / 100, 0.25, 0.95)}" stroke-width="${Math.max(1.5, (e.strength || 50) / 25)}" />
          <g transform="translate(${nx},${ny})">
            <circle r="18" fill="#0f172a" stroke="#f59e0b" stroke-width="1.5" />
            <text y="3" text-anchor="middle" fill="#f8fafc" font-size="8.5" font-weight="bold">${lbl}</text>
          </g>
        `;
      }).join('');

      const pathAId = uiState.partiesPathPartyId || defaultPartyId;
      const allHouses = Object.values(world.kinV250?.houses || {}).filter((h) => h && !h.extinct);
      const pathBId = uiState.partiesPathHouseId || (allHouses[0] && allHouses[0].id) || null;
      const pathExplanation = Engine.explainInfluenceV260
        ? Engine.explainInfluenceV260(world, { type: 'party', id: pathAId }, { type: 'house', id: pathBId })
        : '';

      const linkRows = (Engine.WEB_LINKS_V260 || []).map((lk) => {
        const fires = world.partyV260.stats?.linkFires?.[lk.id] || 0;
        return `
          <tr class="border-b border-slate-900">
            <td class="py-1.5 px-2 font-mono text-sky-400">#${lk.num}</td>
            <td class="py-1.5 px-2 font-bold text-white">${lk.labelTh}</td>
            <td class="py-1.5 px-2 font-mono text-slate-400">${lk.functionName}</td>
            <td class="py-1.5 px-2 text-right font-mono font-bold text-emerald-400">${fires.toLocaleString()} ครั้ง</td>
          </tr>
        `;
      }).join('');

      subHtml = `
        <div class="space-y-4 text-xs">
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <!-- Radial SVG Graph -->
            <div class="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-2.5">
              <div class="flex flex-wrap justify-between items-center gap-2">
                <span class="font-bold text-sky-300">🕸️ แผนผังรัศมีใยอำนาจ (Radial Influence Graph — Top 12)</span>
                <select id="selPartiesWebFocusParty" class="bg-slate-900 border border-slate-700 rounded px-2 py-1 text-white">
                  ${stParties.map((p) => `<option value="${p.id}" ${p.id === focusId ? 'selected' : ''}>${p.name}</option>`).join('')}
                </select>
              </div>
              <div class="flex justify-center bg-slate-900/90 rounded-xl border border-slate-800 p-2">
                <svg viewBox="0 0 360 290" class="w-full max-w-[380px] h-auto">
                  ${radialNodesSvg}
                  <circle cx="180" cy="145" r="26" fill="#0284c7" stroke="#e0f2fe" stroke-width="2" />
                  <text x="180" y="148" text-anchor="middle" fill="#ffffff" font-size="10" font-weight="bold">${centerLabel}</text>
                </svg>
              </div>
              <div class="bg-slate-900 p-2.5 rounded-lg border border-slate-800 space-y-1.5">
                <div class="font-bold text-amber-300">🔍 ค้นหาเส้นทางอิทธิพล (BFS Path Depth ≤ 3)</div>
                <div class="flex flex-wrap gap-1.5">
                  <select id="selPartiesPathA" class="bg-slate-950 border border-slate-700 rounded px-2 py-1 text-white flex-1">
                    ${Object.values(world.partyV260.parties).slice(0, 40).map((p) => `<option value="${p.id}" ${p.id === pathAId ? 'selected' : ''}>${p.name}</option>`).join('')}
                  </select>
                  <select id="selPartiesPathB" class="bg-slate-950 border border-slate-700 rounded px-2 py-1 text-white flex-1">
                    ${allHouses.slice(0, 40).map((h) => `<option value="${h.id}" ${h.id === pathBId ? 'selected' : ''}>${h.name} (${h.stateId})</option>`).join('')}
                  </select>
                </div>
                <div class="p-2 rounded bg-slate-950 border border-slate-800 text-[11px] text-emerald-300">${pathExplanation}</div>
              </div>
            </div>

            <!-- Edge Breakdown List -->
            <div class="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-2 max-h-[430px] overflow-y-auto">
              <div class="font-bold text-white border-b border-slate-800 pb-1.5">🔗 รายละเอียดเส้นใยอิทธิพลขององค์กรที่เลือก (${topEdges.length} รายการ)</div>
              ${topEdges.map((e) => `
                <div class="p-2 rounded-lg bg-slate-900 border border-slate-800 space-y-1">
                  <div class="flex justify-between items-center">
                    <span class="font-bold text-sky-300">${e.directionLabelTh} <span class="text-[10px] text-slate-400">[${e.kind}]</span></span>
                    <span class="font-mono font-bold text-amber-300">${e.strength}/100</span>
                  </div>
                  <div class="w-full h-1.5 bg-slate-800 rounded overflow-hidden">
                    <div class="h-full bg-sky-500" style="width:${e.strength}%"></div>
                  </div>
                  <div class="text-[11px] text-slate-300">${e.whyTh}</div>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- 14 Links Registry Table -->
          <div class="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-2">
            <div class="font-bold text-amber-300 border-b border-slate-800 pb-1.5">🕸️ ตาราง 14 เส้นใยแห่งอำนาจ (WEB_LINKS_V260 Registry & Monthly Fire Stats)</div>
            <div class="overflow-x-auto">
              <table class="w-full text-left border-collapse text-[11px]">
                <thead>
                  <tr class="border-b border-slate-800 text-slate-400">
                    <th class="py-1 px-2">#</th>
                    <th class="py-1 px-2">เส้นใยแห่งอำนาจ (Link Description)</th>
                    <th class="py-1 px-2">ฟังก์ชันระบบ</th>
                    <th class="py-1 px-2 text-right">จำนวนครั้งที่ทำงานสะสม</th>
                  </tr>
                </thead>
                <tbody>${linkRows}</tbody>
              </table>
            </div>
          </div>
        </div>
      `;
    } else if (sub === 'bills') {
      // Sub-tab 4 (P8.10): ⚖️ ร่างกฎหมาย & การลงมติรายพรรค
      const activeBill = st.legislationV230?.activeBill;
      const enacted = (st.legislationV230?.enactedLaws || []).slice(0, 8);
      const blocked = (world.legislationV230?.blockedBillsV260 || []).filter((b) => b.stateId === st.id).slice(0, 8);
      const rets = (st.legislationV230?.recentRetaliations || []).slice(0, 6);

      subHtml = `
        <div class="space-y-4 text-xs">
          <div class="bg-slate-950 p-3.5 rounded-xl border border-violet-500/40 flex flex-wrap items-center justify-between gap-2">
            <div>
              <div class="font-bold text-violet-300">⚖️ เสนอร่างกฎหมาย & ลงมติผ่านสภาในนามพรรคแกนนำรัฐบาล (${st.name})</div>
              <div class="text-[11px] text-slate-400">คำนวณเสียงโหวตรายพรรคจากแกนอุดมการณ์ วินัยพรรค และกลุ่มผู้สนับสนุนเบื้องหลัง</div>
            </div>
            <div class="text-[11px] text-slate-400">🤖 พรรคการเมืองเสนอร่างและโหวตในสภาเองตามวาระและอุดมการณ์</div>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div class="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-2.5">
              <div class="font-bold text-white border-b border-slate-800 pb-1.5">📑 ร่างกฎหมายที่กำลังพิจารณา & ตารางโหวตรายพรรค</div>
              ${!activeBill ? '<div class="text-slate-500">ไม่มีร่างกฎหมายค้างวาระในขณะนี้ (กดเสนอร่างกฎหมายด้านบนได้ทันที)</div>' : `
                <div class="p-2.5 rounded bg-slate-900 border border-violet-500/40 space-y-1.5">
                  <div class="font-bold text-violet-300">${activeBill.titleTh}</div>
                  <div class="text-[11px] text-slate-300">เสนอโดย: <b class="text-white">${activeBill.proposerPartyName || 'พรรครัฐบาล'}</b> • ผู้หนุนหลัง: <span class="text-amber-300">${activeBill.sponsorLabel}</span></div>
                  <div class="text-[11px] text-emerald-400">คาดการณ์ผลโหวต: เห็นชอบ <b>${activeBill.expectedYesVotes}</b> ต่อ ไม่เห็นชอบ <b>${activeBill.expectedNoVotes || (totalSeats - activeBill.expectedYesVotes)}</b> ที่นั่ง</div>
                  <table class="w-full text-left border-collapse text-[11px] mt-1">
                    <thead>
                      <tr class="border-b border-slate-800 text-slate-400">
                        <th class="py-1">พรรค</th>
                        <th class="py-1 text-right text-emerald-400">เห็นชอบ</th>
                        <th class="py-1 text-right text-rose-400">ไม่เห็นชอบ</th>
                        <th class="py-1 text-right text-slate-400">งดออกเสียง</th>
                      </tr>
                    </thead>
                    <tbody>
                      ${(activeBill.partyVotes || []).map((pv) => `
                        <tr class="border-b border-slate-900">
                          <td class="py-1 text-white">${pv.partyName || pv.partyId}</td>
                          <td class="py-1 text-right font-mono text-emerald-400">${pv.yes}</td>
                          <td class="py-1 text-right font-mono text-rose-400">${pv.no}</td>
                          <td class="py-1 text-right font-mono text-slate-400">${pv.abstain}</td>
                        </tr>
                      `).join('')}
                    </tbody>
                  </table>
                </div>
              `}

              <div class="font-bold text-emerald-300 border-b border-slate-800 pb-1 pt-2">✅ กฎหมายที่ผ่านสภาแล้ว (${enacted.length})</div>
              ${enacted.map((b) => `
                <div class="p-2 rounded bg-slate-900 border border-slate-800 text-[11px]">
                  <div class="font-bold text-white">${b.titleTh}</div>
                  <div class="text-slate-400">เสนอโดย: ${b.proposerPartyName || '-'} • มติ ${b.yesVotes}:${b.noVotes} เสียง</div>
                </div>
              `).join('')}
            </div>

            <div class="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-2.5">
              <div class="font-bold text-rose-300 border-b border-slate-800 pb-1.5">❌ ร่างกฎหมายที่ถูกตีตกในสภา (${blocked.length})</div>
              ${blocked.length === 0 ? '<div class="text-slate-500">ยังไม่มีร่างกฎหมายที่ถูกตีตกในรัฐนี้</div>' : blocked.map((b) => `
                <div class="p-2 rounded bg-slate-900 border border-rose-500/30 text-[11px]">
                  <div class="font-bold text-rose-300">${b.titleTh}</div>
                  <div class="text-slate-400">เสนอโดย: ${b.proposerPartyName || '-'} • ตกสภาด้วยคะแนน ${b.yesVotes}:${b.noVotes} เสียง</div>
                </div>
              `).join('')}

              <div class="font-bold text-amber-300 border-b border-slate-800 pb-1.5 pt-2">🔥 ปฏิกิริยาตอบโต้ของผู้เสียผลประโยชน์ต่อพรรคการเมือง</div>
              ${rets.map((rt) => `
                <div class="p-2 rounded bg-slate-900 border border-slate-800 text-[11px] space-y-0.5">
                  <div class="font-bold text-amber-300">${rt.sourceTitleTh}</div>
                  <div class="text-slate-300">${rt.summaryTh}</div>
                  ${rt.partyEffectsV260 ? `<div class="text-sky-300 text-[10px]">🏛️ ผลต่อพรรค: ${(rt.partyEffectsV260.changes || []).join(' • ')}</div>` : ''}
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      `;
    } else {
      // Sub-tab 5: 📜 ประวัติพรรค (Archive + Bans + Chronicle entries)
      const archiveList = (world.partyV260.archive || []).slice(0, 25);
      const bansList = (world.partyV260.bans || []).slice(0, 20);
      const partyChron = (world.chronicle || []).filter((e) => ['PARTY', 'NATIONAL_ELECTION', 'COALITION'].includes(e.category)).slice(0, 20);

      subHtml = `
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
          <div class="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-2.5 max-h-[520px] overflow-y-auto">
            <div class="font-bold text-amber-300 border-b border-slate-800 pb-1.5">🏛️ คลังพรรคในอดีต: ยุบเลิก / ควบรวม / ถูกสั่งแบน (Archive: ${archiveList.length} • Bans: ${bansList.length})</div>
            ${bansList.map((b) => `
              <div class="p-2 rounded bg-rose-950/30 border border-rose-500/40 text-[11px]">
                <span class="font-bold text-rose-300">🚫 ${b.partyName} (${b.stateId})</span> — ค.ศ. ${b.year}: ${b.reason} ${b.lifted ? '<span class="text-emerald-400">(ปลดแบนแล้ว)</span>' : ''}
              </div>
            `).join('')}
            ${archiveList.map((a) => `
              <div class="p-2 rounded bg-slate-900 border border-slate-800 text-[11px]">
                <span class="font-bold text-white">📜 ${a.name} (${a.stateId})</span> — ก่อตั้ง ${a.foundedYear}, สิ้นสภาพ ${a.dissolvedYear || world.year}: <span class="text-slate-400">${a.dissolvedReason || 'ยุบรวม/สลายตัว'}</span>
              </div>
            `).join('')}
          </div>

          <div class="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-2 max-h-[520px] overflow-y-auto">
            <div class="font-bold text-sky-300 border-b border-slate-800 pb-1.5">📰 พงศาวดารพรรคการเมือง การเลือกตั้ง และรัฐบาลผสมล่าสุด</div>
            ${partyChron.map((ev) => `
              <div class="p-2 rounded bg-slate-900 border border-slate-800 text-[11px] space-y-0.5">
                <div class="flex justify-between text-[10px] text-slate-400">
                  <span class="text-sky-400 font-bold">[${ev.category}]</span>
                  <span>${ev.date}</span>
                </div>
                <div class="text-slate-200">${ev.text}</div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    box.innerHTML = `
      <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
          <div>
            <h2 class="text-base sm:text-lg font-bold text-white flex items-center gap-2">
              <span>🏛️ พรรคการเมือง การเลือกตั้ง & ใยอำนาจ (Political Parties & The Web of Influence)</span>
              <span class="px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 border border-sky-500/40 text-xs font-mono">v2.6.0</span>
            </h2>
            <p class="text-xs text-slate-400">ระบบพรรคการเมืองที่มีชีวิต การเลือกตั้งจริง สมการรัฐบาลผสม ร่างกฎหมายรายพรรค และเส้นใยแห่งอำนาจ 14 มิติ</p>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <select id="selPartiesWindowState" class="bg-slate-950 border border-sky-500/50 rounded-xl px-3 py-1.5 text-xs text-white font-bold">
              ${allStates.map((s) => `<option value="${s.id}" ${s.id === st.id ? 'selected' : ''}>${s.flag || ''} ${s.name} (${Engine.getActivePartiesOfStateV260(world, s.id, true).length} พรรค)</option>`).join('')}
            </select>
          </div>
        </div>

        <div class="flex flex-wrap gap-1.5">
          <button type="button" data-parties-subtab="parliament" class="px-3 py-1.5 rounded-xl text-xs font-bold border transition ${sub === 'parliament' ? 'bg-sky-600 text-white border-sky-400 shadow' : 'bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800'}">
            🏛️ รัฐสภา & พรรค (${stParties.length})
          </button>
          <button type="button" data-parties-subtab="elections" class="px-3 py-1.5 rounded-xl text-xs font-bold border transition ${sub === 'elections' ? 'bg-emerald-600 text-white border-emerald-400 shadow' : 'bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800'}">
            🗳️ การเลือกตั้ง & รัฐบาลผสม
          </button>
          <button type="button" data-parties-subtab="web" class="px-3 py-1.5 rounded-xl text-xs font-bold border transition ${sub === 'web' ? 'bg-amber-500 text-slate-950 border-amber-300 shadow' : 'bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800'}">
            🕸️ ใยอำนาจ (14 เส้นใย)
          </button>
          <button type="button" data-parties-subtab="bills" class="px-3 py-1.5 rounded-xl text-xs font-bold border transition ${sub === 'bills' ? 'bg-violet-600 text-white border-violet-400 shadow' : 'bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800'}">
            ⚖️ ร่างกฎหมายพรรค
          </button>
          <button type="button" data-parties-subtab="history" class="px-3 py-1.5 rounded-xl text-xs font-bold border transition ${sub === 'history' ? 'bg-indigo-600 text-white border-indigo-400 shadow' : 'bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800'}">
            📜 ประวัติพรรค
          </button>
        </div>

        ${subHtml}
      </div>
    `;

    document.getElementById('selPartiesWindowState')?.addEventListener('change', (e) => {
      uiState.partiesSelectedStateId = e.target.value;
      uiState.partiesWebEntityId = null;
      renderPartiesWindow();
    });

    box.querySelectorAll('[data-parties-subtab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        uiState.partiesSubTab = btn.getAttribute('data-parties-subtab') || 'parliament';
        renderPartiesWindow();
      });
    });

    box.querySelectorAll('[data-open-party-modal]').forEach((card) => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('[data-entity-link]')) return;
        openPartyDetailModalV260(card.getAttribute('data-open-party-modal'));
      });
    });

    box.querySelectorAll('[data-entity-link]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        navigateToEntity(el.getAttribute('data-entity-link'));
      });
    });

    
    // Web sub-tab listeners
    document.getElementById('selPartiesWebFocusParty')?.addEventListener('change', (e) => {
      uiState.partiesWebEntityId = e.target.value;
      renderPartiesWindow();
    });
    document.getElementById('selPartiesPathA')?.addEventListener('change', (e) => {
      uiState.partiesPathPartyId = e.target.value;
      renderPartiesWindow();
    });
    document.getElementById('selPartiesPathB')?.addEventListener('change', (e) => {
      uiState.partiesPathHouseId = e.target.value;
      renderPartiesWindow();
    });

  }


  function renderAll() {
    renderTopBar();
    renderNavBreadcrumb();
    if (uiState.mainTab === 'military') {
      renderMilitaryHub();
    } else if (uiState.mainTab === 'wars') {
      renderWarsWindow();
    } else if (uiState.mainTab === 'alliances') {
      renderAlliancesWindow();
    } else if (uiState.mainTab === 'finance') {
      renderFinanceWindow();
    } else if (uiState.mainTab === 'summit') {
      renderSummitWindow();
    } else if (uiState.mainTab === 'legislation') {
      renderLegislationWindow();
    } else if (uiState.mainTab === 'shadow') {
      renderShadowWindow();
    } else if (uiState.mainTab === 'kin') {
      renderKinWindow();
    } else if (uiState.mainTab === 'parties') {
      renderPartiesWindow();
    } else if (uiState.mainTab === 'needs') {
      renderNeedsWindowV270();
    } else if (uiState.mainTab === 'founders') {
      renderFoundersWindowV270();
    } else if (uiState.mainTab === 'nextgen') {
      renderNextGenWindowV270();
    } else if (uiState.mainTab === 'entity') {
      renderDedicatedEntityPage();
    } else if (uiState.mainTab === 'map') {
      renderTacticalMap();
      renderMapInspector();
      renderQuickFeeds();
    } else if (uiState.mainTab === 'states') {
      renderStatesWindow();
    } else if (uiState.mainTab === 'cities') {
      renderCitiesWindow();
    } else if (uiState.mainTab === 'npcs') {
      renderNPCMindsView();
    } else if (uiState.mainTab === 'watchlist') {
      renderWatchlistWindow();
    } else if (uiState.mainTab === 'observer') {
      renderObserverWindow();
    } else if (uiState.mainTab === 'edit') {
      renderEditCenter();
    } else if (uiState.mainTab === 'logistics') {
      renderLogisticsView();
    } else if (uiState.mainTab === 'chronicle') {
      renderChronicleView();
    } else if (uiState.mainTab === 'benchmark') {
      renderBenchmarkView();
    } else if (uiState.mainTab === 'world') {
      renderWorldSystemsView();
    }
    renderControlStrips();
  }

  // =========================================================================
  // INITIALIZE DOM LISTENERS ON LOAD
  // =========================================================================
  window.W26_DEBUG = { get world() { return world; }, uiState, Engine, renderAll: () => renderAll(), mapState: () => MS, focusLonLat: (lon, lat, z) => { const p = geoProj(lon, lat); focusMapOn(p[0], p[1], z); MS.baseKey = ''; renderTacticalMap(); } };
  window.addEventListener('DOMContentLoaded', () => {
    setupMapCanvasClick();
    document.addEventListener('click', (ev) => {
      const ft = ev.target.closest && ev.target.closest('[data-open-family-tree]');
      if (ft) {
        openFamilyTreeModalV250(ft.getAttribute('data-open-family-tree'), null);
        return;
      }
      const t = ev.target.closest && ev.target.closest('[data-act]');
      if (t) handleAct(t.getAttribute('data-act'));
      const jt = ev.target.closest && ev.target.closest('[data-jump-main-tab]');
      if (jt) {
        const stId = jt.getAttribute('data-jump-state');
        if (stId) { uiState.financeSelectedStateId = stId; uiState.legislationSelectedStateId = stId; uiState.summitStateA = stId; uiState.migrationSelectedStateId = stId; }
        switchMainTab(jt.getAttribute('data-jump-main-tab'));
      }
    });
  
    renderControlStrips();

    document.getElementById('btnTogglePause')?.addEventListener('click', togglePause);
    [1, 2, 5, 15].forEach((spd) => {
      document.getElementById(`btnSpeed${spd}`)?.addEventListener('click', () => setSimSpeed(spd));
    });
    document.getElementById('btnStep30')?.addEventListener('click', () => advanceDays(30));
    document.getElementById('btnStep365')?.addEventListener('click', () => advanceDays(365));

        // Universal Search Bar (Rule 11: Search opens Dedicated Entity Page directly!)
    const uniInp = document.getElementById('inpUniversalEntitySearch');
    const uniBox = document.getElementById('universalSearchResultsBox');
    if (uniInp && uniBox) {
      const renderSearchDropdown = () => {
        const q = uniInp.value.trim();
        if (!q) {
          uniBox.classList.add('hidden');
          return;
        }
        const results = Engine.searchAllEntities(world, q, 18);
        uniBox.classList.remove('hidden');
        uniBox.innerHTML =
          results.length === 0
            ? `<div class="p-3 text-xs text-slate-400">ไม่พบ Entity ที่ค้นหา</div>`
            : results
                .map(
                  (r) => `
                  <button type="button" data-entity-link="${r.uri}" class="w-full text-left px-3 py-2 border-b border-slate-800 hover:bg-sky-600/30 flex justify-between items-center text-xs">
                    <div>
                      <div class="font-bold text-white">${r.title}</div>
                      <div class="text-[10px] text-slate-400">${r.sub}</div>
                    </div>
                    <span class="px-2 py-0.5 rounded bg-slate-800 text-sky-300 text-[10px] font-semibold">${r.type}</span>
                  </button>`
                )
                .join('');
        uniBox.querySelectorAll('[data-entity-link]').forEach((b) => {
          b.addEventListener('click', () => {
            uniBox.classList.add('hidden');
            uniInp.value = '';
            navigateToEntity(b.getAttribute('data-entity-link'));
          });
        });
      };
      uniInp.addEventListener('input', renderSearchDropdown);
      uniInp.addEventListener('focus', renderSearchDropdown);
      document.addEventListener('click', (e) => {
        if (!uniInp.contains(e.target) && !uniBox.contains(e.target)) {
          uniBox.classList.add('hidden');
        }
      });
    }

    // Bind Bottom Navigation Bar & More Drawer (Part 2)
    // PR-305: Dynamic version badge binding & Escape-key close for drawers/modals
  if (typeof document !== 'undefined') {
    document.querySelectorAll('[data-version-badge]').forEach((el) => {
      if (Engine && Engine.VERSION) el.textContent = 'v' + Engine.VERSION;
    });
    document.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape') {
        document.getElementById('bottomNavMoreDrawer')?.classList.add('hidden');
        document.querySelectorAll('[role="dialog"]').forEach((m) => m.classList.add('hidden'));
      }
    });
  }

  document.querySelectorAll('[data-bottom-nav]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetTab = btn.getAttribute('data-bottom-nav');
        document.getElementById('bottomNavMoreDrawer')?.classList.add('hidden');
        switchMainTab(targetTab);
      });
    });
    document.getElementById('btnBottomNavMore')?.addEventListener('click', (e) => {
      e.stopPropagation();
      document.getElementById('bottomNavMoreDrawer')?.classList.toggle('hidden');
    });
    document.getElementById('btnTopSysMenu')?.addEventListener('click', (e) => {
      e.stopPropagation();
      document.getElementById('topSysDropdown')?.classList.toggle('hidden');
    });

    document.querySelectorAll('[data-chron-cat]').forEach((b) => {
      b.addEventListener('click', () => {
        uiState.chronicleFilter = b.getAttribute('data-chron-cat');
        renderChronicleView();
      });
    });
    document.getElementById('inpChronicleSearch')?.addEventListener('input', (e) => {
      uiState.chronicleSearch = e.target.value;
      renderChronicleView();
    });
    MAIN_TABS.forEach((tab) => {
      document.getElementById(`nav_${tab}`)?.addEventListener('click', () => switchMainTab(tab));
    });

    document.getElementById('selMapRegionFilter')?.addEventListener('change', (e) => {
      uiState.mapRegionFilter = e.target.value;
      setCameraToRegion(e.target.value);
      renderTacticalMap();
    });

    document.getElementById('selMapColorMode')?.addEventListener('change', (e) => {
      uiState.mapColorMode = e.target.value;
      renderTacticalMap();
    });

    const searchInp = document.getElementById('inpGlobalEditSearch');
    if (searchInp) {
      searchInp.addEventListener('input', (e) => {
        uiState.editSearch = e.target.value;
        renderEditCenter();
      });
    }

    function resetMapCachesOnWorldLoad() {
      MS.terr = null;
      MS.terrSig = '';
      MS.ownSig = '';
      MS.baseKey = '';
      MS.baseInfo = null;
      MS.cityPos = {};
      MS.hits = [];
      MS.pulses = [];
      uiState.mapPoint = null;
      uiState.mapNearby = [];
    }

    function idbPutSave(key, val) {
      return new Promise((resolve) => {
        try {
          if (typeof indexedDB === 'undefined') { resolve(false); return; }
          const req = indexedDB.open('World2026_SaveDB', 1);
          req.onupgradeneeded = () => {
            const db = req.result;
            if (!db.objectStoreNames.contains('slots')) db.createObjectStore('slots');
          };
          req.onsuccess = () => {
            try {
              const db = req.result;
              const tx = db.transaction('slots', 'readwrite');
              tx.objectStore('slots').put(val, key);
              tx.oncomplete = () => { db.close(); resolve(true); };
              tx.onerror = () => { db.close(); resolve(false); };
            } catch (e) { resolve(false); }
          };
          req.onerror = () => resolve(false);
        } catch (e) { resolve(false); }
      });
    }

    function idbGetSave(key) {
      return new Promise((resolve) => {
        try {
          if (typeof indexedDB === 'undefined') { resolve(null); return; }
          const req = indexedDB.open('World2026_SaveDB', 1);
          req.onupgradeneeded = () => {
            const db = req.result;
            if (!db.objectStoreNames.contains('slots')) db.createObjectStore('slots');
          };
          req.onsuccess = () => {
            try {
              const db = req.result;
              const tx = db.transaction('slots', 'readonly');
              const getReq = tx.objectStore('slots').get(key);
              getReq.onsuccess = () => { db.close(); resolve(getReq.result || null); };
              getReq.onerror = () => { db.close(); resolve(null); };
            } catch (e) { resolve(null); }
          };
          req.onerror = () => resolve(null);
        } catch (e) { resolve(null); }
      });
    }

    function applyLoadedWorldJson(rawText, sourceLabel = 'Save') {
      const candidate = JSON.parse(rawText);
      if (!candidate || typeof candidate !== 'object' || !candidate.states || typeof candidate.states !== 'object' || Object.keys(candidate.states).length === 0 || !candidate.cities || !candidate.npcs) {
        throw new Error('โครงสร้างไฟล์บันทึกไม่ถูกต้อง (missing states/cities/npcs)');
      }
      Engine.migrateWorld(candidate);
      world = candidate;
      resetMapCachesOnWorldLoad();
      if (uiState.dossierStateId && !world.states[uiState.dossierStateId]) {
        uiState.dossierStateId = Object.keys(world.states)[0] || null;
      }
      if (uiState.dossierCityId && !world.cities[uiState.dossierCityId]) {
        uiState.dossierCityId = Object.keys(world.cities)[0] || null;
      }
      if (uiState.selectedEditStateId && !world.states[uiState.selectedEditStateId]) {
        uiState.selectedEditStateId = Object.keys(world.states)[0] || null;
      }
      if (uiState.selectedEditCityId && !world.cities[uiState.selectedEditCityId]) {
        uiState.selectedEditCityId = Object.keys(world.cities)[0] || null;
      }
      if (uiState.selectedEditCampId && !world.camps[uiState.selectedEditCampId]) {
        uiState.selectedEditCampId = Object.keys(world.camps || {})[0] || null;
      }
      if (uiState.selectedEditNpcId && !world.npcs[uiState.selectedEditNpcId]) {
        uiState.selectedEditNpcId = Object.keys(world.npcs)[0] || null;
      }
      uiState.selectedMapEntityType = null;
      uiState.selectedMapEntityId = null;
      uiState.currentEntityUri = 'world:WORLD';
      uiState.navHistory = [];
      uiState.entityHistoryStack = [];
      if (simInterval) {
        clearInterval(simInterval);
        simInterval = null;
      }
      startSimulationLoop();
      document.getElementById('topSysDropdown')?.classList.add('hidden');
      renderAll();
      showToast(`📂 โหลดข้อมูลโลก (${sourceLabel}) วันที่ ${world.dateString} สำเร็จ!`);
    }

    document.getElementById('btnSaveWorldJson')?.addEventListener('click', async () => {
      const json = Engine.serializeWorldForSave(world);
      const idbOk = await idbPutSave('latest', json);
      let lsOk = false;
      let slotErr = null;
      if (!idbOk && json.length < 4 * 1024 * 1024) {
        try {
          localStorage.setItem('WORLD2026_V1_17_17_SAVE', json);
          lsOk = true;
        } catch (err) {
          slotErr = err;
          console.warn('[World2026UI] localStorage save failed:', err);
        }
      }
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.style.display = 'none';
      a.href = url;
      a.download = `World2026_v${String(Engine.VERSION || '2.7.2').replace(/\./g, '_')}_Save_${world.dateString}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 5000);
      const kb = (json.length / 1024).toFixed(1);
      if (idbOk || lsOk) {
        showToast(`💾 บันทึกไฟล์ Save (${kb} KB) ลง ${idbOk ? 'IndexedDB' : 'เบราว์เซอร์'} และดาวน์โหลด .json แล้ว`);
      } else {
        const reason = slotErr?.name === 'QuotaExceededError' ? 'พื้นที่เบราว์เซอร์เต็ม' : (slotErr?.message || 'Storage Unavailable');
        showToast(`⚠️ บันทึกในเบราว์เซอร์ไม่สำเร็จ (${reason}) — ดาวน์โหลดไฟล์ .json (${kb} KB) สำรองให้แล้ว`);
      }
    });

    document.getElementById('btnLoadWorldSlot')?.addEventListener('click', async () => {
      try {
        let raw = await idbGetSave('latest');
        let src = 'IndexedDB';
        if (!raw) {
          raw = localStorage.getItem('WORLD2026_V1_17_17_SAVE');
          src = 'localStorage';
        }
        if (!raw) {
          showToast('⚠️ ยังไม่มีข้อมูล Save ในเบราว์เซอร์ (ใช้ปุ่ม 📥 Import .json เพื่อโหลดจากไฟล์)');
          return;
        }
        applyLoadedWorldJson(raw, src);
      } catch (err) {
        console.error('[World2026UI] Load save failed:', err);
        showToast(`⚠️ ไม่สามารถอ่านข้อมูล Save ได้: ${err?.message || 'JSON Error'}`);
      }
    });

    const inpImport = document.getElementById('inpImportWorldJson');
    document.getElementById('btnImportWorldJson')?.addEventListener('click', () => {
      inpImport?.click();
    });
    inpImport?.addEventListener('change', async (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      try {
        const raw = await file.text();
        applyLoadedWorldJson(raw, file.name);
      } catch (err) {
        console.error('[World2026UI] Import JSON failed:', err);
        showToast(`⚠️ นำเข้าไฟล์ .json ไม่สำเร็จ: ${err?.message || 'Invalid JSON'}`);
      } finally {
        e.target.value = '';
      }
    });

    document.getElementById('btnRunFullBenchmarkUI')?.addEventListener('click', () => {
      populateBenchmarkRows([30, 90, 180, 360, 1825], () => {
        showToast('📊 รันการทดสอบ Benchmark ถึง 5 ปี (1,825 วัน) เสร็จสมบูรณ์!');
      });
    });

    renderAll();
  });
})();
