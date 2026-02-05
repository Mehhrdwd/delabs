'use client'
import Image from "next/image";
import React from "react";
import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Nav from "./Nav";
import NumberCounter from "./NumberCounter";
import AOS from 'aos';
import 'aos/dist/aos.css';

gsap.registerPlugin(ScrollTrigger);

const Home = () => {
  const imgRef = useRef(null);
  const btnRef = useRef(null);


  useEffect(() => {
    const el = imgRef.current;
    const br = btnRef.current;

    var kafshDown = gsap.timeline({
      scrollTrigger: {
        trigger: el,
        start: "74% center",
        end: "1530vh center",
        scrub: true,
      },
    });
    // حرکت اولیه (مانند قبل)
    kafshDown
      .to(el, { y: "45%", ease: "sine.out", duration: 2 })
      // اوربیت: با چرخش والد و آفست فرزند روی محور X
      .to(el, {
        duration: 4,
        x: "-10%",
        y: "-30%",
        rotate: 360,
        transformOrigin: "50% 50%",
        width: "41.67vw",
        ease: "sine.out",
        transition: "none",
      })
      .to(el, {
        position: "absolute",
        x: "-10%",
        y: "115%",
        duration: 0.01,
        ease: "none",
        transition: "none",
      })
      ;

    var btnDown = gsap.timeline({
      scrollTrigger: {
        trigger: br,
        start: "+=500 +=500",
        end: "+=1000 +=200",
        scrub: true,
      },
    });

    btnDown.to(br, { y: "-550", duration: 2 });



    const initAOS = async()=>{
      await import('aos');
      AOS.init({
        duration:1000,
        easing:'ease',
        once:true,
        anchorPlacement: "top-bottom",
      });
    };
    initAOS()
  }, []);

  return (
    <div>
      <Nav />
      <div>
        <div
          className="w-[8.33vw] fixed top-[35%] right-[54%] transition-kafsh z-20"
          ref={imgRef}
          style={{ display: "block" }}
        >
          {/* فرزند را روی شعاع مدار قرار می‌دهیم تا با چرخش والد، حرکت دایره‌ای بسازد */}
          <div className="translate-x-[120px] transition-kafsh" data-aos="fade-up-right" data-aos-delay="700">
            <Image
              src="/images/img-intro-buggy.png"
              width={200}
              height={200}
              alt="buggy"
              className="w-full transition-kafsh"
            />
          </div>
        </div>
      </div>
      <div className="intro-head w-full absolute left-0 top-[17.5%] items-center text-center transition-all z-10">
        <div className="intro-word">
          <div className="words-pos inline-flex text-center items-baseline">
            <div className="word-d items-center text-center w-[1.88vw] h-[2.81vw] mr-5" data-aos="fade-right">
              <Image
                src="/images/words/img-text-d.svg"
                alt="d"
                width={20}
                height={20}
                className="w-full"
              />
            </div>
            <div className="word-e items-center text-center w-[1.72vw] h-[1.88vw] mr-5" data-aos="fade-right" data-aos-delay="100">
              <Image
                src="/images/words/img-text-e.svg"
                alt="e"
                width={20}
                height={20}
                className="w-full"
              />
            </div>
            <div className="word-l items-center text-center mr-5" data-aos="fade-right" data-aos-delay="200">
              <Image
                src="/images/words/img-text-l.svg"
                alt="l"
                width={5}
                height={1}
                className="w-[0.56vw] h-[2.9vw]"
              />
            </div>
            <div className="word-a items-center text-center w-[1.88vw] h-[1.88vw] mr-5" data-aos="fade-right" data-aos-delay="300">
              <Image
                src="/images/words/img-text-a.svg"
                alt="a"
                width={20}
                height={20}
                className="w-full"
              />
            </div>
            <div className="word-b items-center text-center w-[1.88vw] h-[2.81vw] mr-5" data-aos="fade-right" data-aos-delay="400">
              <Image
                src="/images/words/img-text-b.svg"
                alt="b"
                width={20}
                height={20}
                className="w-full"
              />
            </div>
            <div className="word-s items-center text-center w-[1.93vw] h-[1.82vw]" data-aos="fade-right" data-aos-delay="500">
              <Image
                src="/images/words/img-text-s.svg"
                alt="s"
                width={20}
                height={20}
                className="w-full"
              />
            </div>
          </div>
        </div>
      </div>

      <div
        ref={btnRef}
        className={`mx-auto btn-box w-[16rem] fixed top-[65%] right-[41.5%]`}
      >
        <Link
          href="#"
          data-aos="fade-up"
          data-aos-delay="700"
          className="items-center border border-white text-center text-white rounded-full px-10 py-2 font-bold hover:bg-white hover:text-black flex flex-nowrap justify-center"
        >
          Explore $DELABS
          <Image
            src="/images/ico-gitbook-white.svg"
            width={20}
            height={10}
            alt="gitbook"
            className=" ml-2"
          />
        </Link>
      </div>
      <div className="w-[50%] absolute bottom-[6%] left-[52%] ">
        <div className="flex flex-col flex-nowrap">
          <h2 className="text-white text-[4.36vw] uppercase font-bold leading-[120%]" data-aos="fade-up" data-aos-once="false">
            Reimagining
            <br />
            Gaming for
            <br />
            the Web3 Era
          </h2>
          <p className="text-[#bdc6db] text-[1.04vw] mt-[1.25vw]" data-aos="fade-up" data-aos-once="false">
            Starting with bringing proven IPs into bold, mid-core gaming <br />
            experiences - to build the ultimate Web3 gaming ecosystem.
          </p>
          <NumberCounter />
        </div>
      </div>
    </div>
  );
};

export default Home;
