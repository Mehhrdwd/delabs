import React from 'react';
import FlickityWrapper from "@/components/FlickityWrapper";
import Image from "next/image";


const FirstSlider = () => {
  return (
    <div className="mb-[13vw]" data-aos="fade-up" data-aos-once="false">
        <FlickityWrapper>
            <div className="carousel-cell w-[12vw] h-[22.4vw] overflow-hidden rounded-3xl relative">
            </div>
            <div className="carousel-cell w-[14.01vw] h-[22.4vw] mr-[1.25vw] overflow-hidden rounded-3xl relative">
                <div className="img-wrap-slider rounded-3xl">
                    <Image src="/images/FirstSlider/people-img-9.png" width={200} height={200} alt="firstimg" className="w-full h-full object-cover" />
                </div>
                <div className="text-wrap-slider">
                    <h3 className="text-[#bdc6db] text-[1.04vw] font-bold leading-3">JC Kim</h3>
                    <strong className="text-[#868b98] text-[0.83vw] block">CEO</strong>
                    <ul className="list-disc pl-3 mt-1">
                        <li className="text-[#868b98] text-[0.68vw] leading-4.5">Founder / CEO of Verse 8</li>
                        <li className="text-[#868b98] text-[0.68vw] leading-4.5">Founder of Planetarium Labs</li>
                        <li className="text-[#868b98] text-[0.68vw] leading-4.5">Former CTO of Spoqa</li>
                        <li className="text-[#868b98] text-[0.68vw] leading-4.5">Forbes 30 under 30</li>
                    </ul>
                </div>
                
                <div className="bg-bottom"></div>
            </div>
            <div className="carousel-cell w-[14.01vw] h-[22.4vw] mr-[1.25vw] overflow-hidden rounded-3xl relative">
                <div className="img-wrap-slider rounded-3xl">
                    <Image src="/images/FirstSlider/people-img-1.png" width={200} height={200} alt="firstimg" className="w-full h-full object-cover" />
                </div>
                <div className="text-wrap-slider">
                    <h3 className="text-[#bdc6db] text-[1.04vw] font-bold leading-3">Guisung Yang</h3>
                    <strong className="text-[#868b98] text-[0.83vw] block">CTO</strong>
                    <ul className="list-disc pl-3 mt-1">
                        <li className="text-[#868b98] text-[0.68vw] leading-4.5">20+ years experience</li>
                        <li className="text-[#868b98] text-[0.68vw] leading-4.5">Director of Eroica of 433</li>
                        <li className="text-[#868b98] text-[0.68vw] leading-4.5">
                          Director of Bow for kakao at 433
                        </li>
                        <li className="text-[#868b98] text-[0.68vw] leading-4.5">
                          Director of Dragon Slayer at Nexon Mobile
                        </li>
                    </ul>
                </div>
                
                <div className="bg-bottom"></div>
            </div>

            <div className="carousel-cell w-[14.01vw] h-[22.4vw] mr-[1.25vw] overflow-hidden rounded-3xl relative">
                <div className="img-wrap-slider rounded-3xl">
                    <Image src="/images/FirstSlider/people-img-2.png" width={200} height={200} alt="firstimg" className="w-full h-full object-cover" />
                </div>
                <div className="text-wrap-slider">
                    <h3 className="text-[#bdc6db] text-[1.04vw] font-bold">Quinn Kwon</h3>
                    <strong className="text-[#868b98] text-[0.83vw] block">Director of Strategy</strong>
                </div>
                <div className="bg-bottom"></div>
            </div>
            <div className="carousel-cell w-[14.01vw] h-[22.4vw] mr-[1.25vw] overflow-hidden rounded-3xl relative">
                <div className="img-wrap-slider rounded-3xl">
                    <Image src="/images/FirstSlider/people-img-3.png" width={200} height={200} alt="firstimg" className="w-full h-full object-cover" />
                </div>
                <div className="text-wrap-slider">
                    <h3 className="text-[#bdc6db] text-[1.04vw] font-bold">Wise Kim</h3>
                    <strong className="text-[#868b98] text-[0.83vw] block">Director of Marketing</strong>
                </div>
                <div className="bg-bottom"></div>
            </div>
            <div className="carousel-cell w-[14.01vw] h-[22.4vw] mr-[1.25vw] overflow-hidden rounded-3xl relative">
                <div className="img-wrap-slider rounded-3xl">
                    <Image src="/images/FirstSlider/people-img-4.png" width={200} height={200} alt="firstimg" className="w-full h-full object-cover" />
                </div>
                <div className="text-wrap-slider">
                    <h3 className="text-[#bdc6db] text-[1.04vw] font-bold">Will Shin</h3>
                    <strong className="text-[#868b98] text-[0.83vw] block leading-4">head of community Management</strong>
                </div>
                <div className="bg-bottom"></div>
            </div>
            <div className="carousel-cell w-[14.01vw] h-[22.4vw] mr-[1.25vw] overflow-hidden rounded-3xl relative">
                <div className="img-wrap-slider rounded-3xl">
                    <Image src="/images/FirstSlider/people-img-5.png" width={200} height={200} alt="firstimg" className="w-full h-full object-cover" />
                </div>
                <div className="text-wrap-slider">
                    <h3 className="text-[#bdc6db] text-[1.04vw] font-bold">SY oh</h3>
                    <strong className="text-[#868b98] text-[0.83vw] block">Web3 Project Manager</strong>
                </div>
                <div className="bg-bottom"></div>
            </div>
            <div className="carousel-cell w-[14.01vw] h-[22.4vw] mr-[1.25vw] overflow-hidden rounded-3xl relative">
                <div className="img-wrap-slider rounded-3xl">
                    <Image src="/images/FirstSlider/people-img-2.png" width={200} height={200} alt="firstimg" className="w-full h-full object-cover" />
                </div>
                <div className="text-wrap-slider">
                    <h3 className="text-[#bdc6db] text-[1.04vw] font-bold">Quinn Kwon</h3>
                    <strong className="text-[#868b98] text-[0.83vw] block">Director of Strategy</strong>
                </div>
                <div className="bg-bottom"></div>
            </div>
            <div className="carousel-cell w-[14.01vw] h-[22.4vw] mr-[1.25vw] overflow-hidden rounded-3xl relative">
                <div className="img-wrap-slider rounded-3xl">
                    <Image src="/images/FirstSlider/people-img-3.png" width={200} height={200} alt="firstimg" className="w-full h-full object-cover" />
                </div>
                <div className="text-wrap-slider">
                    <h3 className="text-[#bdc6db] text-[1.04vw] font-bold">Wise Kim</h3>
                    <strong className="text-[#868b98] text-[0.83vw] block">Director of Marketing</strong>
                </div>
                <div className="bg-bottom"></div>
            </div>
            <div className="carousel-cell w-[14.01vw] h-[22.4vw] mr-[1.25vw] overflow-hidden rounded-3xl relative">
                <div className="img-wrap-slider rounded-3xl">
                    <Image src="/images/FirstSlider/people-img-4.png" width={200} height={200} alt="firstimg" className="w-full h-full object-cover" />
                </div>
                <div className="text-wrap-slider">
                    <h3 className="text-[#bdc6db] text-[1.04vw] font-bold">Will Shin</h3>
                    <strong className="text-[#868b98] text-[0.83vw] block leading-4">head of community Management</strong>
                </div>
                <div className="bg-bottom"></div>
            </div>
            <div className="carousel-cell w-[14.01vw] h-[22.4vw] mr-[1.25vw] overflow-hidden rounded-3xl relative">
                <div className="img-wrap-slider rounded-3xl">
                    <Image src="/images/FirstSlider/people-img-5.png" width={200} height={200} alt="firstimg" className="w-full h-full object-cover" />
                </div>
                <div className="text-wrap-slider">
                    <h3 className="text-[#bdc6db] text-[1.04vw] font-bold">SY oh</h3>
                    <strong className="text-[#868b98] text-[0.83vw] block">Web3 Project Manager</strong>
                </div>
                <div className="bg-bottom"></div>
            </div>
        </FlickityWrapper>
    </div>
  )
}

export default FirstSlider