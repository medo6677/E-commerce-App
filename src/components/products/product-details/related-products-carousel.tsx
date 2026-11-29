"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";

import { ProductCard } from "../product-card";
import type { ProductT } from "@/types/productCard/product";

interface RelatedProductsCarouselProps {
  products: ProductT[];
}

export function RelatedProductsCarousel({
  products,
}: RelatedProductsCarouselProps) {
  // Related products carousel state
  const swiperRef = useRef<SwiperType | null>(null);

  if (!products || products.length === 0) {
    return null;
  }

  return (
    <section aria-label="You May Also Like" className="mt-10 pb-4">
      {/* Header */}
      <div className="mb-5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="h-6 w-1 rounded-full bg-[#0AAD0A]"
          />
          <h2 className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
            You May Also <span className="text-[#0AAD0A]">Like</span>
          </h2>
        </div>

        {/* Navigation Buttons */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => swiperRef.current?.slidePrev()}
            aria-label="Previous products"
            className="flex size-8 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-600 transition-colors hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700"
          >
            <ChevronLeft className="size-4" />
          </button>
          <button
            type="button"
            onClick={() => swiperRef.current?.slideNext()}
            aria-label="Next products"
            className="flex size-8 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-600 transition-colors hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700"
          >
            <ChevronRight className="size-4" />
          </button>
        </div>
      </div>

      {/* Carousel */}
      <Swiper
        className="!h-auto"
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        spaceBetween={16}
        slidesPerView={1.2}
        breakpoints={{
          480: { slidesPerView: 2, spaceBetween: 16 },
          768: { slidesPerView: 3, spaceBetween: 16 },
          1024: { slidesPerView: 4, spaceBetween: 16 },
          1280: { slidesPerView: 5, spaceBetween: 16 },
        }}
      >
        {products.map((product) => (
          <SwiperSlide
            key={product._id || product.id}
            className="!h-auto !text-left !text-base [&_img]:!object-contain"
          >
            <ProductCard
              product={product}
              isAddedToWishlist={false}
              isAdedToCart={false}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
