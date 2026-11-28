# Launch brief — Mulberry Silk Sleep Set

*Prepared 28 Nov 2026. The listing is in the store as a **draft with zero stock**; nothing is on sale yet.*

## The product

A contoured mulberry-silk eye mask plus two skinny silk scrunchies in a gift box, in **Champagne** and **Patina Blue**. Retail **€39**, in *Accessories* and the *Calm at Home* collection, badge "Gift idea".

## Why this one

| Criterion | Silk sleep set |
| --- | --- |
| Demand signal | Silk sleep/hair accessories show up repeatedly in 2026 women's gift guides; jewellery and accessories are the top Etsy category; Patina Blue is Etsy's 2026 colour of the year. |
| Fits EXEPRA | Women / Accessories / "Calm at Home" — no new category, matches the calm, natural brand voice. |
| Timing | A gift item, with ~3 weeks of Christmas selling left. |
| Price point | German retail for mask + scrunchie sets runs about **€20–40** (single silk masks €16–41). €39 sits at the top with a gift box and two scrunchies. |
| Shipping | ~80–120 g, fits a small parcel; nothing fragile. |
| Regulatory load | Low: no electronics (ElektroG/WEEE), batteries, cosmetics or toy rules. It needs textile labelling and the GPSR details, both handled below. |
| Returns | No sizes, so fewer fit returns than clothing. |

Honest limits: this came from web research at search-snippet depth, not sales data. There are no German marketplace volumes or Google Trends numbers behind it. Treat it as a well-reasoned bet, not a proven winner. Start with a small first order.

## Unit economics (estimate — confirm with real quotes)

| | € |
| --- | --- |
| Price (no VAT, § 19 UStG) | 39.00 |
| Mask, wholesale | 14–17 |
| 2 scrunchies, wholesale | 5–7 |
| Gift box + tissue | 1–2 |
| Stripe fee (~1.5% + €0.25) | ~0.85 |
| **Margin per set** | **≈ €12–18 (30–45%)** |

The customer pays shipping (€4.95; free from €75), so outbound postage roughly nets out. Suggested first order: **20–30 sets per colour**, so the downside is about €1k.

Wholesale reference points: Faire lists 22-momme silk masks at about $26 wholesale for premium 3D styles and $30–37 MSRP; mask + scrunchie sets list at about $30 MSRP. Prefer an **EU-based** brand or maker, so there's no EU responsible person to name and delivery is faster before Christmas.

## What changed in the code

1. **GPSR support for every product (this was blocking any real launch).** Products now have *Manufacturer*, *EU responsible person* and *Safety information* fields: edited in Admin → Products → "Product safety (GPSR)", and shown on the product page. The admin refuses to make a non-demo product **Active** without a manufacturer. Migration: `20261128230000_product_safety`, which applies automatically on the next Vercel build.
2. **The listing:** `npm run product:silk-sleep-set` creates it as a draft. `-- --publish` makes it live, but only once every check passes. Copy lives in `lib/launch/silk-sleep-set.ts`.
3. **Guard rails:** any claim I couldn't verify carries a `[confirm …]` marker (silk weight, certification, filling/elastic fibres), and publishing is blocked while one remains. No fake "was" price is set (PAngV § 11 forbids invented strike-through prices).

## Your checklist to go live

1. **Order stock** from a supplier. Get their **manufacturer name, postal address and email**, the fibre composition, and the silk weight. If you want to say OEKO-TEX®, also get their certificate number and check it at oeko-tex.com.
2. **Photograph** both colours: flat lay, worn, and gift box.
3. In **Admin → Products → Mulberry Silk Sleep Set**:
   - fill in *Product safety*. Add the *EU responsible person* only if the manufacturer is outside the EU.
   - edit *Specifications*: remove every `[confirm …]` line or replace it with the confirmed fact. Fibre names stay in German ("100 % Seide").
   - upload the photos and delete the placeholder.
   - enter stock per colour.
4. Set Status → **Active**, or run `npm run product:silk-sleep-set -- --publish` against production. That command lists anything still missing.
5. Store-wide items from the README's "Before going live" list still apply. Most important: legal texts reviewed, Stripe live keys, and a test order.

**Christmas timing (estimate):** to deliver before 24 Dec, aim to be live by about **8 Dec**. DHL's last recommended parcel posting date is usually around 20–21 Dec; check this year's date.

## Sources

- Gift-guide trend signals: girlsharestips.com/christmas-gift-trends-for-women, nationalworld.com/recommended/womens-christmas-gift-guide-2026-9362241
- Etsy/Shopify category trends: help.erank.com/blog/etsy-trends-2026, shopify.com/blog/trending-products, outfy.com/blog/best-selling-items-on-etsy
- German retail prices: kaufland.de (Schlafmasken aus Seide), manor.ch/de/p/10002968969, lookfantastic.de (SILKE London set)
- Wholesale: faire.com listings for 22-momme silk masks and scrunchie sets
- GPSR duties for online shops: haendlerbund.de/de/ratgeber/recht/produktsicherheitsverordnung, e-recht24.de/ecommerce/13370-produktsicherheitsverordnung-im-e-commerce.html
- Textile labelling: it-recht-kanzlei.de/textilkennzeichnungsverordnung.html, haendlerbund.de (Textilkennzeichnungsgesetz)
