import React from "react";
import PageHeader from "../../components/PageHeader";
import BlogSection from "../../components/Blog";

const Blog = () => {
  return (
    <>
      <PageHeader
        pageTitle="Blog Page"
        description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. In varius eros eget sapien consectetur ultrices. Ut quis dapibus libero."
      />

     <BlogSection />
    </>
  );
};

export default Blog;
