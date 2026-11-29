-- Catalogue update after the Google Trends demand check (docs/launch/catalogue.md):
--  1. remove the linen-napkins launch draft (almost no search demand), only if untouched;
--  2. add the Cosy Knit Throw ("Kuscheldecke") as a hidden draft;
--  3. rename the silk set to lead with "Schlafmaske", only if untouched.
-- Anything an admin has already edited is left exactly as it is.

DELETE FROM "Product" p WHERE p."id" = $t$launch_stonewashed-linen-napkins$t$ AND p."status" = 'DRAFT' AND p."updatedAt" = p."createdAt"
  AND NOT EXISTS (SELECT 1 FROM "ProductVariant" v WHERE v."productId" = p."id" AND (v."stock" > 0 OR v."updatedAt" <> v."createdAt"))
  AND NOT EXISTS (SELECT 1 FROM "OrderItem" o WHERE o."productId" = p."id");

UPDATE "Product" p SET "name" = $t$Silk Sleep Mask Gift Set – Schlafmaske aus Seide$t$, "description" = $t$Schlafmaske aus Seide mit 2 Scrunchies – im Geschenkkarton. A contoured silk eye mask and two skinny scrunchies, packed in a gift box. Pure mulberry silk feels cool and smooth against skin and hair, blocks out light without pressing on your eyes, and is gentle on hair overnight. An easy, considered gift — or a small luxury for yourself.$t$
WHERE p."id" = $t$launch_mulberry-silk-sleep-set$t$ AND p."status" = 'DRAFT' AND p."updatedAt" = p."createdAt"
  AND NOT EXISTS (SELECT 1 FROM "ProductVariant" v WHERE v."productId" = p."id" AND (v."stock" > 0 OR v."updatedAt" <> v."createdAt"))
  AND NOT EXISTS (SELECT 1 FROM "OrderItem" o WHERE o."productId" = p."id");

-- Cosy Knit Throw – Kuscheldecke
INSERT INTO "Product" ("id","slug","name","description","details","careInfo","safetyInfo","price","vatRate","status","isDemo","badge","categoryId","updatedAt")
SELECT $t$launch_cosy-knit-throw$t$, $t$cosy-knit-throw$t$, $t$Cosy Knit Throw – Kuscheldecke$t$, $t$Eine weiche Kuscheldecke für lange Winterabende. A soft, generously sized throw with a gentle knitted texture — for the sofa, the reading chair or the end of the bed. Warm without weight, and the easiest gift to give.$t$, $t$Material: [confirm exact fibre composition with supplier label, in German, e.g. '100 % Baumwolle' or '100 % Polyester']
Size: approx. 130 × 170 cm [confirm]
Texture: soft knit with finished edges$t$, $t$Machine wash at 30 °C on a gentle cycle. Dry flat or tumble dry low [confirm with supplier care label].$t$, $t$Keep away from open flames and heat sources. Not for use as bedding for babies under 12 months.$t$, 4900, 19, 'DRAFT', false, $t$Gift idea$t$, (SELECT "id" FROM "Category" WHERE "slug" = $t$home-living$t$), CURRENT_TIMESTAMP
WHERE NOT EXISTS (SELECT 1 FROM "Product" WHERE "slug" = $t$cosy-knit-throw$t$);
INSERT INTO "ProductImage" ("id","productId","url","alt","sortOrder")
SELECT $t$launch_img_cosy-knit-throw$t$, $t$launch_cosy-knit-throw$t$, '/images/placeholder.svg', $t$Cosy Knit Throw – Kuscheldecke — photo coming soon$t$, 0
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = $t$launch_cosy-knit-throw$t$) ON CONFLICT DO NOTHING;
INSERT INTO "ProductVariant" ("id","productId","sku","size","color","colorHex","stock","sortOrder","updatedAt")
SELECT $t$launch_COSYTHROW-OAT$t$, $t$launch_cosy-knit-throw$t$, $t$COSYTHROW-OAT$t$, NULL, $t$Oat$t$, $t$#d9cbb5$t$, 0, 0, CURRENT_TIMESTAMP
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = $t$launch_cosy-knit-throw$t$) ON CONFLICT DO NOTHING;
INSERT INTO "ProductVariant" ("id","productId","sku","size","color","colorHex","stock","sortOrder","updatedAt")
SELECT $t$launch_COSYTHROW-SAGE$t$, $t$launch_cosy-knit-throw$t$, $t$COSYTHROW-SAGE$t$, NULL, $t$Sage$t$, $t$#a9b5a0$t$, 0, 1, CURRENT_TIMESTAMP
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = $t$launch_cosy-knit-throw$t$) ON CONFLICT DO NOTHING;
INSERT INTO "ProductVariant" ("id","productId","sku","size","color","colorHex","stock","sortOrder","updatedAt")
SELECT $t$launch_COSYTHROW-MOCHA$t$, $t$launch_cosy-knit-throw$t$, $t$COSYTHROW-MOCHA$t$, NULL, $t$Mocha$t$, $t$#6f5546$t$, 0, 2, CURRENT_TIMESTAMP
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = $t$launch_cosy-knit-throw$t$) ON CONFLICT DO NOTHING;
INSERT INTO "_CollectionToProduct" ("A","B")
SELECT c."id", $t$launch_cosy-knit-throw$t$ FROM "Collection" c WHERE c."slug" IN ($t$calm-at-home$t$) AND EXISTS (SELECT 1 FROM "Product" WHERE "id" = $t$launch_cosy-knit-throw$t$)
ON CONFLICT DO NOTHING;
