// ============================================================
// Central Editable Data — Tokyo Car (東京カー 野田市店)
// Update company details, exchange rates, vehicles, auction lots,
// and export destination rules here. Changes apply site-wide.
// ============================================================

window.SITE_DATA = {
  company: {
    brandJa: "東京カー 野田市店",
    brandEn: "Tokyo Car Noda",
    legalJa: "株式会社カアントレーディング",
    legalEn: "Khan Trading Co., Ltd.",
    locationJa: "千葉県野田市横内５７−２",
    locationEn: "57-2 Yokouchi, Noda, Chiba, Japan",
    phone1: "090-9971-1783",
    phone2: "080-9835-4479",
    email: "tokyo_car_dealer@yahoo.co.jp",
    hoursJa: "毎日 9:00〜19:00（ご来店前にご連絡ください）",
    hoursEn: "Daily 9:00 – 19:00 JST (Please call ahead for yard visits)",
    taglineJa: "安くて良い車が宜しければ東京カー",
    taglineEn: "Quality Used Cars & Trucks at Honest Prices"
  },

  // Approximate reference rates from JPY (update anytime)
  currencies: {
    JPY: { symbol: "¥", rate: 1, label: "JPY ¥" },
    USD: { symbol: "$", rate: 0.0066, label: "USD $" },
    GBP: { symbol: "£", rate: 0.0052, label: "GBP £" },
    KES: { symbol: "KSh ", rate: 0.85, label: "KES" }
  },

  // Featured vehicles — STRICTLY single-vehicle photos only (no wide yard/lot shots)
  // NOTE: Specs/prices below are editable sample values — update freely!
  vehicles: [
    {
      id: "tc-bmw-x1",
      featured: true,
      popular: true,
      isNew: true,
      make: "BMW",
      model: "BMW X1 xDrive18d 4WD Diesel",
      modelJa: "BMW X1 xDrive18d ディーゼルターボ 4WD",
      year: 2017,
      priceJpy: 0,
      mileageKm: 69550,
      bodyType: "SUV",
      transmission: "AT",
      fuel: "Diesel",
      engine: "2,000cc",
      colorJa: "アルピンホワイト",
      colorEn: "Alpine White",
      grade: "xDrive18d",
      chassis: "WBAHT920605J63294",
      status: "in_stock",
      images: [
        "images%20for%20the%20website/bmw-x1/1.jpeg",
        "images%20for%20the%20website/bmw-x1/2.jpeg",
        "images%20for%20the%20website/bmw-x1/3.jpeg",
        "images%20for%20the%20website/bmw-x1/4.jpeg",
        "images%20for%20the%20website/bmw-x1/5.jpeg",
        "images%20for%20the%20website/bmw-x1/6.jpeg",
        "images%20for%20the%20website/bmw-x1/7.jpeg",
        "images%20for%20the%20website/bmw-x1/8.jpeg",
        "images%20for%20the%20website/bmw-x1/9.jpeg",
        "images%20for%20the%20website/bmw-x1/10.jpeg",
        "images%20for%20the%20website/bmw-x1/11.jpeg",
        "images%20for%20the%20website/bmw-x1/12.jpeg",
        "images%20for%20the%20website/bmw-x1/13.jpeg",
        "images%20for%20the%20website/bmw-x1/14.jpeg",
        "images%20for%20the%20website/bmw-x1/15.jpeg",
        "images%20for%20the%20website/bmw-x1/16.jpeg",
        "images%20for%20the%20website/bmw-x1/17.jpeg",
        "images%20for%20the%20website/bmw-x1/18.jpeg",
        "images%20for%20the%20website/bmw-x1/19.jpeg"
      ],
      notesJa: "2017年式 BMW X1 xDrive18d ディーゼルターボ 4WD。純正ナビ・フルセグTV・バックカメラ・ETC・パワーバックドア・LEDヘッドライト装備。",
      notesEn: "2017 BMW X1 xDrive18d 4WD Diesel Turbo. Factory Navi, TV, Rear Camera, ETC, Power Tailgate, LED Headlights."
    },
    {
      id: "tc-001",
      featured: true,
      popular: true,
      isNew: true,
      make: "Toyota",
      model: "Prius HEV (60 Series)",
      modelJa: "トヨタ プリウス HEV (60系)",
      year: 2023,
      priceJpy: 2680000,
      mileageKm: 18500,
      bodyType: "Hatchback",
      transmission: "CVT",
      fuel: "Hybrid",
      engine: "1,800cc / 2,000cc",
      colorJa: "パールホワイト",
      colorEn: "Pearl White",
      grade: "4.5 / A",
      chassis: "6AA-ZVW60",
      status: "in_stock",
      images: [
        "images%20for%20the%20website/18.jpeg",
        "images%20for%20the%20website/19.jpeg",
        "images%20for%20the%20website/20.jpeg",
        "images%20for%20the%20website/26.jpeg"
      ],
      notesJa: "最新60系プリウス。低燃費ハイブリッド・ブラックホイール・内外装美車。",
      notesEn: "Latest 60-series Prius HEV in pearl white. Excellent fuel economy, clean interior & exterior."
    },
    {
      id: "tc-002",
      featured: true,
      popular: true,
      isNew: true,
      make: "Toyota",
      model: "Alphard 30 Aero Edition",
      modelJa: "トヨタ アルファード 30系 エアロ",
      year: 2016,
      priceJpy: 2450000,
      mileageKm: 72000,
      bodyType: "Minivan",
      transmission: "CVT",
      fuel: "Petrol",
      engine: "2,500cc",
      colorJa: "パールホワイト",
      colorEn: "Pearl White",
      grade: "4.0 / B",
      chassis: "DBA-AGH30W",
      status: "in_stock",
      images: [
        "images%20for%20the%20website/21.jpeg",
        "images%20for%20the%20website/22.jpeg",
        "images%20for%20the%20website/23.jpeg"
      ],
      notesJa: "社外アルミ・フルエアロ・スモークテール装着。ファミリーやVIP送迎・輸出にも大人気。",
      notesEn: "Full aero body kit, aftermarket alloys, and smoked tail lamps. Popular for families & export."
    },
    {
      id: "tc-003",
      featured: true,
      popular: true,
      isNew: true,
      make: "Nissan",
      model: "Note NISMO (E12)",
      modelJa: "日産 ノート NISMO (E12)",
      year: 2016,
      priceJpy: 790000,
      mileageKm: 64000,
      bodyType: "Hatchback",
      transmission: "CVT",
      fuel: "Petrol",
      engine: "1,200cc",
      colorJa: "ブラック / レッドアクセント",
      colorEn: "Black / Red Accent",
      grade: "4.0 / B",
      chassis: "DBA-E12",
      status: "in_stock",
      images: [
        "images%20for%20the%20website/24.jpeg",
        "images%20for%20the%20website/25.jpeg"
      ],
      notesJa: "専用NISMOエアロ・レッドミラー・アルミホイール装備。スポーティで維持費もお手頃。",
      notesEn: "Factory NISMO styling with red mirror caps and alloy wheels. Sporty and economical."
    },
    {
      id: "tc-004",
      featured: false,
      popular: true,
      isNew: false,
      make: "Toyota",
      model: "Prius Alpha 1.8 S",
      modelJa: "トヨタ プリウスα 1.8 S",
      year: 2012,
      priceJpy: 636000,
      mileageKm: 81000,
      bodyType: "Minivan",
      transmission: "CVT",
      fuel: "Hybrid",
      engine: "1,797cc (2ZR-FXE)",
      colorJa: "シルバーメタリック",
      colorEn: "Silver Metallic",
      grade: "4.0 / B",
      chassis: "DAA-ZVW41W",
      status: "in_stock",
      images: [
        "https://ccsrpcma.carsensor.net/CSphoto/bkkn/736/149/U00053736149/U00053736149_002L.JPG"
      ],
      notesJa: "純正ナビ・フルセグTV・バックカメラ・ETC・LEDヘッドライト装備のハイブリッドワゴン。",
      notesEn: "Hybrid wagon equipped with factory navigation, rear camera, ETC, and LED headlights."
    },
    {
      id: "tc-005",
      featured: false,
      popular: true,
      isNew: false,
      make: "Mazda",
      model: "CX-5 2.2 XD Diesel Turbo",
      modelJa: "マツダ CX-5 2.2 XD ディーゼルターボ",
      year: 2012,
      priceJpy: 650000,
      mileageKm: 63000,
      bodyType: "SUV",
      transmission: "6AT",
      fuel: "Diesel",
      engine: "2,200cc",
      colorJa: "ブルーメタリック",
      colorEn: "Blue Metallic",
      grade: "4.0 / B",
      chassis: "LDA-KE2FW",
      status: "in_stock",
      images: [
        "https://ccsrpcma.carsensor.net/CSphoto/bkkn/644/907/U00053644907/U00053644907_002L.JPG"
      ],
      notesJa: "力強いクリーンディーゼルSUV。ナビ・地デジ・バックカメラ・クルコン・ETC・修復歴なし。",
      notesEn: "Strong clean-diesel SUV with navigation, rear camera, cruise control, ETC, and no repair history."
    },
    {
      id: "tc-006",
      featured: false,
      popular: true,
      isNew: false,
      make: "Nissan",
      model: "X-Trail 2.0 20GT Diesel Turbo 4WD",
      modelJa: "日産 エクストレイル 2.0 20GT ディーゼル 4WD",
      year: 2011,
      priceJpy: 598000,
      mileageKm: 140000,
      bodyType: "SUV",
      transmission: "6AT",
      fuel: "Diesel",
      engine: "2,000cc",
      colorJa: "ブリリアントホワイトパール",
      colorEn: "Pearl White",
      grade: "3.5 / B",
      chassis: "LDA-DNT31",
      status: "in_stock",
      images: [
        "https://ccsrpcma.carsensor.net/CSphoto/bkkn/094/336/U00055094336/U00055094336_001L.JPG"
      ],
      notesJa: "ワンオーナー車・4WDディーゼルターボ。ナビ・クルーズコントロール・バックカメラ・純正18アルミ。",
      notesEn: "One-owner 4WD diesel turbo SUV with navigation, cruise control, rear camera, and 18-inch alloys."
    }
  ],

  // Destination guide & cost estimator parameters
  destinations: [
    { code: "KE", nameJa: "ケニア", nameEn: "Kenya", port: "Mombasa", maxAge: 8, drive: "RHD", roroUsd: 1350, containerUsd: 2450, transitDays: "28–38", inspection: "JEVIC / QISJ Required" },
    { code: "UG", nameJa: "ウガンダ", nameEn: "Uganda", port: "Mombasa (Transit)", maxAge: 15, drive: "RHD", roroUsd: 1400, containerUsd: 2550, transitDays: "32–42", inspection: "JEVIC Recommended" },
    { code: "TZ", nameJa: "タンザニア", nameEn: "Tanzania", port: "Dar es Salaam", maxAge: 10, drive: "RHD", roroUsd: 1450, containerUsd: 2600, transitDays: "30–40", inspection: "TBS Inspection" },
    { code: "GB", nameJa: "イギリス", nameEn: "United Kingdom", port: "Southampton / Bristol", maxAge: 99, drive: "RHD", roroUsd: 1850, containerUsd: 3100, transitDays: "40–55", inspection: "IVA (under 10 yrs)" },
    { code: "CA", nameJa: "カナダ", nameEn: "Canada", port: "Vancouver", maxAge: 99, minAge: 15, drive: "RHD/LHD", roroUsd: 1650, containerUsd: 2950, transitDays: "14–22", inspection: "15-Year Rule Applies" },
    { code: "NZ", nameJa: "ニュージーランド", nameEn: "New Zealand", port: "Auckland", maxAge: 99, drive: "RHD", roroUsd: 1500, containerUsd: 2700, transitDays: "18–26", inspection: "Biosecurity / ESC Rules" },
    { code: "AU", nameJa: "オーストラリア", nameEn: "Australia", port: "Brisbane / Melbourne", maxAge: 99, drive: "RHD", roroUsd: 1550, containerUsd: 2800, transitDays: "16–24", inspection: "SEVS / 25-Year Rule" },
    { code: "PK", nameJa: "パキスタン", nameEn: "Pakistan", port: "Karachi", maxAge: 3, drive: "RHD", roroUsd: 1250, containerUsd: 2250, transitDays: "22–32", inspection: "Personal Baggage / Gift Scheme" }
  ],

  news: [
    {
      date: "2026-12-20",
      tagJa: "新着入庫",
      tagEn: "New Arrival",
      titleJa: "60系プリウス HEV・30系アルファード・ノートNISMOが入庫しました",
      titleEn: "Toyota Prius HEV (60), Alphard 30 Aero & Note NISMO just arrived",
      descJa: "野田市店の展示場にて実車をご覧いただけます。お見積り・試乗のご予約は電話またはメールにて承ります。",
      descEn: "All three units are ready for viewing at our Noda yard in Chiba. Contact us for a free quote or inspection."
    },
    {
      date: "2026-12-12",
      tagJa: "買取強化",
      tagEn: "Buyback",
      titleJa: "ダンプ・トラック・事故車・不動車の高価即現金買取を強化中",
      titleEn: "Instant Cash Buyback for Trucks, Dump Trucks & Non-Running Cars",
      descJa: "どんなお車でも査定無料。名義変更や廃車手続きまでスピーディにサポートいたします。",
      descEn: "Free appraisal for any vehicle condition. We also handle deregistration and paperwork promptly."
    },
    {
      date: "2026-12-03",
      tagJa: "海外輸出",
      tagEn: "Export",
      titleJa: "ケニア・ウガンダ・タンザニア向けRoRo船スケジュールのご案内",
      titleEn: "Monthly RoRo Shipping Updates to East Africa & Worldwide Ports",
      descJa: "横浜・川崎港からの定期便でスムーズな海外輸出を手配。輸出前検査や書類作成もお任せください。",
      descEn: "Regular sailings from Yokohama & Kawasaki ports with full pre-shipment inspection and export docs."
    }
  ],

  faqs: [
    {
      qJa: "中古車以外のトラックや建機・ダンプカーも購入・買取できますか？",
      qEn: "Can I buy or sell trucks, dump trucks, and construction machinery?",
      aJa: "はい、乗用車だけでなく軽自動車・商用バン・ダンプ・トラック・重機・中古パーツまで幅広く取り扱っています。事故車・不動車も高価現金買取可能です。",
      aEn: "Yes! Along with passenger cars, we handle vans, dump trucks, commercial trucks, construction machinery, and parts. We also buy accident-damaged and non-running vehicles for cash."
    },
    {
      qJa: "USS・TAA・JUなどオークション代行は利用できますか？",
      qEn: "Do you offer direct bidding at USS, TAA, and JU auctions?",
      aJa: "可能です。ご希望の車種・予算・年式・走行距離をお知らせいただければ、全国主要オークションから条件に合う車両をご提案・出品票確認のうえ入札代行いたします。",
      aEn: "Yes. Share your target model, budget, year, and mileage, and we will shortlist vehicles from major Japanese auctions, translate inspection sheets, and bid on your behalf."
    },
    {
      qJa: "海外輸出（RoRo船・コンテナ船）の支払い方法と納期は？",
      qEn: "How do payment and shipping timelines work for overseas export?",
      aJa: "銀行振込（T/T）などに対応しております。ご入金確認後、輸出抹消・検査（必要な国）・船積みを手配し、出港から約2〜6週間で現地港に到着します（仕向国により異なります）。",
      aEn: "We accept bank wire transfer (T/T). After payment clears, we arrange deregistration, required inspections, and shipping. Transit times typically range from 2 to 6 weeks depending on destination."
    },
    {
      qJa: "野田市店の展示車を見に行くには予約が必要ですか？",
      qEn: "Do I need an appointment to visit the Noda yard in Chiba?",
      aJa: "急なご来店にも対応できるよう努めておりますが、在庫移動や外出中の場合があるため、090-9971-1783 または 080-9835-4479 へ事前のご連絡をおすすめしております。",
      aEn: "Walk-ins are welcome when staff are on site, but we recommend calling 090-9971-1783 or 080-9835-4479 ahead so we can prepare the car and greet you."
    },
    {
      qJa: "見積もりや輸入規制の相談は無料ですか？",
      qEn: "Are quotes and import rule consultations free?",
      aJa: "はい、国内購入・買取査定・海外輸出の見積もりや仕向国の年式規制のご相談はすべて無料です。お気軽にお問い合わせください。",
      aEn: "Yes, all quotes, buyback appraisals, and destination import eligibility consultations are completely free."
    }
  ]
};
