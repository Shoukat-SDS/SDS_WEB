import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home.jsx/Home";
import Error from "./pages/Error.jsx/Error";
import Layout from "./layout/Layout";
import About from "./pages/About/About";
import Contact from "./pages/Contact/Contact";
import Services from "./pages/Services/Services";
import AuthForm from "./components/AuthForm";
import ScrollToTop from "./components/ScrollToTop";

function App() {
 

  return (
    <div className="App font-sans">
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services/:serviceId" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          {/* <Route path="/signin" element={<AuthForm mode="signin" />} />
          <Route path="/signup" element={<AuthForm mode="signup" />} /> */}

          <Route path="*" element={<Error />} />
        </Route>
      </Routes>
    </div>
  );
}
export default App;
