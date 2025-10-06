import React from "react";
import "animate.css"; // For wow animations
import services from "../data/serviceConfig";

const OurServices = () => {
  const homeServices = services.filter(svc => svc.showOnHome);

  return (
    <section
      id="features"
      className="bg-primary bg-opacity-[3%] pt-[120px] pb-[50px] flex justify-center"
    >
      <div className="container">
        <div className="flex flex-wrap mx-[-16px]">
          <div className="w-full px-4">
            <div
              className="mx-auto max-w-[570px] text-center mb-[100px] animate__animated animate__fadeInUp"
              style={{ animationDelay: ".1s" }}
            >
              <h2 className="text-black dark:text-white font-bold text-3xl sm:text-4xl md:text-[45px] mb-4">
                Main Services
              </h2>
              <p className="text-body-color text-base md:text-lg leading-relaxed md:leading-relaxed">
                Transforming ideas into impactful digital experiences for your business.
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap mx-[-16px]">
          {homeServices.map((svc, index) => (
            <div key={svc.id} className="w-full md:w-1/2 lg:w-1/3 px-4">
              <div
                className="mb-[70px] animate__animated animate__fadeInUp"
                style={{ animationDelay: `${0.15 * (index + 1)}s` }}
              >
                <div className="w-[70px] h-[70px] flex items-center justify-center rounded-md bg-primary bg-opacity-10 mb-10 text-primary">
                  {/* icon string render karo */}
                  <span dangerouslySetInnerHTML={{ __html: svc.icon }} />
                </div>
                <h3 className="font-bold text-black dark:text-white text-xl sm:text-2xl lg:text-xl xl:text-2xl mb-5">
                  {svc.title}
                </h3>
                <p className="text-body-color text-base leading-relaxed font-medium pr-[10px]">
                  {svc.shortDescription}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurServices;
