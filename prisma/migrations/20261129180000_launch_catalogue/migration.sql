-- Launch catalogue: creates the eight products from lib/launch/catalogue.ts as hidden
-- DRAFTS with zero stock and a placeholder photo. Runs once (Prisma migration).
-- A product whose slug already exists is left completely untouched, and nothing
-- else in the shop is changed. Publishing stays a manual step in the admin.

-- Cashmere-Blend Rib Scarf
INSERT INTO "Product" ("id","slug","name","description","details","careInfo","safetyInfo","price","vatRate","status","isDemo","badge","categoryId","updatedAt")
SELECT $t$launch_cashmere-blend-rib-scarf$t$, $t$cashmere-blend-rib-scarf$t$, $t$Cashmere-Blend Rib Scarf$t$, $t$A generous, softly ribbed scarf in a warm cashmere blend. Long enough to wrap twice, light enough to wear every day — the kind of piece that quietly finishes every winter coat.$t$, $t$Material: [confirm exact composition with supplier label, e.g. 70 % Wolle, 30 % Kaschmir — the word 'cashmere' may only be used with the real percentage]
Size: approx. 190 × 35 cm [confirm]
Knit: rib, with finished edges$t$, $t$Hand wash cold with wool detergent or dry clean. Dry flat. Do not tumble dry.$t$, NULL, 5900, 19, 'DRAFT', false, $t$Gift idea$t$, (SELECT "id" FROM "Category" WHERE "slug" = $t$women$t$), CURRENT_TIMESTAMP
WHERE NOT EXISTS (SELECT 1 FROM "Product" WHERE "slug" = $t$cashmere-blend-rib-scarf$t$);
INSERT INTO "ProductImage" ("id","productId","url","alt","sortOrder")
SELECT $t$launch_img_cashmere-blend-rib-scarf$t$, $t$launch_cashmere-blend-rib-scarf$t$, '/images/placeholder.svg', $t$Cashmere-Blend Rib Scarf — photo coming soon$t$, 0
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = $t$launch_cashmere-blend-rib-scarf$t$) ON CONFLICT DO NOTHING;
INSERT INTO "ProductVariant" ("id","productId","sku","size","color","colorHex","stock","sortOrder","updatedAt")
SELECT $t$launch_RIBSCARF-OAT$t$, $t$launch_cashmere-blend-rib-scarf$t$, $t$RIBSCARF-OAT$t$, NULL, $t$Oat$t$, $t$#d9cbb5$t$, 0, 0, CURRENT_TIMESTAMP
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = $t$launch_cashmere-blend-rib-scarf$t$) ON CONFLICT DO NOTHING;
INSERT INTO "ProductVariant" ("id","productId","sku","size","color","colorHex","stock","sortOrder","updatedAt")
SELECT $t$launch_RIBSCARF-CAMEL$t$, $t$launch_cashmere-blend-rib-scarf$t$, $t$RIBSCARF-CAMEL$t$, NULL, $t$Camel$t$, $t$#b08a5b$t$, 0, 1, CURRENT_TIMESTAMP
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = $t$launch_cashmere-blend-rib-scarf$t$) ON CONFLICT DO NOTHING;
INSERT INTO "ProductVariant" ("id","productId","sku","size","color","colorHex","stock","sortOrder","updatedAt")
SELECT $t$launch_RIBSCARF-CHARCOAL$t$, $t$launch_cashmere-blend-rib-scarf$t$, $t$RIBSCARF-CHARCOAL$t$, NULL, $t$Charcoal$t$, $t$#3a3633$t$, 0, 2, CURRENT_TIMESTAMP
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = $t$launch_cashmere-blend-rib-scarf$t$) ON CONFLICT DO NOTHING;
INSERT INTO "_CollectionToProduct" ("A","B")
SELECT c."id", $t$launch_cashmere-blend-rib-scarf$t$ FROM "Collection" c WHERE c."slug" IN ($t$the-everyday-edit$t$) AND EXISTS (SELECT 1 FROM "Product" WHERE "id" = $t$launch_cashmere-blend-rib-scarf$t$)
ON CONFLICT DO NOTHING;

-- Rib-Knit Lounge Set
INSERT INTO "Product" ("id","slug","name","description","details","careInfo","safetyInfo","price","vatRate","status","isDemo","badge","categoryId","updatedAt")
SELECT $t$launch_rib-knit-lounge-set$t$, $t$rib-knit-lounge-set$t$, $t$Rib-Knit Lounge Set$t$, $t$A relaxed knit top and wide-leg trouser in a soft, fine rib. Made for slow weekends and long evenings in — and polished enough to wear out for coffee.$t$, $t$Material: [confirm exact fibre composition with supplier label, in German, e.g. 'xx % Viskose, xx % Polyamid']
Fit: relaxed top, wide-leg trouser with elasticated waist
Set: top and trouser$t$, $t$Machine wash at 30 °C on a wool/delicate cycle, inside out. Dry flat.$t$, NULL, 8900, 19, 'DRAFT', false, $t$New$t$, (SELECT "id" FROM "Category" WHERE "slug" = $t$women$t$), CURRENT_TIMESTAMP
WHERE NOT EXISTS (SELECT 1 FROM "Product" WHERE "slug" = $t$rib-knit-lounge-set$t$);
INSERT INTO "ProductImage" ("id","productId","url","alt","sortOrder")
SELECT $t$launch_img_rib-knit-lounge-set$t$, $t$launch_rib-knit-lounge-set$t$, '/images/placeholder.svg', $t$Rib-Knit Lounge Set — photo coming soon$t$, 0
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = $t$launch_rib-knit-lounge-set$t$) ON CONFLICT DO NOTHING;
INSERT INTO "ProductVariant" ("id","productId","sku","size","color","colorHex","stock","sortOrder","updatedAt")
SELECT $t$launch_LOUNGESET-OAT-S$t$, $t$launch_rib-knit-lounge-set$t$, $t$LOUNGESET-OAT-S$t$, $t$S$t$, $t$Oat$t$, $t$#d9cbb5$t$, 0, 0, CURRENT_TIMESTAMP
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = $t$launch_rib-knit-lounge-set$t$) ON CONFLICT DO NOTHING;
INSERT INTO "ProductVariant" ("id","productId","sku","size","color","colorHex","stock","sortOrder","updatedAt")
SELECT $t$launch_LOUNGESET-OAT-M$t$, $t$launch_rib-knit-lounge-set$t$, $t$LOUNGESET-OAT-M$t$, $t$M$t$, $t$Oat$t$, $t$#d9cbb5$t$, 0, 1, CURRENT_TIMESTAMP
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = $t$launch_rib-knit-lounge-set$t$) ON CONFLICT DO NOTHING;
INSERT INTO "ProductVariant" ("id","productId","sku","size","color","colorHex","stock","sortOrder","updatedAt")
SELECT $t$launch_LOUNGESET-OAT-L$t$, $t$launch_rib-knit-lounge-set$t$, $t$LOUNGESET-OAT-L$t$, $t$L$t$, $t$Oat$t$, $t$#d9cbb5$t$, 0, 2, CURRENT_TIMESTAMP
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = $t$launch_rib-knit-lounge-set$t$) ON CONFLICT DO NOTHING;
INSERT INTO "ProductVariant" ("id","productId","sku","size","color","colorHex","stock","sortOrder","updatedAt")
SELECT $t$launch_LOUNGESET-OAT-XL$t$, $t$launch_rib-knit-lounge-set$t$, $t$LOUNGESET-OAT-XL$t$, $t$XL$t$, $t$Oat$t$, $t$#d9cbb5$t$, 0, 3, CURRENT_TIMESTAMP
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = $t$launch_rib-knit-lounge-set$t$) ON CONFLICT DO NOTHING;
INSERT INTO "ProductVariant" ("id","productId","sku","size","color","colorHex","stock","sortOrder","updatedAt")
SELECT $t$launch_LOUNGESET-MOCHA-S$t$, $t$launch_rib-knit-lounge-set$t$, $t$LOUNGESET-MOCHA-S$t$, $t$S$t$, $t$Mocha$t$, $t$#6f5546$t$, 0, 4, CURRENT_TIMESTAMP
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = $t$launch_rib-knit-lounge-set$t$) ON CONFLICT DO NOTHING;
INSERT INTO "ProductVariant" ("id","productId","sku","size","color","colorHex","stock","sortOrder","updatedAt")
SELECT $t$launch_LOUNGESET-MOCHA-M$t$, $t$launch_rib-knit-lounge-set$t$, $t$LOUNGESET-MOCHA-M$t$, $t$M$t$, $t$Mocha$t$, $t$#6f5546$t$, 0, 5, CURRENT_TIMESTAMP
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = $t$launch_rib-knit-lounge-set$t$) ON CONFLICT DO NOTHING;
INSERT INTO "ProductVariant" ("id","productId","sku","size","color","colorHex","stock","sortOrder","updatedAt")
SELECT $t$launch_LOUNGESET-MOCHA-L$t$, $t$launch_rib-knit-lounge-set$t$, $t$LOUNGESET-MOCHA-L$t$, $t$L$t$, $t$Mocha$t$, $t$#6f5546$t$, 0, 6, CURRENT_TIMESTAMP
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = $t$launch_rib-knit-lounge-set$t$) ON CONFLICT DO NOTHING;
INSERT INTO "ProductVariant" ("id","productId","sku","size","color","colorHex","stock","sortOrder","updatedAt")
SELECT $t$launch_LOUNGESET-MOCHA-XL$t$, $t$launch_rib-knit-lounge-set$t$, $t$LOUNGESET-MOCHA-XL$t$, $t$XL$t$, $t$Mocha$t$, $t$#6f5546$t$, 0, 7, CURRENT_TIMESTAMP
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = $t$launch_rib-knit-lounge-set$t$) ON CONFLICT DO NOTHING;
INSERT INTO "_CollectionToProduct" ("A","B")
SELECT c."id", $t$launch_rib-knit-lounge-set$t$ FROM "Collection" c WHERE c."slug" IN ($t$the-everyday-edit$t$, $t$calm-at-home$t$) AND EXISTS (SELECT 1 FROM "Product" WHERE "id" = $t$launch_rib-knit-lounge-set$t$)
ON CONFLICT DO NOTHING;

-- Organic Muslin Blanket Set
INSERT INTO "Product" ("id","slug","name","description","details","careInfo","safetyInfo","price","vatRate","status","isDemo","badge","categoryId","updatedAt")
SELECT $t$launch_organic-muslin-blanket-set$t$, $t$organic-muslin-blanket-set$t$, $t$Organic Muslin Blanket Set$t$, $t$Three airy, breathable muslin blankets in soft, natural tones — for wrapping, feeding, tummy time and the pram. They get softer with every wash, and make a lovely gift for new parents.$t$, $t$Material: 100 % Baumwolle (kbA) [confirm — state GOTS only with the supplier's certificate]
Size: 3 × approx. 120 × 120 cm [confirm]
In the box: 3 blankets, gift band$t$, $t$Machine wash at 40 °C. Wash before first use. Tumble dry low.$t$, $t$For babies under 12 months, do not use as loose bedding in the cot — follow safe-sleep advice (sleeping bag, firm mattress, nothing loose in the cot). Use only under adult supervision.$t$, 3400, 19, 'DRAFT', false, $t$Gift idea$t$, (SELECT "id" FROM "Category" WHERE "slug" = $t$kids$t$), CURRENT_TIMESTAMP
WHERE NOT EXISTS (SELECT 1 FROM "Product" WHERE "slug" = $t$organic-muslin-blanket-set$t$);
INSERT INTO "ProductImage" ("id","productId","url","alt","sortOrder")
SELECT $t$launch_img_organic-muslin-blanket-set$t$, $t$launch_organic-muslin-blanket-set$t$, '/images/placeholder.svg', $t$Organic Muslin Blanket Set — photo coming soon$t$, 0
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = $t$launch_organic-muslin-blanket-set$t$) ON CONFLICT DO NOTHING;
INSERT INTO "ProductVariant" ("id","productId","sku","size","color","colorHex","stock","sortOrder","updatedAt")
SELECT $t$launch_MUSLINSET-OAT$t$, $t$launch_organic-muslin-blanket-set$t$, $t$MUSLINSET-OAT$t$, NULL, $t$Oat$t$, $t$#e3d6c2$t$, 0, 0, CURRENT_TIMESTAMP
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = $t$launch_organic-muslin-blanket-set$t$) ON CONFLICT DO NOTHING;
INSERT INTO "ProductVariant" ("id","productId","sku","size","color","colorHex","stock","sortOrder","updatedAt")
SELECT $t$launch_MUSLINSET-SAGE$t$, $t$launch_organic-muslin-blanket-set$t$, $t$MUSLINSET-SAGE$t$, NULL, $t$Sage$t$, $t$#a9b5a0$t$, 0, 1, CURRENT_TIMESTAMP
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = $t$launch_organic-muslin-blanket-set$t$) ON CONFLICT DO NOTHING;
INSERT INTO "_CollectionToProduct" ("A","B")
SELECT c."id", $t$launch_organic-muslin-blanket-set$t$ FROM "Collection" c WHERE c."slug" IN ($t$calm-at-home$t$) AND EXISTS (SELECT 1 FROM "Product" WHERE "id" = $t$launch_organic-muslin-blanket-set$t$)
ON CONFLICT DO NOTHING;

-- Organic Rib Pyjama Set
INSERT INTO "Product" ("id","slug","name","description","details","careInfo","safetyInfo","price","vatRate","status","isDemo","badge","categoryId","updatedAt")
SELECT $t$launch_organic-rib-pyjama-set$t$, $t$organic-rib-pyjama-set$t$, $t$Organic Rib Pyjama Set$t$, $t$A snug, close-fitting pyjama set in stretchy organic rib cotton. No buttons, no cords — just soft, easy layers that move with them from bedtime stories to Sunday mornings.$t$, $t$Material: [confirm with supplier label, e.g. 95 % Baumwolle (kbA), 5 % Elasthan]
Fit: close-fitting (recommended for nightwear)
No drawstrings or cords$t$, $t$Machine wash at 40 °C inside out. Tumble dry low.$t$, $t$Keep away from fire and heat sources. Close-fitting nightwear is recommended for children.$t$, 3200, 19, 'DRAFT', false, NULL, (SELECT "id" FROM "Category" WHERE "slug" = $t$kids$t$), CURRENT_TIMESTAMP
WHERE NOT EXISTS (SELECT 1 FROM "Product" WHERE "slug" = $t$organic-rib-pyjama-set$t$);
INSERT INTO "ProductImage" ("id","productId","url","alt","sortOrder")
SELECT $t$launch_img_organic-rib-pyjama-set$t$, $t$launch_organic-rib-pyjama-set$t$, '/images/placeholder.svg', $t$Organic Rib Pyjama Set — photo coming soon$t$, 0
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = $t$launch_organic-rib-pyjama-set$t$) ON CONFLICT DO NOTHING;
INSERT INTO "ProductVariant" ("id","productId","sku","size","color","colorHex","stock","sortOrder","updatedAt")
SELECT $t$launch_KIDSPJ-OAT-92$t$, $t$launch_organic-rib-pyjama-set$t$, $t$KIDSPJ-OAT-92$t$, $t$92$t$, $t$Oat$t$, $t$#e3d6c2$t$, 0, 0, CURRENT_TIMESTAMP
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = $t$launch_organic-rib-pyjama-set$t$) ON CONFLICT DO NOTHING;
INSERT INTO "ProductVariant" ("id","productId","sku","size","color","colorHex","stock","sortOrder","updatedAt")
SELECT $t$launch_KIDSPJ-OAT-98$t$, $t$launch_organic-rib-pyjama-set$t$, $t$KIDSPJ-OAT-98$t$, $t$98$t$, $t$Oat$t$, $t$#e3d6c2$t$, 0, 1, CURRENT_TIMESTAMP
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = $t$launch_organic-rib-pyjama-set$t$) ON CONFLICT DO NOTHING;
INSERT INTO "ProductVariant" ("id","productId","sku","size","color","colorHex","stock","sortOrder","updatedAt")
SELECT $t$launch_KIDSPJ-OAT-104$t$, $t$launch_organic-rib-pyjama-set$t$, $t$KIDSPJ-OAT-104$t$, $t$104$t$, $t$Oat$t$, $t$#e3d6c2$t$, 0, 2, CURRENT_TIMESTAMP
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = $t$launch_organic-rib-pyjama-set$t$) ON CONFLICT DO NOTHING;
INSERT INTO "ProductVariant" ("id","productId","sku","size","color","colorHex","stock","sortOrder","updatedAt")
SELECT $t$launch_KIDSPJ-OAT-110$t$, $t$launch_organic-rib-pyjama-set$t$, $t$KIDSPJ-OAT-110$t$, $t$110$t$, $t$Oat$t$, $t$#e3d6c2$t$, 0, 3, CURRENT_TIMESTAMP
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = $t$launch_organic-rib-pyjama-set$t$) ON CONFLICT DO NOTHING;
INSERT INTO "ProductVariant" ("id","productId","sku","size","color","colorHex","stock","sortOrder","updatedAt")
SELECT $t$launch_KIDSPJ-OAT-116$t$, $t$launch_organic-rib-pyjama-set$t$, $t$KIDSPJ-OAT-116$t$, $t$116$t$, $t$Oat$t$, $t$#e3d6c2$t$, 0, 4, CURRENT_TIMESTAMP
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = $t$launch_organic-rib-pyjama-set$t$) ON CONFLICT DO NOTHING;
INSERT INTO "ProductVariant" ("id","productId","sku","size","color","colorHex","stock","sortOrder","updatedAt")
SELECT $t$launch_KIDSPJ-OAT-122$t$, $t$launch_organic-rib-pyjama-set$t$, $t$KIDSPJ-OAT-122$t$, $t$122$t$, $t$Oat$t$, $t$#e3d6c2$t$, 0, 5, CURRENT_TIMESTAMP
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = $t$launch_organic-rib-pyjama-set$t$) ON CONFLICT DO NOTHING;
INSERT INTO "ProductVariant" ("id","productId","sku","size","color","colorHex","stock","sortOrder","updatedAt")
SELECT $t$launch_KIDSPJ-SAGE-92$t$, $t$launch_organic-rib-pyjama-set$t$, $t$KIDSPJ-SAGE-92$t$, $t$92$t$, $t$Sage$t$, $t$#a9b5a0$t$, 0, 6, CURRENT_TIMESTAMP
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = $t$launch_organic-rib-pyjama-set$t$) ON CONFLICT DO NOTHING;
INSERT INTO "ProductVariant" ("id","productId","sku","size","color","colorHex","stock","sortOrder","updatedAt")
SELECT $t$launch_KIDSPJ-SAGE-98$t$, $t$launch_organic-rib-pyjama-set$t$, $t$KIDSPJ-SAGE-98$t$, $t$98$t$, $t$Sage$t$, $t$#a9b5a0$t$, 0, 7, CURRENT_TIMESTAMP
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = $t$launch_organic-rib-pyjama-set$t$) ON CONFLICT DO NOTHING;
INSERT INTO "ProductVariant" ("id","productId","sku","size","color","colorHex","stock","sortOrder","updatedAt")
SELECT $t$launch_KIDSPJ-SAGE-104$t$, $t$launch_organic-rib-pyjama-set$t$, $t$KIDSPJ-SAGE-104$t$, $t$104$t$, $t$Sage$t$, $t$#a9b5a0$t$, 0, 8, CURRENT_TIMESTAMP
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = $t$launch_organic-rib-pyjama-set$t$) ON CONFLICT DO NOTHING;
INSERT INTO "ProductVariant" ("id","productId","sku","size","color","colorHex","stock","sortOrder","updatedAt")
SELECT $t$launch_KIDSPJ-SAGE-110$t$, $t$launch_organic-rib-pyjama-set$t$, $t$KIDSPJ-SAGE-110$t$, $t$110$t$, $t$Sage$t$, $t$#a9b5a0$t$, 0, 9, CURRENT_TIMESTAMP
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = $t$launch_organic-rib-pyjama-set$t$) ON CONFLICT DO NOTHING;
INSERT INTO "ProductVariant" ("id","productId","sku","size","color","colorHex","stock","sortOrder","updatedAt")
SELECT $t$launch_KIDSPJ-SAGE-116$t$, $t$launch_organic-rib-pyjama-set$t$, $t$KIDSPJ-SAGE-116$t$, $t$116$t$, $t$Sage$t$, $t$#a9b5a0$t$, 0, 10, CURRENT_TIMESTAMP
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = $t$launch_organic-rib-pyjama-set$t$) ON CONFLICT DO NOTHING;
INSERT INTO "ProductVariant" ("id","productId","sku","size","color","colorHex","stock","sortOrder","updatedAt")
SELECT $t$launch_KIDSPJ-SAGE-122$t$, $t$launch_organic-rib-pyjama-set$t$, $t$KIDSPJ-SAGE-122$t$, $t$122$t$, $t$Sage$t$, $t$#a9b5a0$t$, 0, 11, CURRENT_TIMESTAMP
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = $t$launch_organic-rib-pyjama-set$t$) ON CONFLICT DO NOTHING;
INSERT INTO "_CollectionToProduct" ("A","B")
SELECT c."id", $t$launch_organic-rib-pyjama-set$t$ FROM "Collection" c WHERE c."slug" IN ($t$the-everyday-edit$t$) AND EXISTS (SELECT 1 FROM "Product" WHERE "id" = $t$launch_organic-rib-pyjama-set$t$)
ON CONFLICT DO NOTHING;

-- Mulberry Silk Sleep Set
INSERT INTO "Product" ("id","slug","name","description","details","careInfo","safetyInfo","price","vatRate","status","isDemo","badge","categoryId","updatedAt")
SELECT $t$launch_mulberry-silk-sleep-set$t$, $t$mulberry-silk-sleep-set$t$, $t$Mulberry Silk Sleep Set$t$, $t$A contoured silk eye mask and two skinny scrunchies, packed in a gift box. Pure mulberry silk feels cool and smooth against skin and hair, blocks out light without pressing on your eyes, and is gentle on hair overnight. An easy, considered gift — or a small luxury for yourself.$t$, $t$Material: 100 % Seide (Maulbeerseide) — 100% mulberry silk; filling and elastic [confirm fibre composition of filling/elastic with supplier label]
Silk weight: 22 momme [confirm with supplier]
In the box: 1 eye mask, 2 skinny scrunchies, gift box
Mask: adjustable elastic strap, one size
Certification: [confirm — only state OEKO-TEX® if the supplier provides a valid certificate number, otherwise delete this line]$t$, $t$Hand wash cold with a gentle silk detergent. Do not wring or tumble dry; dry flat away from direct sunlight. Iron on low (silk setting) if needed.$t$, $t$Not suitable for children under 3 years — small parts (scrunchies) and strap. Remove the mask if it causes discomfort.$t$, 3900, 19, 'DRAFT', false, $t$Gift idea$t$, (SELECT "id" FROM "Category" WHERE "slug" = $t$accessories$t$), CURRENT_TIMESTAMP
WHERE NOT EXISTS (SELECT 1 FROM "Product" WHERE "slug" = $t$mulberry-silk-sleep-set$t$);
INSERT INTO "ProductImage" ("id","productId","url","alt","sortOrder")
SELECT $t$launch_img_mulberry-silk-sleep-set$t$, $t$launch_mulberry-silk-sleep-set$t$, '/images/placeholder.svg', $t$Mulberry Silk Sleep Set — photo coming soon$t$, 0
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = $t$launch_mulberry-silk-sleep-set$t$) ON CONFLICT DO NOTHING;
INSERT INTO "ProductVariant" ("id","productId","sku","size","color","colorHex","stock","sortOrder","updatedAt")
SELECT $t$launch_SILKSET-CHAMPAGNE$t$, $t$launch_mulberry-silk-sleep-set$t$, $t$SILKSET-CHAMPAGNE$t$, NULL, $t$Champagne$t$, $t$#e8d8bf$t$, 0, 0, CURRENT_TIMESTAMP
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = $t$launch_mulberry-silk-sleep-set$t$) ON CONFLICT DO NOTHING;
INSERT INTO "ProductVariant" ("id","productId","sku","size","color","colorHex","stock","sortOrder","updatedAt")
SELECT $t$launch_SILKSET-PATINABLUE$t$, $t$launch_mulberry-silk-sleep-set$t$, $t$SILKSET-PATINABLUE$t$, NULL, $t$Patina Blue$t$, $t$#6f8f9a$t$, 0, 1, CURRENT_TIMESTAMP
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = $t$launch_mulberry-silk-sleep-set$t$) ON CONFLICT DO NOTHING;
INSERT INTO "_CollectionToProduct" ("A","B")
SELECT c."id", $t$launch_mulberry-silk-sleep-set$t$ FROM "Collection" c WHERE c."slug" IN ($t$calm-at-home$t$) AND EXISTS (SELECT 1 FROM "Product" WHERE "id" = $t$launch_mulberry-silk-sleep-set$t$)
ON CONFLICT DO NOTHING;

-- Mini Crossbody Bag
INSERT INTO "Product" ("id","slug","name","description","details","careInfo","safetyInfo","price","vatRate","status","isDemo","badge","categoryId","updatedAt")
SELECT $t$launch_mini-crossbody-bag$t$, $t$mini-crossbody-bag$t$, $t$Mini Crossbody Bag$t$, $t$A neat, structured crossbody with room for the essentials — phone, cards, keys, lipstick. Wear it across the body with the adjustable strap, or shorten it to carry on the shoulder.$t$, $t$Material: [confirm — e.g. 'Obermaterial: Polyurethan (PU)'. Do not call it leather ('Leder') unless it is real leather]
Size: approx. 20 × 13 × 6 cm [confirm]
Strap: adjustable, detachable
Closure: [confirm — zip or magnetic clasp]$t$, $t$Wipe clean with a soft, damp cloth. Store stuffed, away from direct sunlight.$t$, NULL, 4900, 19, 'DRAFT', false, $t$New$t$, (SELECT "id" FROM "Category" WHERE "slug" = $t$accessories$t$), CURRENT_TIMESTAMP
WHERE NOT EXISTS (SELECT 1 FROM "Product" WHERE "slug" = $t$mini-crossbody-bag$t$);
INSERT INTO "ProductImage" ("id","productId","url","alt","sortOrder")
SELECT $t$launch_img_mini-crossbody-bag$t$, $t$launch_mini-crossbody-bag$t$, '/images/placeholder.svg', $t$Mini Crossbody Bag — photo coming soon$t$, 0
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = $t$launch_mini-crossbody-bag$t$) ON CONFLICT DO NOTHING;
INSERT INTO "ProductVariant" ("id","productId","sku","size","color","colorHex","stock","sortOrder","updatedAt")
SELECT $t$launch_MINIXBODY-ESPRESSO$t$, $t$launch_mini-crossbody-bag$t$, $t$MINIXBODY-ESPRESSO$t$, NULL, $t$Espresso$t$, $t$#4a3529$t$, 0, 0, CURRENT_TIMESTAMP
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = $t$launch_mini-crossbody-bag$t$) ON CONFLICT DO NOTHING;
INSERT INTO "ProductVariant" ("id","productId","sku","size","color","colorHex","stock","sortOrder","updatedAt")
SELECT $t$launch_MINIXBODY-CREAM$t$, $t$launch_mini-crossbody-bag$t$, $t$MINIXBODY-CREAM$t$, NULL, $t$Cream$t$, $t$#efe6d6$t$, 0, 1, CURRENT_TIMESTAMP
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = $t$launch_mini-crossbody-bag$t$) ON CONFLICT DO NOTHING;
INSERT INTO "ProductVariant" ("id","productId","sku","size","color","colorHex","stock","sortOrder","updatedAt")
SELECT $t$launch_MINIXBODY-BLACK$t$, $t$launch_mini-crossbody-bag$t$, $t$MINIXBODY-BLACK$t$, NULL, $t$Black$t$, $t$#1f1d1b$t$, 0, 2, CURRENT_TIMESTAMP
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = $t$launch_mini-crossbody-bag$t$) ON CONFLICT DO NOTHING;
INSERT INTO "_CollectionToProduct" ("A","B")
SELECT c."id", $t$launch_mini-crossbody-bag$t$ FROM "Collection" c WHERE c."slug" IN ($t$the-everyday-edit$t$) AND EXISTS (SELECT 1 FROM "Product" WHERE "id" = $t$launch_mini-crossbody-bag$t$)
ON CONFLICT DO NOTHING;

-- Stonewashed Linen Napkins, Set of 4
INSERT INTO "Product" ("id","slug","name","description","details","careInfo","safetyInfo","price","vatRate","status","isDemo","badge","categoryId","updatedAt")
SELECT $t$launch_stonewashed-linen-napkins$t$, $t$stonewashed-linen-napkins$t$, $t$Stonewashed Linen Napkins, Set of 4$t$, $t$Soft, relaxed linen napkins with a naturally lived-in texture — no ironing needed. Made for long dinners, festive tables and everyday breakfasts alike.$t$, $t$Material: 100 % Leinen [confirm with supplier label]
Size: 4 × approx. 45 × 45 cm [confirm]
Finish: stonewashed for softness$t$, $t$Machine wash at 40 °C. Tumble dry low; best line-dried and left beautifully crumpled.$t$, NULL, 3400, 19, 'DRAFT', false, $t$Gift idea$t$, (SELECT "id" FROM "Category" WHERE "slug" = $t$home-living$t$), CURRENT_TIMESTAMP
WHERE NOT EXISTS (SELECT 1 FROM "Product" WHERE "slug" = $t$stonewashed-linen-napkins$t$);
INSERT INTO "ProductImage" ("id","productId","url","alt","sortOrder")
SELECT $t$launch_img_stonewashed-linen-napkins$t$, $t$launch_stonewashed-linen-napkins$t$, '/images/placeholder.svg', $t$Stonewashed Linen Napkins, Set of 4 — photo coming soon$t$, 0
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = $t$launch_stonewashed-linen-napkins$t$) ON CONFLICT DO NOTHING;
INSERT INTO "ProductVariant" ("id","productId","sku","size","color","colorHex","stock","sortOrder","updatedAt")
SELECT $t$launch_LINENNAP4-NATURAL$t$, $t$launch_stonewashed-linen-napkins$t$, $t$LINENNAP4-NATURAL$t$, NULL, $t$Natural$t$, $t$#d8ccb8$t$, 0, 0, CURRENT_TIMESTAMP
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = $t$launch_stonewashed-linen-napkins$t$) ON CONFLICT DO NOTHING;
INSERT INTO "ProductVariant" ("id","productId","sku","size","color","colorHex","stock","sortOrder","updatedAt")
SELECT $t$launch_LINENNAP4-SAGE$t$, $t$launch_stonewashed-linen-napkins$t$, $t$LINENNAP4-SAGE$t$, NULL, $t$Sage$t$, $t$#a9b5a0$t$, 0, 1, CURRENT_TIMESTAMP
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = $t$launch_stonewashed-linen-napkins$t$) ON CONFLICT DO NOTHING;
INSERT INTO "ProductVariant" ("id","productId","sku","size","color","colorHex","stock","sortOrder","updatedAt")
SELECT $t$launch_LINENNAP4-TERRACOTTA$t$, $t$launch_stonewashed-linen-napkins$t$, $t$LINENNAP4-TERRACOTTA$t$, NULL, $t$Terracotta$t$, $t$#b8674a$t$, 0, 2, CURRENT_TIMESTAMP
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = $t$launch_stonewashed-linen-napkins$t$) ON CONFLICT DO NOTHING;
INSERT INTO "_CollectionToProduct" ("A","B")
SELECT c."id", $t$launch_stonewashed-linen-napkins$t$ FROM "Collection" c WHERE c."slug" IN ($t$calm-at-home$t$) AND EXISTS (SELECT 1 FROM "Product" WHERE "id" = $t$launch_stonewashed-linen-napkins$t$)
ON CONFLICT DO NOTHING;

-- Waffle Hand Towels, Set of 2
INSERT INTO "Product" ("id","slug","name","description","details","careInfo","safetyInfo","price","vatRate","status","isDemo","badge","categoryId","updatedAt")
SELECT $t$launch_waffle-hand-towels$t$, $t$waffle-hand-towels$t$, $t$Waffle Hand Towels, Set of 2$t$, $t$Light, quick-drying waffle-weave hand towels with a crisp, honeycomb texture that softens beautifully over time. Hang them in the bathroom or kitchen for an instantly calmer, spa-like feel.$t$, $t$Material: [confirm with supplier label, e.g. 'xx % Leinen, xx % Baumwolle']
Size: 2 × approx. 50 × 70 cm [confirm]
Weave: waffle, with hanging loop$t$, $t$Machine wash at 60 °C. Tumble dry low. Do not use fabric softener.$t$, NULL, 3900, 19, 'DRAFT', false, NULL, (SELECT "id" FROM "Category" WHERE "slug" = $t$home-living$t$), CURRENT_TIMESTAMP
WHERE NOT EXISTS (SELECT 1 FROM "Product" WHERE "slug" = $t$waffle-hand-towels$t$);
INSERT INTO "ProductImage" ("id","productId","url","alt","sortOrder")
SELECT $t$launch_img_waffle-hand-towels$t$, $t$launch_waffle-hand-towels$t$, '/images/placeholder.svg', $t$Waffle Hand Towels, Set of 2 — photo coming soon$t$, 0
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = $t$launch_waffle-hand-towels$t$) ON CONFLICT DO NOTHING;
INSERT INTO "ProductVariant" ("id","productId","sku","size","color","colorHex","stock","sortOrder","updatedAt")
SELECT $t$launch_WAFFLETWL2-NATURAL$t$, $t$launch_waffle-hand-towels$t$, $t$WAFFLETWL2-NATURAL$t$, NULL, $t$Natural$t$, $t$#d8ccb8$t$, 0, 0, CURRENT_TIMESTAMP
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = $t$launch_waffle-hand-towels$t$) ON CONFLICT DO NOTHING;
INSERT INTO "ProductVariant" ("id","productId","sku","size","color","colorHex","stock","sortOrder","updatedAt")
SELECT $t$launch_WAFFLETWL2-WHITE$t$, $t$launch_waffle-hand-towels$t$, $t$WAFFLETWL2-WHITE$t$, NULL, $t$White$t$, $t$#f6f3ee$t$, 0, 1, CURRENT_TIMESTAMP
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = $t$launch_waffle-hand-towels$t$) ON CONFLICT DO NOTHING;
INSERT INTO "_CollectionToProduct" ("A","B")
SELECT c."id", $t$launch_waffle-hand-towels$t$ FROM "Collection" c WHERE c."slug" IN ($t$calm-at-home$t$) AND EXISTS (SELECT 1 FROM "Product" WHERE "id" = $t$launch_waffle-hand-towels$t$)
ON CONFLICT DO NOTHING;
