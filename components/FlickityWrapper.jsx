"use client"
import React, { useEffect, useRef } from 'react';
import Flickity from "flickity";
import "flickity/dist/flickity.min.css";

const FlickityWrapper = ({children}) => {

    const slider = useRef(null);

    useEffect(()=>{
        new Flickity(slider.current, {
            cellAlign: "left",
            contain: true,
            wrapAround: false,
            prevNextButtons: true,
            pageDots:false,
        });
    },[])

  return (
    <div className="carousel mt-[5vw]" ref={slider} data-flickity='{ "groupCells": true }'>
        {children}
    </div>
  )
}

export default FlickityWrapper;