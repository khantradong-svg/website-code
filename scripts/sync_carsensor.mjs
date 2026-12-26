#!/usr/bin/env node
// ============================================================
// CarSensor Stock Sync Script — 東京カー (株式会社カアントレーディング)
// Fetches public CarSensor shop inventory and writes data/cars.json.
// Requires Node.js 18+ (uses built-in fetch; zero npm dependencies).
//
// Usage:
//   node scripts/sync_carsensor.mjs
//   node scripts/sync_carsensor.mjs --from-file /tmp/carsensor.html
//   node scripts/sync_carsensor.mjs --with-details
// ============================================================

import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SHOP_URL = process.env.CARSENSOR_SHOP_URL || 'https://www.carsensor.net/shop/chiba/318342003/stocklist/';
const BASE_ORIGIN = 'https://www.carsensor.net';
const MAX_PAGES = 10;

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUTPUT_PATH = path.resolve(__dirname, '..', 'data', 'cars.json');

const HEADERS = {
  'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
  'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
  'Accept-Language': 'ja,en-US;q=0.9,en;q=0.8'
};

function decodeEntities(str = '') {
  return str
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCharCode(parseInt(h, 16)));
}

function stripTags(html = '') {
  return decodeEntities(html.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
}

function normalizeUrl(raw = '') {
  const url = raw.trim();
  if (!url) return '';
  if (url.startsWith('//')) return `https:${url}`;
  if (url.startsWith('/')) return `${BASE_ORIGIN}${url}`;
  return url;
}

function parsePriceToYen(text = '') {
  const clean = text.replace(/[\s,]/g, '');
  if (!clean || /応談|ASK|要問|未定/i.test(clean)) return null;
  const manMatch = clean.match(/(\d+(?:\.\d+)?)万/);
  if (manMatch) return Math.round(Number(manMatch[1]) * 10000);
  const yenMatch = clean.match(/(\d+)円/);
  if (yenMatch) return Number(yenMatch[1]);
  return null;
}

function parseMileageToKm(text = '') {
  const clean = text.replace(/[\s,]/g, '');
  if (!clean || /不明|---|−|ー/.test(clean)) return null;
  const manMatch = clean.match(/(\d+(?:\.\d+)?)万/);
  if (manMatch) return Math.round(Number(manMatch[1]) * 10000);
  const kmMatch = clean.match(/(\d+(?:\.\d+)?)km/i);
  if (kmMatch) return Math.round(Number(kmMatch[1]));
  return null;
}

function inferFuelType({ maker = '', title = '', bodyType = '', displacement = '' }) {
  const hay = `${maker} ${title} ${bodyType}`.replace(/[ー−―‐]/g, '-');
  if (/プラグインハイブリッド|\bPHV\b|\bPHEV\b/i.test(hay)) return 'PHEV';
  if (/ディーゼル|ディ-ゼル|Dタ-ボ|\bXD\b|\bD4\b|クリーンディーゼル/i.test(hay)) return 'ディーゼル';
  if (/日野|三菱ふそう|いすゞ|UDトラックス|プロフィア|スーパーグレート|ギガ|フォワード|クオン|大型ダンプ|トラック/.test(hay)) {
    return 'ディーゼル';
  }
  if (/ハイブリッド|\bHYBRID\b|\bHEV\b|\bHV\b|プリウス|アクア|e-POWER|e:HEV/i.test(hay)) return 'ハイブリッド';
  if (/電気自動車|\bBEV\b|日産リーフ|リーフ\s|サクラ|bZ4X/i.test(hay)) return 'EV';
  if (displacement && /^0\s*cc$/i.test(displacement.trim())) return 'EV';
  return 'ガソリン';
}

function extractPriceBlock(chunk, classPrefix) {
  const m = chunk.match(new RegExp(`class="${classPrefix}__price"[^>]*>([\\s\\S]*?)</p>`));
  if (!m) return { text: '', yen: null };
  const text = stripTags(m[1]).replace(/\s+/g, '');
  return { text, yen: parsePriceToYen(text) };
}

function extractSpecBox(chunk, label) {
  const re = new RegExp(
    `class="specWrap__box__title"[^>]*>\\s*${label}\\s*</p>([\\s\\S]*?)</div>`,
    'i'
  );
  const m = chunk.match(re);
  if (!m) return { main: '', sub: '', full: '' };
  const ps = [...m[1].matchAll(/<p[^>]*>([\s\S]*?)<\/p>/g)].map((x) => stripTags(x[1])).filter(Boolean);
  return {
    main: ps[0] || '',
    sub: ps.slice(1).join(''),
    full: ps.join(' ').trim()
  };
}

function parseListingPage(html) {
  const parts = html.split(/class="caset\s+js_stock_list_cassette"/).slice(1);
  const cars = [];
  const seenIds = new Set();

  for (const chunk of parts) {
    const idMatch = chunk.match(/id="([A-Z0-9]+)_cas"/i);
    const linkMatch = chunk.match(/href="(\/usedcar\/detail\/([A-Z0-9]+)\/index\.html)"/i);
    const id = (idMatch && idMatch[1]) || (linkMatch && linkMatch[2]) || '';
    if (!id || seenIds.has(id)) continue;
    seenIds.add(id);

    const url = linkMatch
      ? normalizeUrl(linkMatch[1])
      : `${BASE_ORIGIN}/usedcar/detail/${id}/index.html`;

    const makerMatch = chunk.match(/class="casetMedia__body__maker"[^>]*>([\s\S]*?)<\/p>/);
    const maker = makerMatch ? stripTags(makerMatch[1]) : '';

    const titleMatch = chunk.match(/class="casetMedia__body__title"[^>]*>[\s\S]*?<a[^>]*>([\s\S]*?)<\/a>/);
    const rawTitle = titleMatch ? stripTags(titleMatch[1]) : '';

    // Keep clean concise card title plus full raw title
    const fullTitle = [maker, rawTitle].filter(Boolean).join(' ').trim();
    const shortModel = rawTitle.split(/\s{2,}/)[0].trim() || rawTitle;
    const displayTitle = shortModel.length > 52 ? `${shortModel.slice(0, 52)}…` : shortModel;

    // Image URL: prefer data-original or noscript img src; upgrade M -> L for crisp card display
    const origImgMatch = chunk.match(/data-original="([^"]+)"/);
    const noscriptImgMatch = chunk.match(/<noscript>[\s\S]*?<img[^>]+src="([^"]+)"/);
    const thumbnailUrl = normalizeUrl((origImgMatch && origImgMatch[1]) || (noscriptImgMatch && noscriptImgMatch[1]) || '');
    const imageUrl = thumbnailUrl.replace(/_(\d{3})M\.(jpe?g|png)$/i, '_$1L.$2');

    // Specs list (bodyType, transmission, color, etc.)
    const specDivMatch = chunk.match(/class="casetMedia__body__spec"[^>]*>([\s\S]*?)<\/div>/);
    const specItems = specDivMatch
      ? [...specDivMatch[1].matchAll(/<p[^>]*>([\s\S]*?)<\/p>/g)].map((x) => stripTags(x[1])).filter(Boolean)
      : [];

    const bodyType = specItems[0] || '';
    const transmission = specItems.find((s) => /AT|MT|CVT|DCT|AGS|無段/i.test(s)) || specItems[1] || '';
    const color = specItems[2] || '';

    // Side spec boxes
    const yearBox = extractSpecBox(chunk, '年式');
    const mileageBox = extractSpecBox(chunk, '走行距離');
    const displacementBox = extractSpecBox(chunk, '排気量');
    const inspectionBox = extractSpecBox(chunk, '車検有無');
    const repairBox = extractSpecBox(chunk, '修復歴');

    const yearNum = /^\d{4}$/.test(yearBox.main) ? Number(yearBox.main) : null;
    const mileageText = `${mileageBox.main}${mileageBox.sub}`.replace(/\s+/g, '') || '−';
    const displacement = `${displacementBox.main}${displacementBox.sub}`.replace(/\s+/g, '') || '';

    // Prices
    const total = extractPriceBlock(chunk, 'totalPrice');
    const base = extractPriceBlock(chunk, 'basePrice');

    const fuel = inferFuelType({ maker, title: rawTitle, bodyType, displacement });

    cars.push({
      id,
      maker,
      title: displayTitle || fullTitle,
      fullTitle,
      imageUrl,
      thumbnailUrl,
      year: yearNum ? String(yearNum) : yearBox.main || '−',
      yearRaw: yearBox.full || yearBox.main || '−',
      mileage: mileageText,
      mileageKm: parseMileageToKm(mileageText),
      transmission: transmission || '−',
      fuel,
      bodyType,
      color,
      displacement,
      inspection: inspectionBox.full || '−',
      repairHistory: repairBox.main || '−',
      basePrice: base.text || '応談',
      basePriceYen: base.yen,
      totalPrice: total.text || base.text || '応談',
      totalPriceYen: total.yen ?? base.yen,
      url
    });
  }

  // Detect next-page link (when shop exceeds 1 page / 30 listings)
  let nextUrl = null;
  const nextBtnMatch = html.match(/<button[^>]*pager__btn__next[^>]*onclick="[^"]*location\.href='([^']+)'/i);
  const nextLinkMatch = html.match(/<a[^>]+href="([^"]+)"[^>]*>\s*次へ\s*<\/a>/i);
  if (nextBtnMatch && nextBtnMatch[1]) {
    nextUrl = normalizeUrl(nextBtnMatch[1]);
  } else if (nextLinkMatch && nextLinkMatch[1]) {
    nextUrl = normalizeUrl(nextLinkMatch[1]);
  }

  return { cars, nextUrl };
}

async function fetchText(url) {
  const res = await fetch(url, { headers: HEADERS, redirect: 'follow' });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} fetching ${url}`);
  }
  return await res.text();
}

async function fetchDetailInfo(url, mainImg) {
  const info = { fuel: null, gallery: [] };
  try {
    const html = await fetchText(url);
    const m = html.match(/<th[^>]*>\s*燃料\s*<\/th>\s*<td[^>]*>([\s\S]*?)<\/td>/i);
    if (m) info.fuel = stripTags(m[1]);
    const gallery = [];
    if (mainImg) gallery.push(mainImg);
    const mlMatches = html.match(/https:\/\/ccsrpcml\.carsensor\.net\/CSphoto\/ml\/[^\s"'<>]+?\/U[A-Za-z0-9]+_\d+_\d+\.jpg/gi) || [];
    for (const u of mlMatches) {
      if (!gallery.includes(u)) gallery.push(u);
      if (gallery.length >= 20) break;
    }
    info.gallery = gallery;
  } catch (err) {
    console.warn(`Warning: detail fetch failed for ${url}: ${err.message}`);
  }
  return info;
}

async function main() {
  const args = process.argv.slice(2);
  const fromFileIdx = args.indexOf('--from-file');
  const fromFile = fromFileIdx !== -1 ? args[fromFileIdx + 1] : null;
  const withDetails = args.includes('--with-details');

  let allCars = [];
  const seenIds = new Set();

  if (fromFile) {
    console.log(`Reading HTML from local file: ${fromFile}`);
    const html = await readFile(fromFile, 'utf8');
    const { cars } = parseListingPage(html);
    allCars = cars;
  } else {
    let url = SHOP_URL;
    let page = 1;
    while (url && page <= MAX_PAGES) {
      console.log(`Fetching page ${page}: ${url}`);
      const html = await fetchText(url);
      const { cars, nextUrl } = parseListingPage(html);
      for (const car of cars) {
        if (!seenIds.has(car.id)) {
          seenIds.add(car.id);
          allCars.push(car);
        }
      }
      if (!nextUrl || nextUrl === url) break;
      url = nextUrl;
      page += 1;
    }
  }

  if (allCars.length === 0) {
    throw new Error('No cars parsed from CarSensor page. Aborting so data/cars.json is not overwritten with empty data.');
  }

  if (withDetails && !fromFile) {
    console.log(`Fetching exact fuel type and gallery from ${allCars.length} detail pages...`);
    for (const car of allCars) {
      const info = await fetchDetailInfo(car.url, car.imageUrl);
      if (info.fuel) car.fuel = info.fuel;
      if (info.gallery && info.gallery.length) car.gallery = info.gallery;
      await new Promise((r) => setTimeout(r, 350));
    }
  }

  const payload = {
    shopUrl: SHOP_URL,
    count: allCars.length,
    lastSynced: new Date().toISOString(),
    cars: allCars
  };

  await mkdir(path.dirname(OUTPUT_PATH), { recursive: true });
  await writeFile(OUTPUT_PATH, JSON.stringify(payload, null, 2) + '\n', 'utf8');

  console.log(`Saved ${allCars.length} car(s) to ${OUTPUT_PATH}`);
}

main().catch((err) => {
  console.error('CarSensor sync failed:', err);
  process.exit(1);
});
