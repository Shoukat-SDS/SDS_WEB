import React from "react";
import ContactSection from "../../components/ContactSection";
import PageHeader from "../../components/PageHeader";

const Contact = () => {
  return (
    <>
      <>
        <PageHeader
          pageTitle="Contact Page"
          description="We'd love to hear from you! Let's discuss your ideas and bring them to life."
        />

        <ContactSection />
      </>
    </>
  );
};

export default Contact;
