'use client'
import React from "react";
import Hero from "@/components/Hero";
import Features from "@/components/Featured";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";


const Home = () => {
  return (
    <>
        <Navbar/>
				<Hero />
				<Features />
        <Footer />
   
    </>
  );
};

export default Home;
