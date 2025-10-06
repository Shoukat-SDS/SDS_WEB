import React from "react";
import { Link } from "react-router-dom";
import BlogDetailImage from "../assets/blog-details-02.jpg";

const BlogDetailBody = ({
  introText = "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat.",
  imageSrc = BlogDetailImage,
  mainText = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis enim lobortis scelerisque fermentum. Neque sodales ut etiam sit amet. Ligula ullamcorper <strong className='text-primary dark:text-white'>malesuada</strong> proin libero nunc consequat interdum varius. Quam pellentesque nec nam aliquam sem et tortor consequat. Pellentesque adipiscing commodo elit at imperdiet.",
  secondaryText = "Semper auctor neque vitae tempus quam pellentesque nec. <span className='text-primary underline dark:text-white'>Amet dictum sit amet justo</span> donec enim diam. Varius sit amet mattis vulputate enim nulla aliquet porttitor. Odio pellentesque diam volutpat commodo sed.",
  heading = "Digital marketplace for Ui/Ux designers.",
  tertiaryText = "consectetur adipiscing elit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat mattis vulputate cupidatat.",
  listItems = [
    "Consectetur adipiscing elit in voluptate velit.",
    "Mattis vulputate cupidatat.",
    "Vulputate enim nulla aliquet porttitor odio pellentesque",
    "Ligula ullamcorper malesuada proin",
  ],
  quoteText = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod incididunt utionals labore et dolore magna aliqua. Quis lobortis scelerisque fermentum, The Neque ut etiam sit amet.",
  tags = ["Design", "Development", "Info"],
}) => {
  return (
    <div>
      <p className="mb-10 text-base font-medium leading-relaxed text-body-color sm:text-lg sm:leading-relaxed lg:text-base lg:leading-relaxed xl:text-lg xl:leading-relaxed">
        {introText}
      </p>
      <div className="mb-10 w-full overflow-hidden rounded">
        <div className="relative aspect-[97/60] w-full sm:aspect-[97/44]">
          <img
            alt="image"
            src={imageSrc}
            className="object-cover object-center h-full w-full"
          />
        </div>
      </div>
      <p
        className="mb-8 text-base font-medium leading-relaxed text-body-color sm:text-lg sm:leading-relaxed lg:text-base lg:leading-relaxed xl:text-lg xl:leading-relaxed"
        dangerouslySetInnerHTML={{ __html: mainText }}
      />
      <p
        className="mb-10 text-base font-medium leading-relaxed text-body-color sm:text-lg sm:leading-relaxed lg:text-base lg:leading-relaxed xl:text-lg xl:leading-relaxed"
        dangerouslySetInnerHTML={{ __html: secondaryText }}
      />
      <h3 className="font-xl mb-10 font-bold leading-tight text-black dark:text-white sm:text-2xl sm:leading-tight lg:text-xl lg:leading-tight xl:text-2xl xl:leading-tight">
        {heading}
      </h3>
      <p className="mb-10 text-base font-medium leading-relaxed text-body-color sm:text-lg sm:leading-relaxed lg:text-base lg:leading-relaxed xl:text-lg xl:leading-relaxed">
        {tertiaryText}
      </p>
      <ul className="mb-10 list-inside list-disc text-body-color">
        {listItems.map((item, index) => (
          <li
            key={index}
            className="mb-2 text-base font-medium text-body-color sm:text-lg lg:text-base xl:text-lg"
          >
            {item}
          </li>
        ))}
      </ul>
      <div className="relative z-10 mb-10 overflow-hidden rounded-md bg-primary bg-opacity-10 p-8 md:p-9 lg:p-8 xl:p-9">
        <p className="text-center text-base font-medium italic text-body-color">
          {quoteText}
        </p>
        <span className="absolute left-0 top-0 z-[-1]">
          <svg
            width="132"
            height="109"
            viewBox="0 0 132 109"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity="0.5"
              d="M33.0354 90.11C19.9851 102.723 -3.75916 101.834 -14 99.8125V-15H132C131.456 -12.4396 127.759 -2.95278 117.318 14.5117C104.268 36.3422 78.7114 31.8952 63.2141 41.1934C47.7169 50.4916 49.3482 74.3435 33.0354 90.11Z"
              fill="url(#paint0_linear_111:606)"
            />
            <path
              opacity="0.5"
              d="M33.3654 85.0768C24.1476 98.7862 1.19876 106.079 -9.12343 108.011L-38.876 22.9988L100.816 -25.8905C100.959 -23.8126 99.8798 -15.5499 94.4164 0.87754C87.5871 21.4119 61.9822 26.677 49.5641 38.7512C37.146 50.8253 44.8877 67.9401 33.3654 85.0768Z"
              fill="url(#paint1_linear_111:606)"
            />
            <defs>
              <linearGradient
                id="paint0_linear_111:606"
                x1="94.7523"
                y1="82.0246"
                x2="8.40951"
                y2="52.0609"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="white" stopOpacity="0.06" />
                <stop offset="1" stopColor="white" stopOpacity="0" />
              </linearGradient>
              <linearGradient
                id="paint1_linear_111:606"
                x1="90.3206"
                y1="58.4236"
                x2="1.16149"
                y2="50.8365"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="white" stopOpacity="0.06" />
                <stop offset="1" stopColor="white" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
        </span>
        <span className="absolute bottom-0 right-0 z-[-1]">
          <svg
            width="53"
            height="30"
            viewBox="0 0 53 30"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle opacity="0.8" cx="37.5" cy="37.5" r="37.5" fill="#4A6CF7" />
            <mask
              id="mask0_111:596"
              maskUnits="userSpaceOnUse"
              x="0"
              y="0"
              width="75"
              height="75"
              style={{ maskType: "alpha" }}
            >
              <circle
                opacity="0.8"
                cx="37.5"
                cy="37.5"
                r="37.5"
                fill="#4A6CF7"
              />
            </mask>
            <g mask="url(#mask0_111:596)">
              <circle
                opacity="0.8"
                cx="37.5"
                cy="37.5"
                r="37.5"
                fill="url(#paint0_radial_111:596)"
              />
              <g opacity="0.8" filter="url(#filter0_f_111:596)">
                <circle cx="40.8089" cy="19.853" r="15.4412" fill="white" />
              </g>
            </g>
            <defs>
              <filter
                id="filter0_f_111:596"
                x="4.36768"
                y="-16.5881"
                width="72.8823"
                height="72.8823"
                filterUnits="userSpaceOnUse"
                colorInterpolationFilters="sRGB"
              >
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feBlend
                  mode="normal"
                  in="SourceGraphic"
                  in2="BackgroundImageFix"
                  result="shape"
                />
                <feGaussianBlur
                  stdDeviation="10.5"
                  result="effect1_foregroundBlur_111:596"
                />
              </filter>
              <radialGradient
                id="paint0_radial_111:596"
                cx="0"
                cy="0"
                r="1"
                gradientUnits="userSpaceOnUse"
                gradientTransform="translate(37.5 37.5) rotate(90) scale(40.2574)"
              >
                <stop stopOpacity="0.47" />
                <stop offset="1" stopOpacity="0" />
              </radialGradient>
            </defs>
          </svg>
        </span>
      </div>
      <p className="mb-10 text-base font-medium leading-relaxed text-body-color sm:text-lg sm:leading-relaxed lg:text-base lg:leading-relaxed xl:text-lg xl:leading-relaxed">
        {tertiaryText}
      </p>
      <div className="items-center justify-between sm:flex">
        <div className="mb-5">
          <h4 className="mb-3 text-sm font-medium text-body-color">
            Popular Tags :
          </h4>
          <div className="flex items-center">
            {tags.map((tag, index) => (
              <Link
                key={index}
                to={`/tags/${tag.toLowerCase()}`}
                className="bg-gray-light mb-3 mr-3 inline-flex items-center justify-center rounded-sm px-4 py-2 text-sm text-black duration-300 hover:bg-primary hover:text-white dark:bg-[#2C303B] dark:text-white dark:hover:bg-primary"
              >
                {tag}
              </Link>
            ))}
          </div>
        </div>
        <div className="mb-5">
          <h5 className="mb-3 text-sm font-medium text-body-color sm:text-right">
            Share this post :
          </h5>
          <div className="flex items-center sm:justify-end">
            <Link
              to="#0"
              aria-label="social-share"
              className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-sm bg-gray-light text-body-color duration-300 hover:bg-primary hover:text-white dark:bg-gray-dark dark:hover:bg-primary sm:ml-3"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                className="fill-current"
              >
                <path d="M14.3442 0H1.12455C0.499798 0 0 0.497491 0 1.11936V14.3029C0 14.8999 0.499798 15.4222 1.12455 15.4222H14.2942C14.919 15.4222 15.4188 14.9247 15.4188 14.3029V1.09448C15.4688 0.497491 14.969 0 14.3442 0ZM4.57316 13.1089H2.29907V5.7709H4.57316V13.1089ZM3.42362 4.75104C2.67392 4.75104 2.09915 4.15405 2.09915 3.43269C2.09915 2.71133 2.69891 2.11434 3.42362 2.11434C4.14833 2.11434 4.74809 2.71133 4.74809 3.43269C4.74809 4.15405 4.19831 4.75104 3.42362 4.75104ZM13.1947 13.1089H10.9206V9.55183C10.9206 8.7061 10.8956 7.58674 9.72108 7.58674C8.52156 7.58674 8.34663 8.53198 8.34663 9.47721V13.1089H6.07255V5.7709H8.29665V6.79076H8.32164C8.64651 6.19377 9.37122 5.59678 10.4958 5.59678C12.8198 5.59678 13.2447 7.08925 13.2447 9.12897V13.1089H13.1947Z" />
              </svg>
            </Link>
            <Link
              to="#0"
              aria-label="social-share"
              className="mb-3 ml-3 inline-flex h-9 w-9 items-center justify-center rounded-sm bg-gray-light text-body-color duration-300 hover:bg-primary hover:text-white dark:bg-gray-dark dark:hover:bg-primary"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 22 22"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M13.9831 19.25L9.82094 13.3176L4.61058 19.25H2.40625L8.843 11.9233L2.40625 2.75H8.06572L11.9884 8.34127L16.9034 2.75H19.1077L12.9697 9.73737L19.6425 19.25H13.9831ZM16.4378 17.5775H14.9538L5.56249 4.42252H7.04674L10.808 9.6899L11.4584 10.6039L16.4378 17.5775Z"
                  fill="currentColor"
                />
              </svg>
            </Link>
            <Link
              to="#0"
              aria-label="social-share"
              className="mb-3 ml-3 inline-flex h-9 w-9 items-center justify-center rounded-sm bg-gray-light text-body-color duration-300 hover:bg-primary hover:text-white dark:bg-gray-dark dark:hover:bg-primary"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 22 22"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12.1 10.4939V7.42705C12.1 6.23984 13.085 5.27741 14.3 5.27741H16.5V2.05296L13.5135 1.84452C10.9664 1.66676 8.8 3.63781 8.8 6.13287V10.4939H5.5V13.7183H8.8V20.1667H12.1V13.7183H15.4L16.5 10.4939H12.1Z"
                  fill="currentColor"
                />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogDetailBody;
