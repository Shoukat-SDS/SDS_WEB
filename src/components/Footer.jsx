import React from "react";
import "animate.css";
import LogoLight from "../assets/Web_Soft_Desk_Solution_Logo@3x.png";
import LogoDark from "../assets/W_Web_Soft_Desk_Solution_Logo@3x@3x.png";

const Footer = () => {
  const socialLinks = [
    {
      href: "https://www.facebook.com/softdesksolution1",
      ariaLabel: "Facebook",
      svg: (
        <svg width="24" height="24" viewBox="0 0 24 24" className="fill-current">
          <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
        </svg>
      ),
    },
    {
      href: "https://www.linkedin.com/company/softdesksolution/",
      ariaLabel: "LinkedIn",
      svg: (
        <svg width="24" height="24" viewBox="0 0 24 24" className="fill-current">
          <path d="M19 0H5a5 5 0 00-5 5v14a5 5 0 005 5h14a5 5 0 005-5V5a5 5 0 00-5-5zM8 19H5V8h3v11zm-1.5-12.5a2.25 2.25 0 110-4.5 2.25 2.25 0 010 4.5zm12 12.5h-3v-5.5c0-1.31-.05-3-1.83-3-1.83 0-2.11 1.43-2.11 2.91V19h-3V8h3v1.64h.04c.4-.76 1.39-1.64 2.86-1.64 3.06 0 3.62 2.02 3.62 4.64V19z" />
        </svg>
      ),
    },
    {
      href: "https://www.youtube.com",
      ariaLabel: "YouTube",
      svg: (
        <svg width="24" height="24" viewBox="0 0 24 24" className="fill-current">
          <path d="M21.58 7.19c-.23-.86-.91-1.54-1.77-1.77C18.25 5 12 5 12 5s-6.25 0-7.81.42c-.86.23-1.54.91-1.77 1.77C2 8.75 2 12 2 12s0 3.25.42 4.81c.23.86.91 1.54 1.77 1.77C5.75 19 12 19 12 19s6.25 0 7.81-.42c.86-.23 1.54-.91 1.77-1.77C22 15.25 22 12 22 12s0-3.25-.42-4.81zM10 15.5v-7l6 3.5-6 3.5z" />
        </svg>
      ),
    },
    {
      href: "https://www.instagram.com/softdesksolution/",
      ariaLabel: "Instagram",
      svg: (
        <svg width="24" height="24" viewBox="0 0 24 24" className="fill-current">
          <path d="M12 2.16c3.2 0 3.58 0 4.85.07 1.17.07 1.97.24 2.67.51.73.28 1.34.66 1.95 1.27.61.61 1 1.22 1.27 1.95.27.7.44 1.5.51 2.67.07 1.27.07 1.65.07 4.85s0 3.58-.07 4.85c-.07 1.17-.24 1.97-.51 2.67-.28.73-.66 1.34-1.27 1.95-.61.61-1.22 1-1.95 1.27-.7.27-1.5.44-2.67.51-1.27.07-1.65.07-4.85.07s-3.58 0-4.85-.07c-1.17-.07-1.97-.24-2.67-.51-.73-.28-1.34-.66-1.95-1.27-.61-.61-1-1.22-1.27-1.95-.27-.7-.44-1.5-.51-2.67C2.16 15.58 2.16 15.2 2.16 12s0-3.58.07-4.85c.07-1.17.24-1.97.51-2.67.28-.73.66-1.34 1.27-1.95.61-.61 1.22-1 1.95-1.27.7-.27 1.5-.44 2.67-.51C8.42 2.16 8.8 2.16 12 2.16zm0-2.16C8.73 0 8.31 0 7 0.07 5.69.14 4.55.38 3.65.82 2.73 1.27 1.92 1.92 1.27 2.73.82 3.65.58 4.79.51 6.1.44 7.41.44 7.83 0 12s0 4.59.07 5.9c.07 1.31.31 2.45.75 3.35.45.92 1.1 1.73 1.91 2.38.81.65 1.62 1.3 2.54 1.75 1.31.45 2.45.69 3.76.75 1.31.07 1.73.07 5.1.07s4.79 0 6.1-.07c1.31-.06 2.45-.3 3.35-.75.92-.45 1.73-1.1 2.38-1.91.65-.81 1.3-1.62 1.75-2.54.45-1.31.69-2.45.75-3.76C24 16.59 24 16.17 24 12s0-4.59-.07-5.9c-.06-1.31-.3-2.45-.75-3.35-.45-.92-1.1-1.73-1.91-2.38-.81-.65-1.62-1.3-2.54-1.75-1.31-.45-2.45-.69-3.76-.75C15.69 0 15.27 0 12 0zm0 5.83c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6zm0 10c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm4.41-10.41c-.78 0-1.41-.63-1.41-1.41s.63-1.41 1.41-1.41 1.41.63 1.41 1.41-.63 1.41-1.41 1.41z" />
        </svg>
      ),
    },
  ];

  const footerLinks = [
    {
      title: "Quick Links",
      links: [
        { text: "Pricing", href: "#pricing" },
        { text: "About", href: "#about" },
        { text: "Contact", href: "#contact" },
      ],
    },
    {
      title: "US Office",
      links: [
        { text: "18773 W Meadow Grass Dr Lake Villa 60046", href: "#" },
        { text: "contact@softdesksolution.com", href: "mailto:contact@softdesksolution.com" },
        { text: "+1 (773) 937-2700", href: "tel:+17739372700" },
      ],
    },
    {
      title: "Pakistan Office",
      links: [
        { text: "A-609 Gulshan-e-Hadeed Phase 2 Bin Qasim Karachi", href: "#" },
        { text: "info@softdesksolution.com", href: "mailto:info@softdesksolution.com" },
        { text: "+92-336-3710499", href: "tel:+923363710499" },
      ],
    },
  ];

  return (
    <footer className="relative py-16 bg-gray-900 dark:bg-gray-950 text-gray-300 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 animate__animated animate__fadeInUp" style={{ animationDelay: ".1s" }}>
          <div className="space-y-6">
            <a href="/" className="inline-block">
              <img
                src={LogoLight}
                alt="logo"
                className="w-36 dark:hidden"
              />
              <img
                src={LogoDark}
                alt="logo"
                className="w-36 hidden dark:block"
              />
            </a>
            <p className="text-sm leading-relaxed">
              Empowering businesses with innovative IT solutions to thrive in the digital era.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  aria-label={link.ariaLabel}
                  className="text-gray-400 hover:text-blue-500 transition-colors duration-300"
                >
                  {link.svg}
                </a>
              ))}
            </div>
          </div>

          {footerLinks.map((section, index) => (
            <div key={index} className="space-y-4">
              <h2 className="text-lg font-semibold text-white">{section.title}</h2>
              <ul className="space-y-2">
                {section.links.map((link, idx) => (
                  <li key={idx}>
                    <a
                      href={link.href}
                      className="text-sm text-gray-400 hover:text-blue-500 transition-colors duration-300"
                    >
                      {link.text}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="container mx-auto px-4 md:px-6">
      <div className="mt-12 pt-8 border-t border-gray-800 text-right">
        <p className="text-sm text-gray-400">
          &copy; 2025 <span className="font-semibold text-white">Soft Desk Solution LLC</span>.<br /> All rights reserved.
        </p>
      </div>
      </div>
      <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500 rounded-full opacity-20 transform translate-x-1/3 -translate-y-1/3" />
      <div className="absolute bottom-0 left-0 w-40 h-40 bg-blue-300 rounded-full opacity-20 transform -translate-x-1/3 translate-y-1/3" />
    </footer>
  );
};

export default Footer;