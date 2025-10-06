import React, { useEffect } from 'react';
import 'animate.css'; // For wow animations
import GLightbox from "glightbox";
import "glightbox/dist/css/glightbox.min.css";
import Image from "../assets/thumbnail.jpeg"
import Shape from "../assets/shape.svg"

const Video = () => {
  useEffect(() => {
    // Initialize GLightbox
    const lightbox = GLightbox({
      selector: '.glightbox',
    });

    // Cleanup on component unmount
    return () => lightbox.destroy();
  }, []);

  return (
    <section className="relative z-10 py-[120px] flex justify-center">
      <div className="container">
        <div className="flex flex-wrap mx-[-16px]">
          <div className="w-full px-4">
            <div className="mx-auto max-w-[570px] text-center mb-20 animate__animated animate__fadeInUp" style={{ animationDelay: '.1s' }}>
              <h2 className="text-black dark:text-white font-bold text-3xl sm:text-4xl md:text-[45px] mb-4">
                We are ready to help
              </h2>
              <p className="text-body-color text-base md:text-lg leading-relaxed md:leading-relaxed">
                Get expert support and solutions tailored to your business needs — anytime, anywhere.
              </p>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap mx-[-16px]">
          <div className="w-full px-4">
            <div className="mx-auto max-w-[770px] rounded-md overflow-hidden animate__animated animate__fadeInUp" style={{ animationDelay: '.15s' }}>
              <div className="relative items-center justify-center">
                <img src={Image} alt="video image" className="w-full h-full object-cover object-center" />
                <div className="absolute w-full h-full top-0 right-0 flex items-center justify-center">
                  <a
                    href="https://youtu.be/STmmqp9Lv-s"
                    className="glightbox w-[70px] h-[70px] rounded-full flex items-center justify-center bg-white bg-opacity-75 text-primary hover:bg-opacity-100 transition"
                  >
                    <svg width="16" height="18" viewBox="0 0 16 18" className="fill-current">
                      <path d="M15.5 8.13397C16.1667 8.51888 16.1667 9.48112 15.5 9.86602L2 17.6603C1.33333 18.0452 0.499999 17.564 0.499999 16.7942L0.5 1.20577C0.5 0.43597 1.33333 -0.0451549 2 0.339745L15.5 8.13397Z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 z-[-1]">
        <img src={Shape} alt="shape" className="w-full" />
      </div>
    </section>
  );
};

export default Video;