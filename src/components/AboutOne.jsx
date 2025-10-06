import React from "react";
import "animate.css";
import AboutImageOne from "../assets/about-image.svg";

const AboutOne = () => {
  const featuresData = [
    "Mission Focused",
    "Global Vision",
    "Scalable Web",
    "Creative Design",
    "Smart Marketing",
    "Client Growth",
  ];

  return (
    // <section id="about" className="pt-[120px] flex justify-center">
    //   <div className="container">
    //     <div className="pb-[100px] border-b border-white border-opacity-[.15]">
    //       <div className="flex flex-wrap items-center mx-[-16px]">
    //         <div className="w-full lg:w-1/2 px-4">
    //           <div
    //             className="mb-12 lg:mb-0 max-w-[570px] animate__animated animate__fadeInUp"
    //             style={{ animationDelay: ".15s" }}
    //           >
    //             <h2 className="text-black dark:text-white font-bold text-3xl sm:text-4xl md:text-[45px] lg:text-4xl xl:text-[45px] leading-tight sm:leading-tight md:leading-tight lg:leading-tight xl:leading-tight mb-6">
    //               About Soft Desk Solution LLC
    //             </h2>
    //             <p className="font-medium text-body-color text-base sm:text-lg leading-relaxed sm:leading-relaxed mb-11">
    //               Soft Desk Solutions LLC is a USA-based software house
    //               delivering innovative IT solutions worldwide. Our team of
    //               developers, designers, and marketing experts is dedicated to
    //               creating impactful digital experiences that help businesses
    //               grow and succeed in the digital age.
    //             </p>
    //             <div className="flex flex-wrap mx-[-12px]">
    //               <div className="w-full sm:w-1/2 lg:w-full xl:w-1/2 px-3">
    //                 {featuresData.slice(0, 3).map((feature, index) => (
    //                   <p
    //                     key={index}
    //                     className="flex items-center text-body-color text-lg font-medium mb-5"
    //                   >
    //                     <span className="w-[30px] h-[30px] flex items-center justify-center rounded-md bg-primary bg-opacity-10 text-primary mr-4">
    //                       <svg
    //                         width="16"
    //                         height="13"
    //                         viewBox="0 0 16 13"
    //                         className="fill-current"
    //                       >
    //                         <path d="M5.8535 12.6631C5.65824 12.8584 5.34166 12.8584 5.1464 12.6631L0.678505 8.1952C0.483242 7.99994 0.483242 7.68336 0.678505 7.4881L2.32921 5.83739C2.52467 5.64193 2.84166 5.64216 3.03684 5.83791L5.14622 7.95354C5.34147 8.14936 5.65859 8.14952 5.85403 7.95388L13.3797 0.420561C13.575 0.22513 13.8917 0.225051 14.087 0.420383L15.7381 2.07143C15.9333 2.26669 15.9333 2.58327 15.7381 2.77854L5.8535 12.6631Z" />
    //                       </svg>
    //                     </span>
    //                     {feature}
    //                   </p>
    //                 ))}
    //               </div>
    //               <div className="w-full sm:w-1/2 lg:w-full xl:w-1/2 px-3">
    //                 {featuresData.slice(3).map((feature, index) => (
    //                   <p
    //                     key={index}
    //                     className="flex items-center text-body-color text-lg font-medium mb-5"
    //                   >
    //                     <span className="w-[30px] h-[30px] flex items-center justify-center rounded-md bg-primary bg-opacity-10 text-primary mr-4">
    //                       <svg
    //                         width="16"
    //                         height="13"
    //                         viewBox="0 0 16 13"
    //                         className="fill-current"
    //                       >
    //                         <path d="M5.8535 12.6631C5.65824 12.8584 5.34166 12.8584 5.1464 12.6631L0.678505 8.1952C0.483242 7.99994 0.483242 7.68336 0.678505 7.4881L2.32921 5.83739C2.52467 5.64193 2.84166 5.64216 3.03684 5.83791L5.14622 7.95354C5.34147 8.14936 5.65859 8.14952 5.85403 7.95388L13.3797 0.420561C13.575 0.22513 13.8917 0.225051 14.087 0.420383L15.7381 2.07143C15.9333 2.26669 15.9333 2.58327 15.7381 2.77854L5.8535 12.6631Z" />
    //                       </svg>
    //                     </span>
    //                     {feature}
    //                   </p>
    //                 ))}
    //               </div>
    //             </div>
    //           </div>
    //         </div>
    //         <div className="w-full lg:w-1/2 px-4">
    //           <div
    //             className="text-center lg:text-right animate__animated animate__fadeInUp"
    //             style={{ animationDelay: ".2s" }}
    //           >
    //             <img
    //               src={AboutImageOne}
    //               alt="about-image"
    //               className="max-w-full mx-auto lg:mr-0"
    //             />
    //           </div>
    //         </div>
    //       </div>
    //     </div>
    //   </div>
    // </section>
    <section id="about" className="pt-[140px] pb-[120px] bg-gradient-to-b from-white to-gray-50 dark:from-dark dark:to-dark-bg flex justify-center">
      <div className="container">
        <div className="border-b border-gray-200 dark:border-white dark:border-opacity-10">
          <div className="flex flex-wrap items-center mx-[-16px]">
            <div className="w-full lg:w-1/2 px-4">
              <div
                className="mb-12 lg:mb-0 max-w-[600px] animate__animated animate__fadeIn"
                style={{ animationDelay: ".1s" }}
              >
                <h2 className="text-black dark:text-white font-bold text-4xl sm:text-5xl leading-tight mb-4 relative">
                  About Soft Desk Solution LLC
                  <span className="absolute left-0 bottom-[-8px] w-16 h-1 bg-gradient-to-r from-blue-500 to-indigo-600"></span>
                </h2>
                <p className="font-medium text-body-color text-lg sm:text-xl leading-relaxed mb-10">
                  Soft Desk Solutions LLC is a USA-based software house delivering innovative IT solutions worldwide. Our team of developers, designers, and marketing experts is dedicated to creating impactful digital experiences that help businesses grow and succeed in the digital age.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {featuresData.map((feature, index) => (
                    <div
                      key={index}
                      className="flex items-center text-body-color text-lg font-medium mb-6 group hover:scale-105 transition-transform duration-300"
                    >
                      <span className="w-10 h-10 flex items-center justify-center rounded-lg bg-primary bg-opacity-10 text-primary mr-4 group-hover:bg-opacity-20 transition-colors">
                        <svg
                          width="18"
                          height="14"
                          viewBox="0 0 16 13"
                          className="fill-current"
                        >
                          <path d="M5.8535 12.6631C5.65824 12.8584 5.34166 12.8584 5.1464 12.6631L0.678505 8.1952C0.483242 7.99994 0.483242 7.68336 0.678505 7.4881L2.32921 5.83739C2.52467 5.64193 2.84166 5.64216 3.03684 5.83791L5.14622 7.95354C5.34147 8.14936 5.65859 8.14952 5.85403 7.95388L13.3797 0.420561C13.575 0.22513 13.8917 0.225051 14.087 0.420383L15.7381 2.07143C15.9333 2.26669 15.9333 2.58327 15.7381 2.77854L5.8535 12.6631Z" />
                        </svg>
                      </span>
                      <span className="group-hover:text-primary transition-colors">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="w-full lg:w-1/2 px-4">
              <div
                className="text-center lg:text-right animate__animated animate__fadeIn"
                style={{ animationDelay: ".3s" }}
              >
                <img
                  src={AboutImageOne}
                  alt="about-image"
                  className="max-w-full mx-auto lg:mr-0 rounded-lg shadow-one dark:shadow-signUp"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutOne;
