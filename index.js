// ============================================================
// Shared Interactive Engine — Tokyo Car (東京カー 野田市店)
// Works across index.html, inventory.html, auctions.html,
// export.html, sell.html, and contact.html
// Complete JA / EN i18n + Live Currency + CarSensor Sync
// ============================================================

(function () {
  const DATA = window.SITE_DATA;
  const CURRENCIES = DATA.currencies;

  const I18N = {
    ja: {
      // Page Titles
      page_title_home: '東京カー 野田市店 | 株式会社カアントレーディング — 中古車販売・買取・海外輸出',
      page_title_inventory: '在庫一覧 | 東京カー 野田市店（株式会社カアントレーディング）',
      page_title_auctions: 'オークション代行・ワンプライス | 東京カー 野田市店',
      page_title_export: '海外輸出・費用計算・輸入チェック | 東京カー 野田市店',
      page_title_sell: '高価買取（乗用車・ダンプ・トラック・不動車） | 東京カー 野田市店',
      page_title_contact: 'お問い合わせ・店舗案内 | 東京カー 野田市店（株式会社カアントレーディング）',
      page_title_privacy: 'プライバシーポリシー | 東京カー 野田市店（株式会社カアントレーディング）',

      // Shared Chrome
      brand_title: '東京カー',
      brand_full: '東京カー 野田市店',
      brand_sub: '株式会社カアントレーディング',
      topbar_loc: '📍 千葉県野田市横内５７−２',
      topbar_hours: '毎日 9:00〜19:00',
      topbar_free: 'ご相談・お見積り無料',
      nav_home: 'ホーム',
      nav_inventory: '在庫一覧',
      nav_auction: 'オークション ⌄',
      nav_auction_plain: 'オークション',
      nav_export: '輸出サービス ⌄',
      nav_export_plain: '輸出サービス',
      nav_services: 'サービス ⌄',
      nav_transport: '陸送',
      nav_buy: '買取',
      nav_contact: 'お問い合わせ',
      dd_auc_live: 'オークション代行',
      dd_auc_live_d: 'USS・TAA・JUなど全国会場から直接入札',
      dd_auc_how: '入札・購入の流れ',
      dd_auc_how_d: '初めての方でも安心の4ステップ',
      dd_exp_ov: '輸出サービス概要',
      dd_exp_ov_d: 'RoRo船・コンテナ船で世界へお届け',
      dd_exp_calc: '輸出費用シミュレーター',
      dd_exp_calc_d: 'C&F概算見積りをリアルタイム計算',
      dd_exp_imp: '輸入年式チェック',
      dd_exp_imp_d: 'ケニア・ウガンダ等の年式規制を確認',
      dd_exp_vin: '車台番号・VIN確認',
      dd_exp_vin_d: '実車の年式・エンジン型式をチェック',
      dd_srv_sell: '車・トラック高価買取',
      dd_srv_sell_d: '事故車・不動車・ダンプも即現金買取',
      dd_srv_parts: '中古パーツ・輸出',
      dd_srv_parts_d: '部品手配・コンテナ混載のご相談',
      dd_srv_faq: 'よくあるご質問',
      dd_srv_faq_d: '購入・支払い・輸送に関するFAQ',
      dd_srv_contact: '野田市店へお問い合わせ',
      dd_srv_contact_d: '無料相談・展示場アクセス',
      bc_home: 'ホーム',

      // Hero
      status_badge: '千葉・野田市・15台 在庫中',
      hero_title_1: '高品質な日本車・建機を世界へ',
      hero_title_2: '国内販売・買取・海外輸出',
      hero_desc: 'USS・TAA・JUなど主要オークションに直接アクセス。中古車からダンプ・トラック・事故車買取まで対応し、RoRo・コンテナで世界へお届けします。',
      search_placeholder: '例:「ウガンダ向け、100万円以下のハイブリッド」',
      search_btn: 'AIに聞く →',
      chip_1: '100万円以下のハイブリッド',
      chip_2: 'ファミリー向けミニバン・SUV',
      chip_3: '2019年式はケニアに輸入できる？',
      cta_primary: '在庫を見る ›',
      cta_secondary: '🎛️ 条件で検索',
      cta_ai: 'AIに質問',
      trust_1: '🛡️ 全車検査歴・修復歴を明示',
      trust_2: '🔨 オークション直仕入れ',
      trust_3: '🚢 RoRo・コンテナ輸送',
      badge_stock: '15台 在庫中',
      badge_sync: '6時間前に同期',
      badge_carsensor: 'カーセンサー掲載中',
      illustration_note: '※画像はイメージです',
      btn_carsensor: 'カーセンサーで見る ↗',
      view_carsensor_all: 'カーセンサー全在庫 ↗',
      lbl_total_price: '支払総額',
      lbl_base_price: '本体価格',

      // Quick filter
      qf_make: 'メーカー',
      qf_body: 'ボディタイプ',
      qf_price: '上限価格',
      qf_any: 'すべて',
      qf_btn: '在庫を検索',
      opt_hatchback: 'ハッチバック',
      opt_minivan: 'ミニバン',
      opt_suv: 'SUV',
      opt_truck: 'トラック',
      opt_wagon: 'ワゴン',
      opt_hybrid: 'ハイブリッド',
      opt_petrol: 'ガソリン',
      opt_diesel: 'ディーゼル',
      opt_le_500k: '50万円以下',
      opt_le_700k: '70万円以下',
      disc_type_title: 'タイプ別で探す',
      type_suv: 'SUV・クロカン',
      type_minivan: 'ミニバン',
      type_hatch: 'コンパクト・軽',
      type_hybrid: 'ハイブリッド',
      type_diesel: 'ディーゼル車',
      type_truck: 'トラック・ダンプ',
      disc_price_title: 'ご予算から探す',
      price_50: '50万円以下',
      price_70: '70万円以下',
      price_100: '100万円以下',
      price_150: '150万円以下',
      price_250: '250万円以下',
      price_300: '300万円以下',
      disc_needs_title: '用途・ご希望に合わせて探す',
      need_commute: '通勤・街乗り',
      need_family: 'ファミリー',
      need_eco: '低燃費・ハイブリッド',
      need_offroad: 'アウトドア・4WD',
      need_work: '仕事・ダンプ・商用',
      opt_le_1m: '100万円以下',
      opt_le_15m: '150万円以下',
      opt_le_25m: '250万円以下',
      opt_le_3m: '300万円以下',
      nav_compare: '比較',
      btn_compare: '⚖️ 比較',
      btn_comparing: '✓ 比較中',
      compare_title: '車両の比較（最大3台）',
      compare_empty: '比較する車両がまだ選ばれていません。在庫カードの「⚖️ 比較」を押してください。',
      compare_clear: 'すべてクリア',
      bd_title: 'お支払総額の内訳',
      bd_base: '車両本体価格',
      bd_fees: '諸費用（法定費用・点検整備等）',
      bd_total: 'お支払総額（税込）',
      loan_title: 'ローン月額シミュレーター',
      loan_down: '頭金（円）',
      loan_months: '支払回数',
      loan_rate: '実質年率（%）',
      loan_monthly: '月々のお支払い目安',
      btn_print_quote: '🖨️ 見積書を印刷 / PDF保存',
      btn_book_visit: '📅 現車確認・商談予約',
      btn_whatsapp_car: '💬 WhatsAppでこの車を相談',
      rev_eyebrow: 'CUSTOMER REVIEWS',
      rev_title: 'お客様の声・野田市店の評価',
      rev_sub: '千葉県野田市を中心に、全国・海外のお客様から高い評価をいただいております。',
      cta_visit_title: '野田市店での現車確認・ビデオ商談も受付中！',
      cta_visit_desc: 'ご来店の事前予約や、遠方・海外のお客様向けのWhatsApp/LINEライブ車両紹介も1分で予約できます。',
      cta_visit_btn: '現車確認・ビデオ商談を予約する ›',

      // Stats & Marquee
      stat_1_l: '掲載・展示車両（随時入庫）',
      stat_2_l: '対応輸出ガイド国',
      stat_3_l: '対応通貨（即時換算）',
      stat_4_l: 'ご相談・見積もり手数料',
      marquee_label: '取り扱いメーカー・主要オークション会場',

      // Home Sections
      sec_new_eyebrow: '新着入庫車両',
      sec_new: '新着入庫車両',
      sec_new_sub: 'カーセンサー掲載中の最新ラインナップ。価格を選択通貨で自動換算します。',
      view_all: 'すべて見る ›',

      promo_eyebrow: '無料査定・輸出サポート',
      promo_title: 'ダンプ・トラックからどんな車でも！事故車・不動車も高価即現金買取',
      promo_desc: '株式会社カアントレーディング（東京カー 野田市店）では、国内売買・輸出・中古パーツ手配までワンストップで対応いたします。',
      promo_btn1: '無料買取査定へ ›',
      promo_btn2: '輸出コストを計算',

      sec_why_eyebrow: '選ばれる理由',
      sec_why: '東京カーが選ばれる4つの理由',
      sec_why_sub: '地域密着の安心対応と、グローバル輸出のノウハウを兼ね備えています。',
      why1_t: '安くて良い車を厳選',
      why1_d: 'USS・TAA・JUなど主要オークションと直結。中間マージンを抑えた納得価格でご提供します。',
      why2_t: '状態・修復歴の透明開示',
      why2_d: '出品票・車台番号・実車写真を確認できる安心取引。現車確認・試乗も大歓迎です。',
      why3_t: '世界中の港へ輸出対応',
      why3_d: 'RoRo船・コンテナ船の手配、輸出抹消、JEVIC/QISJ等の検査・書類作成を一括サポート。',
      why4_t: 'ダンプ・事故車も即買取',
      why4_d: '普通車はもちろん商用トラック・重機・不動車まで無料査定・高価現金買取に対応。',

      sec_pop_eyebrow: 'ピックアップ車両',
      sec_pop: '人気車両・展示中ラインナップ',
      sec_pop_sub: '野田市店の注目シングル車両フォト。ハイブリッド、ミニバン、スポーティコンパクトをご案内。',

      sec_exp_eyebrow: '世界各国へ輸出',
      sec_exp: '日本から世界へ、安心の海外輸出',
      sec_exp_sub: '横浜・川崎・名古屋など主要港から定期船を手配。ケニア・ウガンダ・タンザニア・イギリス・カナダなど世界各国の輸入規制にも対応しています。',
      exp_btn1: '輸出サービス詳細 ›',
      exp_btn2: '輸入可否をチェック',
      dest_chip_ke: '🇰🇪 ケニア・モンバサ',
      dest_chip_ug: '🇺🇬 ウガンダ・中継輸出',
      dest_chip_tz: '🇹🇿 タンザニア・ダルエスサラーム',
      dest_chip_gb: '🇬🇧 イギリス・サウサンプトン',
      dest_chip_ca: '🇨🇦 カナダ・バンクーバー',
      dest_chip_nz: '🇳🇿 ニュージーランド・オークランド',
      dest_chip_au: '🇦🇺 オーストラリア・ブリスベン',
      dest_chip_pk: '🇵🇰 パキスタン・カラチ',

      sec_how_eyebrow: 'ご利用の流れ',
      sec_how: 'ご購入・輸出の4ステップ',
      sec_how_sub: 'お問い合わせからお引き渡し・船積みまで、わかりやすくご案内します。',
      how1_t: '車両選び・ご相談',
      how1_d: '展示在庫またはオークションからご希望の車両をお選びください。お電話・メールで無料相談。',
      how2_t: 'お見積り・ご契約',
      how2_d: '国内諸費用または海外輸出C&F金額を明瞭にお見積り。ご納得の上でご契約・お支払い。',
      how3_t: '点検・輸出前検査',
      how3_d: '整備・クリーニング、必要に応じて輸出抹消・JEVIC等の検査および書類作成を実施。',
      how4_t: 'ご納車・船積み完了',
      how4_d: '国内ご納車、またはRoRo/コンテナ船に積み込み後、B/L等の船積書類をお送りします。',

      sec_trust: '対応オークション・決済・輸送ネットワーク',
      sec_news_eyebrow: 'お知らせ',
      sec_news: 'お知らせ・最新入庫情報',
      sec_faq_eyebrow: 'よくあるご質問',
      sec_faq: 'よくあるご質問',

      cta_title: 'ご相談・お見積もり無料。お気軽にお問い合わせください',
      cta_desc: '中古車のご購入、オークション代行、海外輸出、ダンプ・トラック・不動車の買取まで専門スタッフが丁寧にご対応します。',
      cta_call: '電話で相談する',
      cta_contact: 'お問い合わせフォーム',

      footer_desc: '安くて良い車が宜しければ東京カー。千葉県野田市より、高品質な中古車・トラック・重機の国内販売、買取、世界各国への輸出を行っています。',
      footer_links: 'メニュー',
      footer_services: '輸出・サービス',
      footer_contact: '店舗・お問い合わせ',
      footer_rights: '© 2026 東京カー 野田市店（株式会社カアントレーディング）. All rights reserved.',
      footer_meta: '千葉県野田市横内５７−２ · 無料相談・お見積り',

      // Common labels & modals
      btn_details: '詳細・見積り',
      btn_inquire: 'この車を問い合わせる',
      lbl_year: '年式',
      lbl_mileage: '走行距離',
      lbl_trans: 'ミッション',
      lbl_fuel: '燃料',
      lbl_engine: '排気量',
      lbl_color: 'カラー',
      lbl_grade: '評価点',
      lbl_chassis: '車台番号',
      lbl_price_est: '車両価格（概算）',
      search_modal_title: 'サイト内・在庫クイック検索',
      search_modal_ph: '車種名・メーカー・年式を入力（例: プリウス, アルファード, CX-5）',
      floating_call: '無料相談',
      badge_in_stock: '展示中',
      badge_new: '新着',
      search_view_btn: '見る',

      // Inventory Page
      inv_page_title: '在庫一覧',
      inv_page_desc: 'カーセンサー掲載車両と野田市店のピックアップ車両を一覧でご覧いただけます。メーカー・ボディタイプ・燃料・ご予算で絞り込み可能です。',
      inv_filter_title: '絞り込み条件',
      inv_reset: 'リセット',
      inv_kw_label: 'キーワード',
      inv_kw_ph: 'プリウス, アルファード, CX-5...',
      inv_sort_label: '並び替え',
      inv_sort_newest: '年式が新しい順',
      inv_sort_price_asc: '価格が安い順',
      inv_sort_price_desc: '価格が高い順',
      inv_sort_mileage_asc: '走行距離が少ない順',
      inv_no_results: '条件に一致する車両が見つかりませんでした。フィルターをリセットしてお試しください。',
      inv_cta_title: 'お探しの車が見つかりませんか？',
      inv_cta_desc: 'USS・TAA・JUなど全国オークションからお好みの年式・グレード・ご予算でお探しします。',
      inv_cta_btn1: 'オークション代行を見る ›',
      inv_cta_btn2: 'リクエストを送る',
      inv_fuel_label: '燃料',
      inv_trans_label: 'ミッション',

      // Auctions Page
      auc_page_title: '日本全国オートオークション代行',
      auc_page_desc: 'USS・TAA・JUなど主要オークション会場から、ご希望の乗用車・商用バン・ダンプ・建機を直接お探しし、出品票確認の上で代理入札いたします。',
      auc_eyebrow: '出品例・相場',
      auc_sec_title: '出品例・ワンプライス・落札相場',
      auc_sec_sub: 'タブを切り替えてご覧ください（※下記は参考サンプル出品データです）。',
      auc_tab_all: 'すべて',
      auc_tab_live: '開催予定',
      auc_tab_one: 'ワンプライス',
      auc_tab_res: '落札相場',
      auc_th_lot: '出品番号・会場',
      auc_th_vehicle: '車両名・年式・距離',
      auc_th_grade: '評価点',
      auc_th_price: '価格・スタート',
      auc_th_date: '開催日・状態',
      auc_th_action: '操作',
      auc_how_eyebrow: 'ご利用手順',
      auc_how_title: 'オークション代行のご利用手順',
      auc_how_sub: '初めての方でも安心してご参加いただけます。出品票の翻訳・状態確認もお任せください。',
      auc_s1_t: 'ご希望条件を送信',
      auc_s1_d: '車種・年式・色・走行距離・ご予算をお知らせください。',
      auc_s2_t: '候補車両＆出品票確認',
      auc_s2_d: 'オークションから厳選候補をピックアップし、評価点・修復歴・装備を確認。',
      auc_s3_t: '代理入札・落札',
      auc_s3_d: 'ご希望上限額の範囲内で代理入札。落札後、明瞭なご請求書を発行します。',
      auc_s4_t: '納車・海外輸出',
      auc_s4_d: '野田市店でのお引き渡し、全国陸送、またはRoRo/コンテナ輸出を手配。',
      auc_grade_eyebrow: '評価点の目安',
      auc_grade_title: 'オークション評価点の目安',
      auc_g1_t: 'S / 5 / 4.5（極上・高評価）',
      auc_g1_d: '新古車〜非常に状態の良い車両。外装・内装ともに目立つ傷が少なく、低走行車両に多いグレードです。',
      auc_g2_t: '4 / 3.5（良品・標準）',
      auc_g2_d: '年式相応のわずかな使用感はあるものの、走行機関ともに良好。コスパ重視で最も人気のある価格帯です。',
      auc_g3_t: 'R / RA（修復歴あり）',
      auc_g3_d: '修理履歴がある車両。事前に部位・状態を丁寧にご説明するため、ご納得の上で割安に仕入れ可能です。',
      auc_cta_title: 'お探しの車種をオークションでお探しします',
      auc_cta_desc: 'トラック・ダンプ・建機・希少車までお気軽にご相談ください。お見積りは無料です。',
      auc_cta_btn1: '無料リクエストを送る ›',
      auc_bid_btn: '入札相談',

      // Export Page
      exp_page_title: '海外輸出サービス・C&F計算',
      exp_page_desc: '横浜・川崎・名古屋など日本の主要港から世界各国へ。RoRo船・コンテナ船の手配、輸出抹消、JEVIC/QISJ検査、船積書類作成まで一括サポートします。',
      exp_roro_t: 'RoRo輸送（ロールオン・ロールオフ）',
      exp_roro_d: '自走可能な乗用車・SUV・ミニバン・トラック・重機に最適な低コスト輸送方式。車両を専用船内に直接積み込むため、最も一般的でスピーディです。',
      exp_cont_t: 'コンテナ輸送・中古パーツ混載',
      exp_cont_d: '高級車・複数台の同時輸送・中古部品（エンジン・バンパー・足回り等）や建機パーツの混載輸出におすすめ。20ft / 40ftコンテナで安全に保護します。',
      exp_calc_eyebrow: '輸出費用計算',
      exp_calc_title: '輸出費用シミュレーター（C&F概算）',
      exp_calc_sub: '車両価格・仕向国・輸送方法を選択すると、通貨設定に応じた概算合計をリアルタイム計算します。',
      exp_calc_price: '車両価格 FOB（円）',
      exp_calc_dest: '仕向国・港',
      exp_calc_method: '輸送方法',
      exp_method_roro: 'RoRo船（自走積み込み）',
      exp_method_cont: 'コンテナ輸送（混載概算）',
      exp_imp_eyebrow: '輸入規制チェック',
      exp_imp_title: '輸入年式規制チェック',
      exp_imp_sub: '仕向国と車両の初度登録年を入力して、輸入対象かどうかの目安を確認できます。',
      exp_imp_country: '仕向国',
      exp_imp_year: '年式',
      exp_imp_btn: 'チェックする',
      exp_vin_eyebrow: '車台番号照会',
      exp_vin_title: '車台番号・VINチェック',
      exp_vin_sub: '展示車や中古車の車台番号（例: 6AA-ZVW60 / ZVW41-3117363）で照会できます。',
      exp_vin_label: '車台番号 / フレームNo.',
      exp_vin_ph: '例: ZVW41-3117363',
      exp_vin_btn: '検索・照会',
      exp_dest_eyebrow: '主な輸出先',
      exp_dest_title: '主な輸出先国・港・目安スケジュール',
      exp_cta_title: '正確なC&Fお見積り・船積スケジュールはお問い合わせください',
      exp_cta_desc: '複数台まとめ輸出、コンテナ混載、中古パーツの同梱なども柔軟に対応いたします。',
      exp_cta_btn1: '輸出見積りを依頼 ›',

      // Sell Page
      sell_page_title: 'ダンプ・トラックからどんな車でも高価即現金買取',
      sell_page_desc: '事故車・不動車・過走行車・車検切れもOK！海外輸出ルートを持つ東京カー（株式会社カアントレーディング）ならではのダイレクト査定で、ご相談・お見積もりは無料です。',
      sell_f1_t: 'ダンプ・トラック・建機もOK',
      sell_f1_d: '乗用車・軽自動車だけでなく、商用バン・ダンプカー・トラック・フォークリフト・重機・中古パーツも積極買取中です。',
      sell_f2_t: '事故車・不動車・過走行OK',
      sell_f2_d: '他店で値段がつかなかった車や動かないお車も、部品取りや輸出需要を活かしてしっかり査定いたします。',
      sell_f3_t: '高価即現金買取・無料相談',
      sell_f3_d: 'ご納得いただければスピード現金買取に対応。面倒な名義変更・廃車手続きもお任せいただけます。',
      sell_form_eyebrow: '無料査定',
      sell_form_title: '無料買取査定フォーム',
      sell_form_sub: 'お車の情報をご入力ください。担当者より折り返しご連絡いたします。',
      sell_lbl_name: 'お名前 *',
      sell_ph_name: '山田 太郎',
      sell_lbl_phone: '電話番号 *',
      sell_lbl_model: 'メーカー・車種 *',
      sell_ph_model: '例: トヨタ プリウス / いすゞ エルフ ダンプ',
      sell_lbl_year: '年式',
      sell_lbl_km: '走行距離 (km)',
      sell_lbl_cond: '車両状態',
      sell_cond_1: '走行可能・良好',
      sell_cond_2: '車検切れ',
      sell_cond_3: '事故歴・傷あり',
      sell_cond_4: '不動車・故障',
      sell_cond_5: 'トラック・ダンプ・重機',
      sell_lbl_notes: '備考',
      sell_ph_notes: '色、車検残、希望時期、引き取り場所などをご記入ください。',
      sell_submit: '無料査定を依頼する',
      sell_call_t: 'お電話ですぐ査定相談',
      sell_call_d: 'お急ぎの場合はお電話が最もスムーズです。',

      // Contact Page
      con_page_title: 'お問い合わせ・野田市店アクセス',
      con_page_desc: '在庫確認・お見積り・オークション代行・海外輸出・買取査定のご相談はすべて無料です。日本語・英語でお気軽にお問い合わせください。',
      con_form_eyebrow: 'お問い合わせ',
      con_form_title: 'お問い合わせフォーム',
      con_form_sub: '送信後、担当者より通常24時間以内にご連絡いたします。',
      con_lbl_name: 'お名前 *',
      con_ph_name: 'お名前をご入力ください',
      con_lbl_phone: '電話番号',
      con_lbl_email: 'メールアドレス *',
      con_lbl_subject: '件名・対象車両',
      con_ph_subject: '在庫確認 / 輸出見積り / 買取相談',
      con_lbl_msg: 'メッセージ *',
      con_ph_msg: 'ご希望の車種・ご予算・仕向港・来店希望日時などをご記入ください。',
      con_submit: '送信する',
      con_info_eyebrow: '会社概要',
      con_info_title: '東京カー 野田市店',
      con_th_co: '会社名',
      con_val_co: '株式会社カアントレーディング',
      con_th_loc: '所在地',
      con_val_loc: '千葉県野田市横内５７−２',
      con_th_tel: '電話番号',
      con_th_mail: 'メール',
      con_th_hrs: '営業時間',
      con_val_hrs: '毎日 9:00〜19:00',
      con_val_hrs_sub: 'ご来店前に事前連絡をおすすめしております',
      con_th_biz: '事業内容',
      con_val_biz: '中古車・ダンプ・トラック売買／中古部品／輸入・海外輸出／事故車・不動車高価即現金買取',
      msg_line_eyebrow: 'LINE',
      msg_line_title: 'LINEでお問い合わせ',
      msg_line_id: 'LINE ID: khan962',
      msg_line_btn: 'LINEで追加する',
      msg_copy_id: 'IDをコピー',
      msg_copied: 'コピーしました ✓',
      msg_wa_eyebrow: 'WHATSAPP',
      msg_wa_title: 'WhatsAppでお問い合わせ',
      msg_wa_id: 'WhatsApp: 090-9971-1783',
      msg_wa_btn: 'WhatsAppでチャットする',

      // Alt text
      auc_tell_btn: 'ご希望の車を相談する ›',
      footer_privacy: 'プライバシーポリシー',
      footer_licence: '千葉県公安委員会 古物商許可 第441080001708号 / 株式会社カアントレーディング',
      con_th_licence: '古物商許可番号',
      con_val_licence: '千葉県公安委員会 古物商許可 第441080001708号 / 株式会社カアントレーディング',
      form_privacy_prefix: '送信により',
      form_privacy_suffix: 'に同意したものとみなされます。',
      priv_title: 'プライバシーポリシー',
      priv_sub: '株式会社カアントレーディング（Khan Trading Co., Ltd.）は、日本の「個人情報の保護に関する法律（個人情報保護法／APPI）」に基づき、お客様の個人情報を適切に取り扱います。',
      priv_sec1_e: '事業者情報',
      priv_sec1_t: '1. 個人情報取扱事業者',
      priv_lbl_company: '事業者名',
      priv_lbl_address: '所在地',
      priv_lbl_rep: '代表者',
      priv_lbl_contact: 'お問い合わせ窓口',
      priv_sec2_t: '2. 取得する個人情報',
      priv_sec2_d: '当社はお問い合わせフォームおよび無料買取査定フォームを通じて、お客様のお名前、電話番号、メールアドレス、車両情報（メーカー・車種・年式・走行距離・状態等）、およびお問い合わせ内容を取得します。',
      priv_sec3_t: '3. 利用目的',
      priv_sec3_d: '取得した個人情報は、お問い合わせへの回答、車両購入・買取・オークション代行に関するお見積りおよびご連絡、海外輸出（検査・通関・輸送書類作成等）の手配、ならびに法令に基づく対応のためにのみ利用いたします。',
      priv_sec4_t: '4. 外部サービスの利用（Formspree／外国にある第三者）',
      priv_sec4_d: '当サイトのお問い合わせフォームおよび買取査定フォームの送信処理には、日本国外のサービスである Formspree（Formspree, Inc.）を利用しています。フォームを送信された場合、ご入力いただいた情報は当社のメールアドレス宛に届ける目的で Formspree のサーバーを通じて処理されます。',
      priv_sec5_t: '5. ブラウザストレージ（localStorage）の利用',
      priv_sec5_d: '当サイトでは、お客様が選択した表示設定（言語、通貨、ダーク／ライトモード）を記憶するためにブラウザの localStorage を使用しています。これらの情報はお客様の端末内に保存され、個人を特定する目的には使用されません。',
      priv_sec6_t: '6. 第三者提供について',
      priv_sec6_d: '当社はお客様の個人情報を販売することはありません。サービス提供に必要な範囲（陸送業者、輸出検査機関、通関・船積業者等への手配、および Formspree による送信処理）または法令に基づく場合を除き、お客様の同意なく第三者に提供いたしません。',
      priv_sec7_t: '7. 開示・訂正・削除等のご請求',
      priv_sec7_d: 'お客様ご自身の個人情報について、開示、訂正、追加、削除、利用停止等をご希望される場合は、本人確認の上で法令に従い速やかに対応いたします。メール（tokyo_car_dealer@yahoo.co.jp）またはお電話（090-9971-1783）までご連絡ください。',
      priv_sec8_t: '8. ポリシーの改定',
      priv_sec8_d: '当社は法令の改正やサービス内容の変更に伴い、本プライバシーポリシーを予告なく改定することがあります。最新の内容は本ページにて公開いたします。',
      priv_updated: '最終更新日: 2026年12月24日',
      alt_promo_sign: '東京カー 野田市店 展示場看板',
      alt_sell_sign: '東京カー 野田市店 買取看板',
      alt_yard_ext: '東京カー 野田市店 外観・ロードサイド看板'
    },

    en: {
      // Page Titles
      page_title_home: 'Tokyo Car Noda | Khan Trading Co., Ltd. — Used Cars, Buyback & Export',
      page_title_inventory: 'Vehicle Inventory | Tokyo Car Noda (Khan Trading Co., Ltd.)',
      page_title_auctions: 'Japan Auto Auctions & One Price | Tokyo Car Noda',
      page_title_export: 'Global Export, Cost Calculator & Import Check | Tokyo Car Noda',
      page_title_sell: 'Cash Buyback for Cars, Trucks & Dump Trucks | Tokyo Car Noda',
      page_title_contact: 'Contact & Noda Yard Info | Tokyo Car Noda (Khan Trading Co., Ltd.)',
      page_title_privacy: 'Privacy Policy | Tokyo Car Noda (Khan Trading Co., Ltd.)',

      // Shared Chrome
      brand_title: 'Tokyo Car',
      brand_full: 'Tokyo Car Noda',
      brand_sub: 'Khan Trading Co., Ltd.',
      topbar_loc: '📍 57-2 Yokouchi, Noda, Chiba, Japan',
      topbar_hours: 'Daily 9:00 – 19:00 JST',
      topbar_free: 'Free Consultation & Quotes',
      nav_home: 'Home',
      nav_inventory: 'Inventory',
      nav_auction: 'Auctions ⌄',
      nav_auction_plain: 'Auctions',
      nav_export: 'Export ⌄',
      nav_export_plain: 'Export Services',
      nav_services: 'Services ⌄',
      nav_transport: 'Transport',
      nav_buy: 'Sell Car',
      nav_contact: 'Contact',
      dd_auc_live: 'Auction Bidding',
      dd_auc_live_d: 'Bid directly at USS, TAA, JU & more',
      dd_auc_how: 'How to Bid',
      dd_auc_how_d: 'Simple 4-step auction buying guide',
      dd_exp_ov: 'Export Overview',
      dd_exp_ov_d: 'RoRo & container shipping worldwide',
      dd_exp_calc: 'Landed Cost Calculator',
      dd_exp_calc_d: 'Estimate C&F shipping costs instantly',
      dd_exp_imp: 'Can I Import?',
      dd_exp_imp_d: 'Check age limits for Kenya, Uganda & more',
      dd_exp_vin: 'Chassis / VIN Check',
      dd_exp_vin_d: 'Verify model code & engine specs',
      dd_srv_sell: 'Sell Cars & Trucks',
      dd_srv_sell_d: 'Instant cash for dump trucks & damaged cars',
      dd_srv_parts: 'Used Parts & Export',
      dd_srv_parts_d: 'Sourcing & container consolidation',
      dd_srv_faq: 'FAQ',
      dd_srv_faq_d: 'Answers on buying, payment & shipping',
      dd_srv_contact: 'Contact Noda Yard',
      dd_srv_contact_d: 'Free quotes & yard visit info',
      bc_home: 'Home',

      // Hero
      status_badge: 'Noda, Chiba · 15 Cars in Stock',
      hero_title_1: 'Quality Japanese Cars & Trucks',
      hero_title_2: 'Domestic Sales, Buyback & Export',
      hero_desc: 'Direct access to major Japanese auctions like USS, TAA, and JU. From everyday hybrids to dump trucks and accident buybacks — shipped worldwide via RoRo or container.',
      search_placeholder: 'e.g. "Hybrid under ¥1,000,000" or "Kenya 2019"',
      search_btn: 'Ask AI →',
      chip_1: 'Hybrids under ¥1,000,000',
      chip_2: 'Family minivans & SUVs',
      chip_3: 'Can 2019 models enter Kenya?',
      cta_primary: 'View Stock ›',
      cta_secondary: '🎛️ Search by Filter',
      cta_ai: 'Ask AI',
      trust_1: '🛡️ Transparent Inspection & History',
      trust_2: '🔨 Direct Auction Access',
      trust_3: '🚢 RoRo & Container Shipping',
      badge_stock: '15 Cars in Stock',
      badge_sync: 'Synced 6 hours ago',
      badge_carsensor: 'On CarSensor',
      illustration_note: 'Images for illustration only',
      btn_carsensor: 'View on CarSensor ↗',
      view_carsensor_all: 'All CarSensor Stock ↗',
      lbl_total_price: 'Total Price',
      lbl_base_price: 'Base Price',

      // Quick filter
      qf_make: 'Make',
      qf_body: 'Body Type',
      qf_price: 'Max Price',
      qf_any: 'Any',
      qf_btn: 'Search Stock',
      opt_hatchback: 'Hatchback',
      opt_minivan: 'Minivan',
      opt_suv: 'SUV',
      opt_truck: 'Truck',
      opt_wagon: 'Wagon',
      opt_hybrid: 'Hybrid',
      opt_petrol: 'Petrol',
      opt_diesel: 'Diesel',
      opt_le_500k: '≤ ¥500,000',
      opt_le_700k: '≤ ¥700,000',
      disc_type_title: 'Discover by Type',
      type_suv: 'Used SUVs',
      type_minivan: 'Used Minivans',
      type_hatch: 'Compact & Kei',
      type_hybrid: 'Hybrid Cars',
      type_diesel: 'Diesel Cars',
      type_truck: 'Trucks & Dumps',
      disc_price_title: 'Shop by Price',
      price_50: 'Under ¥500,000',
      price_70: 'Under ¥700,000',
      price_100: 'Under ¥1,000,000',
      price_150: 'Under ¥1,500,000',
      price_250: 'Under ¥2,500,000',
      price_300: 'Under ¥3,000,000',
      disc_needs_title: 'Find Models That Meet Your Needs',
      need_commute: 'Commuter',
      need_family: 'Family',
      need_eco: 'Hybrid & Eco',
      need_offroad: 'Off-Road & 4WD',
      need_work: 'Work & Commercial',
      opt_le_1m: '≤ ¥1,000,000',
      opt_le_15m: '≤ ¥1,500,000',
      opt_le_25m: '≤ ¥2,500,000',
      opt_le_3m: '≤ ¥3,000,000',
      nav_compare: 'Compare',
      btn_compare: '⚖️ Compare',
      btn_comparing: '✓ Added',
      compare_title: 'Side-by-Side Comparison (Max 3)',
      compare_empty: 'No vehicles selected yet. Click "⚖️ Compare" on any car card.',
      compare_clear: 'Clear All',
      bd_title: 'Total Price Breakdown',
      bd_base: 'Vehicle Base Price',
      bd_fees: 'Fees & Registration',
      bd_total: 'Total Out-the-Door Price',
      loan_title: 'Monthly Loan Calculator',
      loan_down: 'Down Payment (JPY)',
      loan_months: 'Term (Months)',
      loan_rate: 'Interest Rate (%)',
      loan_monthly: 'Estimated Monthly Payment',
      btn_print_quote: '🖨️ Print / Save Quote PDF',
      btn_book_visit: '📅 Book Test Drive / Video Tour',
      btn_whatsapp_car: '💬 Ask on WhatsApp',
      rev_eyebrow: 'CUSTOMER REVIEWS',
      rev_title: 'Customer Reviews — Noda Yard',
      rev_sub: 'Trusted by domestic buyers across Japan and international importers worldwide.',
      cta_visit_title: 'Book a Yard Visit or Live Video Walkaround!',
      cta_visit_desc: 'Schedule a test drive in Noda, Chiba or request a live WhatsApp/LINE video inspection in 1 minute.',
      cta_visit_btn: 'Book Visit or Video Tour ›',

      // Stats & Marquee
      stat_1_l: 'Live Synced Listings',
      stat_2_l: 'Export Guide Countries',
      stat_3_l: 'Live Currency Conversions',
      stat_4_l: 'Consultation & Quotes',
      marquee_label: 'Available Makes & Major Japanese Auction Houses',

      // Home Sections
      sec_new_eyebrow: 'NEW ARRIVALS',
      sec_new: 'New Arrivals (Synced Live)',
      sec_new_sub: 'Synced directly from our public CarSensor stock list. Prices convert automatically to your selected currency.',
      view_all: 'View All ›',

      promo_eyebrow: 'FREE APPRAISAL & EXPORT SUPPORT',
      promo_title: 'Instant Cash Buyback for Cars, Dump Trucks, Accident & Non-Running Vehicles',
      promo_desc: 'Khan Trading Co., Ltd. (Tokyo Car Noda) handles domestic sales, buybacks, parts sourcing, and global export under one roof.',
      promo_btn1: 'Request Free Appraisal ›',
      promo_btn2: 'Calculate Export Cost',

      sec_why_eyebrow: 'WHY TOKYO CAR',
      sec_why: 'Why Choose Tokyo Car Noda',
      sec_why_sub: 'Honest local pricing combined with reliable international export logistics.',
      why1_t: 'Good Cars, Honest Prices',
      why1_d: 'Direct sourcing from USS, TAA, and JU auctions keeps costs transparent with no unnecessary markups.',
      why2_t: 'Verified Condition & Plates',
      why2_d: 'Real vehicle photos, auction sheets, and chassis details disclosed up front. Yard inspections welcome.',
      why3_t: 'Global RoRo & Container',
      why3_d: 'Complete export deregistration, JEVIC/QISJ inspections, and documentation for worldwide delivery.',
      why4_t: 'Trucks & Any Condition Bought',
      why4_d: 'We buy passenger cars, dump trucks, commercial vans, machinery, and non-running vehicles for cash.',

      sec_pop_eyebrow: 'FEATURED PICKS',
      sec_pop: 'Popular & Featured Inventory',
      sec_pop_sub: 'Individual showroom photos of featured hybrids, minivans, and sporty compacts at our Noda yard.',

      sec_exp_eyebrow: 'WORLDWIDE SHIPPING',
      sec_exp: 'Shipping From Japan to Ports Worldwide',
      sec_exp_sub: 'Regular RoRo and container sailings from Yokohama, Kawasaki, and Nagoya. We help verify import age limits for Kenya, Uganda, Tanzania, the UK, Canada, and more.',
      exp_btn1: 'Export Services ›',
      exp_btn2: 'Check Import Rules',
      dest_chip_ke: '🇰🇪 Kenya · Mombasa',
      dest_chip_ug: '🇺🇬 Uganda · Transit',
      dest_chip_tz: '🇹🇿 Tanzania · Dar es Salaam',
      dest_chip_gb: '🇬🇧 UK · Southampton',
      dest_chip_ca: '🇨🇦 Canada · Vancouver',
      dest_chip_nz: '🇳🇿 New Zealand · Auckland',
      dest_chip_au: '🇦🇺 Australia · Brisbane',
      dest_chip_pk: '🇵🇰 Pakistan · Karachi',

      sec_how_eyebrow: 'HOW IT WORKS',
      sec_how: 'Simple 4-Step Buying & Export Process',
      sec_how_sub: 'Clear guidance from your first inquiry through inspection and shipping.',
      how1_t: 'Select a Vehicle',
      how1_d: 'Choose from our Noda yard stock or ask us to search USS, TAA, and JU auctions for your exact specs.',
      how2_t: 'Clear Quote & Invoice',
      how2_d: 'Receive a transparent domestic or C&F export quote with zero hidden fees before confirming.',
      how3_t: 'Inspection & Paperwork',
      how3_d: 'We handle cleaning, deregistration, required pre-shipment inspections, and export certificates.',
      how4_t: 'Delivery or Shipment',
      how4_d: 'Pick up locally in Chiba or receive full B/L and shipping docs after RoRo/container departure.',

      sec_trust: 'Auction Access, Inspections & Shipping Network',
      sec_news_eyebrow: 'NEWS & UPDATES',
      sec_news: 'Latest Yard News & Arrivals',
      sec_faq_eyebrow: 'FAQ',
      sec_faq: 'Frequently Asked Questions',

      cta_title: 'Free Consultation & Quotes — Get in Touch Today',
      cta_desc: 'Whether you are buying a car, bidding at auction, exporting overseas, or selling a truck or non-running vehicle, our team is ready to help.',
      cta_call: 'Call Us Now',
      cta_contact: 'Contact Form',

      footer_desc: 'Quality used cars, dump trucks, and machinery from Noda, Chiba. Serving local Japanese buyers and global export customers with honest pricing.',
      footer_links: 'Navigation',
      footer_services: 'Export & Services',
      footer_contact: 'Yard & Contact',
      footer_rights: '© 2026 Tokyo Car Noda (Khan Trading Co., Ltd.). All rights reserved.',
      footer_meta: '57-2 Yokouchi, Noda, Chiba, Japan · Free Quotes',

      // Common labels & modals
      btn_details: 'Details & Quote',
      btn_inquire: 'Inquire About This Car',
      lbl_year: 'Year',
      lbl_mileage: 'Mileage',
      lbl_trans: 'Trans.',
      lbl_fuel: 'Fuel',
      lbl_engine: 'Engine',
      lbl_color: 'Color',
      lbl_grade: 'Grade',
      lbl_chassis: 'Chassis',
      lbl_price_est: 'Vehicle Price (Est.)',
      search_modal_title: 'Quick Inventory & Site Search',
      search_modal_ph: 'Search make, model, or year (e.g. Prius, Alphard, CX-5)',
      floating_call: 'Free Quote',
      badge_in_stock: 'IN STOCK',
      badge_new: 'NEW',
      search_view_btn: 'View',

      // Inventory Page
      inv_page_title: 'Vehicle Inventory',
      inv_page_desc: 'Browse our live CarSensor listings and featured Noda yard picks. Filter by make, body type, fuel, transmission, or max budget.',
      inv_filter_title: 'Filters',
      inv_reset: 'Reset',
      inv_kw_label: 'Keyword',
      inv_kw_ph: 'Prius, Alphard, CX-5...',
      inv_sort_label: 'Sort By',
      inv_sort_newest: 'Newest Year',
      inv_sort_price_asc: 'Price: Low → High',
      inv_sort_price_desc: 'Price: High → Low',
      inv_sort_mileage_asc: 'Lowest Mileage',
      inv_no_results: 'No vehicles matched your filters. Try resetting your filters.',
      inv_cta_title: "Can't Find the Exact Car You Want?",
      inv_cta_desc: 'We can source your exact year, grade, and budget directly from USS, TAA, and JU auctions nationwide.',
      inv_cta_btn1: 'Explore Auctions ›',
      inv_cta_btn2: 'Send a Request',
      inv_fuel_label: 'Fuel Type',
      inv_trans_label: 'Transmission',

      // Auctions Page
      auc_page_title: 'Japan Auto Auctions & One Price',
      auc_page_desc: 'We search USS, TAA, JU, and major Japanese auto auctions for passenger cars, vans, dump trucks, and machinery — verifying inspection sheets and bidding for you.',
      auc_eyebrow: 'SAMPLE AUCTION LOTS',
      auc_sec_title: 'Sample Listings, One Price & Past Results',
      auc_sec_sub: 'Switch tabs below to browse representative sample auction data.',
      auc_tab_all: 'All',
      auc_tab_live: 'Live / Upcoming',
      auc_tab_one: 'One Price / Buy Now',
      auc_tab_res: 'Past Results',
      auc_th_lot: 'Lot / House',
      auc_th_vehicle: 'Vehicle',
      auc_th_grade: 'Grade',
      auc_th_price: 'Price / Start',
      auc_th_date: 'Date / Status',
      auc_th_action: 'Action',
      auc_how_eyebrow: 'HOW TO BID',
      auc_how_title: 'How Auction Bidding Works',
      auc_how_sub: 'Easy and transparent even for first-time buyers. We translate inspection sheets and verify vehicle condition.',
      auc_s1_t: 'Send Your Target Specs',
      auc_s1_d: 'Share your preferred model, year, color, mileage, and budget.',
      auc_s2_t: 'Review Sheet & Candidates',
      auc_s2_d: 'We shortlist strong candidates and check auction grades, repair history, and options.',
      auc_s3_t: 'Proxy Bidding & Win',
      auc_s3_d: 'We bid up to your approved limit and issue a clear invoice after winning.',
      auc_s4_t: 'Delivery or Export',
      auc_s4_d: 'Pick up in Noda, arrange domestic delivery, or ship worldwide via RoRo/container.',
      auc_grade_eyebrow: 'GRADE GUIDE',
      auc_grade_title: 'Understanding Auction Grades',
      auc_g1_t: 'S / 5 / 4.5 (Excellent)',
      auc_g1_d: 'Near-new to very clean vehicles with minimal wear and typically low mileage.',
      auc_g2_t: '4 / 3.5 (Good / Standard)',
      auc_g2_d: 'Minor age-appropriate wear with solid mechanics — the most popular value range.',
      auc_g3_t: 'R / RA (Repaired History)',
      auc_g3_d: 'Vehicles with documented prior repair. Fully disclosed up front for discounted sourcing.',
      auc_cta_title: 'Let Us Source Your Next Vehicle at Auction',
      auc_cta_desc: 'Cars, trucks, dump trucks, machinery, and rare models — consultations and quotes are free.',
      auc_cta_btn1: 'Send Free Request ›',
      auc_bid_btn: 'Bid / Ask',

      // Export Page
      exp_page_title: 'Global Export Services & C&F Calculator',
      exp_page_desc: 'Shipping from Yokohama, Kawasaki, and Nagoya to ports worldwide. Full support for RoRo & container booking, deregistration, JEVIC/QISJ inspection, and export paperwork.',
      exp_roro_t: 'RoRo Shipping (Roll-on / Roll-off)',
      exp_roro_d: 'The most cost-effective and fastest method for running cars, SUVs, minivans, trucks, and heavy machinery driven directly onto the vessel.',
      exp_cont_t: 'Container & Parts Consolidation',
      exp_cont_d: 'Ideal for high-value vehicles, multi-unit orders, and consolidated auto parts (engines, bumpers, suspension) inside 20ft or 40ft containers.',
      exp_calc_eyebrow: 'LANDED COST CALCULATOR',
      exp_calc_title: 'Export Cost Estimator (Est. C&F)',
      exp_calc_sub: 'Select vehicle price, destination, and shipping method for an instant estimate in your selected currency.',
      exp_calc_price: 'Vehicle Price FOB (JPY)',
      exp_calc_dest: 'Destination Country / Port',
      exp_calc_method: 'Shipping Method',
      exp_method_roro: 'RoRo (Roll-on / Roll-off)',
      exp_method_cont: 'Container (Shared Est.)',
      exp_imp_eyebrow: 'CAN I IMPORT?',
      exp_imp_title: 'Import Age Eligibility Checker',
      exp_imp_sub: 'Select a destination country and model year to check general import age rules.',
      exp_imp_country: 'Country',
      exp_imp_year: 'Model Year',
      exp_imp_btn: 'Check Eligibility',
      exp_vin_eyebrow: 'CHASSIS / VIN LOOKUP',
      exp_vin_title: 'Chassis / Frame Number Check',
      exp_vin_sub: 'Look up a chassis code (e.g. 6AA-ZVW60 or DAA-ZVW41W) for quick stock matching and inquiry.',
      exp_vin_label: 'Chassis / Frame No.',
      exp_vin_ph: 'e.g. 6AA-ZVW60',
      exp_vin_btn: 'Lookup',
      exp_dest_eyebrow: 'DESTINATION GUIDES',
      exp_dest_title: 'Key Export Countries, Ports & Transit Times',
      exp_cta_title: 'Contact Us for an Exact C&F Quote & Schedule',
      exp_cta_desc: 'We also support multi-unit exports, shared containers, and auto parts consolidation.',
      exp_cta_btn1: 'Request Export Quote ›',

      // Sell Page
      sell_page_title: 'Cash Buyback for Cars, Trucks & Dump Trucks',
      sell_page_desc: 'Accident-damaged, non-running, high-mileage, and no-shaken vehicles welcome! Direct export demand lets us pay honest cash prices with free appraisals.',
      sell_f1_t: 'Dump Trucks, Trucks & Machinery',
      sell_f1_d: 'Beyond cars and kei vehicles, we actively buy commercial vans, dump trucks, forklifts, heavy machinery, and parts.',
      sell_f2_t: 'Accident & Non-Running OK',
      sell_f2_d: 'Even vehicles rejected elsewhere have value for export or parts — we assess every condition fairly.',
      sell_f3_t: 'Fast Cash & Free Consultation',
      sell_f3_d: 'Same-day cash offers available once agreed. We also handle deregistration and ownership transfer paperwork.',
      sell_form_eyebrow: 'FREE APPRAISAL',
      sell_form_title: 'Free Buyback Appraisal Form',
      sell_form_sub: 'Enter your vehicle details below and our team will contact you promptly.',
      sell_lbl_name: 'Full Name *',
      sell_ph_name: 'John Smith',
      sell_lbl_phone: 'Phone Number *',
      sell_lbl_model: 'Make & Model *',
      sell_ph_model: 'e.g. Toyota Prius / Isuzu Elf Dump',
      sell_lbl_year: 'Year',
      sell_lbl_km: 'Mileage (km)',
      sell_lbl_cond: 'Condition',
      sell_cond_1: 'Running Well',
      sell_cond_2: 'Expired Inspection (No Shaken)',
      sell_cond_3: 'Accident / Body Damage',
      sell_cond_4: 'Non-Running / Mechanical Issue',
      sell_cond_5: 'Truck / Dump Truck / Machinery',
      sell_lbl_notes: 'Notes',
      sell_ph_notes: 'Color, inspection remaining, preferred pickup timing, and location.',
      sell_submit: 'Request Free Appraisal',
      sell_call_t: 'Call for an Instant Quote',
      sell_call_d: 'Calling us directly is the fastest way to get an appraisal.',

      // Contact Page
      con_page_title: 'Contact Us & Noda Yard Access',
      con_page_desc: 'All inquiries for stock checks, quotes, auction bidding, export shipping, and buyback appraisals are free. We assist in both Japanese and English.',
      con_form_eyebrow: 'INQUIRY FORM',
      con_form_title: 'Send Us a Message',
      con_form_sub: 'We typically respond within 24 hours.',
      con_lbl_name: 'Full Name *',
      con_ph_name: 'Your Name',
      con_lbl_phone: 'Phone Number',
      con_lbl_email: 'Email Address *',
      con_lbl_subject: 'Subject / Target Vehicle',
      con_ph_subject: 'Stock check / Export quote / Sell car',
      con_lbl_msg: 'Message *',
      con_ph_msg: 'Share your target car, budget, destination port, or preferred yard visit time.',
      con_submit: 'Send Inquiry',
      con_info_eyebrow: 'COMPANY INFO',
      con_info_title: 'Tokyo Car Noda',
      con_th_co: 'Company',
      con_val_co: 'Khan Trading Co., Ltd.',
      con_th_loc: 'Location',
      con_val_loc: '57-2 Yokouchi, Noda, Chiba, Japan',
      con_th_tel: 'Phone',
      con_th_mail: 'Email',
      con_th_hrs: 'Business Hours',
      con_val_hrs: 'Daily 9:00 – 19:00 JST',
      con_val_hrs_sub: 'Please call ahead before visiting the yard',
      con_th_biz: 'Services',
      con_val_biz: 'Used Cars, Dump Trucks & Trucks Sales · Used Parts · Import & Export · Cash Buyback (Accident / Non-Running OK)',
      msg_line_eyebrow: 'LINE',
      msg_line_title: 'Message Us on LINE',
      msg_line_id: 'LINE ID: khan962',
      msg_line_btn: 'Add on LINE',
      msg_copy_id: 'Copy ID',
      msg_copied: 'Copied! ✓',
      msg_wa_eyebrow: 'WHATSAPP',
      msg_wa_title: 'Chat on WhatsApp',
      msg_wa_id: 'WhatsApp: 090-9971-1783',
      msg_wa_btn: 'Chat on WhatsApp',

      // Alt text
      auc_tell_btn: 'Tell us what car you want ›',
      footer_privacy: 'Privacy Policy',
      footer_licence: 'Dealer Licence: 千葉県公安委員会 古物商許可 第441080001708号 / 株式会社カアントレーディング',
      con_th_licence: 'Dealer Licence',
      con_val_licence: '千葉県公安委員会 古物商許可 第441080001708号 / 株式会社カアントレーディング',
      form_privacy_prefix: 'By submitting, you agree to our ',
      form_privacy_suffix: '.',
      priv_title: 'Privacy Policy',
      priv_sub: 'Khan Trading Co., Ltd. (株式会社カアントレーディング) handles personal information appropriately in accordance with Japan’s Act on the Protection of Personal Information (APPI).',
      priv_sec1_e: 'BUSINESS OPERATOR',
      priv_sec1_t: '1. Business Operator Handling Personal Information',
      priv_lbl_company: 'Company Name',
      priv_lbl_address: 'Address',
      priv_lbl_rep: 'Representative',
      priv_lbl_contact: 'Contact',
      priv_sec2_t: '2. Personal Data We Collect',
      priv_sec2_d: 'Through our inquiry and free buyback appraisal forms, we may collect your name, phone number, email address, vehicle details (make, model, year, mileage, condition, etc.), and message content.',
      priv_sec3_t: '3. Purpose of Use',
      priv_sec3_d: 'We use collected personal data only to reply to inquiries, prepare vehicle purchase, buyback, or auction quotes, arrange overseas export procedures (inspections, customs clearance, and shipping documents), and comply with applicable laws.',
      priv_sec4_t: '4. External Form Processor (Formspree / Overseas Service)',
      priv_sec4_d: 'Our contact and buyback forms are processed using Formspree (Formspree, Inc.), a service operated outside Japan. Information submitted through our forms is transmitted through Formspree servers solely to deliver your inquiry to our email address.',
      priv_sec5_t: '5. Browser Storage (localStorage)',
      priv_sec5_d: 'This website uses browser localStorage to remember your display preferences (language, currency, and dark/light theme). This data stays on your device and is not used to personally identify you.',
      priv_sec6_t: '6. Sharing & Third-Party Disclosure',
      priv_sec6_d: 'We do not sell your personal data. We share personal data only as needed to provide our services (such as transport carriers, export inspection agencies, shipping/customs partners, and Formspree form processing) or when required by law.',
      priv_sec7_t: '7. Requests to Access, Correct, or Delete Personal Data',
      priv_sec7_d: 'You may request disclosure, correction, addition, deletion, or suspension of use of your personal data at any time. After verifying your identity, we will respond promptly in accordance with the APPI. Please contact us at tokyo_car_dealer@yahoo.co.jp or 090-9971-1783.',
      priv_sec8_t: '8. Policy Updates',
      priv_sec8_d: 'We may update this Privacy Policy as needed due to legal or service changes. The latest version will always be published on this page.',
      priv_updated: 'Last updated: December 24, 2026',
      alt_promo_sign: 'Tokyo Car Noda yard signboard',
      alt_sell_sign: 'Tokyo Car Noda buyback signboard',
      alt_yard_ext: 'Tokyo Car Noda yard exterior and roadside sign'
    }
  };

  // ==================== JAPANESE → ENGLISH FIELD TRANSLATORS ====================
  const MAKER_MAP = {
    'トヨタ': 'Toyota',
    '日産': 'Nissan',
    'ホンダ': 'Honda',
    'マツダ': 'Mazda',
    '三菱': 'Mitsubishi',
    '三菱ふそう': 'Mitsubishi Fuso',
    '日野自動車': 'Hino',
    '日野': 'Hino',
    'いすゞ': 'Isuzu',
    'スズキ': 'Suzuki',
    'スバル': 'Subaru',
    'ダイハツ': 'Daihatsu',
    'レクサス': 'Lexus',
    'ボルボ': 'Volvo',
    'フォルクスワーゲン': 'Volkswagen',
    'メルセデス・ベンツ': 'Mercedes-Benz',
    'アウディ': 'Audi',
    'BMW': 'BMW',
    'MINI': 'MINI',
    'Toyota': 'Toyota',
    'Nissan': 'Nissan',
    'Honda': 'Honda',
    'Mazda': 'Mazda',
    'Mitsubishi': 'Mitsubishi',
    'Volkswagen': 'Volkswagen'
  };

  const BODY_MAP = {
    'クロカン・ＳＵＶ': 'SUV',
    'クロカン・SUV': 'SUV',
    'ＳＵＶ': 'SUV',
    'SUV': 'SUV',
    'ミニバン': 'Minivan',
    'Minivan': 'Minivan',
    'ハッチバック': 'Hatchback',
    'Hatchback': 'Hatchback',
    'トラック': 'Truck',
    'Truck': 'Truck',
    'ステーションワゴン': 'Wagon',
    'Wagon': 'Wagon',
    'セダン': 'Sedan',
    'Sedan': 'Sedan',
    '軽自動車': 'Kei Car',
    'クーペ': 'Coupe',
    'オープン': 'Convertible',
    'ピックアップトラック': 'Pickup'
  };

  const FUEL_MAP = {
    'ガソリン': 'Petrol',
    'ディーゼル': 'Diesel',
    'ハイブリッド': 'Hybrid',
    'PHEV': 'PHEV',
    'PHV': 'PHEV',
    'EV': 'EV',
    'Petrol': 'Petrol',
    'Diesel': 'Diesel',
    'Hybrid': 'Hybrid'
  };

  const FUEL_MAP_JA = {
    'Petrol': 'ガソリン',
    'Diesel': 'ディーゼル',
    'Hybrid': 'ハイブリッド',
    'PHEV': 'PHEV',
    'EV': 'EV',
    'ガソリン': 'ガソリン',
    'ディーゼル': 'ディーゼル',
    'ハイブリッド': 'ハイブリッド'
  };

  const BODY_MAP_JA = {
    'SUV': 'SUV',
    'Minivan': 'ミニバン',
    'Hatchback': 'ハッチバック',
    'Truck': 'トラック',
    'Wagon': 'ワゴン',
    'Sedan': 'セダン',
    'クロカン・ＳＵＶ': 'SUV',
    'ミニバン': 'ミニバン',
    'ハッチバック': 'ハッチバック',
    'トラック': 'トラック'
  };

  const TITLE_REPLACEMENTS = [
    [/エクストレイル/g, 'X-Trail'],
    [/セレナ/g, 'Serena'],
    [/プリウスα/g, 'Prius Alpha'],
    [/プリウス/g, 'Prius'],
    [/デリカ[DＤ][:：]?5/g, 'Delica D:5'],
    [/エルグランド/g, 'Elgrand'],
    [/アルファード/g, 'Alphard'],
    [/ヴェルファイア/g, 'Vellfire'],
    [/ハイエース/g, 'Hiace'],
    [/ランドクルーザー/g, 'Land Cruiser'],
    [/アクア/g, 'Aqua'],
    [/ノート/g, 'Note'],
    [/フィット/g, 'Fit'],
    [/プロフィア/g, 'Profia'],
    [/スーパーグレート/g, 'Super Great'],
    [/エルフ/g, 'Elf'],
    [/キャンター/g, 'Canter'],
    [/フォワード/g, 'Forward'],
    [/エマージェンシーブレーキパッケージ|エマージェンシ-ブレ-キ-/g, 'Emergency Brake Pkg'],
    [/パワーパッケージ/g, 'Power Pkg'],
    [/パッケージ/g, 'Pkg'],
    [/ハイウェイスター/g, 'Highway Star'],
    [/プレミアム/g, 'Premium'],
    [/チューン\s*ブラック/g, 'Tune Black'],
    [/特別\.限定/g, 'Special Ed.'],
    [/ディーゼルターボ|ディ-ゼルタ-ボ|ディーゼル車/g, 'Diesel Turbo'],
    [/ディーゼル|ディ-ゼル/g, 'Diesel'],
    [/ハイブリッド/g, 'Hybrid'],
    [/ホンダセンシング/g, 'Honda Sensing'],
    [/ターボ/g, 'Turbo'],
    [/ダンプ/g, 'Dump Truck'],
    [/大型/g, 'Heavy-Duty'],
    [/ワンオーナー車?|ワンオ-ナ-車?|ワンオ-ナ/g, 'One Owner'],
    [/両側パワースライド/g, 'Dual Power Slide Doors'],
    [/試乗大歓迎/g, 'Test Drive Welcome'],
    [/日野/g, 'Hino'],
    [/三菱/g, 'Mitsubishi'],
    [/日産/g, 'Nissan'],
    [/トヨタ/g, 'Toyota'],
    [/ホンダ/g, 'Honda'],
    [/マツダ/g, 'Mazda']
  ];

  function translateMaker(m) {
    if (!m) return '';
    if (currentLang === 'en') return MAKER_MAP[m] || m;
    return m;
  }

  function translateBody(b) {
    if (!b) return '';
    if (currentLang === 'en') return BODY_MAP[b] || b;
    return BODY_MAP_JA[b] || b;
  }

  function translateFuel(f) {
    if (!f) return '';
    if (currentLang === 'en') return FUEL_MAP[f] || f;
    return FUEL_MAP_JA[f] || f;
  }

  function translateTrans(tr) {
    if (!tr) return '−';
    if (currentLang === 'ja') return tr;
    if (/MTモード付.*(\d+AT)/i.test(tr)) return `${RegExp.$1} (MT Mode)`;
    if (/MTモード付.*CVT/i.test(tr)) return 'CVT (MT Mode)';
    if (/(\d+MT)/i.test(tr)) return RegExp.$1;
    if (/(\d+AT)/i.test(tr)) return RegExp.$1;
    if (/CVT/i.test(tr)) return 'CVT';
    if (/AT/i.test(tr)) return 'AT';
    if (/MT/i.test(tr)) return 'MT';
    return tr;
  }

  function translateMileage(car) {
    if (currentLang === 'en') {
      if (car.mileageKm != null) return `${Number(car.mileageKm).toLocaleString('en-US')} km`;
      return String(car.mileage || '−').replace(/万km/g, '0,000 km');
    }
    return car.mileage || (car.mileageKm != null ? `${car.mileageKm.toLocaleString('en-US')} km` : '−');
  }

  function translateCarTitle(car) {
    const raw = (car.fullTitle || car.title || '').replace(/…$/, '').trim();
    if (currentLang === 'ja') {
      const jaShort = (car.title || raw).replace(/\s+/g, ' ');
      return jaShort.replace(/…$/, '');
    }
    // Extract concise English title before promo slash notes
    let base = raw;
    // Strip leading maker prefix if repeated
    if (car.maker && base.startsWith(car.maker)) {
      base = base.slice(car.maker.length).trim();
    }
    // Split on common dealer tag markers
    base = base.split(/\s*(?:\/|ワンオ|ディ-ゼルタ-ボ4WD\/|試乗大歓迎|ZVW50|特別\.限定|日産ノート|日野\s*プロフィア|三菱\s*ス-パ|Dタ-ボ4WD|ディーゼルターボD4|プリウスαグレード|ディーゼル車XD|三菱スーパー)/)[0].trim();
    // Apply keyword dictionary
    for (const [re, rep] of TITLE_REPLACEMENTS) {
      base = base.replace(re, rep);
    }
    // Clean any remaining Japanese characters and add natural spacing
    base = base
      .replace(/[\u3000-\u303f\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uff00-\uffef]+/g, ' ')
      .replace(/(\d)(Highway|Power|Tune|Diesel|Hybrid|Turbo)/g, '$1 $2')
      .replace(/\bC\s*Pkg\b/g, 'C Pkg')
      .replace(/\s+/g, ' ')
      .replace(/^[\s\-/・:]+|[\s\-/・:]+$/g, '')
      .trim();

    const makerEn = translateMaker(car.maker);
    if (!base) return `${makerEn} ${car.year || ''}`.trim();
    if (base.toLowerCase().startsWith(makerEn.toLowerCase())) return base;
    if (makerEn === 'Hino' && base.startsWith('Profia')) return 'Hino Profia Dump Truck';
    if (makerEn === 'Mitsubishi Fuso' && base.startsWith('Super Great')) return 'Mitsubishi Fuso Super Great Truck';
    return `${makerEn} ${base}`.trim();
  }

  function normalizeCarToUnified(c) {
    return {
      source: 'carsensor',
      id: c.id,
      makeEn: MAKER_MAP[c.maker] || c.maker,
      maker: c.maker,
      bodyEn: BODY_MAP[c.bodyType] || c.bodyType,
      bodyType: c.bodyType,
      fuelEn: FUEL_MAP[c.fuel] || c.fuel,
      fuel: c.fuel,
      transmission: c.transmission,
      year: Number(c.year) || 2015,
      mileageKm: c.mileageKm != null ? Number(c.mileageKm) : 0,
      mileage: c.mileage,
      priceJpy: c.totalPriceYen != null ? Number(c.totalPriceYen) : (c.basePriceYen != null ? Number(c.basePriceYen) : 0),
      basePriceJpy: c.basePriceYen != null ? Number(c.basePriceYen) : null,
      totalPriceText: c.totalPrice,
      basePriceText: c.basePrice,
      imageUrl: c.imageUrl || c.thumbnailUrl || 'images%20for%20the%20website/18.jpeg',
      thumbnailUrl: c.thumbnailUrl || '',
      title: c.title,
      fullTitle: c.fullTitle,
      url: c.url,
      chassis: ''
    };
  }

  let currentLang = localStorage.getItem('siteLang') || 'ja';
  let currentCurrency = localStorage.getItem('siteCurrency') || 'JPY';
  let currentTheme = localStorage.getItem('siteTheme');
  if (currentTheme !== 'light' && currentTheme !== 'dark') currentTheme = 'dark';
  let carSensorData = null;

  function applyTheme(theme) {
    currentTheme = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', currentTheme);
    localStorage.setItem('siteTheme', currentTheme);
    const btn = document.getElementById('themeToggleBtn');
    if (btn) {
      btn.textContent = currentTheme === 'dark' ? '☀️' : '🌙';
      btn.setAttribute(
        'aria-label',
        currentTheme === 'dark'
          ? (currentLang === 'ja' ? 'ライトモードに切り替え' : 'Switch to light mode')
          : (currentLang === 'ja' ? 'ダークモードに切り替え' : 'Switch to dark mode')
      );
      btn.setAttribute(
        'title',
        currentTheme === 'dark'
          ? (currentLang === 'ja' ? 'ライトモード' : 'Light mode')
          : (currentLang === 'ja' ? 'ダークモード' : 'Dark mode')
      );
    }
  }

  function t(key) {
    return (I18N[currentLang] && I18N[currentLang][key]) || I18N.ja[key] || key;
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatPrice(jpyAmount, cur) {
    if (!jpyAmount || Number(jpyAmount) <= 0) return currentLang === 'en' ? 'Ask' : '応談';
    const code = cur || currentCurrency;
    const cfg = CURRENCIES[code] || CURRENCIES.JPY;
    const val = Math.round(Number(jpyAmount) * cfg.rate);
    if (code === 'JPY') return `¥${val.toLocaleString('en-US')}`;
    return `${cfg.symbol}${val.toLocaleString('en-US')}`;
  }

  function formatSyncAgo(isoString) {
    if (!isoString) return t('badge_sync');
    const ts = new Date(isoString).getTime();
    if (Number.isNaN(ts)) return t('badge_sync');
    const diffMs = Math.max(0, Date.now() - ts);
    const diffMin = Math.floor(diffMs / 60000);
    const diffHrs = Math.floor(diffMin / 60);
    const diffDays = Math.floor(diffHrs / 24);
    if (currentLang === 'en') {
      if (diffMin < 1) return 'Synced just now';
      if (diffMin < 60) return `Synced ${diffMin} min ago`;
      if (diffHrs < 24) return `Synced ${diffHrs} hr${diffHrs === 1 ? '' : 's'} ago`;
      return `Synced ${diffDays} day${diffDays === 1 ? '' : 's'} ago`;
    }
    if (diffMin < 1) return 'たった今同期';
    if (diffMin < 60) return `${diffMin}分前に同期`;
    if (diffHrs < 24) return `${diffHrs}時間前に同期`;
    return `${diffDays}日前に同期`;
  }

  function updateCarSensorBadges() {
    const count = carSensorData && Array.isArray(carSensorData.cars)
      ? Number(carSensorData.count || carSensorData.cars.length)
      : 15;

    const statusEl = document.getElementById('heroStatusBadge');
    if (statusEl) {
      statusEl.textContent = currentLang === 'en'
        ? `Noda, Chiba · ${count} Cars in Stock`
        : `千葉・野田市・${count}台 在庫中`;
    }
    const statStockEl = document.getElementById('heroStatStock');
    if (statStockEl) statStockEl.textContent = String(count);
  }

  function updateAllPrices() {
    document.querySelectorAll('[data-price-jpy]').forEach((el) => {
      const jpy = Number(el.getAttribute('data-price-jpy'));
      if (!Number.isNaN(jpy)) el.textContent = formatPrice(jpy);
    });
    const curBtn = document.getElementById('currencyToggleBtn');
    if (curBtn) curBtn.textContent = `${CURRENCIES[currentCurrency].label} ⌄`;
    document.querySelectorAll('#currencyMenu button').forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-currency') === currentCurrency);
    });
  }

  function applyLanguage(lang) {
    currentLang = I18N[lang] ? lang : 'ja';
    localStorage.setItem('siteLang', currentLang);
    document.documentElement.lang = currentLang;

    // Update <title> based on body[data-page]
    const pageKey = document.body.getAttribute('data-page') || 'home';
    const titleKey = `page_title_${pageKey}`;
    if (I18N[currentLang][titleKey]) document.title = I18N[currentLang][titleKey];

    const langBtn = document.getElementById('langToggleBtn');
    if (langBtn) langBtn.textContent = currentLang === 'ja' ? '🌐 日本語 ⌄' : '🌐 English ⌄';

    document.querySelectorAll('#langMenu button').forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-lang') === currentLang);
    });

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (I18N[currentLang][k] !== undefined) el.textContent = I18N[currentLang][k];
    });
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const k = el.getAttribute('data-i18n-html');
      if (I18N[currentLang][k] !== undefined) el.innerHTML = I18N[currentLang][k];
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const k = el.getAttribute('data-i18n-placeholder');
      if (I18N[currentLang][k] !== undefined) el.placeholder = I18N[currentLang][k];
    });
    document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
      const k = el.getAttribute('data-i18n-alt');
      if (I18N[currentLang][k] !== undefined) el.alt = I18N[currentLang][k];
    });

    // Re-render all dynamic blocks
    applyTheme(currentTheme);
    renderHomeGrids();
    updateCarSensorBadges();
    renderNewsAndFaq();
    renderInventoryPage();
    renderDestinationsGrid();
    updateCalculator();
    updateAllPrices();
    updateCompareBadge();
    if (typeof refreshAiChatLanguage === 'function') refreshAiChatLanguage();
  }

  // ==================== VEHICLE CARDS (SINGLE-CAR PHOTOS ONLY) ====================
  function buildVehicleCardHTML(v) {
    const title = currentLang === 'ja' ? v.modelJa : v.model;
    const makeLabel = translateMaker(v.make);
    const bodyLabel = translateBody(v.bodyType);
    const fuelLabel = translateFuel(v.fuel);
    const transLabel = translateTrans(v.transmission);
    const badgeHtml = v.isNew
      ? `<span class="badge badge-red">${t('badge_new')}</span>`
      : `<span class="badge badge-navy">${t('badge_in_stock')}</span>`;
    return `
      <article class="vehicle-card">
        <div class="vehicle-media">
          <img src="${v.images[0]}" alt="${escapeHtml(title)}" loading="lazy">
          <div class="vehicle-badges">
            ${badgeHtml}
            <span class="badge badge-light">${escapeHtml(fuelLabel)}</span>
          </div>
        </div>
        <div class="vehicle-body">
          <div class="vehicle-make">${escapeHtml(makeLabel)} · ${escapeHtml(bodyLabel)}</div>
          <h3 class="vehicle-title vehicle-title-clamp">${escapeHtml(title)}</h3>
          <div class="vehicle-specs">
            <span><strong>${t('lbl_year')}:</strong> ${v.year}</span>
            <span><strong>${t('lbl_mileage')}:</strong> ${v.mileageKm.toLocaleString('en-US')} km</span>
            <span><strong>${t('lbl_trans')}:</strong> ${escapeHtml(transLabel)}</span>
            <span><strong>${t('lbl_grade')}:</strong> ${escapeHtml(v.grade)}</span>
          </div>
          <div class="vehicle-footer">
            <div>
              <div class="vehicle-price-label">${t('lbl_price_est')}</div>
              <div class="vehicle-price" data-price-jpy="${v.priceJpy}">${formatPrice(v.priceJpy)}</div>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button type="button" class="compare-toggle ${getCompareIds().includes(v.id) ? 'active' : ''}" data-compare-id="${v.id}">${getCompareIds().includes(v.id) ? t('btn_comparing') : t('btn_compare')}</button>
              <button type="button" class="btn btn-navy btn-sm" data-open-vehicle="${v.id}">${t('btn_details')}</button>
            </div>
          </div>
        </div>
      </article>
    `;
  }

  function buildCarSensorCardHTML(car) {
    const safeUrl = escapeHtml(car.url || 'https://www.carsensor.net/shop/chiba/318342003/stocklist/');
    const safeImg = escapeHtml(car.imageUrl || car.thumbnailUrl || 'images%20for%20the%20website/18.jpeg');
    const safeThumb = escapeHtml(car.thumbnailUrl || '');
    const displayTitle = translateCarTitle(car);
    const safeTitle = escapeHtml(displayTitle);
    const safeMaker = escapeHtml([translateMaker(car.maker), translateBody(car.bodyType)].filter(Boolean).join(' · ') || 'Tokyo Car');
    const safeYear = escapeHtml(car.year || '−');
    const safeMileage = escapeHtml(translateMileage(car));
    const safeTrans = escapeHtml(translateTrans(car.transmission));
    const safeFuel = escapeHtml(translateFuel(car.fuel));

    const totalHtml = car.totalPriceYen != null
      ? `<div class="vehicle-price" data-price-jpy="${car.totalPriceYen}">${formatPrice(car.totalPriceYen)}</div>`
      : `<div class="vehicle-price">${currentLang === 'en' ? 'Ask' : '応談'}</div>`;

    const baseText = car.basePriceYen != null
      ? `<span data-price-jpy="${car.basePriceYen}">${formatPrice(car.basePriceYen)}</span>`
      : (currentLang === 'en' ? 'Ask' : '応談');

    const fallbackAttr = safeThumb && safeThumb !== safeImg
      ? ` onerror="this.onerror=null;this.src='${safeThumb}';"`
      : '';

    return `
      <article class="vehicle-card">
        <div class="vehicle-media">
          <img src="${safeImg}" alt="${safeTitle}" loading="lazy"${fallbackAttr}>
          <div class="vehicle-badges">
            <span class="badge badge-carsensor">${t('badge_carsensor')}</span>
            <span class="badge badge-light">${safeFuel}</span>
          </div>
        </div>
        <div class="vehicle-body">
          <div class="vehicle-make">${safeMaker}</div>
          <h3 class="vehicle-title vehicle-title-clamp" title="${safeTitle}">${safeTitle}</h3>
          <div class="vehicle-specs">
            <span><strong>${t('lbl_year')}:</strong> ${safeYear}</span>
            <span><strong>${t('lbl_mileage')}:</strong> ${safeMileage}</span>
            <span><strong>${t('lbl_trans')}:</strong> ${safeTrans}</span>
            <span><strong>${t('lbl_fuel')}:</strong> ${safeFuel}</span>
          </div>
          <div class="vehicle-footer" style="flex-wrap:wrap;">
            <div>
              <div class="vehicle-price-label">${t('lbl_total_price')}</div>
              ${totalHtml}
              <div class="vehicle-price-sub">${t('lbl_base_price')}: ${baseText}</div>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
              <button type="button" class="compare-toggle ${getCompareIds().includes(car.id) ? 'active' : ''}" data-compare-id="${car.id}">${getCompareIds().includes(car.id) ? t('btn_comparing') : t('btn_compare')}</button>
              <button type="button" class="btn btn-navy btn-sm" data-open-vehicle="${car.id}">${t('btn_details')}</button>
              <a href="${safeUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-carsensor btn-sm" title="CarSensor">↗</a>
            </div>
          </div>
        </div>
      </article>
    `;
  }

  async function loadCarSensorData() {
    try {
      const res = await fetch('data/cars.json', { cache: 'no-store' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      if (json && Array.isArray(json.cars) && json.cars.length > 0) {
        carSensorData = json;
        renderHomeGrids();
        updateCarSensorBadges();
        renderInventoryPage();
        updateAllPrices();
      }
    } catch (err) {
      console.info('CarSensor JSON not loaded, using fallback single-car inventory:', err.message);
    }
  }

  // ==================== VEHICLE DETAIL MODAL ====================
  function ensureVehicleModal() {
    if (document.getElementById('vehicleModal')) return;
    const wrap = document.createElement('div');
    wrap.id = 'vehicleModal';
    wrap.className = 'modal-backdrop';
    wrap.innerHTML = `
      <div class="modal" role="dialog" aria-modal="true">
        <button type="button" class="modal-close" id="closeVehicleModal" aria-label="Close">×</button>
        <div id="vehicleModalContent"></div>
      </div>
    `;
    document.body.appendChild(wrap);
    wrap.addEventListener('click', (e) => {
      if (e.target === wrap) wrap.classList.remove('open');
    });
    wrap.querySelector('#closeVehicleModal').addEventListener('click', () => {
      wrap.classList.remove('open');
    });
  }

  function getCompareIds() {
    try {
      const arr = JSON.parse(localStorage.getItem('tcCompareIds') || '[]');
      return Array.isArray(arr) ? arr : [];
    } catch { return []; }
  }

  function updateCompareBadge() {
    const ids = getCompareIds();
    const el = document.getElementById('compareCount');
    if (el) el.textContent = String(ids.length);
    document.querySelectorAll('[data-compare-id]').forEach((btn) => {
      const cid = btn.getAttribute('data-compare-id');
      const on = ids.includes(cid);
      btn.classList.toggle('active', on);
      btn.textContent = on ? t('btn_comparing') : t('btn_compare');
    });
  }

  function toggleCompareId(id) {
    let ids = getCompareIds();
    if (ids.includes(id)) {
      ids = ids.filter((x) => x !== id);
    } else {
      if (ids.length >= 3) ids.shift();
      ids.push(id);
    }
    localStorage.setItem('tcCompareIds', JSON.stringify(ids));
    updateCompareBadge();
  }

  function findAnyVehicle(id) {
    if (carSensorData && Array.isArray(carSensorData.cars)) {
      const cs = carSensorData.cars.find((x) => x.id === id);
      if (cs) {
        const imgs = Array.isArray(cs.gallery) && cs.gallery.length ? cs.gallery : [cs.imageUrl || cs.thumbnailUrl || 'images%20for%20the%20website/18.jpeg'];
        return {
          isCarSensor: true,
          id: cs.id,
          title: translateCarTitle(cs),
          make: translateMaker(cs.maker),
          body: translateBody(cs.bodyType),
          grade: '',
          year: cs.year || '−',
          mileage: translateMileage(cs),
          fuel: translateFuel(cs.fuel),
          trans: translateTrans(cs.transmission),
          engine: cs.displacement || '−',
          color: cs.color || '−',
          chassis: cs.id,
          inspection: cs.inspection || '−',
          repair: cs.repairHistory || '−',
          baseYen: cs.basePriceYen || 0,
          totalYen: cs.totalPriceYen || cs.basePriceYen || 0,
          notes: cs.fullTitle || cs.title || '',
          url: cs.url || 'https://www.carsensor.net/shop/chiba/318342003/stocklist/',
          images: imgs
        };
      }
    }
    const v = DATA.vehicles.find((x) => x.id === id);
    if (!v) return null;
    return {
      isCarSensor: false,
      id: v.id,
      title: currentLang === 'ja' ? v.modelJa : v.model,
      make: translateMaker(v.make),
      body: translateBody(v.bodyType),
      grade: v.grade || '',
      year: String(v.year),
      mileage: `${v.mileageKm.toLocaleString('en-US')} km`,
      fuel: translateFuel(v.fuel),
      trans: translateTrans(v.transmission),
      engine: v.engine || '−',
      color: currentLang === 'ja' ? v.colorJa : v.colorEn,
      chassis: v.chassis || '−',
      inspection: '−',
      repair: 'なし',
      baseYen: v.priceJpy || 0,
      totalYen: v.priceJpy || 0,
      notes: currentLang === 'ja' ? v.notesJa : v.notesEn,
      url: '',
      images: v.images
    };
  }

  function printVehicleQuote(item) {
    const win = window.open('', '_blank', 'width=760,height=860');
    if (!win) return;
    const fees = Math.max(0, (item.totalYen || 0) - (item.baseYen || 0));
    win.document.write(`<!DOCTYPE html><html><head><meta charset="utf-8"><title>Quote - ${escapeHtml(item.title)}</title>
      <style>body{font-family:-apple-system,sans-serif;padding:32px;color:#0f172a;max-width:680px;margin:auto}h1{font-size:22px;border-bottom:3px solid #d4af5a;padding-bottom:10px}table{width:100%;border-collapse:collapse;margin:16px 0}th,td{padding:10px;border-bottom:1px solid #cbd5e1;text-align:left}th{background:#f8fafc;width:36%}.tot{font-size:18px;font-weight:800;color:#8b6718}.btn{padding:10px 18px;background:#0b1536;color:#fff;border:none;border-radius:8px;cursor:pointer;font-weight:700}@media print{.btn{display:none}}</style>
      </head><body>
      <h1>東京カー 野田市店（株式会社カアントレーディング）御見積書</h1>
      <p>千葉県野田市横内57-2 | TEL: 090-9971-1783 / 080-9835-4479 | https://tokyocar.co.jp</p>
      <table>
        <tr><th>車両名 / Vehicle</th><td>${escapeHtml(item.title)}</td></tr>
        <tr><th>メーカー・ボディ</th><td>${escapeHtml(item.make)} · ${escapeHtml(item.body)}</td></tr>
        <tr><th>年式 / Year</th><td>${escapeHtml(item.year)}</td></tr>
        <tr><th>走行距離 / Mileage</th><td>${escapeHtml(item.mileage)}</td></tr>
        <tr><th>燃料 / ミッション</th><td>${escapeHtml(item.fuel)} / ${escapeHtml(item.trans)}</td></tr>
        <tr><th>車検 / 修復歴</th><td>${escapeHtml(item.inspection)} / ${escapeHtml(item.repair)}</td></tr>
        <tr><th>車両本体価格</th><td>¥${(item.baseYen || 0).toLocaleString('en-US')}</td></tr>
        <tr><th>諸費用（法定費用・整備等）</th><td>¥${fees.toLocaleString('en-US')}</td></tr>
        <tr><th class="tot">お支払総額 / Total Price</th><td class="tot">¥${(item.totalYen || 0).toLocaleString('en-US')}</td></tr>
      </table>
      <p style="font-size:12px;color:#475569;">※陸送費（日本全国対応）や海外輸出（FOB/CIF）のお見積りはお気軽にお問い合わせください。</p>
      <button class="btn" onclick="window.print()">🖨️ 印刷 / PDFで保存 (Print / Save PDF)</button>
      </body></html>`);
    win.document.close();
  }

  function ensureCompareModal() {
    if (document.getElementById('compareModal')) return;
    const wrap = document.createElement('div');
    wrap.id = 'compareModal';
    wrap.className = 'modal-backdrop';
    wrap.innerHTML = `
      <div class="modal" role="dialog" aria-modal="true" style="padding:24px;max-width:960px;">
        <button type="button" class="modal-close" id="closeCompareModal" aria-label="Close">×</button>
        <div id="compareModalContent"></div>
      </div>
    `;
    document.body.appendChild(wrap);
    wrap.addEventListener('click', (e) => { if (e.target === wrap) wrap.classList.remove('open'); });
    wrap.querySelector('#closeCompareModal').addEventListener('click', () => wrap.classList.remove('open'));
  }

  function openCompareModal() {
    ensureCompareModal();
    const modal = document.getElementById('compareModal');
    const box = document.getElementById('compareModalContent');
    const items = getCompareIds().map(findAnyVehicle).filter(Boolean);
    if (!items.length) {
      box.innerHTML = `<h3 style="color:var(--text-heading);margin-bottom:10px;">${t('compare_title')}</h3><p style="color:var(--text-secondary);">${t('compare_empty')}</p>`;
      modal.classList.add('open');
      return;
    }
    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;padding-right:36px;">
        <h3 style="font-family:var(--font-display);font-size:20px;color:var(--text-heading);margin:0;">${t('compare_title')}</h3>
        <button type="button" class="btn btn-outline btn-sm" id="clearCompareBtn">${t('compare_clear')}</button>
      </div>
      <div class="compare-table-wrap">
        <table class="compare-table">
          <tr><th></th>${items.map((x) => `<td><img src="${x.images[0]}" style="width:160px;height:105px;object-fit:cover;border-radius:8px;"><div style="font-weight:700;margin-top:6px;">${escapeHtml(x.title)}</div></td>`).join('')}</tr>
          <tr><th>${t('lbl_total_price')}</th>${items.map((x) => `<td style="font-weight:800;color:var(--gold-light);">${x.totalYen ? formatPrice(x.totalYen) : 'Ask'}</td>`).join('')}</tr>
          <tr><th>${t('lbl_year')}</th>${items.map((x) => `<td>${escapeHtml(x.year)}</td>`).join('')}</tr>
          <tr><th>${t('lbl_mileage')}</th>${items.map((x) => `<td>${escapeHtml(x.mileage)}</td>`).join('')}</tr>
          <tr><th>${t('lbl_fuel')}</th>${items.map((x) => `<td>${escapeHtml(x.fuel)}</td>`).join('')}</tr>
          <tr><th>${t('lbl_trans')}</th>${items.map((x) => `<td>${escapeHtml(x.trans)}</td>`).join('')}</tr>
          <tr><th>${currentLang === 'en' ? 'Inspection' : '車検 / 修復歴'}</th>${items.map((x) => `<td>${escapeHtml(x.inspection)} / ${escapeHtml(x.repair)}</td>`).join('')}</tr>
          <tr><th></th>${items.map((x) => `<td><button type="button" class="btn btn-navy btn-sm" data-open-vehicle="${x.id}">${t('btn_details')}</button></td>`).join('')}</tr>
        </table>
      </div>
    `;
    box.querySelector('#clearCompareBtn')?.addEventListener('click', () => {
      localStorage.setItem('tcCompareIds', '[]');
      updateCompareBadge();
      openCompareModal();
    });
    bindVehicleButtons(box);
    modal.classList.add('open');
  }

  function openVehicleModal(id) {
    const item = findAnyVehicle(id);
    if (!item) return;
    ensureVehicleModal();
    const modal = document.getElementById('vehicleModal');
    const content = document.getElementById('vehicleModalContent');
    let curImgIdx = 0;
    const fees = Math.max(0, (item.totalYen || 0) - (item.baseYen || 0));

    content.innerHTML = `
      <div class="modal-vehicle-grid">
        <div>
          <div class="modal-gallery-wrap">
            <img id="modalMainImg" class="modal-main-img" src="${item.images[0]}" alt="${escapeHtml(item.title)}">
            ${item.images.length > 1 ? `<button type="button" class="modal-nav-arrow prev" id="modalPrevImg">‹</button><button type="button" class="modal-nav-arrow next" id="modalNextImg">›</button>` : ''}
          </div>
          <div class="modal-thumbs">
            ${item.images.map((img, i) => `<img src="${img}" alt="" class="modal-thumb ${i === 0 ? 'active' : ''}" data-thumb-idx="${i}" data-thumb-src="${img}">`).join('')}
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:10px;">
          <div class="vehicle-make">${escapeHtml(item.make)} · ${escapeHtml(item.body)} ${item.grade ? '· ' + escapeHtml(item.grade) : ''}</div>
          <h2 style="font-family:var(--font-display);font-size:21px;color:var(--text-heading);line-height:1.25;">${escapeHtml(item.title)}</h2>
          <p style="font-size:13px;color:var(--text-secondary);line-height:1.6;">${escapeHtml(item.notes)}</p>

          ${item.totalYen > 0 ? `
          <div class="modal-breakdown">
            <div style="font-weight:700;margin-bottom:4px;color:var(--text-heading);">${t('bd_title')}</div>
            <div class="breakdown-row"><span>${t('bd_base')}</span><span>${formatPrice(item.baseYen)}</span></div>
            <div class="breakdown-row"><span>${t('bd_fees')}</span><span>${formatPrice(fees)}</span></div>
            <div class="breakdown-row total"><span>${t('bd_total')}</span><span>${formatPrice(item.totalYen)}</span></div>
          </div>
          <div class="modal-loan-box">
            <div style="font-weight:700;margin-bottom:6px;color:var(--text-heading);">${t('loan_title')}</div>
            <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;">
              <div><label style="font-size:11px;display:block;">${t('loan_down')}</label><input id="loanDown" type="number" class="form-control" value="100000" step="50000" style="padding:6px;font-size:12px;"></div>
              <div><label style="font-size:11px;display:block;">${t('loan_months')}</label><select id="loanTerm" class="form-control" style="padding:6px;font-size:12px;"><option value="24">24</option><option value="36">36</option><option value="48">48</option><option value="60" selected>60</option><option value="72">72</option><option value="84">84</option></select></div>
              <div><label style="font-size:11px;display:block;">${t('loan_rate')}</label><input id="loanRate" type="number" class="form-control" value="3.9" step="0.1" style="padding:6px;font-size:12px;"></div>
            </div>
            <div style="margin-top:8px;display:flex;justify-content:space-between;align-items:center;">
              <span style="font-size:12px;color:var(--text-secondary);">${t('loan_monthly')}</span>
              <strong id="loanMonthlyOut" style="font-size:17px;color:var(--gold-light);">−</strong>
            </div>
          </div>` : ''}

          <div class="vehicle-specs" style="font-size:12.5px;">
            <span><strong>${t('lbl_year')}:</strong> ${escapeHtml(item.year)}</span>
            <span><strong>${t('lbl_mileage')}:</strong> ${escapeHtml(item.mileage)}</span>
            <span><strong>${t('lbl_fuel')}:</strong> ${escapeHtml(item.fuel)}</span>
            <span><strong>${t('lbl_trans')}:</strong> ${escapeHtml(item.trans)}</span>
            <span><strong>${t('lbl_engine')}:</strong> ${escapeHtml(item.engine)}</span>
            <span><strong>${currentLang === 'en' ? 'Inspection' : '車検'}:</strong> ${escapeHtml(item.inspection)}</span>
          </div>

          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:4px;">
            <a href="contact.html?vehicle=${encodeURIComponent(item.title)}&mode=visit" class="btn btn-primary btn-sm">${t('btn_book_visit')}</a>
            <a href="https://wa.me/819099711783?text=${encodeURIComponent('こんにちは！こちらの車両について相談したいです: ' + item.title)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">${t('btn_whatsapp_car')}</a>
            <button type="button" class="btn btn-navy btn-sm" id="modalPrintQuoteBtn">${t('btn_print_quote')}</button>
            ${item.url ? `<a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-carsensor btn-sm">${t('btn_carsensor')}</a>` : `<a href="tel:${DATA.company.phone1.replace(/-/g, '')}" class="btn btn-outline btn-sm">📞 ${DATA.company.phone1}</a>`}
          </div>
        </div>
      </div>
    `;

    function setGalleryImg(idx) {
      curImgIdx = (idx + item.images.length) % item.images.length;
      content.querySelector('#modalMainImg').src = item.images[curImgIdx];
      content.querySelectorAll('.modal-thumb').forEach((th, i) => th.classList.toggle('active', i === curImgIdx));
    }
    content.querySelectorAll('.modal-thumb').forEach((thumb) => {
      thumb.addEventListener('click', () => setGalleryImg(parseInt(thumb.getAttribute('data-thumb-idx'), 10)));
    });
    content.querySelector('#modalPrevImg')?.addEventListener('click', () => setGalleryImg(curImgIdx - 1));
    content.querySelector('#modalNextImg')?.addEventListener('click', () => setGalleryImg(curImgIdx + 1));

    const calcLoan = () => {
      const out = content.querySelector('#loanMonthlyOut');
      if (!out) return;
      const down = Math.max(0, parseFloat(content.querySelector('#loanDown')?.value || '0') || 0);
      const months = Math.max(1, parseInt(content.querySelector('#loanTerm')?.value || '60', 10));
      const rate = Math.max(0, parseFloat(content.querySelector('#loanRate')?.value || '0') || 0) / 100 / 12;
      const principal = Math.max(0, (item.totalYen || 0) - down);
      const monthly = rate > 0
        ? (principal * rate * Math.pow(1 + rate, months)) / (Math.pow(1 + rate, months) - 1)
        : principal / months;
      out.textContent = `¥${Math.round(monthly).toLocaleString('en-US')} / ${currentLang === 'en' ? 'mo' : '月'}`;
    };
    calcLoan();
    ['#loanDown', '#loanTerm', '#loanRate'].forEach((sel) => content.querySelector(sel)?.addEventListener('input', calcLoan));
    content.querySelector('#modalPrintQuoteBtn')?.addEventListener('click', () => printVehicleQuote(item));

    modal.classList.add('open');
  }

  function bindVehicleButtons() {
    // Handled globally via document click delegation so dynamic grids never double-fire or miss events
  }

  // ==================== GLOBAL SEARCH MODAL ====================
  function ensureSearchModal() {
    if (document.getElementById('searchModal')) return;
    const wrap = document.createElement('div');
    wrap.id = 'searchModal';
    wrap.className = 'modal-backdrop';
    wrap.innerHTML = `
      <div class="modal modal-sm" role="dialog" aria-modal="true" style="padding:24px;">
        <button type="button" class="modal-close" id="closeSearchModal" aria-label="Close">×</button>
        <h3 style="font-family:var(--font-display);font-size:18px;margin-bottom:12px;color:var(--text-heading);" id="searchModalHeading"></h3>
        <input type="text" id="globalSearchInput" class="form-control" style="margin-bottom:14px;">
        <div id="globalSearchResults" style="display:flex;flex-direction:column;gap:10px;max-height:360px;overflow-y:auto;"></div>
      </div>
    `;
    document.body.appendChild(wrap);
    wrap.addEventListener('click', (e) => {
      if (e.target === wrap) wrap.classList.remove('open');
    });
    wrap.querySelector('#closeSearchModal').addEventListener('click', () => wrap.classList.remove('open'));
    wrap.querySelector('#globalSearchInput').addEventListener('input', (e) => renderSearchResults(e.target.value));
  }

  function renderSearchResults(query) {
    const q = (query || '').trim().toLowerCase();
    const box = document.getElementById('globalSearchResults');
    if (!box) return;

    const pool = [];
    // Include synced CarSensor cars first
    if (carSensorData && Array.isArray(carSensorData.cars)) {
      for (const c of carSensorData.cars) {
        pool.push({
          type: 'carsensor',
          id: c.id,
          title: translateCarTitle(c),
          meta: `${c.year} · ${translateFuel(c.fuel)} · ${c.totalPriceYen != null ? formatPrice(c.totalPriceYen) : (currentLang === 'en' ? 'Ask' : '応談')}`,
          img: c.imageUrl || c.thumbnailUrl || 'images%20for%20the%20website/18.jpeg',
          url: c.url,
          hay: `${c.maker} ${MAKER_MAP[c.maker] || ''} ${c.title} ${c.fullTitle} ${translateCarTitle(c)} ${c.fuel} ${FUEL_MAP[c.fuel] || ''} ${c.year}`.toLowerCase()
        });
      }
    }
    // Include local single-car picks
    for (const v of DATA.vehicles.slice(0, 3)) {
      pool.push({
        type: 'local',
        id: v.id,
        title: currentLang === 'ja' ? v.modelJa : v.model,
        meta: `${v.year} · ${translateFuel(v.fuel)} · ${formatPrice(v.priceJpy)}`,
        img: v.images[0],
        hay: `${v.make} ${v.model} ${v.modelJa} ${v.bodyType} ${v.fuel} ${v.year} ${v.chassis}`.toLowerCase()
      });
    }

    const matches = pool.filter((item) => !q || item.hay.includes(q));
    if (!matches.length) {
      box.innerHTML = `<p style="font-size:13.5px;color:var(--text-secondary);padding:12px 0;">${t('inv_no_results')}</p>`;
      return;
    }

    box.innerHTML = matches.map((item) => `
      <div class="search-result-row" style="display:flex;align-items:center;gap:12px;padding:10px;border-radius:12px;">
        <img src="${escapeHtml(item.img)}" alt="" style="width:72px;height:52px;object-fit:cover;border-radius:8px;flex-shrink:0;">
        <div style="flex:1;min-width:0;">
          <div style="font-weight:700;font-size:13.5px;color:var(--text-heading);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escapeHtml(item.title)}</div>
          <div style="font-size:12px;color:var(--text-secondary);">${escapeHtml(item.meta)}</div>
        </div>
        ${item.type === 'carsensor'
          ? `<a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-carsensor btn-sm">↗</a>`
          : `<button type="button" class="btn btn-navy btn-sm" data-search-open="${item.id}">${t('search_view_btn')}</button>`}
      </div>
    `).join('');

    box.querySelectorAll('[data-search-open]').forEach((b) => {
      b.addEventListener('click', () => {
        document.getElementById('searchModal').classList.remove('open');
        openVehicleModal(b.getAttribute('data-search-open'));
      });
    });
  }

  function openSearchModal() {
    ensureSearchModal();
    document.getElementById('searchModalHeading').textContent = t('search_modal_title');
    const inp = document.getElementById('globalSearchInput');
    inp.placeholder = t('search_modal_ph');
    inp.value = '';
    renderSearchResults('');
    document.getElementById('searchModal').classList.add('open');
    setTimeout(() => inp.focus(), 50);
  }

  // ==================== HOMEPAGE GRIDS & AI SEARCH ====================
  function renderHomeGrids() {
    const newEl = document.getElementById('homeNewGrid');
    if (newEl) {
      if (carSensorData && Array.isArray(carSensorData.cars) && carSensorData.cars.length > 0) {
        newEl.innerHTML = carSensorData.cars.map(buildCarSensorCardHTML).join('');
        bindVehicleButtons(newEl);
      } else {
        const list = DATA.vehicles.slice(3, 6);
        newEl.innerHTML = list.map(buildVehicleCardHTML).join('');
        bindVehicleButtons(newEl);
      }
    }
    const popEl = document.getElementById('homePopularGrid');
    if (popEl) {
      // Strictly local single-car photos (Prius HEV 60, Alphard 30 Aero, Note NISMO) — zero yard photos!
      const list = DATA.vehicles.slice(0, 3);
      popEl.innerHTML = list.map(buildVehicleCardHTML).join('');
      bindVehicleButtons(popEl);
    }
  }

  function renderNewsAndFaq() {
    const newsEl = document.getElementById('homeNewsGrid');
    if (newsEl) {
      newsEl.innerHTML = DATA.news.map((n) => `
        <article class="news-card">
          <div style="display:flex;align-items:center;gap:8px;">
            <span class="badge badge-navy">${currentLang === 'ja' ? n.tagJa : n.tagEn}</span>
            <span class="news-date">${n.date}</span>
          </div>
          <h3>${currentLang === 'ja' ? n.titleJa : n.titleEn}</h3>
          <p>${currentLang === 'ja' ? n.descJa : n.descEn}</p>
        </article>
      `).join('');
    }
    const faqEl = document.getElementById('homeFaqList');
    if (faqEl) {
      faqEl.innerHTML = DATA.faqs.map((f, idx) => `
        <div class="faq-item ${idx === 0 ? 'open' : ''}">
          <button type="button" class="faq-q">
            <span>${currentLang === 'ja' ? f.qJa : f.qEn}</span>
            <span class="faq-icon">+</span>
          </button>
          <div class="faq-a">${currentLang === 'ja' ? f.aJa : f.aEn}</div>
        </div>
      `).join('');
      faqEl.querySelectorAll('.faq-q').forEach((btn) => {
        btn.addEventListener('click', () => {
          btn.parentElement.classList.toggle('open');
        });
      });
    }
  }

  function initSlideshow() {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.slideshow-dots .dot');
    if (!slides.length) return;
    let idx = 0;
    let timer;

    function show(i) {
      slides.forEach((s, k) => s.classList.toggle('active', k === i));
      dots.forEach((d, k) => d.classList.toggle('active', k === i));
      idx = i;
    }
    function start() {
      clearInterval(timer);
      timer = setInterval(() => show((idx + 1) % slides.length), 5000);
    }
    dots.forEach((d, i) => {
      d.addEventListener('click', () => { show(i); start(); });
    });
    show(0);
    start();
  }

  function initQuickFilter() {
    const form = document.getElementById('quickFilterForm');
    if (!form) return;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const params = new URLSearchParams();
      const make = document.getElementById('qfMake').value;
      const body = document.getElementById('qfBody').value;
      const maxPrice = document.getElementById('qfPrice').value;
      if (make) params.set('make', make);
      if (body) params.set('bodyType', body);
      if (maxPrice) params.set('maxPrice', maxPrice);
      window.location.href = `inventory.html${params.toString() ? '?' + params.toString() : ''}`;
    });
  }

  // ==================== INVENTORY PAGE ====================
  let invInitialized = false;
  function renderInventoryPage() {
    const grid = document.getElementById('inventoryGrid');
    if (!grid) return;

    const fSearch = document.getElementById('invSearch');
    const fMake = document.getElementById('invMake');
    const fBody = document.getElementById('invBody');
    const fFuel = document.getElementById('invFuel');
    const fTrans = document.getElementById('invTrans');
    const fMax = document.getElementById('invMaxPrice');
    const fSort = document.getElementById('invSort');
    const countEl = document.getElementById('invCount');

    if (!invInitialized) {
      invInitialized = true;
      const sp = new URLSearchParams(window.location.search);
      if (sp.get('make') && fMake) fMake.value = sp.get('make');
      if (sp.get('bodyType') && fBody) fBody.value = sp.get('bodyType');
      if (sp.get('fuel') && fFuel) fFuel.value = sp.get('fuel');
      if (sp.get('maxPrice') && fMax) fMax.value = sp.get('maxPrice');
      if (sp.get('search') && fSearch) fSearch.value = sp.get('search');

      [fSearch, fMake, fBody, fFuel, fTrans, fMax, fSort].forEach((el) => {
        if (el) el.addEventListener('input', renderInventoryPage);
        if (el) el.addEventListener('change', renderInventoryPage);
      });

      const resetBtn = document.getElementById('invResetBtn');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          [fSearch, fMake, fBody, fFuel, fTrans, fMax].forEach((el) => { if (el) el.value = ''; });
          if (fSort) fSort.value = 'newest';
          renderInventoryPage();
        });
      }
    }

    // Build combined single-car inventory (synced CarSensor + 3 local single-car picks)
    let unified = [];
    if (carSensorData && Array.isArray(carSensorData.cars)) {
      unified = carSensorData.cars.map(normalizeCarToUnified);
      for (const v of DATA.vehicles.slice(0, 3)) {
        unified.push({
          source: 'local',
          raw: v,
          id: v.id,
          makeEn: v.make,
          bodyEn: v.bodyType,
          fuelEn: v.fuel,
          transmission: v.transmission,
          year: v.year,
          mileageKm: v.mileageKm,
          priceJpy: v.priceJpy,
          searchText: `${v.make} ${v.model} ${v.modelJa} ${v.bodyType} ${v.fuel} ${v.year} ${v.chassis}`.toLowerCase()
        });
      }
    } else {
      unified = DATA.vehicles.map((v) => ({
        source: 'local',
        raw: v,
        id: v.id,
        makeEn: v.make,
        bodyEn: v.bodyType,
        fuelEn: v.fuel,
        transmission: v.transmission,
        year: v.year,
        mileageKm: v.mileageKm,
        priceJpy: v.priceJpy,
        searchText: `${v.make} ${v.model} ${v.modelJa} ${v.bodyType} ${v.fuel} ${v.year} ${v.chassis}`.toLowerCase()
      }));
    }

    const q = (fSearch?.value || '').trim().toLowerCase();
    const make = fMake?.value || '';
    const body = fBody?.value || '';
    const fuel = fFuel?.value || '';
    const trans = fTrans?.value || '';
    const maxP = Number(fMax?.value || 0);
    const sort = fSort?.value || 'newest';

    let list = unified.filter((item) => {
      if (make && item.makeEn !== make) return false;
      if (body && item.bodyEn !== body) return false;
      if (fuel && item.fuelEn !== fuel) return false;
      if (trans && !String(item.transmission || '').toUpperCase().includes(trans.toUpperCase())) return false;
      if (maxP && item.priceJpy > maxP) return false;
      if (q) {
        const hay = item.source === 'local'
          ? item.searchText
          : `${item.maker} ${item.makeEn} ${item.title} ${item.fullTitle} ${translateCarTitle(item)} ${item.fuel} ${item.fuelEn} ${item.year}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sort === 'price_asc') list.sort((a, b) => a.priceJpy - b.priceJpy);
    else if (sort === 'price_desc') list.sort((a, b) => b.priceJpy - a.priceJpy);
    else if (sort === 'mileage_asc') list.sort((a, b) => a.mileageKm - b.mileageKm);
    else list.sort((a, b) => b.year - a.year);

    if (countEl) {
      countEl.textContent = currentLang === 'ja'
        ? `${list.length}台 表示中`
        : `Showing ${list.length} vehicle${list.length === 1 ? '' : 's'}`;
    }

    if (!list.length) {
      grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1;"><p style="margin-bottom:14px;color:var(--text-secondary);">${t('inv_no_results')}</p><button type="button" class="btn btn-navy btn-sm" id="inlineReset">${t('inv_reset')}</button></div>`;
      const ir = document.getElementById('inlineReset');
      if (ir) ir.addEventListener('click', () => document.getElementById('invResetBtn')?.click());
      return;
    }

    grid.innerHTML = list.map((item) =>
      item.source === 'carsensor'
        ? buildCarSensorCardHTML(carSensorData.cars.find((c) => c.id === item.id))
        : buildVehicleCardHTML(item.raw)
    ).join('');
    bindVehicleButtons(grid);
  }

  // ==================== EXPORT PAGE ====================
  function renderDestinationsGrid() {
    const box = document.getElementById('destinationsGrid');
    if (!box) return;
    box.innerHTML = DATA.destinations.map((d) => `
      <div class="feature-card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <h3 style="margin:0;">${currentLang === 'ja' ? d.nameJa : d.nameEn}</h3>
          <span class="badge badge-navy">${d.drive}</span>
        </div>
        <p style="font-size:12.5px;"><strong>${currentLang === 'ja' ? '主要港' : 'Port'}:</strong> ${d.port}</p>
        <p style="font-size:12.5px;"><strong>${currentLang === 'ja' ? '年式目安' : 'Age Rule'}:</strong> ${d.minAge ? (currentLang === 'ja' ? `${d.minAge}年以上` : `${d.minAge}+ yrs`) : d.maxAge >= 90 ? (currentLang === 'ja' ? '要確認' : 'Flexible / Check rules') : (currentLang === 'ja' ? `${d.maxAge}年以内` : `Max ${d.maxAge} yrs`)}</p>
        <p style="font-size:12.5px;"><strong>${currentLang === 'ja' ? '輸送日数' : 'Transit'}:</strong> ${currentLang === 'ja' ? `約${d.transitDays}日` : `${d.transitDays} days`}</p>
        <p style="font-size:12.5px;"><strong>RoRo:</strong> $${d.roroUsd.toLocaleString()} · <strong>${currentLang === 'ja' ? '検査' : 'Insp.'}:</strong> ${d.inspection}</p>
      </div>
    `).join('');
  }

  let calcInit = false;
  function updateCalculator() {
    const priceEl = document.getElementById('calcPrice');
    const destEl = document.getElementById('calcDest');
    const methodEl = document.getElementById('calcMethod');
    const outEl = document.getElementById('calcOutput');
    if (!priceEl || !destEl || !methodEl || !outEl) return;

    const prevDest = destEl.value || DATA.destinations[0].code;
    destEl.innerHTML = DATA.destinations.map((d) =>
      `<option value="${d.code}">${currentLang === 'ja' ? `${d.nameJa} (${d.port})` : `${d.nameEn} (${d.port})`}</option>`
    ).join('');
    destEl.value = prevDest;

    const impDest = document.getElementById('impDest');
    if (impDest) {
      const prevImp = impDest.value || DATA.destinations[0].code;
      impDest.innerHTML = DATA.destinations.map((d) =>
        `<option value="${d.code}">${currentLang === 'ja' ? d.nameJa : d.nameEn}</option>`
      ).join('');
      impDest.value = prevImp;
    }

    if (!calcInit) {
      calcInit = true;
      [priceEl, destEl, methodEl].forEach((el) => {
        el.addEventListener('input', updateCalculator);
        el.addEventListener('change', updateCalculator);
      });

      const impYear = document.getElementById('impYear');
      const impBtn = document.getElementById('impCheckBtn');
      const impOut = document.getElementById('impResult');
      if (impDest && impBtn && impOut) {
        impBtn.addEventListener('click', () => {
          const d = DATA.destinations.find((x) => x.code === impDest.value);
          const yr = Number(impYear.value);
          const age = 2026 - yr;
          let ok = true;
          let msg = '';
          if (d.minAge) {
            ok = age >= d.minAge;
            msg = currentLang === 'ja'
              ? (ok ? `✅ ${d.nameJa}の${d.minAge}年以上ルールを満たしています（車齢 約${age}年）。検査: ${d.inspection}` : `⚠️ ${d.nameJa}の${d.minAge}年以上ルールにより、${yr}年式（車齢 約${age}年）は対象外の可能性が高いです。`)
              : (ok ? `✅ Eligible under ${d.nameEn}'s ${d.minAge}-year rule (vehicle age: ${age} yrs). Inspection: ${d.inspection}.` : `⚠️ Under ${d.nameEn}'s ${d.minAge}-year rule, ${yr} models (${age} yrs old) are generally not yet eligible.`);
          } else {
            ok = age <= d.maxAge;
            msg = currentLang === 'ja'
              ? (ok ? `✅ ${d.nameJa}（${d.port}）向け輸入対象の可能性が高いです（車齢 約${age}年 / 目安: ${d.maxAge >= 90 ? '柔軟・要確認' : d.maxAge + '年以内'}）。` : `⚠️ ${d.nameJa}の年式規制（${d.maxAge}年以内）を超えている可能性があります（車齢 約${age}年）。代替車両をご案内できます。`)
              : (ok ? `✅ Likely eligible for ${d.nameEn} (${d.port}). Age: ${age} yrs (limit: ${d.maxAge >= 90 ? 'flexible' : d.maxAge + ' yrs'}). ${d.inspection}.` : `⚠️ Likely exceeds ${d.nameEn}'s ${d.maxAge}-year age limit (vehicle age: ${age} yrs). Contact us for alternatives.`);
          }
          impOut.innerHTML = `<div class="eligibility-badge ${ok ? 'eligibility-ok' : 'eligibility-warn'}">${msg}</div>`;
        });
      }

      const vinForm = document.getElementById('vinForm');
      const vinInput = document.getElementById('vinInput');
      const vinOut = document.getElementById('vinResult');
      if (vinForm && vinInput && vinOut) {
        vinForm.addEventListener('submit', (e) => {
          e.preventDefault();
          const code = vinInput.value.trim().toUpperCase();
          if (!code) return;
          const match = DATA.vehicles.find((v) => v.chassis.toUpperCase().includes(code) || code.includes(v.chassis.toUpperCase()));
          if (match) {
            vinOut.innerHTML = currentLang === 'ja'
              ? `<div class="eligibility-badge eligibility-ok">✅ 展示在庫で見つかりました：<strong>${escapeHtml(match.modelJa)}</strong>（${match.year}年式 / ${escapeHtml(match.engine)} / ${escapeHtml(match.chassis)}）</div>`
              : `<div class="eligibility-badge eligibility-ok">✅ Found in yard stock: <strong>${escapeHtml(match.model)}</strong> — Year ${match.year}, Engine ${escapeHtml(match.engine)}, Chassis ${escapeHtml(match.chassis)}.</div>`;
          } else {
            vinOut.innerHTML = currentLang === 'ja'
              ? `<div class="eligibility-badge eligibility-info">🔍 照会番号：<strong>${escapeHtml(code)}</strong>。正確な製造年月・出品歴の確認は <a href="contact.html?lot=${encodeURIComponent('VIN ' + code)}" style="color:var(--text-accent);font-weight:700;">お問い合わせフォーム</a> から無料でご依頼いただけます。</div>`
              : `<div class="eligibility-badge eligibility-info">🔍 Format received: <strong>${escapeHtml(code)}</strong>. Send this chassis number via our <a href="contact.html?lot=${encodeURIComponent('VIN ' + code)}" style="color:var(--text-accent);font-weight:700;">Contact Form</a> for a free manufacturing-month & auction history check.</div>`;
          }
        });
      }
    }

    const fobJpy = Number(priceEl.value) || 0;
    const d = DATA.destinations.find((x) => x.code === destEl.value) || DATA.destinations[0];
    const freightUsd = methodEl.value === 'container' ? d.containerUsd : d.roroUsd;
    const freightJpy = Math.round(freightUsd / CURRENCIES.USD.rate);
    const docsJpy = 65000;
    const inspJpy = 35000;
    const totalJpy = fobJpy + freightJpy + docsJpy + inspJpy;

    outEl.innerHTML = `
      <div class="calc-row"><span>${currentLang === 'ja' ? '車両価格 (FOB)' : 'Vehicle Price (FOB)'}</span><strong class="tnum">${formatPrice(fobJpy)}</strong></div>
      <div class="calc-row"><span>${currentLang === 'ja' ? '輸出抹消・国内陸送・書類' : 'Export Docs & Inland Transport'}</span><strong class="tnum">${formatPrice(docsJpy)}</strong></div>
      <div class="calc-row"><span>${currentLang === 'ja' ? '輸出前検査（概算）' : 'Pre-Shipment Inspection (Est.)'}</span><strong class="tnum">${formatPrice(inspJpy)}</strong></div>
      <div class="calc-row"><span>${currentLang === 'ja' ? '海上運賃' : 'Ocean Freight'} (${methodEl.value.toUpperCase()} → ${d.port})</span><strong class="tnum">${formatPrice(freightJpy)} (~$${freightUsd.toLocaleString()})</strong></div>
      <div class="calc-total"><span>${currentLang === 'ja' ? 'C&F 概算合計' : 'Estimated C&F Total'}</span><span class="tnum">${formatPrice(totalJpy)}</span></div>
      <p style="font-size:12px;color:rgba(255,255,255,0.68);margin-top:12px;">${currentLang === 'ja' ? '※参考概算値です。最終的な運賃・関税・検査費用は車種サイズと仕向港により変動します。' : '*Estimate only. Final freight, duties, and inspection fees depend on vehicle dimensions and port schedule.'}</p>
    `;
  }

  // ==================== FORMS (SELL & CONTACT) ====================
  function initForms() {
    const sp = new URLSearchParams(window.location.search);
    const subjectEl = document.getElementById('contactSubject');
    if (subjectEl) {
      if (sp.get('vehicle')) subjectEl.value = `Inquiry: ${sp.get('vehicle')}`;
      if (sp.get('lot')) subjectEl.value = `Auction / Lookup: ${sp.get('lot')}`;
    }

    document.querySelectorAll('form[data-formspree-form]').forEach((form) => {
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const toast = form.querySelector('.form-toast');
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalLabel = submitBtn ? submitBtn.textContent : '';

        if (toast) {
          toast.classList.remove('visible', 'error');
          toast.textContent = '';
        }
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = currentLang === 'ja' ? '送信中...' : 'Sending...';
        }

        try {
          const response = await fetch(form.action, {
            method: 'POST',
            body: new FormData(form),
            headers: { Accept: 'application/json' }
          });

          if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
          }

          if (toast) {
            toast.classList.remove('error');
            toast.textContent = currentLang === 'ja'
              ? '✅ お問い合わせを送信しました。担当者よりご連絡いたします。'
              : '✅ Thank you! Your message has been sent. Our team will get back to you soon.';
            toast.classList.add('visible');
          }
          form.reset();
        } catch (err) {
          if (toast) {
            toast.classList.add('error', 'visible');
            toast.textContent = currentLang === 'ja'
              ? `⚠️ 送信に失敗しました。お手数ですが ${DATA.company.phone1} までお電話にてご連絡ください。`
              : `⚠️ Unable to send your message. Please call us directly at ${DATA.company.phone1}.`;
          }
        } finally {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = originalLabel;
          }
        }
      });
    });

    // Copy LINE ID button
    const copyBtn = document.getElementById('copyLineIdBtn');
    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        const value = copyBtn.getAttribute('data-copy-value') || 'khan962';
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(value);
          } else {
            const ta = document.createElement('textarea');
            ta.value = value;
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            document.body.removeChild(ta);
          }
          copyBtn.textContent = t('msg_copied');
          setTimeout(() => {
            copyBtn.textContent = t('msg_copy_id');
          }, 1800);
        } catch {
          copyBtn.textContent = value;
        }
      });
    }
  }

  // ==================== HEADER DROPDOWNS & DRAWER ====================
  function initNavigation() {
    document.querySelectorAll('.nav-dropdown-trigger').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const parent = btn.closest('.nav-dropdown');
        const wasOpen = parent.classList.contains('open');
        document.querySelectorAll('.nav-dropdown, .switcher-menu').forEach((el) => el.classList.remove('open'));
        if (!wasOpen) parent.classList.add('open');
      });
    });

    const langBtn = document.getElementById('langToggleBtn');
    const langMenu = document.getElementById('langMenu');
    if (langBtn && langMenu) {
      langBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const was = langMenu.classList.contains('open');
        document.querySelectorAll('.nav-dropdown, .switcher-menu').forEach((el) => el.classList.remove('open'));
        if (!was) langMenu.classList.add('open');
      });
      langMenu.querySelectorAll('button').forEach((b) => {
        b.addEventListener('click', () => {
          applyLanguage(b.getAttribute('data-lang'));
          langMenu.classList.remove('open');
        });
      });
    }

    const curBtn = document.getElementById('currencyToggleBtn');
    const curMenu = document.getElementById('currencyMenu');
    if (curBtn && curMenu) {
      curBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const was = curMenu.classList.contains('open');
        document.querySelectorAll('.nav-dropdown, .switcher-menu').forEach((el) => el.classList.remove('open'));
        if (!was) curMenu.classList.add('open');
      });
      curMenu.querySelectorAll('button').forEach((b) => {
        b.addEventListener('click', () => {
          currentCurrency = b.getAttribute('data-currency');
          localStorage.setItem('siteCurrency', currentCurrency);
          updateAllPrices();
          updateCalculator();
          curMenu.classList.remove('open');
        });
      });
    }

    document.querySelectorAll('[data-open-search]').forEach((btn) => {
      btn.addEventListener('click', openSearchModal);
    });
    document.querySelectorAll('[data-open-ai]').forEach((btn) => {
      btn.addEventListener('click', openAiChatModal);
    });

    const themeBtn = document.getElementById('themeToggleBtn');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
      });
    }

    document.addEventListener('click', () => {
      document.querySelectorAll('.nav-dropdown, .switcher-menu').forEach((el) => el.classList.remove('open'));
    });

    const drawer = document.getElementById('mobileDrawer');
    const openBtn = document.getElementById('mobileMenuBtn');
    const closeBtn = document.getElementById('closeMobileDrawer');
    if (drawer && openBtn) {
      openBtn.addEventListener('click', () => drawer.classList.add('open'));
      if (closeBtn) closeBtn.addEventListener('click', () => drawer.classList.remove('open'));
      drawer.addEventListener('click', (e) => { if (e.target === drawer) drawer.classList.remove('open'); });
    }

    // Homepage sticky navbar: solid navy background only after scrolling
    if (document.body.classList.contains('home-luxury')) {
      const navbar = document.querySelector('.navbar');
      if (navbar) {
        const updateNavbarScroll = () => {
          navbar.classList.toggle('scrolled', window.scrollY > 10);
        };
        updateNavbarScroll();
        window.addEventListener('scroll', updateNavbarScroll, { passive: true });
      }
    }
  }

  function localAiFallbackReply(q) {
    const low = q.toLowerCase();
    const cars = (carSensorData && Array.isArray(carSensorData.cars)) ? carSensorData.cars : [];
    const matches = cars.filter((c) => {
      const hay = `${c.maker} ${MAKER_MAP[c.maker] || ''} ${c.title} ${c.fullTitle} ${c.fuel} ${FUEL_MAP[c.fuel] || ''} ${c.bodyType} ${c.year}`.toLowerCase();
      return q.split(/[\s、,]+/).some((w) => w.length >= 2 && hay.includes(w.toLowerCase()));
    });
    if (/^(hi|hello|hey|good morning|good afternoon|こんにちは|こんばんは|はじめまして)[\s!！?？.]*$/i.test(q.trim())) {
      return currentLang === 'en'
        ? 'Hello! Welcome to Tokyo Car (Khan Trading Co., Ltd.) in Noda, Chiba. Ask me anything about our cars in stock, Japanese auction sourcing (USS/TAA/JU), worldwide export, or car buybacks!'
        : 'こんにちは！東京カー 野田市店（株式会社カアントレーディング）です。在庫車・オークション代行（USS/TAA/JU）・全国陸送・海外輸出・お車買取など何でもお気軽にお尋ねください！';
    }
    if (/business|bussines|bussiness|company|about|who are|service|auction|uss|taa|buyback|sell|会社|事業|東京カー|サービス|オークション|買取/.test(low)) {
      return currentLang === 'en'
        ? 'Tokyo Car (Khan Trading Co., Ltd., Noda-shi, Chiba) specializes in: 1) Domestic used car sales with nationwide delivery across Japan, 2) Direct USS/TAA/JU Japanese auto auction bidding to source any car to your budget, 3) Worldwide RoRo & Container export (FOB/CIF with JEVIC/QISJ inspection), and 4) Instant cash buyback for cars, trucks, dump trucks, and accident vehicles. Call/WhatsApp 090-9971-1783 (9:00–19:00 daily)!'
        : '東京カー 野田市店（株式会社カアントレーディング）は、①厳選中古車の店頭・全国陸送販売、②USS・TAA・JUなど主要オークションからの直接仕入れ代行、③RoRo・コンテナ船での世界各国への輸出（FOB/CIF・JEVIC検査対応）、④乗用車・トラック・ダンプ・事故車の高価即現金買取を行っております。お気軽に 090-9971-1783 までお問い合わせください！';
    }
    if (/住所|場所|どこ|address|location|hours|営業時間|電話|phone/.test(low)) {
      return currentLang === 'en'
        ? 'Tokyo Car Noda Yard is at 57-2 Yokouchi, Noda-shi, Chiba. Open daily 9:00–19:00. TEL: 090-9971-1783 / 080-9835-4479.'
        : '東京カー 野田市店は「千葉県野田市横内57-2」にございます。毎日 9:00〜19:00 営業、お電話は 090-9971-1783 / 080-9835-4479 までお気軽にどうぞ！';
    }
    if (/陸送|delivery|transport|送料|県/.test(low)) {
      return currentLang === 'en'
        ? 'We deliver nationwide across Japan from Noda, Chiba! Check exact rates by prefecture on our Transport (陸送) tab.'
        : '千葉県野田市から日本全国へ陸送対応しております！「陸送」タブで都道府県別の料金をすぐにご確認いただけます。';
    }
    if (/輸出|export|ship|kenya|uganda|pakistan|uk|canada|australia|new zealand|cif|fob|roro|container/.test(low)) {
      return currentLang === 'en'
        ? 'We export worldwide via RoRo & Container (FOB/CIF) with JEVIC/QISJ inspection and USS/TAA/JU auction bidding! For example, 2026 estimates: Karachi RoRo ~$950 / Container ~$2,150; UK RoRo ~$1,650 / Container ~$3,200; Mombasa RoRo ~$1,250. Check the Export tab or WhatsApp 090-9971-1783!'
        : 'RoRo・コンテナ船での海外輸出（FOB/CIF、JEVIC検査、USS/TAA/JUオークション代行）に対応しております！2026年目安：パキスタンRoRo約$950、イギリスRoRo約$1,650、ケニアRoRo約$1,250〜。詳しくは輸出タブまたは 090-9971-1783 までどうぞ！';
    }
    if (!matches.length) {
      return currentLang === 'en'
        ? 'That exact vehicle is not in our yard stock right now, but we can buy it directly for you from major Japanese auctions (USS / TAA / JU)! Or ask anything about our services, export, or delivery — contact our agent via WhatsApp or 090-9971-1783.'
        : '現在こちらの車両は店頭在庫にございませんが、USS・TAA・JUなどの主要オークションからご希望に合わせて直接お取り寄せ（落札）が可能です！サービスや輸出・陸送についてのご質問も、担当エージェント（WhatsAppまたは 090-9971-1783）までお気軽にどうぞ。';
    }
    const show = matches.slice(0, 3);
    const lines = show.map((c) => `・${translateCarTitle(c)} (${c.year} / ${c.mileage} / ${c.fuel || ''} / ${c.transmission || ''} / 車検:${c.inspection || '-'} / ${c.totalPrice || c.basePrice || '応談'})`);
    return (currentLang === 'en' ? 'Here are matching cars in stock:\n' : '現在在庫中の関連車両と主な仕様はこちらです：\n') + lines.join('\n') + (currentLang === 'en' ? '\n\nNeed another model or feature details? Contact our agent via WhatsApp or 090-9971-1783 — we also source directly from Japanese auctions!' : '\n\n装備の詳細や、在庫にないお車もオークションからお探しできます！担当エージェント（WhatsApp / 090-9971-1783）までお気軽にどうぞ。');
  }

  function refreshAiChatLanguage() {
    const modal = document.getElementById('aiChatModal');
    if (!modal) return;
    const isEn = currentLang === 'en';
    const sub = modal.querySelector('#aiChatSub');
    const inp = modal.querySelector('#aiChatInput');
    const send = modal.querySelector('#aiChatSendBtn');
    const greet = modal.querySelector('#aiChatGreeting');
    if (sub) sub.textContent = isEn ? 'Ask about any car, price, shaken, delivery, or export!' : '在庫車・お支払総額・車検・陸送・輸出について何でもAIにご質問ください！';
    if (inp) inp.placeholder = isEn ? 'e.g. Any hybrid under ¥1,000,000?' : '例: 100万円以下のハイブリッドはありますか？';
    if (send) send.textContent = isEn ? 'Send' : '送信';
    if (greet) greet.textContent = isEn ? 'Hello! How can I help you find a car today?' : 'こんにちは！東京カーAIアシスタントです。お探しの車種やご予算、陸送費など何でもお聞きください。';
  }

  function ensureAiChatModal() {
    if (document.getElementById('aiChatModal')) return;
    const wrap = document.createElement('div');
    wrap.id = 'aiChatModal';
    wrap.className = 'modal-backdrop';
    wrap.innerHTML = `
      <div class="modal modal-sm" role="dialog" aria-modal="true" style="padding:22px;max-width:520px;">
        <button type="button" class="modal-close" id="closeAiChatModal" aria-label="Close">×</button>
        <h3 style="font-family:var(--font-display);font-size:18px;color:var(--text-heading);margin:0 0 6px;">🤖 Tokyo Car AI Assistant</h3>
        <p id="aiChatSub" style="font-size:12.5px;color:var(--text-secondary);margin:0 0 8px;"></p>
        <div class="ai-chat-msgs" id="aiChatMsgs">
          <div class="ai-msg bot" id="aiChatGreeting"></div>
        </div>
        <div style="display:flex;gap:8px;margin-top:8px;">
          <input type="text" id="aiChatInput" class="form-control">
          <button type="button" class="btn btn-primary btn-sm" id="aiChatSendBtn"></button>
        </div>
      </div>
    `;
    document.body.appendChild(wrap);
    wrap.addEventListener('click', (e) => { if (e.target === wrap) wrap.classList.remove('open'); });
    wrap.querySelector('#closeAiChatModal').addEventListener('click', () => wrap.classList.remove('open'));

    const sendMsg = async () => {
      const inp = wrap.querySelector('#aiChatInput');
      const box = wrap.querySelector('#aiChatMsgs');
      const text = (inp.value || '').trim();
      if (!text) return;
      inp.value = '';
      const uDiv = document.createElement('div');
      uDiv.className = 'ai-msg user';
      uDiv.textContent = text;
      box.appendChild(uDiv);

      const bDiv = document.createElement('div');
      bDiv.className = 'ai-msg bot';
      bDiv.textContent = '...';
      box.appendChild(bDiv);
      box.scrollTop = box.scrollHeight;

      const renderBotActions = (userText) => {
        const acts = document.createElement('div');
        acts.style.cssText = 'display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;';
        const waUrl = `https://wa.me/819099711783?text=${encodeURIComponent(userText)}`;
        acts.innerHTML = `
          <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm" style="padding:5px 10px;font-size:11.5px;">💬 WhatsApp</a>
          <a href="contact.html?mode=visit" class="btn btn-outline btn-sm" style="padding:5px 10px;font-size:11.5px;">📅 ${currentLang === 'en' ? 'Book Visit' : '来店・ビデオ予約'}</a>
          <a href="tel:09099711783" class="btn btn-outline btn-sm" style="padding:5px 10px;font-size:11.5px;">📞 090-9971-1783</a>
          <a href="inventory.html" class="btn btn-outline btn-sm" style="padding:5px 10px;font-size:11.5px;">🚗 ${currentLang === 'en' ? 'Inventory' : '在庫を見る'}</a>
        `;
        bDiv.appendChild(acts);
      };

      try {
        const ctrl = new AbortController();
        const tid = setTimeout(() => ctrl.abort(), 15000);
        if (!window._aiChatHistory) window._aiChatHistory = [];
        const res = await fetch('https://gills-darkroom-lint.ngrok-free.dev/api/public-chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'ngrok-skip-browser-warning': 'true' },
          body: JSON.stringify({ message: text, lang: currentLang, history: window._aiChatHistory }),
          signal: ctrl.signal
        });
        clearTimeout(tid);
        if (res.ok) {
          const d = await res.json();
          const rep = d.reply || localAiFallbackReply(text);
          bDiv.textContent = rep;
          window._aiChatHistory.push({ role: 'user', text }, { role: 'assistant', text: rep });
          if (window._aiChatHistory.length > 16) window._aiChatHistory = window._aiChatHistory.slice(-16);
        } else {
          bDiv.textContent = localAiFallbackReply(text);
        }
      } catch {
        bDiv.textContent = localAiFallbackReply(text);
      }
      renderBotActions(text);
      box.scrollTop = box.scrollHeight;
    };
    wrap.querySelector('#aiChatSendBtn').addEventListener('click', sendMsg);
    wrap.querySelector('#aiChatInput').addEventListener('keydown', (e) => { if (e.key === 'Enter') sendMsg(); });
  }

  function openAiChatModal() {
    ensureAiChatModal();
    refreshAiChatLanguage();
    document.getElementById('aiChatModal').classList.add('open');
    setTimeout(() => document.getElementById('aiChatInput')?.focus(), 100);
  }

  function initFloatingChat() {
    if (document.getElementById('floatingChatWrap')) return;
    const wrap = document.createElement('div');
    wrap.id = 'floatingChatWrap';
    wrap.className = 'floating-chat-wrap';
    wrap.innerHTML = `
      <div class="floating-chat-menu" id="floatingChatMenu">
        <button type="button" id="openAiChatMenuBtn" style="display:flex;align-items:center;gap:8px;padding:9px 12px;border-radius:10px;background:rgba(212,175,90,0.2);border:1px solid rgba(212,175,90,0.45);color:var(--gold-light,#f3d68a);font-size:13px;font-weight:700;cursor:pointer;text-align:left;">🤖 AIに質問する / Ask AI</button>
        <a href="https://wa.me/819099711783" target="_blank" rel="noopener noreferrer">💬 WhatsApp (090-9971-1783)</a>
        <a href="contact.html?mode=visit" data-i18n="btn_book_visit">📅 現車確認・商談予約</a>
        <a href="tel:09099711783">📞 090-9971-1783</a>
      </div>
      <button type="button" class="floating-chat-btn" id="floatingChatBtn">🤖 AI・WhatsApp / <span data-i18n="nav_contact">お問い合わせ</span></button>
    `;
    document.body.appendChild(wrap);
    wrap.querySelector('#openAiChatMenuBtn').addEventListener('click', () => {
      wrap.querySelector('#floatingChatMenu').classList.remove('open');
      openAiChatModal();
    });
    wrap.querySelector('#floatingChatBtn').addEventListener('click', (e) => {
      e.stopPropagation();
      wrap.querySelector('#floatingChatMenu').classList.toggle('open');
    });
    document.addEventListener('click', () => wrap.querySelector('#floatingChatMenu')?.classList.remove('open'));
  }

  // ==================== BOOT ====================
  document.addEventListener('DOMContentLoaded', () => {
    document.addEventListener('click', (e) => {
      const openBtn = e.target.closest('[data-open-vehicle]');
      if (openBtn) {
        openVehicleModal(openBtn.getAttribute('data-open-vehicle'));
        return;
      }
      const cmpBtn = e.target.closest('[data-compare-id]');
      if (cmpBtn) {
        toggleCompareId(cmpBtn.getAttribute('data-compare-id'));
        return;
      }
    });
    initNavigation();
    initSlideshow();
    initQuickFilter();
    initForms();
    initFloatingChat();
    document.getElementById('navCompareBtn')?.addEventListener('click', openCompareModal);
    applyLanguage(currentLang);
    updateCompareBadge();
    loadCarSensorData();
  });
})();
