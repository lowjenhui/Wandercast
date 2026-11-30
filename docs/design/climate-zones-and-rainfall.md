# Design: Climate zones and rainfall (split monsoon, China, Japan, Hokkaido)

Status: **built 22 Oct 2026** (all four parts). The ERA5 grid for 45°S–55°N, 60–155°E landed 22 Oct 2026 at 18:36 and all its tests pass.

## Goal

Rate and show weather by climate zone instead of by country or capital. The old GPCP 2.5° grid smeared Sri Lanka (Colombo vs Trinco in July: 80 vs 48 mm, so "fairly dry everywhere"), and the ratings map coloured whole countries by the capital.

Code and data: `src/data/climateZones.json`, then `npm run climate-zones -- <NE admin-1 geojson>`, then `public/climate-zones.json`. Rainfall grid: `scripts/build-rainfall-era5.py`, then `public/rainfall-asia.*`.

## Decisions

### Two-monsoon countries

| # | Topic | Decision | The user's words / reason |
|---|---|---|---|
| 1 | Ratings map | Climate zones, each rated from one city with the existing scale, on Right now and Your dates. | — |
| 2 | Countries done | LK, MY, TH, VN, PH, then TW, AU, ID, IN (32 zones). AU states are cut by latitude via "parts". Ambon uses "cityAt". | — |
| 3 | Order | TW → AU → ID → IN, then discuss China. | The user chose the order. |
| 4 | Zone with no stored city | Shows no data, never the capital colour. | — |
| 5 | Rainfall map | Monsoon footprints via `zones` on `MonsoonRegime`. Sri Lanka has 4 regimes. | — |
| 6 | Popover | "Two rainy sides" strips in the rainfall popover. | — |
| 7 | ERA5 grid | ERA5 grid for Asia and Australia, used from regional zoom. | — |

### China

China is split by temperature and rain timing (no opposite monsoons).

| # | Topic | Decision | The user's words / reason |
|---|---|---|---|
| 8 | Nine zones | Northeast (Harbin); North China plain (Beijing, incl. Shaanxi); Northwest and Inner Mongolia (Lanzhou); Tibetan plateau (Lhasa; Tibet + Qinghai); Yangtze and east (Shanghai; incl. Hubei, Hunan, Jiangxi, Anhui); Sichuan basin and Guizhou (Chengdu); Yunnan (Kunming); South coast (Guangzhou; Guangdong, Guangxi, Fujian); Hainan (Sanya). | — |
| 9 | New via places | Jiuzhaigou (via Chengdu, road 8–10 h), Yangshuo (via Guangzhou, rail 2.5–3 h), Zhangye (via Lanzhou, rail 3–4 h), Xishuangbanna/Jinghong (via Kunming, rail 3.5–4 h). | — |
| 10 | Rainfall regimes | Plum rains → Yangtze footprint. New: South China pre-summer rains (Apr–Jun), North China rainy season (Jul–Aug, north + northeast), Yunnan wet season, Hainan wet season (May–Oct), plateau summer rains. | — |
| 11 | HK and Macau | Stay separate countries. | — |

### Japan

Japan is split by the winter monsoon (Sea of Japan snow vs dry Pacific side) and rainy-season timing.

| # | Topic | Decision | The user's words / reason |
|---|---|---|---|
| 12 | Five zones | Hokkaido (Sapporo); Sea of Japan coast (Kanazawa; JP-02, 05, 06, 15–18, 31, 32); Pacific side and Inland Sea (Tokyo, default); Kyushu (Fukuoka; JP-40–46); Okinawa (Okinawa/Naha; JP-47). | — |
| 13 | New via place | Kanazawa via Tokyo, Hokuriku shinkansen about 2.5–3 h (rail). | — |
| 14 | Takayama | Declined as a via place. | — |
| 15 | Rainfall | The ea-meiyu footprint adds jp-pacific, jp-kyushu, jp-japansea. New "Sea of Japan winter snow" (Dec–Feb; jp-japansea + jp-hokkaido) and "Okinawa rainy season" (May–Jun). | — |
| 16 | Accepted limits | North Kyoto/Hyogo coasts and north Gifu (Takayama) count as Pacific side (whole prefectures). | Accepted. |

### Hokkaido summer rainfall

The user is planning a summer Hokkaido trip and wants the rainfall map to show which areas are wetter.

| # | Topic | Decision | The user's words / reason |
|---|---|---|---|
| 17 | Bigger ERA5 area | Resubmit the queued CDS job with area N 55, W 60, S −45, E 155 (Hokkaido, Harbin, Sakhalin, all of Australia; about 3.7 MB). | — |
| 18 | "Rain around here" | In the pinned rainfall panel, everywhere: 12-month strips for up to 8 places within about 350 km (destinations, via places, map cities), chosen months outlined, a "driest nearby" line. Bundled grid only, no API. | — |
| 19 | New via places from Sapporo (rail) | Furano about 2 h, Hakodate 3.5–4 h, Kushiro about 4 h, Abashiri about 5.5 h. | — |
| 20 | Snow footprint | The Sea of Japan winter snow footprint covers only western Hokkaido: split at 142.6°E for the footprint only. Ratings stay one Hokkaido zone. The build script gains east/west cuts. | — |
| 21 | Seasonal note | Info only: Pacific-coast sea fog Jun–Aug (Kushiro, Nemuro). | — |

## Known limits

- Natural Earth puts Tioman inside Johor, so it counts as west coast.
- Tiny islands (Redang) drop out of zone shapes and take the capital zone's colour at high zoom.

## Pending

1. "Elsewhere is drier" hint on the trip analysis. Deferred.
2. The original ERA5 grid did not cover Australia (15 °S limit). Decision 17 widened the area to 45°S.
3. China zones were deferred in the first round and then agreed and built (decisions 8 to 11).
