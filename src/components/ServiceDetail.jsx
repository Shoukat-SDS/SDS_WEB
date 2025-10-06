// src/pages/ServiceDetail.jsx
import { useParams } from "react-router-dom";
import services from "../data/serviceConfig";
import { useForm, ValidationError } from "@formspree/react";
import Swal from "sweetalert2";

const ServiceDetail = () => {
  const { serviceId } = useParams();
  const service = services.find((s) => s.id === serviceId);

  // 🔹 Formspree Hook (replace "xovnzerw" with your actual form ID)
  const [state, handleSubmit] = useForm("xovnzerw");

  // 🔹 SweetAlert trigger
  if (state.succeeded) {
    Swal.fire({
      icon: "success",
      title: "Message Sent!",
      text: "Thanks for contacting us. We’ll get back to you soon.",
      confirmButtonColor: "#3B82F6",
    });
  }
  if (state.errors && state.errors.length > 0) {
    Swal.fire({
      icon: "error",
      title: "Submission Failed!",
      text: "Please check your details and try again.",
      confirmButtonColor: "#EF4444",
    });
  }

  if (!service) {
    return (
      <div className="container mx-auto px-4 py-8">Service not found 🚫</div>
    );
  }

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen">
      <div className="container mx-auto px-4 py-12">
        {/* Page Header */}
        <div className="text-center mb-12">
          <div
            className="mx-auto mb-6 flex items-center justify-center"
            dangerouslySetInnerHTML={{ __html: service.icon }}
          />
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            {service.title}
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            {service.longDescription}
          </p>
        </div>

        {/* Sections Renderer */}
        <div className="space-y-16">
          {service.sections.map((section, idx) => (
            <div key={idx}>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                {section.title}
              </h2>

              {/* Features List */}
              {section.type === "features" && (
                <ul className="space-y-3">
                  {section.items.map((feat, i) => (
                    <li key={i} className="flex items-start">
                      <span className="flex-shrink-0 h-6 w-6 text-blue-600 mr-2">
                        <svg
                          className="h-6 w-6"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      </span>
                      <span className="text-gray-700 dark:text-gray-300">
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>
              )}

              {/* Subservices */}
              {section.type === "subservices" && (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {section.items.map((sub) => (
                    <div
                      key={sub.id}
                      className="bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 p-6"
                    >
                      <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                        {sub.name}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-6">
                        {sub.description}
                      </p>

                      {/* Pricing options */}
                      {sub.options && (
                        <div className="space-y-3">
                          {sub.options.map((opt) => (
                            <div
                              key={opt.id}
                              className="border-t dark:border-gray-700 pt-3"
                            >
                              <p className="font-medium text-gray-900 dark:text-white">
                                {opt.name}
                              </p>
                              {opt.pricing?.starter && (
                                <p className="text-blue-600 dark:text-blue-400 font-medium">
                                  PKR {opt.pricing.starter.toLocaleString()}{" "}
                                  (Starter)
                                </p>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {/* Add-ons */}
              {section.type === "addOns" && (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {section.items.map((addon) => (
                    <div
                      key={addon.id}
                      className="bg-gray-100 dark:bg-gray-700 p-5 rounded-lg shadow-sm"
                    >
                      <h4 className="font-semibold text-gray-900 dark:text-white">
                        {addon.name}
                      </h4>
                      <p className="text-gray-600 dark:text-gray-300 text-sm mb-2">
                        {addon.description}
                      </p>
                      <p className="text-blue-600 dark:text-blue-400 font-medium">
                        {addon.pricing.flat
                          ? `PKR ${addon.pricing.flat.toLocaleString()}`
                          : addon.pricing.monthly
                          ? `PKR ${addon.pricing.monthly.toLocaleString()} / month`
                          : ""}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* 🔹 Contact Form Section (Formspree) */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-8">
            Interested in {service.title}?
          </h2>
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                {/* Name */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 
                   rounded-lg focus:ring-blue-500 focus:border-blue-500 
                   dark:bg-gray-700 dark:text-white"
                  />
                  <ValidationError
                    prefix="Name"
                    field="name"
                    errors={state.errors}
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 
                   rounded-lg focus:ring-blue-500 focus:border-blue-500 
                   dark:bg-gray-700 dark:text-white"
                  />
                  <ValidationError
                    prefix="Email"
                    field="email"
                    errors={state.errors}
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Phone
                  </label>
                  <input
                    type="tel"
                    name="whatsapp"
                    required
                    placeholder="+92XXXXXXXXXX"
                    pattern="^\+\d{10,15}$"
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 
                   rounded-lg focus:ring-blue-500 focus:border-blue-500 
                   dark:bg-gray-700 dark:text-white"
                  />
                  <ValidationError
                    prefix="Phone"
                    field="phone"
                    errors={state.errors}
                  />
                </div>

                {/* Service */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Service
                  </label>
                  {/* Disabled field (show ke liye) */}
                  <input
                    type="text"
                    value={service.title}
                    disabled
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 
                   rounded-lg bg-gray-100 dark:bg-gray-600 dark:text-white"
                  />
                  {/* Hidden field (Formspree ke liye) */}
                  <input type="hidden" name="service" value={service.title} />
                </div>

                {/* Message (full row) */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 
                   rounded-lg focus:ring-blue-500 focus:border-blue-500 
                   dark:bg-gray-700 dark:text-white"
                  ></textarea>
                  <ValidationError
                    prefix="Message"
                    field="message"
                    errors={state.errors}
                  />
                </div>
              </div>

              {/* Submit Button */}
              <div className="text-center">
                <button
                  type="submit"
                  disabled={state.submitting}
                  className="inline-flex items-center px-6 py-3 border border-transparent 
                 text-base font-medium rounded-md text-white 
                 bg-blue-600 hover:bg-blue-700 
                 focus:outline-none focus:ring-2 focus:ring-offset-2 
                 focus:ring-blue-500 disabled:opacity-50"
                >
                  {state.submitting ? "Sending..." : "Send Message"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetail;
