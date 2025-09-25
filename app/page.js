'use client'
import React from "react";
// import HeaderSlider from "@/components/HeaderSlider";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Featured";
import Footer from "@/components/Footer";


const Home = () => {
  return (
    <>
      {/* <Navbar/> */}
      
        {/* <HeaderSlider /> */}
        <main>
          <Navbar/>
				<Hero />
				<Features />
			</main>
      <Footer />
   
    </>
  );
};

export default Home;
