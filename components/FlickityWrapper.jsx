"use client"
import React, { useEffect, useRef } from 'react';
import "flickity/dist/flickity.min.css";

const FlickityWrapper = ({children}) => {

    const slider = useRef(null);
    const flickityRef = useRef(null);

    useEffect(()=>{
        if (!slider.current) return;
        import("flickity").then(({ default: Flickity }) => {
            if (!slider.current) return;
            flickityRef.current = new Flickity(slider.current, {
                cellAlign: "left",
                contain: true,
                wrapAround: false,
                prevNextButtons: true,
                pageDots:false,
            });
        });
        return () => {
            if (flickityRef.current && typeof flickityRef.current.destroy === "function") {
                flickityRef.current.destroy();
                flickityRef.current = null;
            }
        };
    },[])

  return (
    <div className="carousel mt-[5vw]" ref={slider} data-flickity='{ "groupCells": true }'>
        {children}
    </div>
  )
}

export default FlickityWrapper;