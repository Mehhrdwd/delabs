"use client";
import { useEffect, useRef } from "react";
import Home from "@/components/Home";
import Ecosystem from "@/components/Ecosystem";
import Footer from "@/components/Footer";


export default function Main() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // Ensure video plays when component mounts
    if (videoRef.current) {
      videoRef.current.play().catch(error => {
        console.log("Video autoplay failed:", error);
      });
    }
  }, []);
  
  return (
    <div id="top" className="relative w-full z-0 scroll-smooth overflow-x-hidden">
      {/* Video Background - Fixed positioned so it stays in place */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        className="fixed top-0 left-0 w-full h-full object-cover z-0"
      >
        <source src="/images/bg/video-intro.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      
      {/* Content overlay - Remove fixed height to allow scrolling */}
      <div className="relative z-10 w-full h-[300vh]">
        <Home />
      </div>
      <Ecosystem/>
      <Footer />
    </div>
  );
}
