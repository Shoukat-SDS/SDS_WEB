import React, { useState } from "react";
import "animate.css"; // For wow animations

const Pricing = () => {
  const [isYearly, setIsYearly] = useState(false);

  const pricingData = [
    {
      name: "Starter",
      monthlyPrice: 199,
      yearlyPrice: 1990,
      description:
        "Perfect for startups and small businesses who want a professional online presence.",
      features: [
        { text: "Responsive Website (Landing Page)", available: true },
        { text: "Basic Branding & Logo Design", available: true },
        { text: "Social Media Setup (Facebook & Instagram)", available: true },
        { text: "SEO Starter Pack", available: true },
        { text: "Google Ads Management", available: false },
        { text: "Dedicated Account Manager", available: false },
      ],
      delay: ".1s",
    },
    {
      name: "Growth",
      monthlyPrice: 499,
      yearlyPrice: 4990,
      description:
        "Best for growing companies needing advanced marketing and custom digital solutions.",
      features: [
        { text: "Custom Web & Mobile App Development", available: true },
        { text: "UI/UX Design & Wireframing", available: true },
        { text: "Social Media Marketing (FB, IG, TikTok)", available: true },
        { text: "Full SEO Optimization", available: true },
        { text: "Meta & TikTok Ads Management", available: true },
        { text: "E-commerce Marketing", available: false },
      ],
      delay: ".15s",
    },
    {
      name: "Enterprise",
      monthlyPrice: 999,
      yearlyPrice: 9990,
      description:
        "Complete digital transformation package for enterprises & established brands.",
      features: [
        { text: "Advanced Web & Mobile App Development", available: true },
        { text: "Complete Branding & UI/UX Design", available: true },
        {
          text: "Full Social Media Marketing (FB, IG, TikTok, LinkedIn)",
          available: true,
        },
        { text: "Enterprise-level SEO", available: true },
        { text: "Google, Meta & TikTok Ads", available: true },
        { text: "Dedicated Account Manager", available: true },
      ],
      delay: ".2s",
    },
  ];

  return (
    <section id="pricing" className="py-16 md:py-24 bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 flex justify-center relative overflow-hidden">
      <div className="container px-4 md:px-6">
        <div className="text-center mb-12 md:mb-16 animate__animated animate__fadeInDown" style={{ animationDelay: '.1s' }}>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 dark:text-white mb-4">
            Flexible Pricing Plans
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Choose a plan that suits your needs. Switch between monthly and yearly billing for maximum flexibility.
          </p>
        </div>

        <div className="flex justify-center mb-12">
          <div className="flex items-center bg-gray-200 dark:bg-gray-700 rounded-full p-1">
            <span
              className={`px-4 py-2 text-sm font-semibold cursor-pointer transition-colors ${
                !isYearly ? 'bg-blue-500 text-white rounded-full' : 'text-gray-600 dark:text-gray-300'
              }`}
              onClick={() => setIsYearly(false)}
            >
              Monthly
            </span>
            <span
              className={`px-4 py-2 text-sm font-semibold cursor-pointer transition-colors ${
                isYearly ? 'bg-blue-500 text-white rounded-full' : 'text-gray-600 dark:text-gray-300'
              }`}
              onClick={() => setIsYearly(true)}
            >
              Yearly
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {pricingData.map((plan, index) => (
            <div
              key={index}
              className="relative bg-white dark:bg-gray-800 rounded-xl p-6 md:p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 animate__animated animate__fadeInUp"
              style={{ animationDelay: plan.delay }}
            >
              <div className="absolute top-0 left-0 w-16 h-16 bg-blue-500 rounded-br-full opacity-10" />
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white">
                  ${isYearly ? plan.yearlyPrice : plan.monthlyPrice}
                  <span className="text-base font-medium text-gray-500 dark:text-gray-400">
                    /{isYearly ? 'yr' : 'mo'}
                  </span>
                </h3>
                <h4 className="text-xl font-semibold text-blue-500">{plan.name}</h4>
              </div>
              <p className="text-gray-600 dark:text-gray-300 text-base mb-6">{plan.description}</p>
              <a
                href="javascript:void(0)"
                className="block text-center bg-blue-500 text-white font-semibold py-3 rounded-lg hover:bg-blue-600 transition-colors duration-300"
              >
                Start Free Trial
              </a>
              <div className="mt-6">
                {plan.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center mb-3">
                    <span
                      className={`w-5 h-5 flex items-center justify-center rounded-full mr-3 ${
                        feature.available ? 'bg-green-100 text-green-500' : 'bg-red-100 text-red-500'
                      }`}
                    >
                      {feature.available ? (
                        <svg className="w-3 h-3 fill-current" viewBox="0 0 8 6">
                          <path d="M2.90567 6.00024C2.68031 6.00024 2.48715 5.92812 2.294 5.74764L0.169254 3.43784C-0.0560926 3.18523 -0.0560926 2.78827 0.169254 2.53566C0.39461 2.28298 0.74873 2.28298 0.974086 2.53566L2.90567 4.66497L7.02642 0.189715C7.25175 -0.062913 7.60585 -0.062913 7.83118 0.189715C8.0566 0.442354 8.0566 0.839355 7.83118 1.09198L3.54957 5.78375C3.32415 5.92812 3.09882 6.00024 2.90567 6.00024Z" />
                        </svg>
                      ) : (
                        <svg className="w-3 h-3 fill-current" viewBox="0 0 8 8">
                          <path d="M1.40102 0.95486C1.27421 0.828319 1.07219 0.828354 0.945421 0.954965C0.818519 1.08171 0.818519 1.28389 0.945421 1.41063L0.945612 1.41083L3.54915 4.00184L0.955169 6.60202C0.955106 6.60209 0.95504 6.60215 0.954978 6.60222C0.828263 6.72897 0.82833 6.93101 0.955169 7.05769C1.01288 7.11533 1.09989 7.15024 1.17815 7.15024C1.25641 7.15024 1.34342 7.11533 1.40113 7.05769L1.29513 6.95156L1.40113 7.05769L4.00493 4.45706L6.59917 7.0575L6.59936 7.05769C6.65707 7.11533 6.74408 7.15024 6.82234 7.15024C6.9006 7.15024 6.98761 7.11533 7.04532 7.05769C7.17215 6.93102 7.17222 6.729 7.04553 6.60224C7.04546 6.60217 7.04539 6.6021 7.04532 6.60202L4.46051 4.00165L7.05507 1.4009C7.05511 1.40085 7.05516 1.4008 7.05521 1.40076L7.05526 1.40071L6.94907 1.29477L1.40102 0.95486Z" />
                        </svg>
                      )}
                    </span>
                    <p className="text-base text-gray-600 dark:text-gray-300">{feature.text}</p>
                  </div>
                ))}
              </div>
              <div className="absolute bottom-0 right-0 w-24 h-24 bg-blue-200 rounded-tl-full opacity-20" />
            </div>
          ))}
        </div>
      </div>
      <div className="absolute top-0 left-0 w-32 h-32 md:w-48 md:h-48 bg-blue-500 rounded-full opacity-20 transform -translate-x-1/3 -translate-y-1/3" />
      <div className="absolute bottom-0 right-0 w-40 h-40 md:w-64 md:h-64 bg-blue-300 rounded-full opacity-20 transform translate-x-1/3 translate-y-1/3" />
    </section>
  );
};

export default Pricing;
