// config.js
const APP_CONFIG = {
  // ▼ テナント基本情報・ページタイトル定義
  "brandName": "Second House 軽井沢",
  "pageTitles": {
    "liff": "Second House ゲストメニュー",
    "ota": "Second House ゲストポータル"
  },

  // ▼ 契約モジュール制御フラグ（ばら売り・機能別ON/OFF制御用）
  "modules": {
    "lineGuest": true,        // 宿泊ゲスト向けメニュー（LIFF版）
    "nonGuestBooking": true,  // 非宿泊者向けHP予約・一般問い合わせ導線（LIFF版）
    "otaPortal": true,        // OTAゲスト用Webポータル版
    "inventory": true,        // スタッフ専用・備品在庫管理SPA
    "analytics": true         // 匿名行動トラッキング（トレーサー）
  },

  // ▼ ゲストUX・誤送信防止設定（外販パッケージング準拠・設定層分離）
  "guestUxConfig": {
    "stayCacheTtlDays": 7,              // LIFF版：識別名・施設キャッシュ有効期限（最終利用から自動延長・CO送信時自動クリア）
    "checkinStartHour": 15,             // チェックイン開始時刻（JST基準・この時刻未満のCI操作時は赤字警告を表示）
    "enableCheckinTimeWarning": true,   // 15:00前チェックイン警告のON/OFF
    "enableDuplicateCheckinGuard": true // 同日・同施設チェックインの二重送信ソフトガードON/OFF
  },

  // ▼ 連携キーとURL
  "LIFF_ID": "2011150909-rbXdgDNt",
  "GAS_URL": "https://script.google.com/macros/s/AKfycbwMfBZIxZFhA8KFYR3JF044xyGi0cJaEwojsCYkviXoUFpL3IVf_XfuT9NYcbs0HgwtQg/exec",
  "HP_BOOKING_URL": "https://www.schsch-secondhouse.com/contact",

  // ▼ 施設一覧マスタ（guideType: "manual"=ようこそ案内のみ / "call"=スタッフ連絡・WiFi待機案内）
  "facilities": {
    "ja": [
      { "id": "sc", "name": "sch-sch", "guideType": "manual" },
      { "id": "Hp", "name": "ホッポッタ", "guideType": "manual" },
      { "id": "ku", "name": "kukka", "guideType": "call" },
      { "id": "LU", "name": "LUONTO", "guideType": "call" }
    ],
    "en": [
      { "id": "sc", "name": "sch-sch", "guideType": "manual" },
      { "id": "Hp", "name": "Hoppotta", "guideType": "manual" },
      { "id": "ku", "name": "kukka", "guideType": "call" },
      { "id": "LU", "name": "LUONTO", "guideType": "call" }
    ],
    "zh-TW": [
      { "id": "sc", "name": "sch-sch", "guideType": "manual" },
      { "id": "Hp", "name": "Hoppotta", "guideType": "manual" },
      { "id": "ku", "name": "kukka", "guideType": "call" },
      { "id": "LU", "name": "LUONTO", "guideType": "call" }
    ],
    "zh-CN": [
      { "id": "sc", "name": "sch-sch", "guideType": "manual" },
      { "id": "Hp", "name": "Hoppotta", "guideType": "manual" },
      { "id": "ku", "name": "kukka", "guideType": "call" },
      { "id": "LU", "name": "LUONTO", "guideType": "call" }
    ]
  },

  // ▼ 予約経路マスタ（OTA認証用選択肢）
  "bookingChannels": {
    "ja": [
      { "id": "hp", "name": "公式サイト (HP)" },
      { "id": "airbnb", "name": "Airbnb" },
      { "id": "booking", "name": "Booking.com" },
      { "id": "klook", "name": "Klook" },
      { "id": "trip", "name": "Trip.com / Ctrip" },
      { "id": "agoda", "name": "Agoda" },
      { "id": "rakuten", "name": "Rakuten Oyado" },
      { "id": "cotte", "name": "Cotte" },
      { "id": "aco", "name": "ACO" },
      { "id": "tabilmo", "name": "TABILMO" },
      { "id": "other", "name": "その他" }
    ],
    "en": [
      { "id": "hp", "name": "Official Website" },
      { "id": "airbnb", "name": "Airbnb" },
      { "id": "booking", "name": "Booking.com" },
      { "id": "klook", "name": "Klook" },
      { "id": "trip", "name": "Trip.com / Ctrip" },
      { "id": "agoda", "name": "Agoda" },
      { "id": "rakuten", "name": "Rakuten Oyado" },
      { "id": "cotte", "name": "Cotte" },
      { "id": "aco", "name": "ACO" },
      { "id": "tabilmo", "name": "TABILMO" },
      { "id": "other", "name": "Other" }
    ],
    "zh-TW": [
      { "id": "hp", "name": "官方網站 (HP)" },
      { "id": "airbnb", "name": "Airbnb" },
      { "id": "booking", "name": "Booking.com" },
      { "id": "klook", "name": "Klook" },
      { "id": "trip", "name": "Trip.com / Ctrip" },
      { "id": "agoda", "name": "Agoda" },
      { "id": "rakuten", "name": "Rakuten Oyado" },
      { "id": "cotte", "name": "Cotte" },
      { "id": "aco", "name": "ACO" },
      { "id": "tabilmo", "name": "TABILMO" },
      { "id": "other", "name": "其他" }
    ],
    "zh-CN": [
      { "id": "hp", "name": "官方网站 (HP)" },
      { "id": "airbnb", "name": "Airbnb" },
      { "id": "booking", "name": "Booking.com" },
      { "id": "klook", "name": "Klook" },
      { "id": "trip", "name": "Trip.com / Ctrip" },
      { "id": "agoda", "name": "Agoda" },
      { "id": "rakuten", "name": "Rakuten Oyado" },
      { "id": "cotte", "name": "Cotte" },
      { "id": "aco", "name": "ACO" },
      { "id": "tabilmo", "name": "TABILMO" },
      { "id": "other", "name": "其他" }
    ]
  },

  // ▼ OTAポータル5項目認証画面の表示・注意喚起オプション
  "otaAuthOptions": {
    "maxNights": 10,
    "maxAdults": 10,
    "channelNoticeKey": "cotteNotice",       // 注意書き辞書キー（不要な施設では "" に設定）
    "showChannelNoticeOnFocus": true,        // 予約経路プルダウン初回フォーカス時にアラート表示
    "alertTriggerChannelIds": ["cotte"]      // 選択変更時にアラートを再表示するチャネルID配列
  },

  // ▼ 道案内（Google Map）用URLマスタ
  "mapUrls": {
    "sc": "https://www.google.com/maps/dir/?api=1&destination=%E5%8C%97%E8%BB%BD%E4%BA%95%E6%B2%A2%20%E8%B2%B8%E5%88%A5%E8%88%98%20Second%20House%20sch-sch&waypoints=36.446297%2C138.572883%7C36.455880%2C138.568743%7C36.463130%2C138.556438&dir_action=navigate",
    "Hp": "https://www.google.com/maps/dir/?api=1&destination=%E5%8C%97%E8%BB%BD%E4%BA%95%E6%B2%A2%20Second%20House%20%E3%83%9B%E3%83%83%E3%83%9D%E3%83%83%E3%82%BF&waypoints=36.433659%2C138.572737%7C36.446235%2C138.572869&dir_action=navigate",
    "ku": "https://www.google.com/maps/dir/?api=1&destination=Second%20House%20kukka&waypoints=36.426473%2C138.571570%7C36.435608%2C138.574219&dir_action=navigate",
    "LU": "https://www.google.com/maps/dir/?api=1&destination=%E5%8C%97%E8%BB%BD%E4%BA%95%E6%B2%A2Second%20House%20LUONTO&waypoints=36.443333%2C138.578694&dir_action=navigate"
  },

  // ▼ バーチャルツアー用URLマスタ
  "virtualTourUrls": {
    "sc": "https://vt.eiika.co.jp/sch-sch/",
    "Hp": "https://vt.eiika.co.jp/hoppotta/",
    "ku": "https://vt.eiika.co.jp/kukka/",
    "LU": "https://vt.eiika.co.jp/luonto/"
  },

  // ▼ 言語別アンケートURLマスタ
  "surveyUrls": {
    "ja": "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=DQSIkWdsW0yxEjajBLZtrQAAAAAAAAAAAAO__dEP6D5UNFlQN0QyQlQxOE5QOVNETkpXM0dYMjdOVi4u",
    "en": "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=DQSIkWdsW0yxEjajBLZtrQAAAAAAAAAAAAO__dEP6D5UNFlQN0QyQlQxOE5QOVNETkpXM0dYMjdOVi4u",
    "zh-TW": "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=DQSIkWdsW0yxEjajBLZtrQAAAAAAAAAAAAO__dEP6D5UNlVHWDFIUlZFQVFZWTdLMDk2NUlVQlFSSi4u",
    "zh-CN": "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=DQSIkWdsW0yxEjajBLZtrQAAAAAAAAAAAAO__dEP6D5UNlVHWDFIUlZFQVFZWTdLMDk2NUlVQlFSSi4u"
  },

  // ▼ 問い合わせカテゴリマスタ
  "contactCategories": [
    { "id": "equip", "key": "equip" },
    { "id": "stay", "key": "stay" },
    { "id": "others", "key": "others" }
  ],

  // ▼ スタッフ専用・備品在庫管理マスタ（パッケージング準拠・設定駆動定義）
  "inventoryFacilities": ["LUONTO", "kukka", "sch-sch", "ホッポッタ"],

  // 「要補充」配下の区分ボタン＆ステータス文言定義（テナントごとに自由差し替え可能）
  "inventoryShortageCategories": [
    {
      "id": "cleaning",
      "label": "クリーニング・洗濯物",
      "icon": "🧺",
      "shortTag": "🧺",
      "zeroStatusLabel": "🚨 施設現物なし（回収・配布要）",
      "lowStatusLabel": "⚠️ 施設現物少（回収・配布確認）",
      "emptyMessage": "✅ 現在、回収・配布が必要なクリーニング・洗濯物はありません。"
    },
    {
      "id": "consumable",
      "label": "消耗品",
      "icon": "🛒",
      "shortTag": "🛒",
      "zeroStatusLabel": "🚨 在庫無（至急購入・補充）",
      "lowStatusLabel": "⚠️ 在庫少（購入・配布検討）",
      "emptyMessage": "✅ 現在、購入・補充が必要な消耗品はありません。"
    }
  ],

  // 入力タイプ別の選択肢ボタン・要補充判定ルール（旧「少」データ後方互換含む）
  "inventoryLevels": {
    "4level": [
      { "value": "多", "cls": "sel-good", "shortage": false, "isZero": false },
      { "value": "中", "cls": "sel-mid", "shortage": false, "isZero": false },
      { "value": "極小", "cls": "sel-crit", "shortage": true, "isZero": false },
      { "value": "無", "cls": "sel-zero", "shortage": true, "isZero": true }
    ],
    "2level": [
      { "value": "多", "cls": "sel-good", "shortage": false, "isZero": false },
      { "value": "少", "cls": "sel-low", "shortage": true, "isZero": false },
      { "value": "無", "cls": "sel-zero", "shortage": true, "isZero": true }
    ],
    "legacyShortageValues": ["少"],
    "numberThreshold": {
      "zeroValue": 0,
      "shortageMax": 1
    }
  },

  // 全スタッフ共有メモ欄の表示・入力設定（施設別＋施設共通両対応）
  "inventoryMemoConfig": {
    "enabled": true,
    "commonEnabled": true,
    "maxLength": 100,
    "placeholder": "例：購入済み・配布待ち / kukkaから要運搬 など"
  },

  "inventorySections": [
    {
      "id": "sec_linen_towel",
      "title": "① 寝具・タオル・サウナ類",
      "items": [
        { "key": "single_sheet_kake", "name": "シングルシーツ(掛け)", "type": "4level", "category": "cleaning", "facilities": "ALL" },
        { "key": "single_sheet_shiki", "name": "シングルシーツ(敷)", "type": "4level", "category": "cleaning", "facilities": "ALL" },
        { "key": "double_sheet_kake", "name": "ダブルシーツ(掛け)", "type": "4level", "category": "cleaning", "facilities": ["LUONTO", "ホッポッタ"] },
        { "key": "double_sheet_shiki", "name": "ダブルシーツ(敷)", "type": "4level", "category": "cleaning", "facilities": ["LUONTO", "ホッポッタ"] },
        { "key": "pillow_cover", "name": "枕カバー", "type": "4level", "category": "cleaning", "facilities": "ALL" },
        { "key": "bath_towel", "name": "バスタオル", "type": "4level", "category": "cleaning", "facilities": "ALL" },
        { "key": "body_towel", "name": "ボディタオル", "type": "4level", "category": "cleaning", "facilities": "ALL" },
        { "key": "bath_mat", "name": "足ふきマット", "type": "4level", "category": "cleaning", "facilities": "ALL" },
        { "key": "sauna_towel", "name": "サウナ用タオル", "type": "4level", "category": "cleaning", "facilities": "ALL" },
        { "key": "sauna_mat", "name": "サウナ用マット", "type": "4level", "category": "cleaning", "facilities": "ALL" },
        { "key": "sauna_pants", "name": "サウナ用パンツ", "type": "4level", "category": "cleaning", "facilities": ["LUONTO", "kukka"] }
      ]
    },
    {
      "id": "sec_wash_bath",
      "title": "② 洗面所・バス・ランドリー",
      "items": [
        { "key": "toothbrush", "name": "歯ブラシ", "type": "4level", "category": "consumable", "facilities": "ALL" },
        { "key": "body_sponge", "name": "ボディスポンジ", "type": "4level", "category": "consumable", "facilities": "ALL" },
        { "key": "hair_brush", "name": "ヘアブラシ", "type": "4level", "category": "consumable", "facilities": ["LUONTO", "kukka"] },
        { "key": "wash_handsoap", "name": "洗面所用ハンドソープ", "type": "2level", "category": "consumable", "facilities": "ALL" },
        { "key": "paper_towel_hard", "name": "手拭き用ペーパータオル(硬)", "type": "4level", "category": "consumable", "facilities": ["LUONTO", "kukka", "sch-sch"] },
        { "key": "shampoo", "name": "シャンプー", "type": "2level", "category": "consumable", "facilities": "ALL" },
        { "key": "conditioner", "name": "コンディショナー", "type": "2level", "category": "consumable", "facilities": "ALL" },
        { "key": "body_soap", "name": "ボディソープ", "type": "2level", "category": "consumable", "facilities": "ALL" },
        { "key": "cleansing", "name": "クレンジング", "type": "2level", "category": "consumable", "facilities": "ALL" },
        { "key": "bath_detergent", "name": "風呂用洗剤", "type": "2level", "category": "consumable", "facilities": "ALL" },
        { "key": "kabikiller", "name": "カビキラー", "type": "2level", "category": "consumable", "facilities": "ALL" },
        { "key": "laundry_detergent", "name": "洗濯用洗剤", "type": "2level", "category": "consumable", "facilities": "ALL" }
      ]
    },
    {
      "id": "sec_kitchen_cafe",
      "title": "③ キッチン・カフェ・調味料",
      "items": [
        { "key": "kitchen_hand_towel", "name": "キッチン用お手拭きタオル", "type": "2level", "category": "cleaning", "facilities": "ALL" },
        { "key": "kitchen_dish_cloth", "name": "キッチン用食器拭き", "type": "2level", "category": "cleaning", "facilities": "ALL" },
        { "key": "dish_dry_mat", "name": "食器乾燥エリア用マット", "type": "2level", "category": "cleaning", "facilities": "ALL" },
        { "key": "dish_detergent", "name": "食器洗い洗剤", "type": "2level", "category": "consumable", "facilities": "ALL" },
        { "key": "cainz_koge_otoshi", "name": "カインズのコゲ落とし", "type": "2level", "category": "consumable", "facilities": "ALL" },
        { "key": "kitchen_handsoap", "name": "キッチン用ハンドソープ", "type": "2level", "category": "consumable", "facilities": "ALL" },
        { "key": "dish_sponge", "name": "食器洗い用スポンジ", "type": "4level", "category": "consumable", "facilities": "ALL" },
        { "key": "kitchen_net", "name": "キッチンネット", "type": "4level", "category": "consumable", "facilities": "ALL" },
        { "key": "nonwoven_towel", "name": "不織布タオル", "type": "4level", "category": "consumable", "facilities": "ALL" },
        { "key": "kitchen_paper", "name": "キッチンペーパー", "type": "4level", "category": "consumable", "facilities": "ALL" },
        { "key": "saran_wrap", "name": "サランラップ", "type": "4level", "category": "consumable", "facilities": "ALL" },
        { "key": "aluminum_foil", "name": "アルミホイル", "type": "2level", "category": "consumable", "facilities": "ALL" },
        { "key": "salt", "name": "塩", "type": "2level", "category": "consumable", "facilities": "ALL" },
        { "key": "pepper", "name": "胡椒", "type": "2level", "category": "consumable", "facilities": "ALL" },
        { "key": "coffee_beans", "name": "コーヒー豆", "type": "2level", "category": "consumable", "facilities": "ALL" },
        { "key": "black_tea", "name": "紅茶", "type": "2level", "category": "consumable", "facilities": "ALL" }
      ]
    },
    {
      "id": "sec_toilet_room",
      "title": "④ トイレ・室内・清掃用品",
      "items": [
        { "key": "toilet_paper", "name": "トイレットペーパー", "type": "number", "unit": "残りロール数", "category": "consumable", "facilities": "ALL" },
        { "key": "toilet_towel", "name": "トイレ用タオル", "type": "2level", "category": "cleaning", "facilities": ["kukka", "sch-sch"] },
        { "key": "toilet_floormat", "name": "トイレ用フロアマット", "type": "2level", "category": "cleaning", "facilities": "ALL" },
        { "key": "toilet_wiper", "name": "トイレ用掃除シート", "type": "number", "unit": "残りパック数", "category": "consumable", "facilities": "ALL" },
        { "key": "toilet_detergent", "name": "便器用洗剤(装着型ブラシ)", "type": "2level", "category": "consumable", "facilities": "ALL" },
        { "key": "utamaro", "name": "ウタマロ", "type": "2level", "category": "consumable", "facilities": "ALL" },
        { "key": "vinyl_gloves", "name": "ビニール手袋", "type": "2level", "category": "consumable", "facilities": "ALL" },
        { "key": "zoukin", "name": "ぞうきん", "type": "2level", "category": "consumable", "facilities": "ALL" },
        { "key": "tissue", "name": "ティッシュ", "type": "4level", "category": "consumable", "facilities": "ALL" },
        { "key": "slippers", "name": "スリッパ", "type": "2level", "category": "consumable", "facilities": "ALL" }
      ]
    },
    {
      "id": "sec_bags",
      "title": "⑤ 袋類（ゴミ袋・ランドリー袋）",
      "items": [
        { "key": "garbage_burn_xl", "name": "指定ゴミ袋可燃特大", "type": "4level", "category": "consumable", "facilities": "ALL" },
        { "key": "garbage_burn_l", "name": "指定ゴミ袋可燃大", "type": "4level", "category": "consumable", "facilities": "ALL" },
        { "key": "garbage_burn_s", "name": "指定ゴミ袋可燃小", "type": "4level", "category": "consumable", "facilities": "ALL" },
        { "key": "garbage_nonburn_l", "name": "指定ゴミ袋ビンカン不燃大", "type": "4level", "category": "consumable", "facilities": "ALL" },
        { "key": "garbage_nonburn_s", "name": "指定ゴミ袋ビンカン不燃小", "type": "4level", "category": "consumable", "facilities": "ALL" },
        { "key": "laundry_bag", "name": "クリーニング用45Lゴミ袋", "type": "4level", "category": "consumable", "facilities": "ALL" },
        { "key": "washroom_bag_30l", "name": "洗面所用ゴミ袋30L", "type": "2level", "category": "consumable", "facilities": "ALL" }
      ]
    },
    {
      "id": "sec_bbq",
      "title": "⑥ BBQ用品・薪ストーブ",
      "items": [
        { "key": "bbq_igniter", "name": "BBQ着火剤", "type": "2level", "category": "consumable", "facilities": "ALL" },
        { "key": "bbq_lighter", "name": "BBQ用チャッカマン", "type": "2level", "category": "consumable", "facilities": ["LUONTO", "kukka", "sch-sch"] },
        { "key": "bbq_charcoal", "name": "BBQ炭", "type": "number", "unit": "箱数", "category": "consumable", "facilities": ["LUONTO", "kukka", "sch-sch"] },
        { "key": "bbq_plate_l", "name": "BBQ紙皿大", "type": "2level", "category": "consumable", "facilities": "ALL" },
        { "key": "bbq_plate_s", "name": "BBQ紙皿小", "type": "2level", "category": "consumable", "facilities": "ALL" },
        { "key": "bbq_chopsticks", "name": "BBQ割りばし", "type": "2level", "category": "consumable", "facilities": "ALL" },
        { "key": "bbq_mosquito", "name": "BBQ蚊取り線香", "type": "2level", "category": "consumable", "facilities": "ALL" },
        { "key": "wood_stove_spray", "name": "薪ストーブ用スプレー", "type": "2level", "category": "consumable", "facilities": "ALL" }
      ]
    }
  ],
  "commonEquipments": [
    {
      "id": "common_baby_chair",
      "title": "🪑 ベビーチェア（計5台・所在施設）",
      "items": [
        { "key": "chair_swing", "name": "① スイング式" },
        { "key": "chair_disney1", "name": "② ディズニー(1)" },
        { "key": "chair_disney2", "name": "③ ディズニー(2)" },
        { "key": "chair_ikea1", "name": "④ IKEA(1)" },
        { "key": "chair_ikea2", "name": "⑤ IKEA(2)" }
      ]
    },
    {
      "id": "common_baby_bed",
      "title": "🛏️ ベビーベッド（計2台・所在施設）",
      "items": [
        { "key": "bed_easy", "name": "① 茶" },
        { "key": "bed_hard", "name": "② 白" }
      ]
    }
  ],

  // ▼ 4言語対応の辞書データ
  "translations": {
    "ja": {
      "loading": "システムを読み込んでいます...",
      "selectMenu": "メニューを選択してください",
      "guest": "宿泊(予定)者",
      "guestSub": "(Guests with reservation)",
      "nonGuest": "予約・宿泊でないお客様",
      "nonGuestSub": "(Book/For Non-Guests)",
      "selectGuestMenu": "ご希望のメニューをご選択ください",
      "checkinout": "チェックイン・チェックアウト",
      "survey": "アンケート回答",
      "contact": "質問・スタッフへ連絡",
      "virtualTour": "室内バーチャルツアー",
      "bookMenu": "ご予約 (※HP経由の予約となります)",
      "bookReturning": "2回目以降のご予約",
      "bookFirstTime": "初めてのご予約",
      "inquiryMenu": "問い合わせ",
      "closeApp": "終了する",
      "back": "戻る",
      "next": "次へ",
      "namePrompt": "まず、代表者様のお名前を教えてください",
      "selectFacility": "ご滞在の施設を選択してください",
      "selectAction": "アクションを選択してください",
      "namePlaceholder": "代表者名 (例: 山田太郎)",
      "checkInBtn": "到着・チェックイン",
      "checkOutBtn": "出発・チェックアウト",
      "sendSuccess": "送信が完了しました。",
      "nameAlert": "お名前を入力してください",
      "selectContactCat": "お問い合わせ内容を選択してください",
      "yourName": "お名前 (Your Name)",
      "inquiryPlaceholder": "ご質問内容を入力してください...",
      "sendLine": "LINEで送信する",
      "sendToStaff": "担当者に送信する",
      "inquirySuccess": "送信しました。スタッフからの返信をお待ちください。",
      "inquiryAlert": "お名前と内容を入力してください",
      "nonGuestInquiryName": "一般のお問い合わせ(Inquiry)",
      "cat_equip": "施設・備品について",
      "cat_stay": "滞在について",
      "cat_others": "その他",
      "lastStayDetail": "前回ご滞在時期の確認",
      "stayYear": "年 (例: 2023)",
      "stayMonth": "月 (例: 10)",
      "pastName": "前回ご予約時のお名前",
      "couponCode": "クーポンコード等の入力 (任意)",
      "proceedHp": "公式HPの予約ページへ",
      "confirmSend": "以下の内容を送信しますか？",
      "pcFallbackSuccess": "送信が完了いたしました。\n返信はOTA（予約サイト）のメッセージ機能やメール等、当施設と宿泊までにご利用いただいた連絡ツール上で行います。",
      "sendFail": "送信に失敗しました: ",
      "validationAlert": "すべての項目を選択・入力してください。",
      "sessionExpired": "認証セッションが切れました。再ログインを行います。",
      "guestTopMenuPrompt": "ご希望のメニューをご選択ください",
      "duringStay": "滞在中メニュー<br><small>(チェックイン・お問い合わせ等)</small>",
      "routeAccess": "施設までの道案内",
      "locationWarning": "※端末の位置情報をONにしたうえでご利用ください。",
      "accessPrefix": "",
      "accessSuffix": "へのアクセス",
      "ci_msg_staff_contact": "宿泊施設のご案内について、このあとスタッフからご連絡させていただきます。",
      "ci_msg_wifi": "お手数ですが、ご宿泊の施設が提供するWiFiへ接続してお待ちください。",
      "ci_msg_contact_method": "スタッフの対応状況により、電話もしくはメッセージにてご連絡差し上げます。",
      "ci_msg_welcome": "ようこそ、{facility}！{name}様のチェックイン処理を受け付けました。",
      "ci_msg_support": "施設の使用や備品に関して、その他問い合わせがありましたら、お気軽にご連絡ください。",
      "ci_msg_contact_direct": "チェックインのご連絡ありがとうございます。\nご登録の連絡先（OTAメッセージまたはお電話等）にてスタッフからご案内いたします。",
      "co_msg_success": "チェックアウトのご連絡、どうもありがとうございました。\nスタッフへの連絡事項がある場合、OTAのメッセージ機能やメール等よりお気軽にお知らせください。\nお気を付けてお帰りくださいませ。",
      "maintTitle": "メンテナンス中",
      "maintMsg": "現在システムメンテナンス中です。<br>ご不便をおかけしますが、終了までしばらくお待ちください。",
      "authPrompt": "ご予約情報をご選択ください",
      "checkInDate": "チェックイン日",
      "nights": "宿泊日数",
      "adults": "大人人数(予約時に入力した「大人」の人数を選択してください。)",
      "channel": "予約経路",
      "authSubmit": "認証して進む",
      "authError": "該当する予約情報が見つかりませんでした。選択内容をご確認ください。",
      "authLocked": "認証失敗が続いたため、セキュリティ保護により一時的にアクセスを制限しています。しばらく経ってから再度お試しください。",
      "cotteNotice": "※HPの「空室情報はこちらから」ボタンを経由した場合はCotteを選択ください。",
      "selectPlaceholder": "-- 選択してください --",
      "exitDebug": "認証スキップ終了 (通常モードに戻す)",

      "guestNamePromptTitle": "お客様のお名前を入力してください",
      "guestNamePromptDesc": "(フルネームでなくても構いませんが、ホスト側で予約者様であることを特定できるものをご入力ください。)",
      "guestNamePlaceholder": "お名前または識別名 (例: 山田)",
      "guestNameNotice": "※こちらに記載いただくお名前はスタッフ向けの通知のみに利用され、データとして保存されることは一切ございません。(ご利用の端末のメモリに一時保存される可能性はございますが、当施設スタッフおよび第三者が参照することは仕組み上出来ません。)",
      "honorificFormat": "{name} 様",
      "privacyNotice": "※本サイトでは、入力・選択いただく情報の記録・保持は一切しておらず、また個人を特定可能なデータをシステムとして保有することもしておりません。",
      "backToAuth": "認証画面へ戻る",

      "stayInfoChangeBtn": "変更",
      "ciConfirmTitle": "チェックイン通知の確認",
      "ciConfirmBody": "現地に到着されましたか？\nスタッフへ到着（チェックイン）を通知します。\n※ご到着前の事前操作はお控えください。",
      "ciEarlyTimeWarning": "※チェックイン開始時刻（{hour}:00）前です。すでに現地へご到着の場合のみ送信してください。",
      "ciAlreadySentBtn": "✅ 本日チェックイン通知済み（再送する）",
      "ciResendNotice": "※本日すでにチェックイン通知を送信済みです。もう一度スタッフへ通知しますか？",
      "coConfirmTitle": "チェックアウト通知の確認",
      "coConfirmBody": "お忘れ物はありませんか？\nスタッフへご退荘（チェックアウト）を通知します。",
      "modalConfirmSendBtn": "はい、通知する",
      "modalCancelBtn": "キャンセル"
    },
    "en": {
      "loading": "Loading system...",
      "selectMenu": "Please select a menu",
      "guest": "Guests with reservation",
      "guestSub": "",
      "nonGuest": "Book / For Non-Guests",
      "nonGuestSub": "",
      "selectGuestMenu": "Please select your desired menu",
      "checkinout": "Check-In / Check-Out",
      "survey": "Guest Feedback",
      "contact": "Other / Contact Staff",
      "virtualTour": "360°Virtual Room Tour",
      "bookMenu": "Book (Via our official website)",
      "bookReturning": "Returning guest booking",
      "bookFirstTime": "First-time booking",
      "inquiryMenu": "Inquiry",
      "closeApp": "Close",
      "back": "Back",
      "next": "Next",
      "namePrompt": "First, please tell us the representative's name",
      "selectFacility": "Please select your facility",
      "selectAction": "Please select an action",
      "namePlaceholder": "Representative Name",
      "checkInBtn": "Checked-In",
      "checkOutBtn": "Checked-Out",
      "sendSuccess": "Transmission completed.",
      "nameAlert": "Please enter your name.",
      "selectContactCat": "Please select an inquiry category",
      "yourName": "Your Name",
      "inquiryPlaceholder": "Please enter your question...",
      "sendLine": "Send",
      "sendToStaff": "Send to staff",
      "inquirySuccess": "Sent. Please wait for a reply from our staff.",
      "inquiryAlert": "Please enter your name and message.",
      "nonGuestInquiryName": "General Inquiry",
      "cat_equip": "About the facilities/equipments",
      "cat_stay": "About your stay",
      "cat_others": "Others",
      "lastStayDetail": "Last stay details",
      "stayYear": "Year (e.g. 2023)",
      "stayMonth": "Month (e.g. 10)",
      "pastName": "Name used for previous booking",
      "couponCode": "Any code if available (Optional)",
      "proceedHp": "Proceed to Official Booking Page",
      "confirmSend": "Are you sure you want to send the following details?",
      "pcFallbackSuccess": "Your message has been sent.\nOur staff will reply via the OTA messaging service, email, or whichever communication channel was used prior to your stay.",
      "sendFail": "Failed to send: ",
      "validationAlert": "Please select and fill in all fields.",
      "sessionExpired": "Session expired. Please log in again.",
      "guestTopMenuPrompt": "Please select a menu",
      "duringStay": "During your stay<br><small>(Check-in / Contact etc.)</small>",
      "routeAccess": "Route Access",
      "locationWarning": "*Please turn on location services before use.",
      "accessPrefix": "To ",
      "accessSuffix": "",
      "ci_msg_staff_contact": "Our staff will contact you shortly regarding facility instructions.",
      "ci_msg_wifi": "Please connect to the facility's WiFi and wait.",
      "ci_msg_contact_method": "Depending on our staff's availability, we will contact you by phone or message.",
      "ci_msg_welcome": "Welcome to {facility}! We have received the check-in request for {name}.",
      "ci_msg_support": "If you have any other questions regarding the use of the facility or equipment, please feel free to contact us.",
      "ci_msg_contact_direct": "Thank you for letting us know about your check-in.\nOur staff will contact you shortly via the registered communication tool (such as OTA messages or phone).",
      "co_msg_success": "Thank you very much for notifying us of your check-out.\nIf you have any follow-up questions, please feel free to reach out via OTA messaging or email.\nHave a safe journey home!",
      "maintTitle": "Under Maintenance",
      "maintMsg": "The system is currently under maintenance.<br>We apologize for the inconvenience and appreciate your patience.",
      "authPrompt": "Please select your booking details",
      "checkInDate": "Check-in Date",
      "nights": "Nights",
      "adults": "Adults (Please select the number of adults entered at the time of booking)",
      "channel": "Booking Channel",
      "authSubmit": "Verify & Proceed",
      "authError": "Matching reservation not found. Please check your selections.",
      "authLocked": "Access is temporarily restricted due to multiple failed verification attempts. Please try again later.",
      "cotteNotice": "*If you booked via the '空室情報はこちらから' button on our website, please select Cotte.",
      "selectPlaceholder": "-- Please select --",
      "exitDebug": "Exit Auth Skip (Return to Normal)",

      "guestNamePromptTitle": "Please enter your name",
      "guestNamePromptDesc": "(It does not have to be your full name, but please enter something that helps the host identify your reservation.)",
      "guestNamePlaceholder": "Your name or identifier (e.g., John)",
      "guestNameNotice": "*The name provided here is used solely for staff notifications and is never stored as data. (While it may be temporarily cached in your device's memory, by design, neither our staff nor any third parties can access or retain it.)",
      "honorificFormat": "Mr./Ms. {name}",
      "privacyNotice": "*This site does not record or retain any information entered or selected, nor does it hold any personally identifiable data within the system.",
      "backToAuth": "Back to Verification",

      "stayInfoChangeBtn": "Change",
      "ciConfirmTitle": "Confirm Check-In Notification",
      "ciConfirmBody": "Have you arrived at the property?\nThis will notify our staff of your arrival (check-in).\n*Please refrain from sending this prior to arrival.",
      "ciEarlyTimeWarning": "*It is currently before standard check-in time ({hour}:00 JST). Please submit only if you have already arrived at the property.",
      "ciAlreadySentBtn": "✅ Check-In Notified Today (Send Again)",
      "ciResendNotice": "*You have already sent a check-in notification today. Would you like to notify our staff again?",
      "coConfirmTitle": "Confirm Check-Out Notification",
      "coConfirmBody": "Have you checked that nothing is left behind?\nThis will notify our staff of your departure (check-out).",
      "modalConfirmSendBtn": "Yes, Notify Staff",
      "modalCancelBtn": "Cancel"
    },
    "zh-TW": {
      "loading": "系統載入中...",
      "selectMenu": "請選擇選單",
      "guest": "已預訂住宿貴賓",
      "guestSub": "(Guests with reservation)",
      "nonGuest": "預約 / 其他訪客",
      "nonGuestSub": "(Book/Non-Guests)",
      "selectGuestMenu": "請選擇您需要的服務項目",
      "checkinout": "入住登記・退房手續",
      "survey": "填寫問卷",
      "contact": "其他事項 / 聯絡專員",
      "virtualTour": "室內虛擬導覽",
      "bookMenu": "預約 (前往官方網站預約)",
      "bookReturning": "再次入住預約",
      "bookFirstTime": "首次預約",
      "inquiryMenu": "諮詢",
      "closeApp": "關閉",
      "back": "返回",
      "next": "下一步",
      "namePrompt": "首先，請輸入代表人姓名",
      "selectFacility": "請選擇您入住的館別設施",
      "selectAction": "請選擇您要辦理的項目",
      "namePlaceholder": "代表人姓名",
      "checkInBtn": "抵達・辦理入住",
      "checkOutBtn": "離開・辦理退房",
      "sendSuccess": "資料已成功送出。",
      "nameAlert": "請輸入您的姓名。",
      "selectContactCat": "請選擇您的諮詢類別",
      "yourName": "您的姓名",
      "inquiryPlaceholder": "請在此輸入您的問題或需求...",
      "sendLine": "送出",
      "sendToStaff": "傳送給服務人員",
      "inquirySuccess": "已成功送出，請靜候服務人員回覆。",
      "inquiryAlert": "請完整填寫姓名與內容。",
      "nonGuestInquiryName": "一般諮詢(Inquiry)",
      "cat_equip": "關於設施與備品",
      "cat_stay": "關於住宿體驗",
      "cat_others": "其他事項",
      "lastStayDetail": "確認上次入住時間",
      "stayYear": "年 (例: 2023)",
      "stayMonth": "月 (例: 10)",
      "pastName": "上次預約姓名",
      "couponCode": "優惠碼等 (選填)",
      "proceedHp": "前往官方網站預約",
      "confirmSend": "是否確定送出以下內容？",
      "pcFallbackSuccess": "訊息已成功送出。\n工作人員將透過OTA訂房平台的訊息功能、電子郵件等，您在入住前與本別墅聯繫時所使用的通訊工具進行回覆。",
      "sendFail": "發送失敗: ",
      "validationAlert": "請填寫並選擇所有欄位。",
      "sessionExpired": "認證已過期，將重新載入。",
      "guestTopMenuPrompt": "請選擇您需要的服務項目",
      "duringStay": "住宿期間選單<br><small>(入住登記・諮詢等)</small>",
      "routeAccess": "前往設施的路線導航",
      "locationWarning": "※請在開啟裝置定位服務後使用。",
      "accessPrefix": "前往",
      "accessSuffix": "",
      "ci_msg_staff_contact": "關於住宿設施的導覽，稍後我們的工作人員將與您聯繫。",
      "ci_msg_wifi": "麻煩您先連線至設施提供的WiFi並稍候。",
      "ci_msg_contact_method": "視工作人員的服務狀況，我們將透過電話或訊息與您聯繫。",
      "ci_msg_welcome": "歡迎來到 {facility}！我們已收到 {name} 貴賓的入住辦理。",
      "ci_msg_support": "若對於設施使用或備品有任何疑問，請隨時與我們聯繫。",
      "ci_msg_contact_direct": "感謝您的入住通知。\n服務人員將稍後透過您登記的通訊方式（OTA訊息或電話等）為您提供導覽說明。",
      "co_msg_success": "非常感謝您的退房通知。\n若有任何後續問題，歡迎隨時透過OTA訊息或電子郵件與我們聯繫。\n祝您返程一路平安順心！",
      "maintTitle": "系統維護中",
      "maintMsg": "系統目前正在進行維護。<br>造成您的不便敬請見諒，請稍後再試。",
      "authPrompt": "請選擇您的預訂資訊",
      "checkInDate": "入住日期",
      "nights": "住宿晚数",
      "adults": "成人人數 (請選擇預訂時填寫的成人人數)",
      "channel": "預訂管道",
      "authSubmit": "驗證並進入",
      "authError": "找不到相符的預訂資訊，請確認您的選擇內容。",
      "authLocked": "由於多次驗證失敗，為保護安全性已暫時限制存取。請稍後再試。",
      "cotteNotice": "※若透過官網「空室情報はこちらから」按鈕預訂，請選擇 Cotte。",
      "selectPlaceholder": "-- 請選擇 --",
      "exitDebug": "結束驗證略過 (恢復正常模式)",

      "guestNamePromptTitle": "請輸入您的姓名",
      "guestNamePromptDesc": "(不一定是全名即可，但請輸入能讓房東識別您預訂身分的資訊。)",
      "guestNamePlaceholder": "姓名或識別名 (例: 王小明)",
      "guestNameNotice": "※在此處填寫的姓名僅用於通知工作人員，絕不會作為資料儲存。（雖然可能會暫時儲存在您裝置的記憶體中，但按系統機制，本設施工作人員及第三方均無法存取或查閱。）",
      "honorificFormat": "{name} 先生/女士",
      "privacyNotice": "※本網站不會記錄或保留任何輸入或選擇的資訊，亦不在系統內保留任何可識別個人身分的資料。",
      "backToAuth": "返回驗證畫面",

      "stayInfoChangeBtn": "變更",
      "ciConfirmTitle": "確認入住通知",
      "ciConfirmBody": "請問您已經抵達別墅現場了嗎？\n送出後將通知工作人員您已抵達（辦理入住）。\n※請勿於抵達前提前操作。",
      "ciEarlyTimeWarning": "※目前尚未到標準入住時間（{hour}:00）。僅限您已實際抵達現場時再行送出。",
      "ciAlreadySentBtn": "✅ 今日已發送入住通知（重新發送）",
      "ciResendNotice": "※今日已發送過入住通知。確定要再次通知工作人員嗎？",
      "coConfirmTitle": "確認退房通知",
      "coConfirmBody": "請確認沒有遺漏任何隨身物品。\n送出後將通知工作人員您已退房離開。",
      "modalConfirmSendBtn": "是的，通知工作人員",
      "modalCancelBtn": "取消"
    },
    "zh-CN": {
      "loading": "系统加载中...",
      "selectMenu": "请选择菜单",
      "guest": "预订住宿宾客",
      "guestSub": "(Guests with reservation)",
      "nonGuest": "预约 / 其他访客",
      "nonGuestSub": "(Book/Non-Guests)",
      "selectGuestMenu": "请选择您需要的服务项目",
      "checkinout": "入住登记・退房手续",
      "survey": "填写问卷",
      "contact": "其他事项 / 联系专员",
      "virtualTour": "室内虚拟导览",
      "bookMenu": "预约 (前往官方网站预约)",
      "bookReturning": "再次入住预约",
      "bookFirstTime": "首次预约",
      "inquiryMenu": "咨询",
      "closeApp": "关闭",
      "back": "返回",
      "next": "下一步",
      "namePrompt": "首先，请输入代表人姓名",
      "selectFacility": "请选择您入住的设施",
      "selectAction": "请选择您要办理的项目",
      "namePlaceholder": "代表人姓名",
      "checkInBtn": "抵达・办理入住",
      "checkOutBtn": "离开・办理退房",
      "sendSuccess": "发送成功。",
      "nameAlert": "请输入您的姓名。",
      "selectContactCat": "请选择您的咨询类别",
      "yourName": "您的姓名",
      "inquiryPlaceholder": "请输入您的问题...",
      "sendLine": "发送",
      "sendToStaff": "发送给工作人员",
      "inquirySuccess": "已发送，请等待工作人员回复。",
      "inquiryAlert": "请输入姓名和内容。",
      "nonGuestInquiryName": "一般咨询(Inquiry)",
      "cat_equip": "关于设施与备品",
      "cat_stay": "关于住宿",
      "cat_others": "其他",
      "lastStayDetail": "确认上次入住时间",
      "stayYear": "年 (例: 2023)",
      "stayMonth": "月 (例: 10)",
      "pastName": "上次预约姓名",
      "couponCode": "优惠码等 (选填)",
      "proceedHp": "前往官方网站预约",
      "confirmSend": "是否确定发送以下内容？",
      "pcFallbackSuccess": "信息已成功发送。\n工作人员将通过OTA预订平台的留言功能、电子邮件等，您在入住前与本别墅联系时所使用的沟通工具进行回复。",
      "sendFail": "发送失败: ",
      "validationAlert": "请填写并选择所有字段。",
      "sessionExpired": "认证已过期，将重新加载。",
      "guestTopMenuPrompt": "请选择您需要的服务项目",
      "duringStay": "住宿期间菜单<br><small>(入住登记・咨询等)</small>",
      "routeAccess": "前往设施的路线导航",
      "locationWarning": "※请在开启设备定位服务后使用。",
      "accessPrefix": "前往",
      "accessSuffix": "",
      "ci_msg_staff_contact": "关于住宿设施的向导，稍后我们的工作人员将与您联系。",
      "ci_msg_wifi": "麻烦您先连接至设施提供的WiFi并稍候。",
      "ci_msg_contact_method": "视工作人员的工作状况，我们将通过电话或消息与您联系。",
      "ci_msg_welcome": "欢迎来到 {facility}！我们已收到 {name} 贵宾的入住办理。",
      "ci_msg_support": "若对于设施使用或备品有任何疑问，请随时与我们联系。",
      "ci_msg_contact_direct": "感谢您的入住通知。\n服务人员将稍后通过您登记的沟通方式（OTA留言或电话等）为您提供入住向导。",
      "co_msg_success": "非常感谢您的退房通知。\n若有任何后续问题，欢迎随时通过OTA留言或电子邮件与我们联系。\n祝您返程一路平安顺心！",
      "maintTitle": "系统维护中",
      "maintMsg": "系统目前正在进行维护。<br>造成您的不便敬请見諒，请稍后再试。",
      "authPrompt": "请选择您的预订信息",
      "checkInDate": "入住日期",
      "nights": "住宿晚数",
      "adults": "成人人数 (请选择预订时填写的成人人数)",
      "channel": "预订渠道",
      "authSubmit": "验证并进入",
      "authError": "找不到相符的预订信息，请确认您的选择内容。",
      "authLocked": "由于多次验证失败，为保护安全性已暂时限制访问。请稍后再试。",
      "cotteNotice": "※若通过官网“空室情報はこちらから”按钮预订，请选择 Cotte。",
      "selectPlaceholder": "-- 请选择 --",
      "exitDebug": "结束验证略过 (恢复正常模式)",

      "guestNamePromptTitle": "请输入您的姓名",
      "guestNamePromptDesc": "(不一定是全名即可，但请输入能让房东识别您预订身份的信息。)",
      "guestNamePlaceholder": "姓名或识别名 (例: 张三)",
      "guestNameNotice": "※在此处填写的姓名仅用于通知工作人员，绝不会作为数据保存。（虽然可能会暂时存储在您设备的内存中，但按系统机制，本设施工作人员及第三方均无法访问或查阅。）",
      "honorificFormat": "{name} 先生/女士",
      "privacyNotice": "※本网站不会记录或保留任何输入或选择的信息，亦不在系统内保留任何可识别个人身份的资料。",
      "backToAuth": "返回验证画面",

      "stayInfoChangeBtn": "修改",
      "ciConfirmTitle": "确认入住通知",
      "ciConfirmBody": "请问您已经抵达别墅现场了吗？\n提交后将通知工作人员您已抵达（办理入住）。\n※请勿在抵达前提前操作。",
      "ciEarlyTimeWarning": "※目前尚未到标准入住时间（{hour}:00）。仅限您已实际抵达现场时再行提交。",
      "ciAlreadySentBtn": "✅ 今日已发送入住通知（重新发送）",
      "ciResendNotice": "※今日已发送过入住通知。确定要再次通知工作人员吗？",
      "coConfirmTitle": "确认退房通知",
      "coConfirmBody": "请确认没有遗漏任何随身物品。\n提交后将通知工作人员您已退房离开。",
      "modalConfirmSendBtn": "是的，通知工作人员",
      "modalCancelBtn": "取消"
    }
  }
};