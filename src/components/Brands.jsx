import React from "react";
import "animate.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/autoplay";

import Peace from "../assets/Peace-Logo.png";
import Nibras from "../assets/Nibras.png";
import Jah from "../assets/Jah.png";
import BaitussSalamSchool from "../assets/Baitussalam School.png";
import BaitussSalamTravel from "../assets/Baitussalam-Travel.png";
import RestLogo from "../assets/RestLogo.png";

const Brands = () => {
  const brandsData = [
    { href: "#", src: Peace, alt: "Peace Logo" },
    { href: "#", src: Nibras, alt: "Nibras Logo" },
    { href: "#", src: Jah, alt: "Jah Logo" },
    { href: "#", src: BaitussSalamSchool, alt: "BaitussSalamSchool Logo" },
    { href: "#", src: BaitussSalamTravel, alt: "BaitussSalamTravel Logo" },
    { href: "#", src: RestLogo, alt: "Rest Logo" },
  ];

  return (
    <section className="pt-16 flex justify-center">
      <div className="container">
        <div className="w-full px-4">
          <div
            className="bg-sky-300 dark:bg-sky-200 dark:bg-opacity-5 rounded-md py-8 px-8 sm:px-10 md:py-[40px] md:px-[50px] xl:p-[50px] 2xl:py-[60px] 2xl:px-[70px] animate__animated animate__fadeInUp"
            style={{ animationDelay: ".1s" }}
          >
            <Swiper
              modules={[Autoplay]}
              spaceBetween={30}
              slidesPerView={2}
              autoplay={{
                delay: 2000,
                disableOnInteraction: false,
              }}
              breakpoints={{
                640: { slidesPerView: 3 },
                768: { slidesPerView: 4 },
                1024: { slidesPerView: 5 },
              }}
              loop={true}
            >
              {brandsData.map((brand, index) => (
                <SwiperSlide key={index}>
                  <a
                    href={brand.href}
                    target="_blank"
                    rel="nofollow noreferrer"
                    className="flex items-center justify-center py-[0px] grayscale hover:grayscale-0 opacity-70 hover:opacity-100 dark:opacity-60 dark:hover:opacity-100 transition"
                  >
                    <img
                      src={brand.src}
                      alt={brand.alt}
                      className="max-h-[180px] object-contain"
                    />
                  </a>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Brands;
