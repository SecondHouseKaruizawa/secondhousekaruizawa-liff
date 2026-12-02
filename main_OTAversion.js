// main_OTAversion.js
document.addEventListener('DOMContentLoaded', async () => {
  const loading = document.getElementById('loading');
  const appContent = document.getElementById('app-content');

  // ページタイトルを設定マスタから反映
  if (APP_CONFIG.pageTitles && APP_CONFIG.pageTitles.ota) {
    document.title = APP_CONFIG.pageTitles.ota;
  }

  // 契約モジュール制御フラグ（未定義時は既存互換で全機能ON）
  const MODULES = Object.assign({
    lineGuest: true,
    nonGuestBooking: true,
    otaPortal: true,
    inventory: true,
    analytics: true
  }, APP_CONFIG.modules || {});

  // ゲストUX・誤送信防止設定（config.js から取得・未定義時フォールバック付き）
  const GUEST_UX = Object.assign({
    stayCacheTtlDays: 7,
    checkinStartHour: 15,
    enableCheckinTimeWarning: true,
    enableDuplicateCheckinGuard: true
  }, APP_CONFIG.guestUxConfig || {});

  // OTA 5項目認証画面の表示・注意喚起設定（未定義時は既存互換値へフォールバック）
  const OTA_AUTH_OPTS = Object.assign({
    maxNights: 10,
    maxAdults: 10,
    channelNoticeKey: 'cotteNotice',
    showChannelNoticeOnFocus: true,
    alertTriggerChannelIds: ['cotte']
  }, APP_CONFIG.otaAuthOptions || {});

  // ==========================================
  // ★ 初期言語の自動判定（手動選択優先 → OS言語自動判定 → 未対応言語はENフォールバック）
  // ==========================================
  const SUPPORTED_LANGS = ['ja', 'en', 'zh-TW', 'zh-CN'];

  function resolveInitialLang(storageKey) {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved && SUPPORTED_LANGS.includes(saved)) return saved;
    } catch (e) {}

    const rawCandidates = [];
    if (Array.isArray(navigator.languages) && navigator.languages.length > 0) {
      rawCandidates.push(...navigator.languages);
    }
    if (navigator.language) {
      rawCandidates.push(navigator.language);
    }

    if (rawCandidates.length === 0) return 'ja';

    for (let i = 0; i < rawCandidates.length; i++) {
      const tag = String(rawCandidates[i] || '').trim().toLowerCase();
      if (!tag) continue;
      if (tag === 'ja' || tag.startsWith('ja-')) return 'ja';
      if (tag === 'zh' || tag.startsWith('zh-')) {
        if (tag.includes('hant') || tag.includes('-tw') || tag.includes('-hk') || tag.includes('-mo')) {
          return 'zh-TW';
        }
        return 'zh-CN';
      }
      if (tag === 'en' || tag.startsWith('en-')) return 'en';
      // 4言語以外の言語（韓国語・欧州言語等）が最優先の場合は英語へフォールバック
      return 'en';
    }
    return 'ja';
  }

  let currentLang = resolveInitialLang('ota_app_lang');

  let clientId = localStorage.getItem('ota_client_id');
  if (!clientId) {
    clientId = 'client_' + Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
    localStorage.setItem('ota_client_id', clientId);
  }

  // 管理者バイパスURL（?admin_key=...）の受け取りとsessionStorageへの退避（URL欄からは即時消去）
  const urlParams = new URLSearchParams(window.location.search);
  const urlAdminKey = urlParams.get('admin_key');
  if (urlAdminKey) {
    sessionStorage.setItem('ota_admin_key', urlAdminKey);
    urlParams.delete('admin_key');
    const newSearch = urlParams.toString();
    const cleanUrl = window.location.pathname + (newSearch ? '?' + newSearch : '') + window.location.hash;
    window.history.replaceState({}, document.title, cleanUrl);
  }
  const adminKey = sessionStorage.getItem('ota_admin_key') || '';

  // 旧バージョンのデバッグ用キーが残っている場合はクリーンアップ
  localStorage.removeItem('ota_debug_skip');

  // 署名付きセッショントークンの管理（チェックアウト翌日いっぱい有効・氏名は一切保存しない）
  let otaToken = localStorage.getItem('ota_auth_token') || '';

  function saveOtaToken(token) {
    otaToken = token || '';
    if (otaToken) {
      localStorage.setItem('ota_auth_token', otaToken);
    } else {
      localStorage.removeItem('ota_auth_token');
    }
  }

  // ==========================================
  // ★ 匿名行動トラッキング（トレーサー）制御変数＆ヘルパー
  //    ※ テスト予約ログイン時は VIEW_OTA_AUTH を含め完全0件破棄
  // ==========================================
  let traceLevel = 0; // GASの check_status から受け取る (0:OFF, 1:Goalのみ, 2:標準全画面, 3:通知付)
  let isTestSession = false; // サーバー署名トークンでテスト予約と判定されたセッションは完全除外
  let currentTrackedFacility = 'UNSELECTED';
  let traceBuffer = [];
  let traceFlushTimer = null;
  const SESSION_TIMEOUT_MS = 30 * 60 * 1000; // 30分無操作で新セッション採番

  function getJstNowParts() {
    const now = new Date();
    const jst = new Date(now.getTime() + (now.getTimezoneOffset() + 540) * 60000);
    const y = jst.getFullYear();
    const m = String(jst.getMonth() + 1).padStart(2, '0');
    const d = String(jst.getDate()).padStart(2, '0');
    const hh = String(jst.getHours()).padStart(2, '0');
    const mm = String(jst.getMinutes()).padStart(2, '0');
    const ss = String(jst.getSeconds()).padStart(2, '0');
    return {
      dateStr: `${y}-${m}-${d}`,
      timestampStr: `${y}-${m}-${d} ${hh}:${mm}:${ss}`,
      hour: jst.getHours(),
      minute: jst.getMinutes()
    };
  }

  function getJstDateString() {
    return getJstNowParts().dateStr;
  }

  function getJstTimestampString() {
    return getJstNowParts().timestampStr;
  }

  // 待機中のトレースイベントを一切送信せずに即時破棄（テスト予約認証通過時用）
  function discardTraceBuffer() {
    if (traceFlushTimer) {
      clearTimeout(traceFlushTimer);
      traceFlushTimer = null;
    }
    traceBuffer = [];
  }

  // セッションID・シーケンス番号・日跨ぎセグメントの取得と更新
  function getAndAdvanceTraceMeta() {
    const nowMs = Date.now();
    const todayStr = getJstDateString();

    let firstDate = localStorage.getItem('ota_trace_first_date');
    let lastDate = localStorage.getItem('ota_trace_last_date');
    let visitCount = parseInt(localStorage.getItem('ota_trace_visit_count') || '0', 10);

    let sessionId = sessionStorage.getItem('ota_trace_session_id');
    let lastActiveMs = parseInt(sessionStorage.getItem('ota_trace_last_ms') || '0', 10);
    let seqNo = parseInt(sessionStorage.getItem('ota_trace_seq_no') || '0', 10);

    // 新規セッション判定（初回起動、または前回の操作から30分以上経過）
    if (!sessionId || (nowMs - lastActiveMs) > SESSION_TIMEOUT_MS) {
      sessionId = 's_' + nowMs.toString(36) + '_' + Math.random().toString(36).substring(2, 6);
      seqNo = 0;
      visitCount += 1;
      localStorage.setItem('ota_trace_visit_count', String(visitCount));
      if (!firstDate) {
        firstDate = todayStr;
        localStorage.setItem('ota_trace_first_date', firstDate);
      }
      localStorage.setItem('ota_trace_last_date', todayStr);
    }

    seqNo += 1;
    sessionStorage.setItem('ota_trace_session_id', sessionId);
    sessionStorage.setItem('ota_trace_last_ms', String(nowMs));
    sessionStorage.setItem('ota_trace_seq_no', String(seqNo));

    // 初回アクセス日からの経過日数とリピート区分
    let daysSinceFirst = 0;
    if (firstDate) {
      const d1 = new Date(firstDate + 'T00:00:00');
      const d2 = new Date(todayStr + 'T00:00:00');
      daysSinceFirst = Math.max(0, Math.round((d2 - d1) / (1000 * 60 * 60 * 24)));
    }

    let userSegment = 'FIRST';
    if (visitCount > 1) {
      userSegment = (daysSinceFirst > 0 || (lastDate && lastDate !== firstDate))
        ? 'MULTI_DAY_REPEAT'
        : 'SAME_DAY_REPEAT';
    }

    return { sessionId, seqNo, userSegment, daysSinceFirst };
  }

  // 外部APIを使わない海外アクセス判定（タイムゾーン＆OS言語＆選択言語の3軸判定）
  function detectOverseasType() {
    let tz = 'Unknown';
    try {
      tz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Unknown';
    } catch (e) {}
    const osLang = (navigator.language || navigator.userLanguage || 'unknown').toLowerCase();

    const isJapanTz = (tz === 'Asia/Tokyo' || tz === 'Japan');
    const isJapaneseOs = osLang.startsWith('ja');
    const isJapaneseApp = (currentLang === 'ja');

    let overseasType = 'DOMESTIC';
    if (!isJapanTz) {
      // タイムゾーンが日本以外 ＝ 海外現地からの渡航前アクセス
      overseasType = 'OVERSEAS_PRE_TRIP';
    } else if (!isJapaneseOs || !isJapaneseApp) {
      // タイムゾーンは日本だがOS言語または選択言語が外国語 ＝ 来日後の海外ゲスト利用
      overseasType = 'OVERSEAS_IN_JAPAN';
    }

    return { tz, osLang, overseasType };
  }

  // ステップ記録関数（isGoal: 0=画面遷移, 1=完遂アクション）
  function trackStep(stepCode, isGoal = 0, facilityOverride = null) {
    if (!MODULES.analytics || !traceLevel || traceLevel <= 0 || adminKey || isTestSession) return;
    // LEVEL 1 の場合は完遂アクション(isGoal=1)およびOTA認証成否のみを記録し、中間画面遷移は省略
    const isAuthMilestone = (stepCode === 'PASS_OTA_AUTH' || stepCode === 'FAIL_OTA_AUTH');
    if (traceLevel === 1 && !isGoal && !isAuthMilestone) return;

    if (facilityOverride) {
      currentTrackedFacility = getCanonicalFacilityName(facilityOverride) || facilityOverride;
    }

    const meta = getAndAdvanceTraceMeta();
    const env = detectOverseasType();

    traceBuffer.push({
      eventTimestamp: getJstTimestampString(),
      eventDate: getJstDateString(),
      sessionId: meta.sessionId,
      seqNo: meta.seqNo,
      userSegment: meta.userSegment,
      daysSinceFirst: meta.daysSinceFirst,
      facility: currentTrackedFacility || 'UNSELECTED',
      appLang: currentLang,
      osLang: env.osLang,
      timezone: env.tz,
      overseasType: env.overseasType,
      stepCode: stepCode,
      isGoal: isGoal ? 1 : 0
    });

    // ★ VIEW_OTA_AUTH はテスト予約ログイン時の完全0件破棄を実現するため、認証成否確定または画面離脱まで3秒自動送信を保留
    if (stepCode === 'VIEW_OTA_AUTH') {
      return;
    }

    // 完遂アクションまたは認証イベント時は即時送信（保留していた VIEW_OTA_AUTH も一緒に送信）
    if (isGoal || isAuthMilestone) {
      flushTraceBuffer(false);
    } else {
      if (traceFlushTimer) clearTimeout(traceFlushTimer);
      traceFlushTimer = setTimeout(() => {
        flushTraceBuffer(false);
      }, 3000);
    }
  }

  // バッファに溜まった行動ログをGASへ非同期送信（UX非干渉・Fire-and-Forget）
  function flushTraceBuffer(useBeacon = false) {
    if (traceFlushTimer) {
      clearTimeout(traceFlushTimer);
      traceFlushTimer = null;
    }
    if (!MODULES.analytics || !traceLevel || traceLevel <= 0 || traceBuffer.length === 0 || adminKey || isTestSession) return;

    const eventsToSend = traceBuffer.slice();
    traceBuffer = [];

    const payloadStr = JSON.stringify({
      channel: 'ota',
      type: 'trace_events',
      clientId: clientId,
      otaToken: otaToken,
      events: eventsToSend
    });

    if (useBeacon && navigator.sendBeacon) {
      try {
        const blob = new Blob([payloadStr], { type: 'text/plain;charset=UTF-8' });
        navigator.sendBeacon(APP_CONFIG.GAS_URL, blob);
        return;
      } catch (e) {}
    }

    fetch(APP_CONFIG.GAS_URL, {
      method: 'POST',
      body: payloadStr,
      keepalive: true
    }).catch(() => {});
  }

  // タブ閉じ・画面スリープ・別アプリ切り替え時に未送信ログ（認証画面離脱を含む）を確実にフラッシュ
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') {
      flushTraceBuffer(true);
    }
  });
  window.addEventListener('pagehide', () => {
    flushTraceBuffer(true);
  });

  // ==========================================
  // ★ 当日チェックイン送信済みソフトガード（日付＋施設名のみ・ゲスト氏名は一切保存しない）
  // ==========================================
  const OTA_CI_SENT_KEY = 'ota_ci_sent';

  function markTodayCheckInSent(facilityName) {
    try {
      const canonicalFac = getCanonicalFacilityName(facilityName);
      const jst = getJstNowParts();
      localStorage.setItem(OTA_CI_SENT_KEY, JSON.stringify({
        date: jst.dateStr,
        facility: canonicalFac
      }));
    } catch (e) {}
  }

  function isTodayCheckInAlreadySent(facilityName) {
    if (!GUEST_UX.enableDuplicateCheckinGuard) return false;
    try {
      const raw = localStorage.getItem(OTA_CI_SENT_KEY);
      if (!raw) return false;
      const parsed = JSON.parse(raw);
      const jst = getJstNowParts();
      const canonicalFac = getCanonicalFacilityName(facilityName);
      if (!parsed || parsed.date !== jst.dateStr) {
        localStorage.removeItem(OTA_CI_SENT_KEY);
        return false;
      }
      return parsed.facility === canonicalFac;
    } catch (e) {
      return false;
    }
  }

  function clearTodayCheckInSent() {
    try { localStorage.removeItem(OTA_CI_SENT_KEY); } catch (e) {}
  }

  // ==========================================
  // ★ カスタム確認モーダル（XSS完全エスケープ・赤字警告ボックス対応）
  // ==========================================
  function showActionConfirmModal(opts) {
    return new Promise((resolve) => {
      const existing = document.getElementById('sh-confirm-modal-overlay');
      if (existing) existing.remove();

      const overlay = document.createElement('div');
      overlay.id = 'sh-confirm-modal-overlay';
      overlay.className = 'modal-overlay';

      const targetHtml = opts.targetText
        ? '<div class="modal-target-box">' + escapeHtml(opts.targetText) + '</div>'
        : '';
      const warningHtml = opts.warningText
        ? '<div class="modal-warning-box">' + escapeHtml(opts.warningText) + '</div>'
        : '';
      const infoHtml = opts.infoText
        ? '<div class="modal-info-box">' + escapeHtml(opts.infoText) + '</div>'
        : '';

      overlay.innerHTML =
        '<div class="modal-box" role="dialog" aria-modal="true">' +
          '<h3 class="modal-title">' + escapeHtml(opts.title || '') + '</h3>' +
          targetHtml +
          '<div class="modal-body">' + escapeHtml(opts.bodyText || '') + '</div>' +
          warningHtml +
          infoHtml +
          '<div class="modal-actions">' +
            '<button type="button" class="modal-btn-cancel" id="sh-modal-cancel">' + escapeHtml(opts.cancelLabel || t('modalCancelBtn')) + '</button>' +
            '<button type="button" class="modal-btn-confirm" id="sh-modal-confirm">' + escapeHtml(opts.confirmLabel || t('modalConfirmSendBtn')) + '</button>' +
          '</div>' +
        '</div>';

      const cleanup = (result) => {
        overlay.remove();
        resolve(result);
      };

      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) cleanup(false);
      });

      document.body.appendChild(overlay);
      document.getElementById('sh-modal-cancel').addEventListener('click', () => cleanup(false));
      document.getElementById('sh-modal-confirm').addEventListener('click', () => cleanup(true));
    });
  }

  // ==========================================
  // 基本ユーティリティ・マスタ参照ヘルパー関数群
  // ==========================================
  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function t(key) {
    let val = APP_CONFIG.translations[currentLang]?.[key];
    if (val !== undefined) return val;
    val = APP_CONFIG.translations['ja'][key];
    if (val !== undefined) return val;
    return key;
  }

  function formatGuestDisplayName(rawName) {
    if (!rawName) return '';
    const formatStr = t('honorificFormat') || '{name}';
    return formatStr.replace('{name}', () => rawName);
  }

  // 任意の言語の施設名からマスタ定義オブジェクト（guideType等を含む）を取得
  function getFacilityDefByName(name) {
    if (!name || !APP_CONFIG.facilities) return null;
    for (const lang in APP_CONFIG.facilities) {
      const list = APP_CONFIG.facilities[lang] || [];
      const found = list.find(f => f.name === name);
      if (found) {
        const jaDef = (APP_CONFIG.facilities['ja'] || []).find(f => f.id === found.id);
        return Object.assign({}, jaDef || {}, found);
      }
    }
    return null;
  }

  function getLocalizedFacilityName(name) {
    const def = getFacilityDefByName(name);
    if (def && def.id) {
      const localizedFac = (APP_CONFIG.facilities[currentLang] || APP_CONFIG.facilities['ja']).find(f => f.id === def.id);
      if (localizedFac) return localizedFac.name;
    }
    return name;
  }

  function getCanonicalFacilityName(localizedName) {
    const def = getFacilityDefByName(localizedName);
    if (def && def.id) {
      const jaFac = (APP_CONFIG.facilities['ja'] || []).find(f => f.id === def.id);
      if (jaFac) return jaFac.name;
    }
    return localizedName || '';
  }

  // チェックイン完了時の案内種別判定（manual: ようこそ案内のみ / call: スタッフ連絡案内）
  function isManualGuideFacility(name) {
    const def = getFacilityDefByName(name);
    return Boolean(def && def.guideType === 'manual');
  }

  function getCanonicalChannelName(localizedName) {
    if (!localizedName || !APP_CONFIG.bookingChannels) return '';
    for (const lang in APP_CONFIG.bookingChannels) {
      const found = (APP_CONFIG.bookingChannels[lang] || []).find(c => c.name === localizedName);
      if (found) {
        const jaChan = (APP_CONFIG.bookingChannels['ja'] || []).find(c => c.id === found.id);
        if (jaChan) return jaChan.name;
      }
    }
    return localizedName;
  }

  function getChannelIdByName(localizedName) {
    if (!localizedName || !APP_CONFIG.bookingChannels) return '';
    for (const lang in APP_CONFIG.bookingChannels) {
      const found = (APP_CONFIG.bookingChannels[lang] || []).find(c => c.name === localizedName);
      if (found) return found.id;
    }
    return '';
  }

  function renderLangSelectorHtml() {
    return '\
      <div class="lang-selector">\
        <button class="lang-btn ' + (currentLang === 'ja' ? 'active' : '') + '" data-lang="ja">日本語</button>\
        <button class="lang-btn ' + (currentLang === 'en' ? 'active' : '') + '" data-lang="en">EN</button>\
        <button class="lang-btn ' + (currentLang === 'zh-TW' ? 'active' : '') + '" data-lang="zh-TW">繁體</button>\
        <button class="lang-btn ' + (currentLang === 'zh-CN' ? 'active' : '') + '" data-lang="zh-CN">简体</button>\
      </div>\
    ';
  }

  function bindLangSelectorEvents(reRenderFunc, ...args) {
    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        currentLang = e.target.getAttribute('data-lang');
        localStorage.setItem('ota_app_lang', currentLang);
        if (reRenderFunc) reRenderFunc(...args);
        else renderOtaAuthForm();
      });
    });
  }

  function closeApp() {
    flushTraceBuffer(true);
    alert(currentLang === 'ja' ? 'ブラウザのタブを閉じて画面を終了してください。' : 'Please close this browser tab to exit.');
  }

  // ローディング文言も初期自動判定言語に同期
  loading.innerText = t('loading');

  // ==========================================
  // 起動時ステータス確認（check_status）
  // ==========================================
  if (!MODULES.otaPortal) {
    loading.classList.add('hidden');
    appContent.classList.remove('hidden');
    renderMaintenanceScreen();
    return;
  }

  try {
    const response = await fetch(APP_CONFIG.GAS_URL, {
      method: 'POST',
      body: JSON.stringify({
        channel: 'ota',
        type: 'check_status',
        clientId: clientId,
        otaToken: otaToken,
        adminKey: adminKey
      })
    });
    const result = await response.json();

    // テスト予約トークン保持中の再アクセス時は最初から完全トレース停止
    if (result.isTestSession) {
      isTestSession = true;
      traceLevel = 0;
      discardTraceBuffer();
    } else {
      isTestSession = false;
      traceLevel = MODULES.analytics ? Number(result.traceLevel || 0) : 0;
    }

    loading.classList.add('hidden');
    appContent.classList.remove('hidden');

    if (result.isLocked) {
      renderLockedScreen(result.message || result.lockMessage || t('authLocked'));
    } else if (result.isMaintenance) {
      renderMaintenanceScreen();
    } else if (result.authenticatedFacility) {
      // 有効な署名トークンを保持している場合は5項目選択をスキップして名前入力画面へ直行
      currentTrackedFacility = getCanonicalFacilityName(result.authenticatedFacility) || result.authenticatedFacility;
      renderGuestNameInputStep(result.authenticatedFacility);
    } else {
      if (otaToken) saveOtaToken('');
      renderOtaAuthForm();
    }
  } catch (error) {
    loading.classList.add('hidden');
    appContent.classList.remove('hidden');
    appContent.innerHTML = '<p style="color:red; text-align:center;">初期化エラーが発生しました。<br>ページを再読み込みしてください。</p>';
  }

  function renderLockedScreen(msg) {
    appContent.innerHTML = '\
      <div style="text-align: center; padding: 20px;">\
        <h2>🔒 セキュリティ制限</h2>\
        <p style="font-size: 14px; line-height: 1.6; margin-top: 20px; color: #ff4d4f;">' + escapeHtml(msg) + '</p>\
        <button class="btn btn-secondary" id="btn-reload" style="margin-top: 30px;">再読み込み</button>\
      </div>\
    ';
    document.getElementById('btn-reload').addEventListener('click', () => location.reload());
  }

  function renderMaintenanceScreen() {
    appContent.innerHTML = '\
      <div style="text-align: center; padding: 20px;">\
        <h2>🚧 ' + t('maintTitle') + ' 🚧</h2>\
        <p style="font-size: 15px; line-height: 1.6; margin-top: 20px;">' + t('maintMsg') + '</p>\
        <button class="btn btn-danger" id="btn-close" style="margin-top: 30px;">' + t('closeApp') + '</button>\
      </div>\
    ';
    document.getElementById('btn-close').addEventListener('click', closeApp);
  }

  // ==========================================
  // 【OTA階層①】5項目予約照合・認証画面
  // ==========================================
  function renderOtaAuthForm() {
    trackStep('VIEW_OTA_AUTH', 0);

    const todayStr = getJstDateString();

    let facilityOptions = '';
    const facilities = APP_CONFIG.facilities[currentLang] || APP_CONFIG.facilities['ja'];
    facilities.forEach(f => {
      facilityOptions += '<option value="' + escapeHtml(f.name) + '">' + escapeHtml(f.name) + '</option>';
    });

    let channelOptions = '';
    const channels = APP_CONFIG.bookingChannels[currentLang] || APP_CONFIG.bookingChannels['ja'];
    channels.forEach(c => {
      channelOptions += '<option value="' + escapeHtml(c.name) + '">' + escapeHtml(c.name) + '</option>';
    });

    const maxNights = Math.max(1, parseInt(OTA_AUTH_OPTS.maxNights, 10) || 10);
    let nightOptions = '';
    for (let i = 1; i <= maxNights; i++) {
      nightOptions += '<option value="' + i + '">' + i + ' ' + (currentLang === 'ja' ? '泊' : 'night(s)') + '</option>';
    }

    const maxAdults = Math.max(1, parseInt(OTA_AUTH_OPTS.maxAdults, 10) || 10);
    let adultOptions = '';
    for (let i = 1; i <= maxAdults; i++) {
      adultOptions += '<option value="' + i + '">' + i + ' ' + (currentLang === 'ja' ? '名' : 'adult(s)') + '</option>';
    }

    const noticeKey = OTA_AUTH_OPTS.channelNoticeKey || '';
    const channelNoticeText = noticeKey ? t(noticeKey) : '';
    const channelTitleAttr = channelNoticeText ? ' title="' + escapeHtml(channelNoticeText) + '"' : '';
    const channelNoticeBoxHtml = channelNoticeText
      ? '<div id="cotte-notice-box" style="font-size: 12px; color: #d9534f; margin-top: -10px; margin-bottom: 15px; font-weight: bold; line-height: 1.4;">' + channelNoticeText + '</div>'
      : '';

    appContent.innerHTML = '\
      ' + renderLangSelectorHtml() + '\
      <h2>' + t('authPrompt') + '</h2>\
      \
      <label style="font-size:13px; font-weight:bold; display:block; margin-bottom:5px;">' + t('checkInDate') + '</label>\
      <input type="date" id="auth-date" class="input-field" value="' + todayStr + '" required>\
\
      <label style="font-size:13px; font-weight:bold; display:block; margin-bottom:5px;">' + t('selectFacility') + '</label>\
      <select id="auth-facility" class="input-field">\
        <option value="" disabled selected>' + escapeHtml(t('selectPlaceholder')) + '</option>\
        ' + facilityOptions + '\
      </select>\
\
      <label style="font-size:13px; font-weight:bold; display:block; margin-bottom:5px;">' + t('nights') + '</label>\
      <select id="auth-nights" class="input-field">\
        <option value="" disabled selected>' + escapeHtml(t('selectPlaceholder')) + '</option>\
        ' + nightOptions + '\
      </select>\
\
      <label style="font-size:13px; font-weight:bold; display:block; margin-bottom:5px;">' + t('adults') + '</label>\
      <select id="auth-adults" class="input-field">\
        <option value="" disabled selected>' + escapeHtml(t('selectPlaceholder')) + '</option>\
        ' + adultOptions + '\
      </select>\
\
      <label style="font-size:13px; font-weight:bold; display:block; margin-bottom:5px;">' + t('channel') + '</label>\
      <select id="auth-channel" class="input-field"' + channelTitleAttr + '>\
        <option value="" disabled selected>' + escapeHtml(t('selectPlaceholder')) + '</option>\
        ' + channelOptions + '\
      </select>\
      ' + channelNoticeBoxHtml + '\
\
      <button class="btn btn-primary" id="btn-auth" style="margin-top: 5px;">' + t('authSubmit') + '</button>\
      \
      <div style="font-size: 11px; color: #666; margin-top: 25px; line-height: 1.5; border-top: 1px solid #eee; padding-top: 15px; text-align: center;">\
        ' + t('privacyNotice') + '\
      </div>\
    ';

    bindLangSelectorEvents(renderOtaAuthForm);

    const channelSelect = document.getElementById('auth-channel');
    if (channelNoticeText) {
      let hasAlertedOnFocus = false;
      if (OTA_AUTH_OPTS.showChannelNoticeOnFocus) {
        channelSelect.addEventListener('focus', () => {
          if (!hasAlertedOnFocus) {
            alert(channelNoticeText);
            hasAlertedOnFocus = true;
          }
        });
      }

      const triggerIds = Array.isArray(OTA_AUTH_OPTS.alertTriggerChannelIds) ? OTA_AUTH_OPTS.alertTriggerChannelIds : [];
      if (triggerIds.length > 0) {
        channelSelect.addEventListener('change', (e) => {
          const selectedChannelId = getChannelIdByName(e.target.value);
          if (triggerIds.includes(selectedChannelId)) {
            alert(channelNoticeText);
          }
        });
      }
    }

    document.getElementById('btn-auth').addEventListener('click', async () => {
      const checkinDate = document.getElementById('auth-date').value;
      const facility = document.getElementById('auth-facility').value;
      const nights = document.getElementById('auth-nights').value;
      const adults = document.getElementById('auth-adults').value;
      const channel = document.getElementById('auth-channel').value;

      if (!checkinDate || !facility || !nights || !adults || !channel) {
        return alert(t('validationAlert'));
      }

      const canonicalFacility = getCanonicalFacilityName(facility);
      const canonicalChannel = getCanonicalChannelName(channel);

      loading.innerText = t('loading');
      loading.classList.remove('hidden');
      appContent.classList.add('hidden');

      try {
        const response = await fetch(APP_CONFIG.GAS_URL, {
          method: 'POST',
          body: JSON.stringify({
            channel: 'ota',
            type: 'authenticate',
            clientId: clientId,
            adminKey: adminKey,
            data: {
              checkinDate: checkinDate,
              facility: canonicalFacility,
              nights: nights,
              adults: adults,
              channel: canonicalChannel
            }
          })
        });
        const result = await response.json();

        loading.classList.add('hidden');
        appContent.classList.remove('hidden');

        if (result.status === 'success') {
          saveOtaToken(result.otaToken || '');
          const confirmedFac = result.facility || canonicalFacility;

          // ★ テスト予約での認証通過時は、保留していた VIEW_OTA_AUTH ごと即時破棄し以降の計測を完全停止
          if (result.isTestSession) {
            isTestSession = true;
            traceLevel = 0;
            discardTraceBuffer();
          } else {
            trackStep('PASS_OTA_AUTH', 0, confirmedFac);
          }
          renderGuestNameInputStep(confirmedFac);
        } else if (result.status === 'locked') {
          trackStep('FAIL_OTA_AUTH', 0, canonicalFacility);
          renderLockedScreen(result.message || t('authLocked'));
        } else if (result.status === 'maintenance') {
          renderMaintenanceScreen();
        } else {
          trackStep('FAIL_OTA_AUTH', 0, canonicalFacility);
          alert(t('authError'));
        }
      } catch (err) {
        loading.classList.add('hidden');
        appContent.classList.remove('hidden');
        alert(t('sendFail') + err.message);
      }
    });
  }

  // ==========================================
  // 【OTA階層②】ゲスト名（識別名）入力画面
  // ==========================================
  function renderGuestNameInputStep(facilityName) {
    trackStep('VIEW_NAME_INPUT', 0, facilityName);

    appContent.innerHTML = '\
      ' + renderLangSelectorHtml() + '\
      <h2>' + t('guestNamePromptTitle') + '</h2>\
      <p style="font-size: 12px; color: #666; text-align: center; margin-bottom: 15px; line-height: 1.4;">' + t('guestNamePromptDesc') + '</p>\
      \
      <input type="text" id="input-guest-name" class="input-field" placeholder="' + escapeHtml(t('guestNamePlaceholder')) + '" maxlength="50">\
      \
      <div style="font-size: 11px; color: #d9534f; background: #fff8f8; border: 1px solid #ffeded; border-radius: 5px; padding: 10px; margin-bottom: 15px; line-height: 1.4;">\
        ' + t('guestNameNotice') + '\
      </div>\
      \
      <button class="btn btn-primary" id="btn-submit-name">' + t('next') + '</button>\
      <button class="btn btn-secondary" id="btn-back-auth">' + t('backToAuth') + '</button>\
    ';
    bindLangSelectorEvents(renderGuestNameInputStep, facilityName);

    document.getElementById('btn-submit-name').addEventListener('click', () => {
      const nameInput = document.getElementById('input-guest-name').value.trim();
      if (!nameInput) {
        return alert(t('nameAlert'));
      }
      renderGuestTopMenu(nameInput, facilityName);
    });

    // 「認証画面へ戻る」押下時は保持トークンを破棄して5項目選択からやり直せるようにする
    document.getElementById('btn-back-auth').addEventListener('click', () => {
      saveOtaToken('');
      currentTrackedFacility = 'UNSELECTED';
      renderOtaAuthForm();
    });
  }

  // ==========================================
  // 【OTA階層③】ゲストTOPメニュー
  // ==========================================
  function renderGuestTopMenu(rawGuestName, facilityName) {
    trackStep('VIEW_GUEST_TOP', 0, facilityName);

    const guestDisplayName = formatGuestDisplayName(rawGuestName);
    const locFacName = getLocalizedFacilityName(facilityName);

    appContent.innerHTML = '\
      ' + renderLangSelectorHtml() + '\
      <h2>【' + escapeHtml(locFacName) + '】<br>' + escapeHtml(guestDisplayName) + '<br>----<br>' + t('guestTopMenuPrompt') + '</h2>\
      <button class="btn btn-primary" id="btn-during-stay">' + t('duringStay') + '</button>\
      <button class="btn btn-primary" id="btn-route-access">' + t('routeAccess') + '</button>\
      <button class="btn btn-primary" id="btn-virtual-tour-guest">' + t('virtualTour') + '</button>\
      <button class="btn btn-secondary" id="btn-back">' + t('backToAuth') + '</button>\
      \
      <div style="font-size: 11px; color: #666; margin-top: 25px; line-height: 1.5; border-top: 1px solid #eee; padding-top: 15px; text-align: center;">\
        ' + t('privacyNotice') + '\
      </div>\
    ';
    bindLangSelectorEvents(renderGuestTopMenu, rawGuestName, facilityName);

    document.getElementById('btn-during-stay').addEventListener('click', () => renderGuestActionMenu(rawGuestName, facilityName));
    document.getElementById('btn-route-access').addEventListener('click', () => renderRouteAccessMenu(rawGuestName, facilityName));
    document.getElementById('btn-virtual-tour-guest').addEventListener('click', () => renderVirtualTourMenu(rawGuestName, facilityName));
    document.getElementById('btn-back').addEventListener('click', () => {
      saveOtaToken('');
      currentTrackedFacility = 'UNSELECTED';
      renderOtaAuthForm();
    });
  }

  function renderRouteAccessMenu(rawGuestName, facilityName) {
    trackStep('VIEW_ROUTE_MENU', 0, facilityName);

    let html = '\
      ' + renderLangSelectorHtml() + '\
      <h2>' + t('routeAccess') + '</h2>\
      <p style="font-size: 13px; color: #ff4d4f; text-align: center; margin-bottom: 15px; font-weight: bold;">' + t('locationWarning') + '</p>\
    ';

    const currentFacilities = APP_CONFIG.facilities[currentLang] || APP_CONFIG.facilities['ja'];
    currentFacilities.forEach(facility => {
      const prefix = t('accessPrefix');
      const suffix = t('accessSuffix');
      const btnText = prefix + escapeHtml(facility.name) + suffix;
      html += '<button class="btn btn-primary btn-map" data-id="' + escapeHtml(facility.id) + '" data-name="' + escapeHtml(facility.name) + '">' + btnText + '</button>';
    });

    html += '<button class="btn btn-secondary" id="btn-back">' + t('back') + '</button>';
    appContent.innerHTML = html;
    bindLangSelectorEvents(renderRouteAccessMenu, rawGuestName, facilityName);

    document.querySelectorAll('.btn-map').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const facilityId = e.currentTarget.getAttribute('data-id');
        const clickedFacName = e.currentTarget.getAttribute('data-name') || facilityName;
        trackStep('GOAL_MAP', 1, clickedFacName);
        const mapUrl = APP_CONFIG.mapUrls[facilityId];
        if (mapUrl) window.open(mapUrl, '_blank');
      });
    });

    document.getElementById('btn-back').addEventListener('click', () => renderGuestTopMenu(rawGuestName, facilityName));
  }

  function renderVirtualTourMenu(rawGuestName, facilityName) {
    trackStep('VIEW_VT_MENU', 0, facilityName);

    let html = '\
      ' + renderLangSelectorHtml() + '\
      <h2>' + t('virtualTour') + '</h2>\
    ';

    const currentFacilities = APP_CONFIG.facilities[currentLang] || APP_CONFIG.facilities['ja'];
    currentFacilities.forEach(facility => {
      html += '<button class="btn btn-primary btn-vt" data-id="' + escapeHtml(facility.id) + '" data-name="' + escapeHtml(facility.name) + '">' + escapeHtml(facility.name) + '</button>';
    });

    html += '<button class="btn btn-secondary" id="btn-back">' + t('back') + '</button>';
    appContent.innerHTML = html;
    bindLangSelectorEvents(renderVirtualTourMenu, rawGuestName, facilityName);

    document.querySelectorAll('.btn-vt').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const facilityId = e.currentTarget.getAttribute('data-id');
        const clickedFacName = e.currentTarget.getAttribute('data-name') || facilityName;
        trackStep('GOAL_VIRTUAL_TOUR', 1, clickedFacName);
        const vtUrl = APP_CONFIG.virtualTourUrls[facilityId];
        if (vtUrl) window.open(vtUrl, '_blank');
      });
    });

    document.getElementById('btn-back').addEventListener('click', () => renderGuestTopMenu(rawGuestName, facilityName));
  }

  function renderGuestActionMenu(rawGuestName, facilityName) {
    trackStep('VIEW_GUEST_ACTION', 0, facilityName);

    const locFacName = getLocalizedFacilityName(facilityName);
    const guestDisplayName = formatGuestDisplayName(rawGuestName);

    appContent.innerHTML = '\
      ' + renderLangSelectorHtml() + '\
      <h2>【' + escapeHtml(locFacName) + '】<br>' + escapeHtml(guestDisplayName) + '<br>----<br>' + t('selectGuestMenu') + '</h2>\
      <button class="btn btn-primary" id="btn-checkinout">' + t('checkinout') + '</button>\
      <button class="btn btn-primary" id="btn-survey">' + t('survey') + '</button>\
      <button class="btn btn-primary" id="btn-contact">' + t('contact') + '</button>\
      <button class="btn btn-danger" id="btn-close">' + t('closeApp') + '</button>\
      <button class="btn btn-secondary" id="btn-back">' + t('back') + '</button>\
    ';
    bindLangSelectorEvents(renderGuestActionMenu, rawGuestName, facilityName);

    document.getElementById('btn-checkinout').addEventListener('click', () => renderCheckInOutAction(rawGuestName, facilityName));
    document.getElementById('btn-survey').addEventListener('click', () => {
      trackStep('GOAL_SURVEY', 1, facilityName);
      window.open(APP_CONFIG.surveyUrls[currentLang] || APP_CONFIG.surveyUrls['ja'], '_blank');
    });
    document.getElementById('btn-contact').addEventListener('click', () => renderGuestContactCategory(rawGuestName, facilityName));
    document.getElementById('btn-close').addEventListener('click', closeApp);
    document.getElementById('btn-back').addEventListener('click', () => renderGuestTopMenu(rawGuestName, facilityName));
  }

  // チェックイン・チェックアウト処理（カスタム確認モーダル・15時前警告・当日二重送信ソフトガード対応）
  function renderCheckInOutAction(rawGuestName, facilityName) {
    const canonicalFac = getCanonicalFacilityName(facilityName);
    trackStep('VIEW_CHECKINOUT_SELECT', 0, canonicalFac);

    const locFacName = getLocalizedFacilityName(canonicalFac);
    const guestDisplayName = formatGuestDisplayName(rawGuestName);
    const alreadySentCi = isTodayCheckInAlreadySent(canonicalFac);
    const ciBtnClass = alreadySentCi ? 'btn btn-sent-soft' : 'btn btn-primary';
    const ciBtnLabel = alreadySentCi ? t('ciAlreadySentBtn') : t('checkInBtn');

    appContent.innerHTML = '\
      ' + renderLangSelectorHtml() + '\
      <h2>【' + escapeHtml(locFacName) + '】<br>' + escapeHtml(guestDisplayName) + '<br>' + t('selectAction') + '</h2>\
      <button class="' + ciBtnClass + '" id="btn-in">' + escapeHtml(ciBtnLabel) + '</button>\
      <button class="btn btn-primary" id="btn-out">' + escapeHtml(t('checkOutBtn')) + '</button>\
      <button class="btn btn-secondary" id="btn-back">' + escapeHtml(t('back')) + '</button>\
    ';
    bindLangSelectorEvents(renderCheckInOutAction, rawGuestName, canonicalFac);

    const submitAction = async (isCheckIn, actionLogText) => {
      const jstNow = getJstNowParts();
      const startHour = parseInt(GUEST_UX.checkinStartHour, 10) || 15;
      const isEarlyCheckIn = isCheckIn && GUEST_UX.enableCheckinTimeWarning && (jstNow.hour < startHour);

      const modalOpts = {
        title: isCheckIn ? t('ciConfirmTitle') : t('coConfirmTitle'),
        targetText: '【' + locFacName + '】\n' + guestDisplayName,
        bodyText: isCheckIn ? t('ciConfirmBody') : t('coConfirmBody'),
        warningText: isEarlyCheckIn ? t('ciEarlyTimeWarning').replace('{hour}', String(startHour)) : '',
        infoText: (isCheckIn && alreadySentCi) ? t('ciResendNotice') : ''
      };

      const confirmed = await showActionConfirmModal(modalOpts);
      if (!confirmed) return;

      loading.innerText = t('loading');
      loading.classList.remove('hidden');

      const res = await sendToGAS('guest', canonicalFac, rawGuestName, actionLogText, currentLang);

      loading.classList.add('hidden');
      if (res.ok) {
        if (isCheckIn) {
          markTodayCheckInSent(canonicalFac);
          trackStep('GOAL_CHECKIN', 1, canonicalFac);
          if (isManualGuideFacility(canonicalFac)) {
            let msgWelcome = t('ci_msg_welcome');
            const welcomeName = (currentLang === 'ja') ? rawGuestName : guestDisplayName;
            msgWelcome = msgWelcome.replace('{facility}', () => locFacName).replace('{name}', () => welcomeName);
            const msgSupport = t('ci_msg_support');
            alert(msgWelcome + '\n\n' + msgSupport);
          } else {
            alert(t('ci_msg_contact_direct'));
          }
        } else {
          clearTodayCheckInSent();
          trackStep('GOAL_CHECKOUT', 1, canonicalFac);
          alert(t('co_msg_success'));
        }
        renderGuestActionMenu(rawGuestName, canonicalFac);
      } else if (res.status === 'auth_expired') {
        saveOtaToken('');
        alert(res.message || t('sessionExpired'));
        renderOtaAuthForm();
      } else if (res.status === 'maintenance') {
        renderMaintenanceScreen();
      } else {
        alert(t('sendFail') + (res.message || ''));
      }
    };

    document.getElementById('btn-in').addEventListener('click', () => submitAction(true, '到着・チェックイン(Checked-In)'));
    document.getElementById('btn-out').addEventListener('click', () => submitAction(false, '出発・チェックアウト(Checked-Out)'));
    document.getElementById('btn-back').addEventListener('click', () => renderGuestActionMenu(rawGuestName, canonicalFac));
  }

  function renderGuestContactCategory(rawGuestName, facilityName) {
    trackStep('VIEW_CONTACT_CAT', 0, facilityName);

    let html = '\
      ' + renderLangSelectorHtml() + '\
      <h2>' + t('selectContactCat') + '</h2>\
    ';
    APP_CONFIG.contactCategories.forEach(cat => {
      const catName = t('cat_' + cat.key);
      html += '<button class="btn btn-primary btn-cat" data-name="' + escapeHtml(catName) + '">' + escapeHtml(catName) + '</button>';
    });
    html += '<button class="btn btn-secondary" id="btn-back">' + t('back') + '</button>';

    appContent.innerHTML = html;
    bindLangSelectorEvents(renderGuestContactCategory, rawGuestName, facilityName);

    document.querySelectorAll('.btn-cat').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const categoryName = e.currentTarget.getAttribute('data-name');
        renderGuestContactForm(rawGuestName, facilityName, categoryName);
      });
    });
    document.getElementById('btn-back').addEventListener('click', () => renderGuestActionMenu(rawGuestName, facilityName));
  }

  function renderGuestContactForm(rawGuestName, facilityName, categoryName) {
    trackStep('VIEW_CONTACT_FORM', 0, facilityName);

    appContent.innerHTML = '\
      ' + renderLangSelectorHtml() + '\
      <h2>' + escapeHtml(categoryName) + '</h2>\
      <textarea id="inquiry-text" class="input-field" placeholder="' + escapeHtml(t('inquiryPlaceholder')) + '" maxlength="1000"></textarea>\
      <button class="btn btn-primary" id="btn-send">' + t('sendToStaff') + '</button>\
      <button class="btn btn-secondary" id="btn-back">' + t('back') + '</button>\
    ';
    bindLangSelectorEvents(renderGuestContactForm, rawGuestName, facilityName, categoryName);

    document.getElementById('btn-send').addEventListener('click', async () => {
      const text = document.getElementById('inquiry-text').value.trim();
      if (!text) return alert(t('inquiryAlert'));

      const locFacName = getLocalizedFacilityName(facilityName);
      const guestDisplayName = formatGuestDisplayName(rawGuestName);
      const confirmPreview = '【' + categoryName + '】\n' + locFacName + '\n' + guestDisplayName + '\n\n' + text;
      const confirmMsg = t('confirmSend') + '\n\n' + confirmPreview;
      if (!confirm(confirmMsg)) return;

      loading.innerText = t('loading');
      loading.classList.remove('hidden');
      const res = await notifyToGAS('pc_inquiry', { category: categoryName, facilityName: facilityName, guestName: rawGuestName, message: text });
      loading.classList.add('hidden');

      if (res.ok) {
        trackStep('GOAL_INQUIRY_GUEST', 1, facilityName);
        alert(t('pcFallbackSuccess'));
        renderGuestActionMenu(rawGuestName, facilityName);
      } else if (res.status === 'auth_expired') {
        saveOtaToken('');
        alert(res.message || t('sessionExpired'));
        renderOtaAuthForm();
      } else if (res.status === 'maintenance') {
        renderMaintenanceScreen();
      } else {
        alert(t('sendFail') + (res.message || ''));
      }
    });

    document.getElementById('btn-back').addEventListener('click', () => renderGuestContactCategory(rawGuestName, facilityName));
  }

  async function sendToGAS(type, facilityName, guestName, action, lang) {
    const payload = {
      channel: 'ota',
      clientId: clientId,
      otaToken: otaToken,
      adminKey: adminKey,
      type: type,
      facilityName: facilityName,
      guestName: guestName,
      action: action,
      detail: lang
    };
    return await postOtaToGAS(payload);
  }

  async function notifyToGAS(type, dataObj) {
    const payload = {
      channel: 'ota',
      clientId: clientId,
      otaToken: otaToken,
      adminKey: adminKey,
      type: type,
      data: dataObj
    };
    return await postOtaToGAS(payload);
  }

  async function postOtaToGAS(payload) {
    try {
      const response = await fetch(APP_CONFIG.GAS_URL, { method: 'POST', body: JSON.stringify(payload) });
      const text = await response.text();
      if (text === 'Error') return { ok: false, status: 'error' };
      const json = JSON.parse(text);
      return { ok: json.status === 'success', status: json.status, message: json.message || '' };
    } catch (e) {
      return { ok: false, status: 'network_error', message: e.message };
    }
  }
});