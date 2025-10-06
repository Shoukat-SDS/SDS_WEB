// // src/config/serviceConfig.js
// // Centralized services + subservices + options + pricing (PKR)
// // NOTE: prices are market-informed estimates (hardcoded). Adjust as needed.

// const services = [
//   /**
//    * 1) Web Development (category)
//    * - subservices: wordpress, shopify, woocommerce, static, mern, headless
//    */
//   {
//     id: "web-development",
//     title: "Web Development",
//     showOnHome: true,
//     shortDescription:
//       "Responsive, SEO-friendly and scalable websites — from brochure sites to full e-commerce & custom apps.",
//     longDescription:
//       "Hum custom websites banate hain — CMS-based (WordPress/WooCommerce), hosted storefronts (Shopify), single-page apps (Next.js/React) aur full custom stacks (MERN / Node.js). Har project ke liye UI, performance, security aur basic SEO include hota hai.",
//     icon: `
//       <svg width="40" height="41" viewBox="0 0 40 41" className="fill-current">
//         <path
//           opacity="0.5"
//           d="M37.7778 40.2223H24C22.8954 40.2223 22 39.3268 22 38.2223V20.0001C22 18.8955 22.8954 18.0001 24 18.0001H37.7778C38.8823 18.0001 39.7778 18.8955 39.7778 20.0001V38.2223C39.7778 39.3268 38.8823 40.2223 37.7778 40.2223Z"
//         />
//         <path d="M23.2222 0C22.6699 0 22.2222 0.447715 22.2222 1V12.3333C22.2222 12.8856 22.6699 13.3333 23.2222 13.3333H39C39.5523 13.3333 40 12.8856 40 12.3333V0.999999C40 0.447714 39.5523 0 39 0H23.2222ZM0 39C0 39.5523 0.447715 40 1 40H16.7778C17.3301 40 17.7778 39.5523 17.7778 39V27.6667C17.7778 27.1144 17.3301 26.6667 16.7778 26.6667H1C0.447716 26.6667 0 27.1144 0 27.6667V39ZM0 21.2222C0 21.7745 0.447715 22.2222 1 22.2222H16.7778C17.3301 22.2222 17.7778 21.7745 17.7778 21.2222V0.999999C17.7778 0.447714 17.3301 0 16.7778 0H1C0.447716 0 0 0.447715 0 1V21.2222Z" />
//       </svg>
//     `,
//     delay: ".15s",
//     featuresHighlight: [
//       "Mobile-first responsive design",
//       "Performance & Lighthouse optimizations",
//       "Basic on-page SEO setup",
//       "1 month free support on launch (by default)",
//     ],
//     subservices: [
//       {
//         id: "wordpress",
//         name: "WordPress Development",
//         description:
//           "Custom themes, plugin setup, Woocommerce integration, content training and lightweight SEO.",
//         techStack: ["WordPress", "PHP", "ACF", "WooCommerce"],
//         options: [
//           {
//             id: "wp-scratch",
//             name: "Design from scratch",
//             summary:
//               "Custom design + theme from zero. Best for unique brand needs.",
//             pricing: {
//               starter: 35000,
//               professional: 80000,
//               enterprise: 150000,
//             },
//             timeline: "2–5 weeks",
//             deliverables: [
//               "Custom theme (Figma -> coded)",
//               "Up to 8 content pages",
//               "Contact form + basic SEO",
//               "Deployment + 1 month support",
//             ],
//           },
//           {
//             id: "wp-template",
//             name: "Template setup & customization",
//             summary: "Premium theme setup + small customizations.",
//             pricing: { starter: 20000, professional: 45000, enterprise: 80000 },
//             timeline: "1–2 weeks",
//             notes: "Premium theme license not included.",
//           },
//           {
//             id: "wp-migration",
//             name: "Migration / Rebuild (to WP)",
//             summary: "From static or other CMS -> WordPress migration.",
//             pricing: { fixed: 25000 },
//             timeline: "1–3 weeks",
//             deliverables: ["Data/content migration + URLs mapping"],
//           },
//           {
//             id: "wp-maintenance",
//             name: "Maintenance (monthly)",
//             summary: "Updates, backups, security monitoring.",
//             pricingMonthly: { basic: 3000, pro: 10000 },
//           },
//         ],
//       },
//       {
//         id: "shopify",
//         name: "Shopify Store",
//         description:
//           "Shopify setup, theme customization, payment & shipping integration, app configuration.",
//         techStack: ["Shopify", "Liquid", "Apps"],
//         options: [
//           {
//             id: "shopify-template",
//             name: "Template store (fast launch)",
//             summary: "Choose a theme, customize branding & products.",
//             pricing: {
//               starter: 60000,
//               professional: 140000,
//               enterprise: 300000,
//             },
//             timeline: "1–3 weeks",
//             deliverables: [
//               "Theme setup",
//               "3–50 products",
//               "Payments & shipping",
//             ],
//           },
//           {
//             id: "shopify-custom",
//             name: "Custom Shopify development",
//             summary: "Custom sections, headless options, complex integrations.",
//             pricing: { professional: 200000, enterprise: 500000 },
//             timeline: "3–8 weeks",
//           },
//           {
//             id: "shopify-maintenance",
//             name: "Shopify support (monthly)",
//             pricingMonthly: { basic: 8000, pro: 25000 },
//           },
//         ],
//       },
//       {
//         id: "woocommerce",
//         name: "WooCommerce (WordPress e-commerce)",
//         description:
//           "Full WooCommerce stores (product catalogs, coupons, shipping, payment gateways).",
//         techStack: ["WordPress", "WooCommerce", "PHP"],
//         options: [
//           {
//             id: "wc-basic",
//             name: "Small WooCommerce store",
//             pricing: {
//               starter: 45000,
//               professional: 120000,
//               enterprise: 250000,
//             },
//             timeline: "2–6 weeks",
//             deliverables: [
//               "Up to 100 products",
//               "Payment & shipping",
//               "Basic training",
//             ],
//           },
//         ],
//       },
//       {
//         id: "static-nextjs",
//         name: "Static / Jamstack (Next.js, Vercel)",
//         description:
//           "Blazing fast marketing sites, docs, blogs using Next.js / static hosting.",
//         techStack: ["Next.js", "Vercel", "Headless CMS (optional)"],
//         options: [
//           {
//             id: "next-marketing",
//             name: "Marketing / Brochure site",
//             pricing: { starter: 30000, professional: 70000 },
//             timeline: "1–3 weeks",
//           },
//           {
//             id: "headless-cms",
//             name: "Headless CMS + Static",
//             pricing: { professional: 90000, enterprise: 200000 },
//             timeline: "2–6 weeks",
//           },
//         ],
//       },
//       {
//         id: "mern-stack",
//         name: "Custom (MERN / Full-stack)",
//         description:
//           "Custom single-page applications or complex portals built with React + Node (MERN) — for startups and web apps.",
//         techStack: ["React", "Node.js", "Express", "MongoDB"],
//         options: [
//           {
//             id: "mern-mvp",
//             name: "MERN MVP (basic features)",
//             pricing: {
//               starter: 70000,
//               professional: 180000,
//               enterprise: 400000,
//             },
//             timeline: "4–12 weeks",
//             deliverables: [
//               "Auth, CRUD, Admin panel",
//               "API docs",
//               "1 month support",
//             ],
//           },
//           {
//             id: "mern-enterprise",
//             name: "Enterprise-grade product",
//             pricing: { enterprise: 700000 },
//             timeline: "3+ months",
//             notes: "Includes architecture, CI/CD, testing and long-term SLA.",
//           },
//         ],
//       },
//     ],
//     samplePricingSummary: {
//       // quick summary for navbar click -> services page overview
//       starterFrom: 20000,
//       proFrom: 45000,
//       enterpriseFrom: 150000,
//     },
//   },

//   /**
//    * 2) App Development
//    */
//   {
//     id: "app-development",
//     title: "App Development",
//     showOnHome: true,
//     shortDescription:
//       "Native & cross-platform mobile apps — from MVPs to full enterprise mobile solutions.",
//     longDescription:
//       "Hum apps banate hain jo user-engaging ho, backend se securely connect karein, push notifications aur analytics included. Discovery, UI/UX, development, testing aur store publishing tak full cycle cover hota hai.",
//     icon: `
//       <svg
//           width="40"
//           height="40"
//           viewBox="0 0 40 40"
//           className="fill-current"
//         >
//           <path
//             opacity="0.5"
//             d="M20.5914 34.2584C20.2394 34.5172 19.7603 34.5175 19.408 34.2593L4.19163 23.1079C3.8395 22.8498 3.36065 22.85 3.00873 23.1084L1.09802 24.5111C0.553731 24.9107 0.553731 25.7237 1.09802 26.1233L19.4082 39.5655C19.7604 39.824 20.2396 39.824 20.5918 39.5655L38.9029 26.1226C39.4469 25.7232 39.4473 24.9107 38.9036 24.5109L36.9701 23.0889C36.6177 22.8298 36.1378 22.8297 35.7854 23.0888L20.5914 34.2584Z"
//           />
//           <path d="M19.408 28.931C19.7603 29.1896 20.2396 29.1894 20.5918 28.9306L36.3556 17.3466L38.8979 15.4883C39.4437 15.0894 39.4446 14.275 38.8996 13.8749L20.5918 0.43445C20.2396 0.175911 19.7604 0.175913 19.4082 0.434452L1.09706 13.8774C0.553051 14.2767 0.552712 15.0892 1.09638 15.4891L3.62222 17.3466L19.408 28.931Z" />
//         </svg>
//     `,
//     delay: ".2s",
//     subservices: [
//       {
//         id: "cross-platform",
//         name: "Cross-platform (React Native / Flutter)",
//         description: "Good balance: single codebase for iOS & Android.",
//         pricing: { starter: 120000, professional: 350000, enterprise: 900000 },
//         timeline: "8–16 weeks",
//         deliverables: [
//           "MVP features",
//           "Backend API integration",
//           "Push notifications",
//           "Store submission support",
//         ],
//         notes:
//           "App costs vary heavily with features (payments, GPS, real-time, video). Global app averages are much higher — adjust budget for complexity.",
//       },
//       {
//         id: "native",
//         name: "Native iOS / Android",
//         description: "Platform-specific high-performance apps.",
//         pricing: { starter: 180000, professional: 450000, enterprise: 1000000 },
//         timeline: "10–20+ weeks",
//       },
//       {
//         id: "app-maintenance",
//         name: "App maintenance & support (monthly)",
//         pricingMonthly: { basic: 15000, pro: 50000 },
//       },
//     ],
//     pricingHint:
//       "Mobile app pricing scales quickly with features — MVPs start at local-market equivalents while enterprise apps can be much more expensive.",
//   },

//   /**
//    * 3) UI/UX & Graphic Design
//    */
//   {
//     id: "ui-ux-design",
//     title: "UI/UX & Graphic Designing",
//     showOnHome: true,
//     shortDescription:
//       "User-centered UI/UX design, branding, illustrations and marketing creatives.",
//     longDescription:
//       "Wireframes → prototypes → high-fidelity UI → handoff (Figma). Branding packages include logos, color systems, and design guidelines.",
//     icon: `
//        <svg
//           width="40"
//           height="40"
//           viewBox="0 0 40 40"
//           className="fill-current"
//         >
//           <path
//             opacity="0.5"
//             d="M20 30C22.75 30 25 32.25 25 35C25 37.75 22.75 40 20 40C17.25 40 15 37.75 15 35C15 32.25 17.25 30 20 30ZM35 30C37.75 30 40 32.25 40 35C40 37.75 37.75 40 35 40C32.25 40 30 37.75 30 35C30 32.25 32.25 30 35 30ZM35 15C37.75 15 40 17.25 40 20C40 22.75 37.75 25 35 25C32.25 25 30 22.75 30 20C30 17.25 32.25 15 35 15Z"
//           />
//           <path d="M20 15C22.75 15 25 17.25 25 20C25 22.75 22.75 25 20 25C17.25 25 15 22.75 15 20C15 17.25 17.25 15 20 15ZM20 0C22.75 0 25 2.25 25 5C25 7.75 22.75 10 20 10C17.25 10 15 7.75 15 5C15 2.25 17.25 0 20 0ZM5 30C7.75 30 10 32.25 10 35C10 37.75 7.75 40 5 40C2.25 40 0 37.75 0 35C0 32.25 2.25 30 5 30ZM5 15C7.75 15 10 17.25 10 20C10 22.75 7.75 25 5 25C2.25 25 0 22.75 0 20C0 17.25 2.25 15 5 15ZM5 0C7.75 0 10 2.25 10 5C10 7.75 7.75 10 5 10C2.25 10 0 7.75 0 5C0 2.25 2.25 0 5 0ZM35 0C37.75 0 40 2.25 40 5C40 7.75 37.75 10 35 10C32.25 10 30 7.75 30 5C30 2.25 32.25 0 35 0Z" />
//         </svg>
//     `,
//     delay: ".25s",
//     packages: [
//       {
//         id: "ux-starter",
//         name: "Starter UX Pack",
//         price: 25000,
//         timeline: "1–2 weeks",
//         includes: [
//           "Wireframes (3 screens)",
//           "Basic branding",
//           "1 round feedback",
//         ],
//       },
//       {
//         id: "ux-pro",
//         name: "Pro UX Pack",
//         price: 60000,
//         timeline: "2–4 weeks",
//         includes: [
//           "Full UI kit (Figma)",
//           "Prototype (interactive)",
//           "Design system & assets",
//         ],
//       },
//       {
//         id: "brand-enterprise",
//         name: "Enterprise Branding",
//         price: 150000,
//         timeline: "3–6 weeks",
//         includes: ["Brand strategy", "Guidelines", "Multiple assets"],
//       },
//     ],
//     notes:
//       "Hourly/agency rates vary; packages make it predictable for clients and tie deliverables to price.",
//   },

//   /**
//    * 4) Digital Marketing (SEO, SMM, Ads)
//    */
//   {
//     id: "digital-marketing",
//     title: "Digital Marketing & Growth",
//     showOnHome: true,
//     shortDescription:
//       "SEO, Social Media, Paid Ads (Google / Meta / TikTok) and performance marketing.",
//     longDescription:
//       "Hum campaigns run karte hain jo traffic aur conversions la ke dein — content, creatives, paid media, tracking aur optimization included per package.",
//     icon: `
//        <svg
//           width="40"
//           height="42"
//           viewBox="0 0 40 42"
//           className="fill-current"
//         >
//           <path
//             opacity="0.5"
//             d="M31.8943 25.3303C34.1233 25.3303 36.1497 26.1409 37.5682 27.762L39.1464 26.1839C39.4614 25.8689 39.9999 26.092 39.9999 26.5374V32.936C39.9999 33.2121 39.7761 33.436 39.4999 33.436H33.1014C32.6559 33.436 32.4328 32.8974 32.7478 32.5825L35.5418 29.7885C34.5286 28.9779 33.3128 28.37 31.8943 28.37C29.0573 28.37 26.8282 30.599 26.8282 33.436C26.8282 36.273 29.0573 38.5021 31.8943 38.5021C33.3549 38.5021 34.6511 37.844 35.6345 36.8244C35.8406 36.6107 36.1187 36.4756 36.4155 36.4756H38.6535C39.0072 36.4756 39.2477 36.833 39.0881 37.1487C37.7427 39.8107 35.0781 41.5417 31.8943 41.5417C27.4361 41.5417 23.7886 37.8941 23.7886 33.436C23.7886 28.9779 27.4361 25.3303 31.8943 25.3303Z"
//           />
//           <path d="M18.9474 32.6316C18.9474 35.4705 19.8099 38.0969 21.2941 40.2796C21.7904 41.0094 21.3054 42.1053 20.4229 42.1053H4.21053C1.87368 42.1053 0 40.2316 0 37.8947V4.21053C0 1.89474 1.87368 0 4.21053 0H6.31579H16.8421H29.4737C31.7895 0 33.6842 1.87368 33.6842 4.21053V17.9544C33.6842 18.5032 33.1804 18.9474 32.6316 18.9474C25.0737 18.9474 18.9474 25.0737 18.9474 32.6316Z" />
//         </svg>
//     `,
//     delay: ".3s",
//     services: [
//       {
//         id: "seo",
//         name: "Search Engine Optimization (Monthly)",
//         description: "On-page, off-page, technical SEO and reporting.",
//         pricingMonthly: {
//           starter: 20000,
//           professional: 50000,
//           enterprise: 150000,
//         },
//         timeline: "6+ months recommended",
//         deliverables: [
//           "Keyword research",
//           "Technical fixes",
//           "Backlink strategy",
//           "Monthly report",
//         ],
//       },
//       {
//         id: "smm",
//         name: "Social Media Management",
//         description:
//           "Content calendar, creatives, posting & community management.",
//         pricingMonthly: {
//           starter: 25000,
//           professional: 50000,
//           enterprise: 100000,
//         },
//         deliverables: [
//           "3–20 posts/month",
//           "Stories",
//           "Community replies",
//           "Monthly analytics",
//         ],
//       },
//       {
//         id: "meta-ads",
//         name: "Meta Ads Management (FB & Instagram)",
//         description:
//           "Creative + audience targeting + campaign optimization. Management fee + ad spend.",
//         managementFeeMonthly: {
//           starter: 15000,
//           professional: 40000,
//           enterprise: 100000,
//         },
//         recommendedAdSpend: "PKR 20,000 – PKR 500,000+",
//       },
//       {
//         id: "google-ads",
//         name: "Google Ads (Search & Display)",
//         managementFeeMonthly: {
//           starter: 20000,
//           professional: 50000,
//           enterprise: 150000,
//         },
//         recommendedAdSpend: "PKR 30,000 – PKR 1,000,000+",
//       },
//       {
//         id: "tiktok-ads",
//         name: "TikTok Marketing & Ads",
//         managementFeeMonthly: {
//           starter: 15000,
//           professional: 35000,
//           enterprise: 80000,
//         },
//         notes: ["Short-form content creation often required"],
//       },
//       {
//         id: "ecom-marketing",
//         name: "E-commerce Marketing (Growth)",
//         description:
//           "Specialized funnels, cart recovery, CRO, email marketing for stores.",
//         pricingMonthly: {
//           starter: 35000,
//           professional: 70000,
//           enterprise: 150000,
//         },
//       },
//     ],
//     note: "Digital marketing retainers depend on goals & ad budgets. SEO & channel management often billed monthly.",
//   },

//   /**
//    * 5) Additional / Managed Services
//    */
//   {
//     id: "managed-services",
//     title: "Managed Services & Add-ons",
//     showOnHome: true,
//     shortDescription:
//       "Hosting, monitoring, SLA support, performance audits, and DevOps.",
//     icon: `
//       <svg
//           width="40"
//           height="40"
//           viewBox="0 0 40 40"
//           className="fill-current"
//         >
//           <circle cx="20" cy="20" r="18" opacity="0.5" />
//           <path d="M10 30L30 10" />
//         </svg>
//     `,
//     delay: ".35s",
//     addOns: [
//       {
//         id: "hosting",
//         name: "Managed Hosting & CDN",
//         pricingMonthly: { basic: 1000, pro: 5000 },
//         includes: ["Backups", "SSL", "Uptime monitoring"],
//       },
//       {
//         id: "sre",
//         name: "SLA & Support (monthly)",
//         pricingMonthly: { bronze: 5000, silver: 15000, gold: 40000 },
//         includes: ["Response SLA", "Bug fixes", "Priority support"],
//       },
//       {
//         id: "seo-audit",
//         name: "One-time SEO / Performance Audit",
//         price: 15000,
//         includes: ["Tech audit + prioritized fixes"],
//       },
//     ],
//   },
// ];

// export default services;

// src/config/serviceConfig.js
// src/config/serviceConfig.js

const services = [
  // ==========================
  // Web Development
  // ==========================
  {
    id: "web-development",
    type: "category",
    title: "Web Development",
    showOnHome: true,
    shortDescription:
      "Responsive, SEO-friendly and scalable websites — from brochure sites to full e-commerce & custom apps.",
    longDescription:
      "We build custom websites — CMS-based (WordPress/WooCommerce), hosted storefronts (Shopify), single-page apps (Next.js/React) and full custom stacks (MERN/Node.js). Every project includes UI/UX, performance, security, and basic SEO setup.",
    icon: `
      <svg width="40" height="41" viewBox="0 0 40 41" className="fill-current">
        <path
          opacity="0.5"
          d="M37.7778 40.2223H24C22.8954 40.2223 22 39.3268 22 38.2223V20.0001C22 18.8955 22.8954 18.0001 24 18.0001H37.7778C38.8823 18.0001 39.7778 18.8955 39.7778 20.0001V38.2223C39.7778 39.3268 38.8823 40.2223 37.7778 40.2223Z"
        />
        <path d="M23.2222 0C22.6699 0 22.2222 0.447715 22.2222 1V12.3333C22.2222 12.8856 22.6699 13.3333 23.2222 13.3333H39C39.5523 13.3333 40 12.8856 40 12.3333V0.999999C40 0.447714 39.5523 0 39 0H23.2222ZM0 39C0 39.5523 0.447715 40 1 40H16.7778C17.3301 40 17.7778 39.5523 17.7778 39V27.6667C17.7778 27.1144 17.3301 26.6667 16.7778 26.6667H1C0.447716 26.6667 0 27.1144 0 27.6667V39ZM0 21.2222C0 21.7745 0.447715 22.2222 1 22.2222H16.7778C17.3301 22.2222 17.7778 21.7745 17.7778 21.2222V0.999999C17.7778 0.447714 17.3301 0 16.7778 0H1C0.447716 0 0 0.447715 0 1V21.2222Z" />
      </svg>
    `,
    delay: ".15s",
    sections: [
      {
        type: "features",
        title: "Key Highlights",
        items: [
          "Mobile-first responsive design",
          "Performance & Lighthouse optimizations",
          "Basic on-page SEO setup",
          "1 month free support on launch",
        ],
      },
      {
        type: "subservices",
        title: "Subservices",
        items: [
          {
            id: "wordpress",
            name: "WordPress Development",
            description:
              "Custom themes, plugin setup, WooCommerce integration, content training and lightweight SEO.",
            options: [
              {
                id: "wp-scratch",
                name: "Design from scratch",
                pricing: {
                  starter: 35000,
                  professional: 80000,
                  enterprise: 150000,
                },
                timeline: "2–5 weeks",
                deliverables: [
                  "Custom theme (Figma -> coded)",
                  "Up to 8 content pages",
                  "Contact form + basic SEO",
                  "Deployment + 1 month support",
                ],
              },
              {
                id: "wp-template",
                name: "Template setup & customization",
                pricing: {
                  starter: 20000,
                  professional: 45000,
                  enterprise: 80000,
                },
                timeline: "1–2 weeks",
                notes: "Premium theme license not included.",
              },
            ],
          },
          {
            id: "shopify",
            name: "Shopify Store",
            description:
              "Shopify setup, theme customization, payment & shipping integration, app configuration.",
            options: [
              {
                id: "shopify-template",
                name: "Template store (fast launch)",
                pricing: {
                  starter: 60000,
                  professional: 140000,
                  enterprise: 300000,
                },
                timeline: "1–3 weeks",
                deliverables: [
                  "Theme setup",
                  "3–50 products",
                  "Payments & shipping",
                ],
              },
            ],
          },
          {
            id: "mern-stack",
            name: "Custom (MERN / Full-stack)",
            description:
              "Custom single-page applications or complex portals built with React + Node (MERN).",
            options: [
              {
                id: "mern-mvp",
                name: "MERN MVP",
                pricing: {
                  starter: 70000,
                  professional: 180000,
                  enterprise: 400000,
                },
                timeline: "4–12 weeks",
                deliverables: [
                  "Auth, CRUD, Admin panel",
                  "API docs",
                  "1 month support",
                ],
              },
            ],
          },
        ],
      },
      {
        type: "addOns",
        title: "Manage Services & Add-ons",
        items: [
          {
            id: "extra-page",
            name: "Extra Web Page",
            description: "Additional page (About, Services, Blog etc).",
            pricing: { flat: 5000 },
          },
          {
            id: "hosting",
            name: "Hosting & Domain Setup",
            description: "Domain registration + reliable hosting setup.",
            pricing: { flat: 7000 },
          },
          {
            id: "maintenance",
            name: "Monthly Maintenance",
            description: "Bug fixes, plugin updates, backups.",
            pricing: { monthly: 5000 },
          },
          {
            id: "seo-boost",
            name: "SEO Boost",
            description: "Advanced on-page SEO + keyword optimization.",
            pricing: { flat: 8000 },
          },
        ],
      },
    ],
  },

  // ==========================
  // App Development
  // ==========================
  {
    id: "app-development",
    type: "category",
    title: "App Development",
    showOnHome: true,
    shortDescription:
      "Native & cross-platform mobile apps — from MVPs to full enterprise mobile solutions.",
    longDescription:
      "We build engaging mobile apps that securely connect to backend APIs, include push notifications, and provide analytics for growth insights.",
    icon: `
      <svg
          width="40"
          height="40"
          viewBox="0 0 40 40"
          className="fill-current"
        >
          <path
            opacity="0.5"
            d="M20.5914 34.2584C20.2394 34.5172 19.7603 34.5175 19.408 34.2593L4.19163 23.1079C3.8395 22.8498 3.36065 22.85 3.00873 23.1084L1.09802 24.5111C0.553731 24.9107 0.553731 25.7237 1.09802 26.1233L19.4082 39.5655C19.7604 39.824 20.2396 39.824 20.5918 39.5655L38.9029 26.1226C39.4469 25.7232 39.4473 24.9107 38.9036 24.5109L36.9701 23.0889C36.6177 22.8298 36.1378 22.8297 35.7854 23.0888L20.5914 34.2584Z"
          />
          <path d="M19.408 28.931C19.7603 29.1896 20.2396 29.1894 20.5918 28.9306L36.3556 17.3466L38.8979 15.4883C39.4437 15.0894 39.4446 14.275 38.8996 13.8749L20.5918 0.43445C20.2396 0.175911 19.7604 0.175913 19.4082 0.434452L1.09706 13.8774C0.553051 14.2767 0.552712 15.0892 1.09638 15.4891L3.62222 17.3466L19.408 28.931Z" />
        </svg>
    `,
    delay: ".2s",
    sections: [
      {
        type: "subservices",
        title: "App Types",
        items: [
          {
            id: "cross-platform",
            name: "Cross-platform Apps",
            description: "Single codebase for iOS & Android.",
            pricing: {
              starter: 120000,
              professional: 350000,
              enterprise: 900000,
            },
            timeline: "8–16 weeks",
          },
          {
            id: "native",
            name: "Native iOS/Android",
            description: "Platform-specific high-performance apps.",
            pricing: {
              starter: 180000,
              professional: 450000,
              enterprise: 1000000,
            },
            timeline: "10–20+ weeks",
          },
        ],
      },
      {
        type: "addOns",
        title: "Manage Services & Add-ons",
        items: [
          {
            id: "push",
            name: "Push Notifications",
            description: "Engage users with alerts.",
            pricing: { flat: 10000 },
          },
          {
            id: "analytics",
            name: "Analytics Setup",
            description: "User tracking, funnels, crash reports.",
            pricing: { flat: 15000 },
          },
        ],
      },
    ],
  },

  // ==========================
  // Graphic Designing
  // ==========================
  {
    id: "graphic-design",
    type: "category",
    title: "Graphic Designing",
    showOnHome: true,
    shortDescription:
      "Branding, logos, social media kits, UI/UX — everything to make your brand stand out.",
    longDescription:
      "We create professional visual identities and marketing materials using modern design tools and creative strategy to make designs engaging and functional.",
    icon: `
       <svg
          width="40"
          height="40"
          viewBox="0 0 40 40"
          className="fill-current"
        >
          <path
            opacity="0.5"
            d="M20 30C22.75 30 25 32.25 25 35C25 37.75 22.75 40 20 40C17.25 40 15 37.75 15 35C15 32.25 17.25 30 20 30ZM35 30C37.75 30 40 32.25 40 35C40 37.75 37.75 40 35 40C32.25 40 30 37.75 30 35C30 32.25 32.25 30 35 30ZM35 15C37.75 15 40 17.25 40 20C40 22.75 37.75 25 35 25C32.25 25 30 22.75 30 20C30 17.25 32.25 15 35 15Z"
          />
          <path d="M20 15C22.75 15 25 17.25 25 20C25 22.75 22.75 25 20 25C17.25 25 15 22.75 15 20C15 17.25 17.25 15 20 15ZM20 0C22.75 0 25 2.25 25 5C25 7.75 22.75 10 20 10C17.25 10 15 7.75 15 5C15 2.25 17.25 0 20 0ZM5 30C7.75 30 10 32.25 10 35C10 37.75 7.75 40 5 40C2.25 40 0 37.75 0 35C0 32.25 2.25 30 5 30ZM5 15C7.75 15 10 17.25 10 20C10 22.75 7.75 25 5 25C2.25 25 0 22.75 0 20C0 17.25 2.25 15 5 15ZM5 0C7.75 0 10 2.25 10 5C10 7.75 7.75 10 5 10C2.25 10 0 7.75 0 5C0 2.25 2.25 0 5 0ZM35 0C37.75 0 40 2.25 40 5C40 7.75 37.75 10 35 10C32.25 10 30 7.75 30 5C30 2.25 32.25 0 35 0Z" />
        </svg>
    `,
    delay: ".25s",
    sections: [
      {
        type: "subservices",
        title: "Design Services",
        items: [
          {
            id: "branding",
            name: "Branding & Logo",
            description: "Custom logos, brand colors, typography guidelines.",
            pricing: { starter: 15000, professional: 40000, enterprise: 90000 },
          },
          {
            id: "social-media-kit",
            name: "Social Media Kit",
            description: "Post templates, story templates, highlight covers.",
            pricing: { starter: 8000, professional: 25000, enterprise: 60000 },
          },
          {
            id: "ui-ux",
            name: "UI/UX Design",
            description: "Wireframes + Figma designs for web & mobile apps.",
            pricing: {
              starter: 20000,
              professional: 60000,
              enterprise: 150000,
            },
          },
        ],
      },
      {
        type: "addOns",
        title: "Manage Services & Add-ons",
        items: [
          {
            id: "revision",
            name: "Extra Revision",
            description: "Additional round of changes.",
            pricing: { flat: 2000 },
          },
          {
            id: "express",
            name: "Express Delivery",
            description: "Faster delivery time.",
            pricing: { flat: 5000 },
          },
        ],
      },
    ],
  },

  // ==========================
  // Digital Marketing
  // ==========================
  {
    id: "digital-marketing",
    type: "category",
    title: "Digital Marketing",
    showOnHome: true,
    shortDescription:
      "SEO, social media, ads management, and email marketing — full-stack digital growth strategies.",
    longDescription:
      "We design organic and paid campaigns that combine SEO, SEM, social media, and email automation to maximize ROI and business growth.",
    icon: `
       <svg
          width="40"
          height="42"
          viewBox="0 0 40 42"
          className="fill-current"
        >
          <path
            opacity="0.5"
            d="M31.8943 25.3303C34.1233 25.3303 36.1497 26.1409 37.5682 27.762L39.1464 26.1839C39.4614 25.8689 39.9999 26.092 39.9999 26.5374V32.936C39.9999 33.2121 39.7761 33.436 39.4999 33.436H33.1014C32.6559 33.436 32.4328 32.8974 32.7478 32.5825L35.5418 29.7885C34.5286 28.9779 33.3128 28.37 31.8943 28.37C29.0573 28.37 26.8282 30.599 26.8282 33.436C26.8282 36.273 29.0573 38.5021 31.8943 38.5021C33.3549 38.5021 34.6511 37.844 35.6345 36.8244C35.8406 36.6107 36.1187 36.4756 36.4155 36.4756H38.6535C39.0072 36.4756 39.2477 36.833 39.0881 37.1487C37.7427 39.8107 35.0781 41.5417 31.8943 41.5417C27.4361 41.5417 23.7886 37.8941 23.7886 33.436C23.7886 28.9779 27.4361 25.3303 31.8943 25.3303Z"
          />
          <path d="M18.9474 32.6316C18.9474 35.4705 19.8099 38.0969 21.2941 40.2796C21.7904 41.0094 21.3054 42.1053 20.4229 42.1053H4.21053C1.87368 42.1053 0 40.2316 0 37.8947V4.21053C0 1.89474 1.87368 0 4.21053 0H6.31579H16.8421H29.4737C31.7895 0 33.6842 1.87368 33.6842 4.21053V17.9544C33.6842 18.5032 33.1804 18.9474 32.6316 18.9474C25.0737 18.9474 18.9474 25.0737 18.9474 32.6316Z" />
        </svg>
    `,
    delay: ".3s",
    sections: [
      {
        type: "subservices",
        title: "Marketing Services",
        items: [
          {
            id: "seo",
            name: "Search Engine Optimization",
            description: "On-page, technical & off-page SEO.",
            pricing: {
              starter: 15000,
              professional: 40000,
              enterprise: 100000,
            },
          },
          {
            id: "smm",
            name: "Social Media Marketing",
            description: "Content calendars, creatives, campaign management.",
            pricing: {
              starter: 20000,
              professional: 50000,
              enterprise: 120000,
            },
          },
          {
            id: "ads",
            name: "Paid Ads Management",
            description: "Google Ads, Facebook/Instagram Ads, retargeting.",
            pricing: {
              starter: 30000,
              professional: 80000,
              enterprise: 200000,
            },
          },
          {
            id: "email",
            name: "Email Marketing",
            description: "Automation flows, newsletters, A/B testing.",
            pricing: { starter: 10000, professional: 30000, enterprise: 70000 },
          },
        ],
      },
      {
        type: "addOns",
        title: "Manage Services & Add-ons",
        items: [
          {
            id: "reporting",
            name: "Monthly Report",
            description: "Detailed campaign performance reporting.",
            pricing: { flat: 5000 },
          },
          {
            id: "consulting",
            name: "1-on-1 Strategy Session",
            description: "Monthly consulting call.",
            pricing: { flat: 8000 },
          },
        ],
      },
    ],
  },
];

export default services;
