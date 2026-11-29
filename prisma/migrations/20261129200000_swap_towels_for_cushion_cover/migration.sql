-- Swap the waffle hand towels for a linen cushion cover (Google Trends DE:
-- "Kissenbezug" ~17x "Waffelpique", growing). The towels draft is removed only if
-- nobody has edited it; the cushion cover is added as a hidden draft.

DELETE FROM "Product" p WHERE p."id" = $t$launch_waffle-hand-towels$t$ AND p."status" = 'DRAFT' AND p."updatedAt" = p."createdAt"
  AND NOT EXISTS (SELECT 1 FROM "ProductVariant" v WHERE v."productId" = p."id" AND (v."stock" > 0 OR v."updatedAt" <> v."createdAt"))
  AND NOT EXISTS (SELECT 1 FROM "OrderItem" o WHERE o."productId" = p."id");

-- Linen Cushion Cover – Kissenbezug
INSERT INTO "Product" ("id","slug","name","description","details","careInfo","safetyInfo","price","vatRate","status","isDemo","badge","categoryId","updatedAt")
SELECT $t$launch_linen-cushion-cover$t$, $t$linen-cushion-cover$t$, $t$Linen Cushion Cover – Kissenbezug$t$, $t$Kissenbezug aus Leinen mit verdecktem Reißverschluss. A relaxed, stonewashed linen cushion cover with a soft, lived-in texture. It brings instant calm to a sofa, bed or reading corner, and layers beautifully in mixed tones. Cushion insert not included.$t$, $t$Material: 100 % Leinen [confirm with supplier label]
Closure: hidden zip [confirm]
Insert: not included$t$, $t$Machine wash at 40 °C, inside out with the zip closed. Tumble dry low or line dry. Iron while damp if you like a crisper look.$t$, NULL, 2900, 19, 'DRAFT', false, $t$New$t$, (SELECT "id" FROM "Category" WHERE "slug" = $t$home-living$t$), CURRENT_TIMESTAMP
WHERE NOT EXISTS (SELECT 1 FROM "Product" WHERE "slug" = $t$linen-cushion-cover$t$);
INSERT INTO "ProductImage" ("id","productId","url","alt","sortOrder")
SELECT $t$launch_img_linen-cushion-cover$t$, $t$launch_linen-cushion-cover$t$, '/images/placeholder.svg', $t$Linen Cushion Cover – Kissenbezug — photo coming soon$t$, 0
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = $t$launch_linen-cushion-cover$t$) ON CONFLICT DO NOTHING;
INSERT INTO "ProductVariant" ("id","productId","sku","size","color","colorHex","stock","sortOrder","updatedAt")
SELECT $t$launch_LINENCUSH-NATURAL-40$t$, $t$launch_linen-cushion-cover$t$, $t$LINENCUSH-NATURAL-40$t$, $t$40 × 40 cm$t$, $t$Natural$t$, $t$#d8ccb8$t$, 0, 0, CURRENT_TIMESTAMP
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = $t$launch_linen-cushion-cover$t$) ON CONFLICT DO NOTHING;
INSERT INTO "ProductVariant" ("id","productId","sku","size","color","colorHex","stock","sortOrder","updatedAt")
SELECT $t$launch_LINENCUSH-SAGE-40$t$, $t$launch_linen-cushion-cover$t$, $t$LINENCUSH-SAGE-40$t$, $t$40 × 40 cm$t$, $t$Sage$t$, $t$#a9b5a0$t$, 0, 1, CURRENT_TIMESTAMP
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = $t$launch_linen-cushion-cover$t$) ON CONFLICT DO NOTHING;
INSERT INTO "ProductVariant" ("id","productId","sku","size","color","colorHex","stock","sortOrder","updatedAt")
SELECT $t$launch_LINENCUSH-TERRACOTTA-40$t$, $t$launch_linen-cushion-cover$t$, $t$LINENCUSH-TERRACOTTA-40$t$, $t$40 × 40 cm$t$, $t$Terracotta$t$, $t$#b8674a$t$, 0, 2, CURRENT_TIMESTAMP
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = $t$launch_linen-cushion-cover$t$) ON CONFLICT DO NOTHING;
INSERT INTO "ProductVariant" ("id","productId","sku","size","color","colorHex","stock","sortOrder","updatedAt")
SELECT $t$launch_LINENCUSH-NATURAL-50$t$, $t$launch_linen-cushion-cover$t$, $t$LINENCUSH-NATURAL-50$t$, $t$50 × 50 cm$t$, $t$Natural$t$, $t$#d8ccb8$t$, 0, 3, CURRENT_TIMESTAMP
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = $t$launch_linen-cushion-cover$t$) ON CONFLICT DO NOTHING;
INSERT INTO "ProductVariant" ("id","productId","sku","size","color","colorHex","stock","sortOrder","updatedAt")
SELECT $t$launch_LINENCUSH-SAGE-50$t$, $t$launch_linen-cushion-cover$t$, $t$LINENCUSH-SAGE-50$t$, $t$50 × 50 cm$t$, $t$Sage$t$, $t$#a9b5a0$t$, 0, 4, CURRENT_TIMESTAMP
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = $t$launch_linen-cushion-cover$t$) ON CONFLICT DO NOTHING;
INSERT INTO "ProductVariant" ("id","productId","sku","size","color","colorHex","stock","sortOrder","updatedAt")
SELECT $t$launch_LINENCUSH-TERRACOTTA-50$t$, $t$launch_linen-cushion-cover$t$, $t$LINENCUSH-TERRACOTTA-50$t$, $t$50 × 50 cm$t$, $t$Terracotta$t$, $t$#b8674a$t$, 0, 5, CURRENT_TIMESTAMP
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = $t$launch_linen-cushion-cover$t$) ON CONFLICT DO NOTHING;
INSERT INTO "_CollectionToProduct" ("A","B")
SELECT c."id", $t$launch_linen-cushion-cover$t$ FROM "Collection" c WHERE c."slug" IN ($t$calm-at-home$t$) AND EXISTS (SELECT 1 FROM "Product" WHERE "id" = $t$launch_linen-cushion-cover$t$)
ON CONFLICT DO NOTHING;
