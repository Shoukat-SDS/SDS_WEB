import React from "react";
import "animate.css";
import AboutImageTwo from "../assets/about-image-2.svg";

const AboutTwo = () => {
  const aboutData = [
    {
      title: "Innovative IT Solutions",
      description:
        "We deliver modern web, app, and digital marketing services designed to help businesses thrive in the digital era.",
    },
    {
      title: "Mission Driven",
      description:
        "Our mission is to empower businesses with cutting-edge digital solutions that create real value and measurable growth.",
    },
    {
      title: "Global Vision",
      description:
        "We aim to be a globally recognized technology partner for businesses looking to expand and succeed digitally.",
    },
  ];

  return (
    <>
      <section className="py-16 md:py-24 bg-gray-50 dark:bg-gray-900 flex justify-center">
        <div className="container px-4 md:px-6">
          <div className="flex flex-wrap items-center">
            <div className="w-full md:w-1/2">
              <div
                className="text-center md:text-left animate__animated animate__fadeInLeft"
                style={{ animationDelay: ".1s" }}
              >
                <img
                  src={AboutImageTwo}
                  alt="about image"
                  className="max-w-full mx-auto md:ml-0 rounded-lg shadow-lg transform hover:scale-105 transition-transform duration-300"
                />
              </div>
            </div>
            <div className="w-full md:w-1/2">
              <div
                className="max-w-lg mx-auto md:mx-0 animate__animated animate__fadeInRight"
                style={{ animationDelay: ".25s" }}
              >
                {aboutData.map((item, index) => (
                  <div
                    key={index}
                    className={`p-6 rounded-lg ${
                      index % 2 === 0
                        ? "bg-white dark:bg-gray-800"
                        : "bg-gray-100 dark:bg-gray-700"
                    } mb-6 shadow-md hover:shadow-xl transition-shadow duration-300`}
                  >
                    <h3 className="font-bold text-black dark:text-white text-xl md:text-2xl mb-3">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 text-base md:text-lg leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutTwo;
