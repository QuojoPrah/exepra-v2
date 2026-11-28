-- EU General Product Safety Regulation (EU 2023/988, Art. 19): manufacturer,
-- EU responsible person and safety information shown on each product listing.
ALTER TABLE "Product" ADD COLUMN "manufacturer" TEXT;
ALTER TABLE "Product" ADD COLUMN "euResponsible" TEXT;
ALTER TABLE "Product" ADD COLUMN "safetyInfo" TEXT;
