# Launch catalogue — two products per category

*Prepared 29 Nov 2026, updated the same day after a Google Trends demand check (below). All eight are in `lib/launch/catalogue.ts` and are created as **hidden drafts with zero stock** by `npm run products:launch`. Nothing goes on sale until each product has a real manufacturer, photos, stock and confirmed claims.*

## Demand check (Google Trends, Germany, 29 Nov 2026)

These figures are relative search interest over the last 12 months, all on one scale (100 = the busiest week for "Kinder Schlafanzug" in 5 years). "Nov/Dec" compares last Christmas season with the rest of that year.

| Product | Term people actually search | 12-month level | vs year before | Nov/Dec | Read |
| --- | --- | --- | --- | --- | --- |
| Mini Crossbody Bag | Umhängetasche Damen | **68** | +24% ("Crossbody Bag" +110%) | 1.2× | Biggest and growing, but crowded |
| Cosy Knit Throw *(new)* | Kuscheldecke | **68**, ~178 right now | +5% | **2.0×** | Big, and at its seasonal peak now |
| Silk Sleep Mask Gift Set | Schlafmaske | **59** | +19% | 1.0× | Strong year-round. Nobody searches "Seidenschlafmaske", so the name now leads with "Schlafmaske". |
| Organic Rib Pyjama Set | Kinder Schlafanzug | 29, ~63 right now | −10% | 1.8× | Large and peaking now, slowly shrinking |
| Rib-Knit Lounge Set | Loungewear Damen | 7 | **+39%** | 1.9× | Small, growing fast |
| Organic Muslin Blanket Set | Mulltücher | 9 | −2% | 0.9× | Steady baby staple, no Christmas lift |
| ~~Waffle Hand Towels~~ *(removed)* | Waffelpique | 8 | −7% | 1.1× | Steady but small and flat, so replaced |
| Cashmere-Blend Rib Scarf | Kaschmirschal | 3 | +14% | **3.3×** | Christmas-only spike |
| Linen Cushion Cover *(new)* | Kissenbezug | **142**, ~208 right now | +15% | 1.2× | Biggest home-textile demand checked, and growing |
| ~~Stonewashed Linen Napkins~~ *(removed)* | Leinenservietten | ~0 | — | — | Almost no search demand, so replaced |

**Recommended first order for Christmas:** Silk Sleep Mask Gift Set, Organic Rib Pyjama Set, Cosy Knit Throw, and the Cashmere-Blend Scarf (seasonal: order shallow).

**Limits:**
- Trends measures interest in the product *type*, not sales of these exact items. It's relative, not absolute.
- Low-volume terms (scarf, napkins) are rough, because many weeks read zero.
- Amazon.de blocks automated requests, so bestseller ranks and "bought last month" badges weren't collected. Check 2–3 comparable listings by hand before ordering.

## How they were chosen

Every pick had to:
- **fit what the category promises on the site** (Women: "considered pieces and everyday favourites", Kids: "comfortable, easy-care essentials", Accessories: "bags, jewellery and everyday carry", Home & Living: "calm, useful pieces");
- **be a gift** for Advent, Nikolaus (6 Dec) and Christmas, while also selling year-round;
- **have low regulatory load** for a one-person shop. That means no electronics, batteries, cosmetics, toys or scented candles (CLP labels). Textiles need only fibre labelling plus GPSR;
- **ship cheaply** (small and light) and have **few fit returns** (one-size, or few sizes).

Honest limits: the evidence is trend and retail signals (gift guides, German retailer ranges, trade press), not sales data. Start each product with a small first order (about 20–30 units per colour) and reorder what sells.

## The eight products

| Category | Product | Price | Why it should sell | Watch out for |
| --- | --- | --- | --- | --- |
| **Women** | Cashmere-Blend Rib Scarf (Oat, Camel, Charcoal) | €59 | German trade press reports cashmere scarves moving into mass retail. One size, so no fit returns. Classic gift. | "Cashmere" may only be used with the real percentage on the label. |
| **Women** | Rib-Knit Lounge Set (Oat, Mocha; S–XL) | €89 | Knit loungewear is all over German retail ranges for winter. The set fits the "Calm at Home" story. | Sizes mean some returns. Fibre composition must be in German. |
| **Kids** | Organic Muslin Blanket Set (3 pcs; Oat, Sage) | €34 | Organic muslin sets are a staple new-baby gift at Westwing, babyartikel.de and Lässig (≈ €16–35). | Say GOTS only with a certificate. Safe-sleep note included. Don't market as a "swaddle" for sleep. |
| **Kids** | Organic Rib Pyjama Set (92–122; Oat, Sage) | €32 | Easy repeat purchase as children grow. Close-fitting rib with no cords is the safest nightwear style. | No drawstrings (EN 14682). Fire-safety note included. |
| **Accessories** | Silk Sleep Mask Gift Set – Schlafmaske aus Seide (Champagne, Patina Blue) | €39 | See [silk-sleep-set.md](./silk-sleep-set.md). | Silk weight and OEKO-TEX only if confirmed. |
| **Accessories** | Mini Crossbody Bag (Espresso, Cream, Black) | €49 | Crossbody bags are top of 2026 "trending bags" lists. They match the category's "bags" promise. | Never call PU "Leder" or "vegan leather" on its own; state the material. |
| **Home & Living** | Cosy Knit Throw – Kuscheldecke (Oat, Sage, Mocha) | €49 | "Kuscheldecke" is a top winter search in Germany (Google Trends: about 8× the napkins it replaced, doubling in Nov/Dec, near its peak now). It's a classic gift and fits "Calm at Home". | Fibre composition and care must match the label. No "cashmere-feel" style claims about the material. |
| **Home & Living** | Linen Cushion Cover – Kissenbezug (40×40 / 50×50 cm; Natural, Sage, Terracotta) | €29 | "Kissenbezug" is one of the biggest home-textile searches in Germany and growing (Google Trends: about 17× the waffle towels it replaced, +15% year on year). Easy to mix and match, so customers buy several. | "100 % Leinen" only as confirmed. Say clearly that the insert is not included. |

Margins: aim for wholesale at or below about 45% of the price, which leaves about €10–40 per unit after Stripe fees. Get real quotes before ordering. The inquiry emails in [supplier-outreach.md](./supplier-outreach.md) work for every product: change the product name and quantities.

## To launch a product

1. **Create the drafts on production** (from your computer, once):
   ```bash
   npx vercel env pull .env.prod --environment=production
   set -a; source .env.prod; set +a
   npm run products:launch
   rm .env.prod
   ```
2. **For each product, in Admin → Products:**
   - add the manufacturer under *Product safety*;
   - replace every `[confirm …]` line with the confirmed fact, or delete it;
   - upload photos and remove the placeholder;
   - enter stock.
3. **Set it to Active**, or run `npm run products:launch -- --only <slug> --publish`. The script refuses until every check passes, and publishes one product at a time on purpose.

## Sources

- Textilwirtschaft, "Topseller: Kaschmirschals werden kommerziell": textilwirtschaft.de/fashion-management/topseller-kaschmirschals-werden-kommerziell-110915
- OTTO knit loungewear and scarf ranges: otto.de/suche/warmer%20schal
- Organic muslin gift sets: westwing.de (Baby-Musselintücher aus Bio-Baumwolle, 4er-Set), babyartikel.de (Lässig Mulltuch 3er Pack, Fehn set)
- 2026 bag trends: styleguru.org/vetted/14-best-trendy-bags-in-2026, stylecraze.com/articles/best-vegan-crossbody-bags
- 2026 interior trends: familie.de, "Das sind die 7 großen Living-Trends 2026"
- Linen and waffle towel prices: stylight.de/Linenme/Wohnaccessoires
- German Christmas gift moments: merchone.com/blog/christmas-germany-pod-sellers
