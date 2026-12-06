import Hero, { type HeroSlideData } from "@/components/home/hero";
import { Marquee } from "@/components/motion/marquee";
import FeaturedCategories from "@/components/home/featured-categories";
import BestSellers from "@/components/home/best-sellers";
import ExepraDifference from "@/components/home/exepra-difference";
import FeaturedCollections from "@/components/home/featured-collections";
import ShowcaseRing, { type RingItem } from "@/components/home/showcase-ring";
import ExploreEdit from "@/components/home/explore-edit";
import CustomerReviews from "@/components/home/customer-reviews";
import { getBestSellers, getFeaturedCategories, getFeaturedCollections, getFeaturedReviews, getHeroSlides } from "@/lib/catalog";

export const revalidate = 300;

const DEFAULT_SLIDES: HeroSlideData[] = [
  {
    id: "default",
    eyebrow: "The EXEPRA Edit",
    title: "Discover Everyday Elegance.",
    subtitle: "Thoughtfully selected essentials for women and little ones.",
    image: "/images/hero/hero1.jpg",
    imageAlt: "A bright, calm living space",
    primaryLabel: "Shop Women",
    primaryHref: "/women",
    secondaryLabel: "Shop Kids",
    secondaryHref: "/kids",
  },
];

export default async function HomePage() {
  const [slides, categories, bestSellers, collections, reviews] = await Promise.all([
    getHeroSlides(),
    getFeaturedCategories(),
    getBestSellers(8),
    getFeaturedCollections(),
    getFeaturedReviews(6),
  ]);

  // 3D ring: every active collection and category, plus the evergreen edits — all real pages.
  const ring: RingItem[] = [
    ...collections.map((c) => ({ id: `col-${c.id}`, href: `/collections/${c.slug}`, title: c.name, kicker: "Collection", image: c.image })),
    ...categories.map((c) => ({ id: `cat-${c.id}`, href: `/${c.slug}`, title: c.name, kicker: "Category", image: c.image })),
    { id: "new-arrivals", href: "/new-arrivals", title: "New Arrivals", kicker: "Just in", image: "/images/instagram/insta6.jpg" },
    { id: "sale", href: "/sale", title: "Sale", kicker: "Offers", image: "/images/sale/summer-sale.jpg" },
  ];

  return (
    <>
      <Hero slides={slides.length ? slides : DEFAULT_SLIDES} />
      <Marquee items={["Thoughtfully curated", "Everyday elegance", "For women & little ones", "The new season edit"]} />
      <FeaturedCategories
        categories={[
          ...categories.slice(0, 3),
          { id: "new-arrivals", slug: "new-arrivals", name: "New Arrivals", description: "The latest additions to the EXEPRA edit.", image: "/images/instagram/insta6.jpg" },
        ]}
      />
      <BestSellers products={bestSellers} />
      <ExploreEdit />
      <ShowcaseRing items={ring} />
      <ExepraDifference />
      <FeaturedCollections collections={collections} />
      <CustomerReviews reviews={reviews} />
    </>
  );
}
