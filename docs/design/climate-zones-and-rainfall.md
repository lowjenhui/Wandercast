# Design: Climate zones and rainfall (split monsoon, China, Japan, Hokkaido)

Status: **built 22 Oct 2026** (all four parts). The ERA5 grid for 45°S–55°N, 60–155°E landed 22 Oct 2026 at 18:36 and all its tests pass.
Rating caps for cold, heat and cool weather, decided in the same session: [`weather-rating-caps.md`](weather-rating-caps.md).

## Goal

Rate and show weather by climate zone instead of by country or capital. The old GPCP 2.5° grid smeared Sri Lanka (Colombo vs Trinco in July: 80 vs 48 mm, so "fairly dry everywhere"), and the ratings map coloured whole countries by the capital.

Code and data: `src/data/climateZones.json`, then `npm run climate-zones -- <NE admin-1 geojson>`, then `public/climate-zones.json`. Rainfall grid: `scripts/build-rainfall-era5.py`, then `public/rainfall-asia.*`.

## Decisions

### Two-monsoon countries

| # | Topic | Decision | The user's words / reason |
|---|---|---|---|
| 1 | Ratings map | Climate zones, each rated from one city with the existing scale, on Right now and Your dates. | The user asked: "I understand that countries like Sri Lanka has 2 monsoons that affect different areas of the country respectively. How can we reflect this in the map visualisation? Discuss the design recommendations before implementing". Then: "What is being suggested for the rainfall & monsoon map is good." and "I would like to improve the weather ratings map visualisation to depict the dry/wet states for countries that have an inter-monsoon period. This will make the visualisation more accurate." |
| 2 | Countries done | LK, MY, TH, VN, PH, then TW, AU, ID, IN (32 zones). AU states are cut by latitude via "parts". Ambon uses "cityAt". | "Agreed: climate zones from admin-1 groups, each rated from its representative city with the existing scale, on both Right now and Your dates, for Sri Lanka, Malaysia, Thailand, Vietnam and the Philippines. Summarise the combined spec (rainfall + ratings) before building." Then "Build it." |
| 3 | Order | TW → AU → ID → IN, then discuss China. | The user chose the order. "Let's split the other countries first and prioritise India after. Taiwan -> Australia -> Indonesia -> India. Afterwhich we can discuss the design for China". Prompted by: "Why did we decide to split india in a later round to Tamil Nadu and Kerala? Are there other tropical countries that should be split too?" |
| 4 | Zone with no stored city | Shows no data, never the capital colour. | — |
| 5 | Rainfall map | Monsoon footprints via `zones` on `MonsoonRegime`. Sri Lanka has 4 regimes. | — |
| 6 | Popover | "Two rainy sides" strips in the rainfall popover. | — |
| 7 | ERA5 grid | ERA5 grid for Asia and Australia, used from regional zoom. | — |

### China

China is split by temperature and rain timing (no opposite monsoons).

| # | Topic | Decision | The user's words / reason |
|---|---|---|---|
| 8 | Nine zones | Northeast (Harbin); North China plain (Beijing, incl. Shaanxi); Northwest and Inner Mongolia (Lanzhou); Tibetan plateau (Lhasa; Tibet + Qinghai); Yangtze and east (Shanghai; incl. Hubei, Hunan, Jiangxi, Anhui); Sichuan basin and Guizhou (Chengdu); Yunnan (Kunming); South coast (Guangzhou; Guangdong, Guangxi, Fujian); Hainan (Sanya). | Chose "9 zones (Recommended)" and "Harbin (Recommended)"; rejected 7 zones and Shenyang. The user asked: "Let's discuss the climate-zone design for China: proposed zones, representative cities and any new places, with a mockup if helpful." Then "Build it." |
| 9 | New via places | Jiuzhaigou (via Chengdu, road 8–10 h), Yangshuo (via Guangzhou, rail 2.5–3 h), Zhangye (via Lanzhou, rail 3–4 h), Xishuangbanna/Jinghong (via Kunming, rail 3.5–4 h). | Chose "Add a few" and ticked all four: "Jiuzhaigou,Yangshuo,Zhangye,Xishuangbanna"; rejected "None for now". |
| 10 | Rainfall regimes | Plum rains → Yangtze footprint. New: South China pre-summer rains (Apr–Jun), North China rainy season (Jul–Aug, north + northeast), Yunnan wet season, Hainan wet season (May–Oct), plateau summer rains. | — |
| 11 | HK and Macau | Stay separate countries. | — |

### Japan

Japan is split by the winter monsoon (Sea of Japan snow vs dry Pacific side) and rainy-season timing.

| # | Topic | Decision | The user's words / reason |
|---|---|---|---|
| 12 | Five zones | Hokkaido (Sapporo); Sea of Japan coast (Kanazawa; JP-02, 05, 06, 15–18, 31, 32); Pacific side and Inland Sea (Tokyo, default); Kyushu (Fukuoka; JP-40–46); Okinawa (Okinawa/Naha; JP-47). | Chose "Separate (Recommended)" for Kyushu (rejected merging with the Pacific side) and "Kanazawa (Recommended)" for the Sea of Japan coast (rejected Niigata). The user asked: "Review the climate-zone design for Japan: proposed zones, representative cities and any new places, with a mockup if helpful". Then "Build it." |
| 13 | New via place | Kanazawa via Tokyo, Hokuriku shinkansen about 2.5–3 h (rail). | — |
| 14 | Takayama | Declined as a via place. | Chose "None (Recommended)" for other new Japan places; Takayama not added. |
| 15 | Rainfall | The ea-meiyu footprint adds jp-pacific, jp-kyushu, jp-japansea. New "Sea of Japan winter snow" (Dec–Feb; jp-japansea + jp-hokkaido) and "Okinawa rainy season" (May–Jun). | — |
| 16 | Accepted limits | North Kyoto/Hyogo coasts and north Gifu (Takayama) count as Pacific side (whole prefectures). | Accepted. |

### Hokkaido summer rainfall

The user is planning a summer Hokkaido trip and wants the rainfall map to show which areas are wetter.

| # | Topic | Decision | The user's words / reason |
|---|---|---|---|
| 17 | Bigger ERA5 area | Resubmit the queued CDS job with area N 55, W 60, S −45, E 155 (Hokkaido, Harbin, Sakhalin, all of Australia; about 3.7 MB). | Chose "North and south"; rejected "North to 55°N" (about 2.5 MB) and "Keep as queued". The user asked: "I am planning to visit Hokkaido in Summer. The rainfall map updates would be helpful in understanding which areas are wetter. Review the design and incorporate mockups to help visualise" Then: "Build it, and resubmit the ERA5 job with the bigger area." The old queued job was cancelled. |
| 18 | "Rain around here" | In the pinned rainfall panel, everywhere: 12-month strips for up to 8 places within about 350 km (destinations, via places, map cities), chosen months outlined, a "driest nearby" line. Bundled grid only, no API. | — |
| 19 | New via places from Sapporo (rail) | Furano about 2 h, Hakodate 3.5–4 h, Kushiro about 4 h, Abashiri about 5.5 h. | Chose "4 via places (Recommended)"; rejected "Rain-only spots". |
| 20 | Snow footprint | The Sea of Japan winter snow footprint covers only western Hokkaido: split at 142.6°E for the footprint only. Ratings stay one Hokkaido zone. The build script gains east/west cuts. | Chose "Yes, cut at 142.6°E (Recommended)"; rejected "Split the zone too" and "Leave as is". The user had asked: "Does Hokkaido have different climates within?" |
| 21 | Seasonal note | Info only: Pacific-coast sea fog Jun–Aug (Kushiro, Nemuro). | Chose "Yes (Recommended)"; rejected "No". |

## Known limits

- Natural Earth puts Tioman inside Johor, so it counts as west coast.
- Tiny islands (Redang) drop out of zone shapes and take the capital zone's colour at high zoom.

## Pending

1. "Elsewhere is drier" hint on the trip analysis. Deferred.
2. The original ERA5 grid did not cover Australia (15 °S limit). Decision 17 widened the area to 45°S.
3. China zones were deferred in the first round and then agreed and built (decisions 8 to 11).
