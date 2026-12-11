import { Suspense } from 'react'
import HeroSlider from "@/components/home/HeroSlider";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import FeaturedProductsSkeleton from "@/components/home/FeaturedProductsSkeleton";
import CollectionSection from '@/components/home/CollectionSection'
import WinterCollectionSection from '@/components/home/WinterCollectionSection'
import NewsletterCollectionSection from '@/components/home/NewsletterCollectionSection'
import HighStyleCollectionSection from '@/components/home/HighStyleCollectionSection'
import HighStyleProductsSection from '@/components/home/HighStyleProductsSection'
import SummerHatsComparisonSection from '@/components/home/SummerHatsComparisonSection'
import TrendingNowSection from '@/components/home/TrendingNowSection'
import FeaturedReviewsSection from '@/components/home/FeaturedReviewsSection'
import StoreBenefits from '@/components/home/StoreBenefits'

export default function Home() {
  return (
    <>
      <main>
        <HeroSlider />

        <Suspense fallback={<FeaturedProductsSkeleton />}>
          <FeaturedProducts />
        </Suspense>

        <CollectionSection />

        <WinterCollectionSection />

        <NewsletterCollectionSection />

        <HighStyleCollectionSection />

        <HighStyleProductsSection />

        <SummerHatsComparisonSection />

        <TrendingNowSection />

        <FeaturedReviewsSection />

        <StoreBenefits />
      </main>
    </>
  );
}