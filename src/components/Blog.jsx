import React from 'react';
import 'animate.css'; 
import Blog1 from "../assets/blog-01.jpg"
import Blog2 from "../assets/blog-02.jpg"
import Blog3 from "../assets/blog-03.jpg"

const Blog = () => {
  const blogData = [
    {
      category: 'Computer',
      image: Blog1,
      title: 'Best UI components for modern websites',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras sit amet dictum neque, laoreet dolor.',
      author: {
        name: 'Samuyl Joshi',
        title: 'Graphic Designer',
        image: 'https://randomuser.me/api/portraits/men/32.jpg',
        link: '#',
      },
      date: '15 Dec, 2023',
      delay: '.1s',
    },
    {
      category: 'Design',
      image: Blog2,
      title: '9 simple ways to improve your design skills',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras sit amet dictum neque, laoreet dolor.',
      author: {
        name: 'Musharof Chy',
        title: 'Content Writer',
        image: 'https://randomuser.me/api/portraits/women/44.jpg',
        link: '#',
      },
      date: '15 Dec, 2023',
      delay: '.15s',
    },
    {
      category: 'Computer',
      image: Blog3,
      title: 'Tips to quickly improve your coding speed.',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras sit amet dictum neque, laoreet dolor.',
      author: {
        name: 'Lethium Deo',
        title: 'Graphic Designer',
        image: 'https://randomuser.me/api/portraits/men/56.jpg',
        link: '#',
      },
      date: '15 Dec, 2023',
      delay: '.2s',
    },
  ];

  return (
    <section id="blog" className="bg-primary bg-opacity-5 pt-[120px] pb-20 flex justify-center">
      <div className="container">
        <div className="flex flex-wrap mx-[-16px]">
          <div className="w-full px-4">
            <div className="mx-auto max-w-[570px] text-center mb-[100px] animate__animated animate__fadeInUp" style={{ animationDelay: '.1s' }}>
              <h2 className="text-black dark:text-white font-bold text-3xl sm:text-4xl md:text-[45px] mb-4">
                Our Latest Blogs
              </h2>
              <p className="text-body-color text-base md:text-lg leading-relaxed md:leading-relaxed">
                There are many variations of passages of Lorem Ipsum available but the majority have suffered alteration
                in some form.
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap mx-[-16px] justify-center">
          {blogData.map((blog, index) => (
            <div key={index} className="w-full md:w-2/3 lg:w-1/2 xl:w-1/3 px-4">
              <div
                className="relative bg-white dark:bg-dark shadow-one rounded-md overflow-hidden mb-10 animate__animated animate__fadeInUp"
                style={{ animationDelay: blog.delay }}
              >
                <a href={blog.author.link} className="w-full block relative">
                  <span className="absolute top-6 right-6 bg-primary rounded-full inline-flex items-center justify-center py-2 px-4 font-semibold text-sm text-white">
                    {blog.category}
                  </span>
                  <img src={blog.image} alt="blog image" className="w-full" />
                </a>
                <div className="p-6 sm:p-8 md:py-8 md:px-6 lg:p-8 xl:py-8 xl:px-5 2xl:p-8">
                  <h3>
                    <a
                      href={blog.author.link}
                      className="font-bold text-black dark:text-white text-xl sm:text-2xl block mb-4 hover:text-primary dark:hover:text-primary"
                    >
                      {blog.title}
                    </a>
                  </h3>
                  <p className="text-base text-body-color font-medium pb-6 mb-6 border-b border-body-color border-opacity-10 dark:border-white dark:border-opacity-10">
                    {blog.description}
                  </p>
                  <div className="flex items-center">
                    <div className="flex items-center pr-5 mr-5 xl:pr-3 2xl:pr-5 xl:mr-3 2xl:mr-5 border-r border-body-color border-opacity-10 dark:border-white dark:border-opacity-10">
                      <div className="max-w-[40px] w-full h-[40px] rounded-full overflow-hidden mr-4">
                        <img src={blog.author.image} alt="author" className="w-full" />
                      </div>
                      <div className="w-full">
                        <h4 className="text-sm font-medium text-dark dark:text-white mb-1">
                          By
                          <a
                            href={blog.author.link}
                            className="text-dark dark:text-white hover:text-primary dark:hover:text-primary"
                          >
                            {' '}
                            {blog.author.name}{' '}
                          </a>
                        </h4>
                        <p className="text-xs text-body-color">{blog.author.title}</p>
                      </div>
                    </div>
                    <div className="inline-block">
                      <h4 className="text-sm font-medium text-dark dark:text-white mb-1">Date</h4>
                      <p className="text-xs text-body-color">{blog.date}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;