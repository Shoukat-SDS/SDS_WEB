import React from "react";
import "animate.css"; // For wow animations

const Testimonial = () => {
  const testimonialsData = [
    {
      name: "Musharof Chy",
      title: "CEO @NextWave Tech",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
      quote:
        "“Working with this team completely transformed our business presence online. The process was smooth and results were beyond expectations.”",
      delay: ".1s",
    },
    {
      name: "Sarah Weilium",
      title: "Marketing Head @BrightMedia",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
      quote:
        "“They understood our vision from day one and delivered exactly what we needed. Professional, creative, and reliable.”",
      delay: ".15s",
    },
    {
      name: "Lethium Frenci",
      title: "Product Manager @InnoSoft",
      image: "https://randomuser.me/api/portraits/men/45.jpg",
      quote:
        "“I’m impressed with the clean design and attention to detail. The support was excellent and the outcome exceeded my expectations.”",
      delay: ".2s",
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900 flex justify-center relative overflow-hidden">
      <div className="container px-4 md:px-6">
        <div
          className="text-center mb-12 md:mb-16 animate__animated animate__fadeInDown"
          style={{ animationDelay: ".1s" }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 dark:text-white mb-4">
            Our Users Love Us
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Discover what our users are saying about their experience with our
            platform. Their feedback drives us to keep improving!
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {testimonialsData.map((testimonial, index) => (
            <div
              key={index}
              className="relative bg-white dark:bg-gray-800 rounded-xl p-6 md:p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 animate__animated animate__fadeInUp"
              style={{ animationDelay: testimonial.delay }}
            >
              <div className="absolute top-0 left-0 w-16 h-16 bg-blue-500 rounded-br-full opacity-10" />
              <div className="flex items-center mb-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full mr-4 object-cover border-2 border-blue-500"
                />
                <div>
                  <h5 className="text-lg font-semibold text-gray-800 dark:text-white">
                    {testimonial.name}
                  </h5>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {testimonial.title}
                  </p>
                </div>
              </div>
              <div className="flex mb-4">
                {[...Array(5)].map((_, starIndex) => (
                  <svg
                    key={starIndex}
                    className="w-5 h-5"
                    viewBox="0 0 18 16"
                    fill="#DAA520" 
                  >
                    <path d="M9.09815 0.361679L11.1054 6.06601H17.601L12.3459 9.59149L14.3532 15.2958L9.09815 11.7703L3.84309 15.2958L5.85035 9.59149L0.595291 6.06601H7.0909L9.09815 0.361679Z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-600 dark:text-gray-300 text-base leading-relaxed italic">
                {testimonial.quote}
              </p>
            </div>
          ))}
        </div>
      </div>
      <div className="absolute top-0 right-0 w-32 h-32 md:w-48 md:h-48 bg-blue-500 rounded-full opacity-20 transform translate-x-1/3 -translate-y-1/3" />
      <div className="absolute bottom-0 left-0 w-40 h-40 md:w-64 md:h-64 bg-blue-300 rounded-full opacity-20 transform -translate-x-1/3 translate-y-1/3" />
    </section>
  );
};

export default Testimonial;
