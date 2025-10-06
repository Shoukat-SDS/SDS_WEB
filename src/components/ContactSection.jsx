// // import React, { useState } from 'react';
// // import 'animate.css';

// // const ContactSection = () => {
// //   const [contactForm, setContactForm] = useState({
// //     name: '',
// //     email: '',
// //     message: '',
// //   });

// //   const [subscribeForm, setSubscribeForm] = useState({
// //     name: '',
// //     email: '',
// //   });

// //   const handleContactChange = (e) => {
// //     setContactForm({
// //       ...contactForm,
// //       [e.target.name]: e.target.value,
// //     });
// //   };

// //   const handleSubscribeChange = (e) => {
// //     setSubscribeForm({
// //       ...subscribeForm,
// //       [e.target.name]: e.target.value,
// //     });
// //   };

// //   const handleContactSubmit = (e) => {
// //     e.preventDefault();
// //     // Add backend API call here (e.g., axios.post('/api/contact', contactForm))
// //     console.log('Contact Form Submitted:', contactForm);
// //     // Reset form after submission
// //     setContactForm({ name: '', email: '', message: '' });
// //   };

// //   const handleSubscribeSubmit = (e) => {
// //     e.preventDefault();
// //     // Add backend API call here (e.g., axios.post('/api/subscribe', subscribeForm))
// //     console.log('Subscribe Form Submitted:', subscribeForm);
// //     // Reset form after submission
// //     setSubscribeForm({ name: '', email: '' });
// //   };

// //   return (
// //     <section id="contact" className="pt-[120px] pb-20 overflow-hidden flex justify-center">
// //       <div className="container">
// //         <div className="flex flex-wrap mx-[-16px]">
// //           <div className="w-full lg:w-8/12 px-4">
// //             <div
// //               className="bg-primary bg-opacity-[3%] dark:bg-dark rounded-md p-11 mb-12 lg:mb-5 sm:p-[55px] lg:p-11 xl:p-[55px] animate__animated animate__fadeInUp"
// //               style={{ animationDelay: '.15s' }}
// //             >
// //               <h2 className="font-bold text-black dark:text-white text-2xl sm:text-3xl lg:text-2xl xl:text-3xl mb-3">
// //                 Need Help? Open a Ticket
// //               </h2>
// //               <p className="text-body-color text-base font-medium mb-12">
// //                 Our support team will get back to you ASAP via email.
// //               </p>
// //               <form onSubmit={handleContactSubmit}>
// //                 <div className="flex flex-wrap mx-[-16px]">
// //                   <div className="w-full md:w-1/2 px-4">
// //                     <div className="mb-8">
// //                       <label htmlFor="name" className="block text-sm font-medium text-dark dark:text-white mb-3">
// //                         Your Name
// //                       </label>
// //                       <input
// //                         type="text"
// //                         name="name"
// //                         placeholder="Enter your name"
// //                         value={contactForm.name}
// //                         onChange={handleContactChange}
// //                         className="w-full border border-transparent dark:bg-[#242B51] rounded-md shadow-one dark:shadow-signUp py-3 px-6 text-body-color text-base placeholder-body-color outline-none focus-visible:shadow-none focus:border-primary"
// //                       />
// //                     </div>
// //                   </div>
// //                   <div className="w-full md:w-1/2 px-4">
// //                     <div className="mb-8">
// //                       <label htmlFor="email" className="block text-sm font-medium text-dark dark:text-white mb-3">
// //                         Your Email
// //                       </label>
// //                       <input
// //                         type="email"
// //                         name="email"
// //                         placeholder="Enter your email"
// //                         value={contactForm.email}
// //                         onChange={handleContactChange}
// //                         className="w-full border border-transparent dark:bg-[#242B51] rounded-md shadow-one dark:shadow-signUp py-3 px-6 text-body-color text-base placeholder-body-color outline-none focus-visible:shadow-none focus:border-primary"
// //                       />
// //                     </div>
// //                   </div>
// //                   <div className="w-full px-4">
// //                     <div className="mb-8">
// //                       <label htmlFor="message" className="block text-sm font-medium text-dark dark:text-white mb-3">
// //                         Your Message
// //                       </label>
// //                       <textarea
// //                         name="message"
// //                         rows="5"
// //                         placeholder="Enter your Message"
// //                         value={contactForm.message}
// //                         onChange={handleContactChange}
// //                         className="w-full border border-transparent dark:bg-[#242B51] rounded-md shadow-one dark:shadow-signUp py-3 px-6 text-body-color text-base placeholder-body-color outline-none focus-visible:shadow-none focus:border-primary resize-none"
// //                       ></textarea>
// //                     </div>
// //                   </div>
// //                   <div className="w-full px-4">
// //                     <button
// //                       type="submit"
// //                       className="text-base font-medium text-white bg-primary py-4 px-9 hover:bg-opacity-80 hover:shadow-signUp rounded-md transition duration-300 ease-in-out"
// //                     >
// //                       Submit Ticket
// //                     </button>
// //                   </div>
// //                 </div>
// //               </form>
// //             </div>
// //           </div>
// //           <div className="w-full lg:w-4/12 px-4">
// //             <div
// //               className="relative z-10 rounded-md bg-primary bg-opacity-[3%] dark:bg-opacity-10 p-8 sm:p-11 lg:p-8 xl:p-11 mb-5 animate__animated animate__fadeInUp"
// //               style={{ animationDelay: '.2s' }}
// //             >
// //               <h3 className="text-black dark:text-white font-bold text-2xl leading-tight mb-4">
// //                 Subscribe to receive future updates
// //               </h3>
// //               <p className="font-medium text-base text-body-color leading-relaxed pb-11 mb-11 border-b border-body-color border-opacity-25 dark:border-white dark:border-opacity-25">
// //                 Lorem ipsum dolor sited Sed ullam corper consectur adipiscing Mae ornare massa quis lectus.
// //               </p>
// //               <form onSubmit={handleSubscribeSubmit}>
// //                 <input
// //                   type="text"
// //                   name="name"
// //                   placeholder="Enter your name"
// //                   value={subscribeForm.name}
// //                   onChange={handleSubscribeChange}
// //                   className="w-full border border-body-color border-opacity-10 dark:border-white dark:border-opacity-10 dark:bg-[#242B51] rounded-md py-3 px-6 font-medium text-body-color text-base placeholder-body-color outline-none focus-visible:shadow-none focus:border-primary focus:border-opacity-100 mb-4"
// //                 />
// //                 <input
// //                   type="email"
// //                   name="email"
// //                   placeholder="Enter your email"
// //                   value={subscribeForm.email}
// //                   onChange={handleSubscribeChange}
// //                   className="w-full border border-body-color border-opacity-10 dark:border-white dark:border-opacity-10 dark:bg-[#242B51] rounded-md py-3 px-6 font-medium text-body-color text-base placeholder-body-color outline-none focus-visible:shadow-none focus:border-primary focus:border-opacity-100 mb-4"
// //                 />
// //                 <input
// //                   type="submit"
// //                   value="Subscribe"
// //                   className="w-full border border-primary bg-primary rounded-md py-3 px-6 font-medium text-white text-base text-center outline-none cursor-pointer focus-visible:shadow-none hover:shadow-signUp hover:bg-opacity-80 transition duration-80 ease-in-out mb-4"
// //                 />
// //                 <p className="text-base text-body-color text-center font-medium leading-relaxed">
// //                   No spam guaranteed, So please don’t send any spam mail.
// //                 </p>
// //               </form>
// //               <div className="absolute top-0 left-0 z-[-1]">
// //                 <svg width="370" height="596" viewBox="0 0 370 596" fill="none" xmlns="http://www.w3.org/2000/svg">
// //                   <mask id="mask0_88:141" style={{ maskType: 'alpha' }} maskUnits="userSpaceOnUse" x="0" y="0" width="370" height="596">
// //                     <rect width="370" height="596" rx="2" fill="#1D2144" />
// //                   </mask>
// //                   <g mask="url(#mask0_88:141)">
// //                     <path opacity="0.15" d="M15.4076 50.9571L54.1541 99.0711L71.4489 35.1605L15.4076 50.9571Z" fill="url(#paint0_linear_88:141)" />
// //                     <path opacity="0.15" d="M20.7137 501.422L44.6431 474.241L6 470.624L20.7137 501.422Z" fill="url(#paint1_linear_88:141)" />
// //                     <path
// //                       opacity="0.1"
// //                       d="M331.676 198.309C344.398 204.636 359.168 194.704 358.107 180.536C357.12 167.363 342.941 159.531 331.265 165.71C318.077 172.69 318.317 191.664 331.676 198.309Z"
// //                       fill="url(#paint2_linear_88:141)"
// //                     />
// //                     <g opacity="0.3">
// //                       <path
// //                         d="M209 89.9999C216 77.3332 235.7 50.7999 258.5 45.9999C287 39.9999 303 41.9999 314 30.4999C325 18.9999 334 -3.50014 357 -3.50014C380 -3.50014 395 4.99986 408.5 -8.50014C422 -22.0001 418.5 -46.0001 452 -37.5001C478.8 -30.7001 515.167 -45 530 -53"
// //                         stroke="url(#paint3_linear_88:141)"
// //                       />
// //                       <path
// //                         d="M251 64.9999C258 52.3332 277.7 25.7999 300.5 20.9999C329 14.9999 345 16.9999 356 5.49986C367 -6.00014 376 -28.5001 399 -28.5001C422 -28.5001 437 -20.0001 450.5 -33.5001C464 -47.0001 460.5 -71.0001 494 -62.5001C520.8 -55.7001 557.167 -70 572 -78"
// //                         stroke="url(#paint4_linear_88:141)"
// //                       />
// //                       <path
// //                         d="M212 73.9999C219 61.3332 238.7 34.7999 261.5 29.9999C290 23.9999 306 25.9999 317 14.4999C328 2.99986 337 -19.5001 360 -19.5001C383 -19.5001 398 -11.0001 411.5 -24.5001C425 -38.0001 421.5 -62.0001 455 -53.5001C481.8 -46.7001 518.167 -61 533 -69"
// //                         stroke="url(#paint5_linear_88:141)"
// //                       />
// //                       <path
// //                         d="M249 40.9999C256 28.3332 275.7 1.79986 298.5 -3.00014C327 -9.00014 343 -7.00014 354 -18.5001C365 -30.0001 374 -52.5001 397 -52.5001C420 -52.5001 435 -44.0001 448.5 -57.5001C462 -71.0001 458.5 -95.0001 492 -86.5001C518.8 -79.7001 555.167 -94 570 -102"
// //                         stroke="url(#paint6_linear_88:141)"
// //                       />
// //                     </g>
// //                   </g>
// //                   <defs>
// //                     <linearGradient id="paint0_linear_88:141" x1="13.4497" y1="63.5059" x2="81.144" y2="41.5072" gradientUnits="userSpaceOnUse">
// //                       <stop stop-color="white" />
// //                       <stop offset="1" stop-color="white" stop-opacity="0" />
// //                     </linearGradient>
// //                     <linearGradient id="paint1_linear_88:141" x1="28.1579" y1="501.301" x2="8.69936" y2="464.391" gradientUnits="userSpaceOnUse">
// //                       <stop stop-color="white" />
// //                       <stop offset="1" stop-color="white" stop-opacity="0" />
// //                     </linearGradient>
// //                     <linearGradient id="paint2_linear_88:141" x1="338" y1="167" x2="349.488" y2="200.004" gradientUnits="userSpaceOnUse">
// //                       <stop stop-color="white" />
// //                       <stop offset="1" stop-color="white" stop-opacity="0" />
// //                     </linearGradient>
// //                     <linearGradient id="paint3_linear_88:141" x1="369.5" y1="-53" x2="369.5" y2="89.9999" gradientUnits="userSpaceOnUse">
// //                       <stop stop-color="white" />
// //                       <stop offset="1" stop-color="white" stop-opacity="0" />
// //                     </linearGradient>
// //                     <linearGradient id="paint4_linear_88:141" x1="411.5" y1="-78" x2="411.5" y2="64.9999" gradientUnits="userSpaceOnUse">
// //                       <stop stop-color="white" />
// //                       <stop offset="1" stop-color="white" stop-opacity="0" />
// //                     </linearGradient>
// //                     <linearGradient id="paint5_linear_88:141" x1="372.5" y1="-69" x2="372.5" y2="73.9999" gradientUnits="userSpaceOnUse">
// //                       <stop stop-color="white" />
// //                       <stop offset="1" stop-color="white" stop-opacity="0" />
// //                     </linearGradient>
// //                     <linearGradient id="paint6_linear_88:141" x1="409.5" y1="-102" x2="409.5" y2="40.9999" gradientUnits="userSpaceOnUse">
// //                       <stop stop-color="white" />
// //                       <stop offset="1" stop-color="white" stop-opacity="0" />
// //                     </linearGradient>
// //                   </defs>
// //                 </svg>
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //       </div>
// //     </section>
// //   );
// // };

// // export default ContactSection;
// import React, { useState } from 'react';
// import 'animate.css';
// import { useForm, ValidationError } from '@formspree/react';

// const ContactSection = () => {
//   const [state, handleSubmit] = useForm("xovnzerw");
//   const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
//   const [subscribeForm, setSubscribeForm] = useState({ name: '', email: '' });

//   const handleContactChange = (e) => {
//     setContactForm({ ...contactForm, [e.target.name]: e.target.value });
//   };

//   const handleSubscribeChange = (e) => {
//     setSubscribeForm({ ...subscribeForm, [e.target.name]: e.target.value });
//   };

//   const handleContactSubmit = (e) => {
//     e.preventDefault();
//     // Add your contact form submission logic here
//     console.log('Contact Form Submitted:', contactForm);
//   };

//   const handleSubscribeSubmit = (e) => {
//     e.preventDefault();
//     // Add your subscribe form submission logic here
//     console.log('Subscribe Form Submitted:', subscribeForm);
//   };

//   return (
//     <section id="contact" className="py-16 md:py-24 bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 flex justify-center relative overflow-hidden">
//       <div className="container px-4 md:px-6">
//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//           <div className="lg:col-span-2">
//             <div className="bg-white dark:bg-gray-800 rounded-xl p-6 md:p-8 shadow-lg animate__animated animate__fadeInLeft" style={{ animationDelay: '.15s' }}>
//               <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 dark:text-white mb-4">
//                 Get in Touch
//               </h2>
//               <p className="text-gray-600 dark:text-gray-300 text-base md:text-lg mb-8">
//                 Have a question or need assistance? Our team is here to help you promptly.
//               </p>
//               <form onSubmit={handleSubmit}>
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                   <div>
//                     <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">
//                       Your Name
//                     </label>
//                     <input
//                       type="text"
//                       name="name"
//                       placeholder="Enter your name"
//                       value={contactForm.name}
//                       onChange={handleContactChange}
//                       className="w-full bg-gray-100 dark:bg-gray-700 rounded-lg py-3 px-4 text-gray-800 dark:text-gray-200 placeholder-gray-400 outline-none focus:ring-2 focus:ring-blue-500 transition"
//                     />
//                   </div>
//                   <div>
//                     <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">
//                       Your Email
//                     </label>
//                     <input
//                       type="email"
//                       name="email"
//                       placeholder="Enter your email"
//                       value={contactForm.email}
//                       onChange={handleContactChange}
//                       className="w-full bg-gray-100 dark:bg-gray-700 rounded-lg py-3 px-4 text-gray-800 dark:text-gray-200 placeholder-gray-400 outline-none focus:ring-2 focus:ring-blue-500 transition"
//                     />
//                   </div>
//                   <div className="md:col-span-2">
//                     <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">
//                       Your Message
//                     </label>
//                     <textarea
//                       name="message"
//                       rows="5"
//                       placeholder="Enter your message"
//                       value={contactForm.message}
//                       onChange={handleContactChange}
//                       className="w-full bg-gray-100 dark:bg-gray-700 rounded-lg py-3 px-4 text-gray-800 dark:text-gray-200 placeholder-gray-400 outline-none focus:ring-2 focus:ring-blue-500 transition resize-none"
//                     ></textarea>
//                   </div>
//                   <div className="md:col-span-2">
//                     <button
//                       type="submit"
//                       className="w-full bg-blue-500 text-white font-semibold py-3 rounded-lg hover:bg-blue-600 transition-colors duration-300"
//                     >
//                       Send
//                     </button>
//                   </div>
//                 </div>
//               </form>
//             </div>
//           </div>
//           <div className="lg:col-span-1">
//             <div className="bg-white dark:bg-gray-800 rounded-xl p-6 md:p-8 shadow-lg animate__animated animate__fadeInRight" style={{ animationDelay: '.2s' }}>
//               <h3 className="text-xl md:text-2xl font-bold text-gray-800 dark:text-white mb-4">
//                 Stay Updated
//               </h3>
//               <p className="text-gray-600 dark:text-gray-300 text-base mb-6">
//                 Subscribe to our newsletter for the latest updates and exclusive offers.
//               </p>
//               <form onSubmit={handleSubscribeSubmit}>
//                 <input
//                   type="text"
//                   name="name"
//                   placeholder="Your name"
//                   value={subscribeForm.name}
//                   onChange={handleSubscribeChange}
//                   className="w-full bg-gray-100 dark:bg-gray-700 rounded-lg py-3 px-4 text-gray-800 dark:text-gray-200 placeholder-gray-400 outline-none focus:ring-2 focus:ring-blue-500 transition mb-4"
//                 />
//                 <input
//                   type="email"
//                   name="email"
//                   placeholder="Your email"
//                   value={subscribeForm.email}
//                   onChange={handleSubscribeChange}
//                   className="w-full bg-gray-100 dark:bg-gray-700 rounded-lg py-3 px-4 text-gray-800 dark:text-gray-200 placeholder-gray-400 outline-none focus:ring-2 focus:ring-blue-500 transition mb-4"
//                 />
//                 <input
//                   type="submit"
//                   value="Subscribe"
//                   className="w-full bg-blue-500 text-white font-semibold py-3 rounded-lg hover:bg-blue-600 transition-colors duration-300"
//                 />
//                 <p className="text-sm text-gray-600 dark:text-gray-300 text-center mt-4">
//                   We respect your privacy. No spam, ever.
//                 </p>
//               </form>
//               <div className="absolute bottom-0 right-0 w-24 h-24 bg-blue-200 rounded-tl-full opacity-20" />
//             </div>
//           </div>
//         </div>
//       </div>
//       <div className="absolute top-0 left-0 w-32 h-32 md:w-48 md:h-48 bg-blue-500 rounded-full opacity-20 transform -translate-x-1/3 -translate-y-1/3" />
//       <div className="absolute bottom-0 right-0 w-40 h-40 md:w-64 md:h-64 bg-blue-300 rounded-full opacity-20 transform translate-x-1/3 translate-y-1/3" />
//     </section>
//   );
// };

// export default ContactSection;

import React, { useState, useEffect } from "react";
import "animate.css";
import { useForm, ValidationError } from "@formspree/react";
import Swal from "sweetalert2";

const ContactSection = () => {
  const [state, handleSubmit] = useForm("xovnzerw");
  const [subscribeForm, setSubscribeForm] = useState({ name: "", email: "" });

  // 🔹 SweetAlert trigger on form result
  useEffect(() => {
    if (state.succeeded) {
      Swal.fire({
        icon: "success",
        title: "Message Sent!",
        text: "Thanks for contacting us. We’ll get back to you soon.",
        confirmButtonColor: "#3B82F6", // Tailwind blue-500
      });
    }
    if (state.errors && state.errors.length > 0) {
      Swal.fire({
        icon: "error",
        title: "Submission Failed!",
        text: "Please check your details and try again.",
        confirmButtonColor: "#EF4444", // Tailwind red-500
      });
    }
  }, [state.succeeded, state.errors]);

  // Newsletter form handlers
  const handleSubscribeChange = (e) => {
    setSubscribeForm({ ...subscribeForm, [e.target.name]: e.target.value });
  };

  const handleSubscribeSubmit = (e) => {
    e.preventDefault();
    if (!subscribeForm.email) {
      Swal.fire({
        icon: "warning",
        title: "Email Required",
        text: "Please enter your email to subscribe.",
        confirmButtonColor: "#F59E0B", // amber
      });
      return;
    }
    Swal.fire({
      icon: "success",
      title: "Subscribed!",
      text: "You’ve been added to our newsletter.",
      confirmButtonColor: "#3B82F6",
    });
    console.log("Subscribe Form Submitted:", subscribeForm);
    setSubscribeForm({ name: "", email: "" });
  };

  return (
    <section
      id="contact"
      className="py-16 md:py-24 bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 flex justify-center relative overflow-hidden"
    >
      <div className="container px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div
              className="bg-white dark:bg-gray-800 rounded-xl p-6 md:p-8 shadow-lg animate__animated animate__fadeInLeft"
              style={{ animationDelay: ".15s" }}
            >
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 dark:text-white mb-4">
                Get in Touch
              </h2>
              <p className="text-gray-600 dark:text-gray-300 text-base md:text-lg mb-8">
                Have a question or need assistance? Our team is here to help you
                promptly.
              </p>

              <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2"
                    >
                      Your Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="Enter your name"
                      className="w-full bg-gray-100 dark:bg-gray-700 rounded-lg py-3 px-4 text-gray-800 dark:text-gray-200 placeholder-gray-400 outline-none focus:ring-2 focus:ring-blue-500 transition"
                    />
                    <ValidationError
                      prefix="Name"
                      field="name"
                      errors={state.errors}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2"
                    >
                      Your Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="Enter your email"
                      className="w-full bg-gray-100 dark:bg-gray-700 rounded-lg py-3 px-4 text-gray-800 dark:text-gray-200 placeholder-gray-400 outline-none focus:ring-2 focus:ring-blue-500 transition"
                    />
                    <ValidationError
                      prefix="Email"
                      field="email"
                      errors={state.errors}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="whatsapp"
                      className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2"
                    >
                      WhatsApp Number (with country code)
                    </label>
                    <input
                      type="tel"
                      name="whatsapp"
                      required
                      placeholder="+92XXXXXXXXXX"
                      pattern="^\+\d{10,15}$" // ✅ ensure +92 style input with digits only
                      className="w-full bg-gray-100 dark:bg-gray-700 rounded-lg py-3 px-4 text-gray-800 dark:text-gray-200 placeholder-gray-400 outline-none focus:ring-2 focus:ring-blue-500 transition"
                    />
                    <ValidationError
                      prefix="WhatsApp"
                      field="whatsapp"
                      errors={state.errors}
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2"
                    >
                      Your Message
                    </label>
                    <textarea
                      name="message"
                      required
                      rows="5"
                      placeholder="Enter your message"
                      className="w-full bg-gray-100 dark:bg-gray-700 rounded-lg py-3 px-4 text-gray-800 dark:text-gray-200 placeholder-gray-400 outline-none focus:ring-2 focus:ring-blue-500 transition resize-none"
                    ></textarea>
                    <ValidationError
                      prefix="Message"
                      field="message"
                      errors={state.errors}
                    />
                  </div>

                  <div className="md:col-span-2">
                    <button
                      type="submit"
                      disabled={state.submitting}
                      className="w-full bg-blue-500 text-white font-semibold py-3 rounded-lg hover:bg-blue-600 transition-colors duration-300 disabled:opacity-60"
                    >
                      {state.submitting ? "Sending..." : "Send"}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-1">
            <div
              className="bg-white dark:bg-gray-800 rounded-xl p-6 md:p-8 shadow-lg animate__animated animate__fadeInRight relative h-full overflow-hidden"
              style={{ animationDelay: ".2s" }}
            >
              <h3 className="text-xl md:text-2xl font-bold text-gray-800 dark:text-white mb-4">
                Stay Updated
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-base mb-6">
                Subscribe to our newsletter for the latest updates and exclusive
                offers.
              </p>

              <form onSubmit={handleSubscribeSubmit}>
                <input
                  type="text"
                  name="name"
                  placeholder="Your name"
                  value={subscribeForm.name}
                  onChange={handleSubscribeChange}
                  className="w-full bg-gray-100 dark:bg-gray-700 rounded-lg py-3 px-4 text-gray-800 dark:text-gray-200 placeholder-gray-400 outline-none focus:ring-2 focus:ring-blue-500 transition mb-4"
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Your email"
                  value={subscribeForm.email}
                  onChange={handleSubscribeChange}
                  className="w-full bg-gray-100 dark:bg-gray-700 rounded-lg py-3 px-4 text-gray-800 dark:text-gray-200 placeholder-gray-400 outline-none focus:ring-2 focus:ring-blue-500 transition mb-4"
                  required
                />
                <input
                  type="submit"
                  value="Subscribe"
                  className="w-full bg-blue-500 text-white font-semibold py-3 rounded-lg hover:bg-blue-600 transition-colors duration-300"
                />
                <p className="text-sm text-gray-600 dark:text-gray-300 text-center mt-4">
                  We respect your privacy. No spam, ever.
                </p>
              </form>

              <div className="absolute bottom-0 right-0 w-24 h-24 bg-blue-200 rounded-tl-full opacity-20" />
            </div>
          </div>
        </div>
      </div>

      {/* Background shapes */}
      <div className="absolute top-0 left-0 w-32 h-32 md:w-48 md:h-48 bg-blue-500 rounded-full opacity-20 transform -translate-x-1/3 -translate-y-1/3" />
      <div className="absolute bottom-0 right-0 w-40 h-40 md:w-64 md:h-64 bg-blue-300 rounded-full opacity-20 transform translate-x-1/3 translate-y-1/3" />
    </section>
  );
};

export default ContactSection;
