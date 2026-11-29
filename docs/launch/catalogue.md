# Launch catalogue — two products per category

*Prepared 29 Nov 2026. All eight are in `lib/launch/catalogue.ts` and are created as **hidden drafts with zero stock** by `npm run products:launch`. Nothing goes on sale until each product has a real manufacturer, photos, stock and confirmed claims.*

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
| **Accessories** | Mulberry Silk Sleep Set (Champagne, Patina Blue) | €39 | See [silk-sleep-set.md](./silk-sleep-set.md). | Silk weight and OEKO-TEX only if confirmed. |
| **Accessories** | Mini Crossbody Bag (Espresso, Cream, Black) | €49 | Crossbody bags are top of 2026 "trending bags" lists. They match the category's "bags" promise. | Never call PU "Leder" or "vegan leather" on its own; state the material. |
| **Home & Living** | Stonewashed Linen Napkins, set of 4 (Natural, Sage, Terracotta) | €34 | 2026 interior trend: texture and natural materials. Linen table textiles are a festive-table gift. | Fibre labelling ("100 % Leinen") only as confirmed. |
| **Home & Living** | Waffle Hand Towels, set of 2 (Natural, White) | €39 | Linen and cotton waffle towels sell at ≈ €33 each elsewhere (LinenMe), so a set of two at €39 is good value. | Composition must match the label. |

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
