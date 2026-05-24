import HeroCarousel from "@/components/HeroCarousel";
import TrustBadges from "@/components/TrustBadges";
import PopularProducts from "@/components/PopularProducts";
import HandPaintedSection from "@/components/HandPaintedSection";
import ServiceCards from "@/components/ServiceCards";
import RoomConfigurator from "@/components/RoomConfigurator";
import BeforeAfter from "@/components/BeforeAfter";
import PhotoCustomSection from "@/components/PhotoCustomSection";
import GalleryPreview from "@/components/GalleryPreview";
import Testimonials from "@/components/Testimonials";
import DeliveryBanner from "@/components/DeliveryBanner";

export default function HomePage() {
  return (
    <>
      <HeroCarousel />
      <TrustBadges />
      <PopularProducts />
      <HandPaintedSection />
      <ServiceCards />
      <RoomConfigurator />
      <BeforeAfter />
      <PhotoCustomSection />
      <GalleryPreview />
      <Testimonials />
      <DeliveryBanner />
    </>
  );
}
