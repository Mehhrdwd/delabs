"use client";
import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import Link from "next/link";
import Token from "./Token";
import Partners from "./Partners";
import Teams from "./Teams";
import SecondSlider from "./SecondSlider";

gsap.registerPlugin(ScrollTrigger);

const Ecosystem = () => {
  const ecoref = useRef(null);

  useEffect(() => {
    const es = ecoref.current;
  }, []);

  const vidRef1 = useRef(null);
  const vidRef2 = useRef(null);

  const [hoveredVid1, sethoveredVid1] = useState(false);
  const [hoveredVid2, sethoveredVid2] = useState(false);
  const [hoveredPic1, setHoveredPic1] = useState(false);
  const [hoveredPic2, setHoveredPic2] = useState(false);

  const handleMouseEnterVid1 = () => {
    sethoveredVid1(true);
    if (vidRef1.current) {
      vidRef1.current.play();
    }
  };

  const handleMouseLeaveVid1 = () => {
    sethoveredVid1(false);
    if (vidRef1.current) {
      vidRef1.current.pause();
    }
  };

  // -------------------------

  const handleMouseEnterVid2 = () => {
    sethoveredVid2(true);
    if (vidRef2.current) {
      vidRef2.current.play();
    }
  };

  const handleMouseLeaveVid2 = () => {
    sethoveredVid2(false);
    if (vidRef2.current) {
      vidRef2.current.pause();
    }
  };

  //---------------------------

  const handleMouseEnterPic1 = () => {
    setHoveredPic1(true);
  };

  const handleMouseleavePic1 = () => {
    setHoveredPic1(false);
  };

  //---------------------------

  const handleMouseEnterPic2 = () => {
    setHoveredPic2(true);
  };

  const handleMouseleavePic2 = () => {
    setHoveredPic2(false);
  };

  return (
    <div className="relative">
      <section className="ecosystem-first">
        <div className="content-inner relative z-[4] pt-[7.71vw] px-[12.5vw] pb-[5.21vw]">
          <section className="delabs-games flex flex-col gap-6">
            <h2 className="uppercase text-center text-[5.94vw] font-bold whitespace-nowrap flex">
              explore the ecosystem
            </h2>
            <ul className="game-wrap flex flex-row gap-4 items-center">
              <li
                className={`flex w-[27.34vw] shrink-0 relative h-full cursor-pointer rounded-3xl ${
                  hoveredVid1 && "border-white border-2"
                }`}
                onMouseEnter={handleMouseEnterVid1}
                onMouseLeave={handleMouseLeaveVid1}
              >
                <div
                  className={`transition-all duration-300 shadow-[0_0_0_10000px_rgba(0,0,0,0.9)] ${
                    hoveredVid1 ? "z-30 opacity-100" : "opacity-0"
                  }`}
                ></div>
                <div
                  className={`img-wrap overflow-hidden rounded-3xl ${
                    hoveredVid1 ? "border-white border-2 z-30" : "z-20"
                  }`}
                >
                  {!hoveredVid1 && (
                    <Image
                      src="/images/games/box/img-game-bsx.png"
                      width={1000}
                      height={1000}
                      alt="box"
                      className="w-full h-full object-cover overflow-hidden"
                    />
                  )}
                  <video
                    ref={vidRef1}
                    src="/images/games/box/box.mp4"
                    muted
                    preload="auto"
                    className={`w-full h-full object-cover ${
                      hoveredVid1 ? "block" : "hidden"
                    }`}
                  ></video>
                </div>
                <h3 className="absolute bottom-5 left-5 uppercase text-3xl font-bold z-30">
                  boxing star x
                </h3>
                <Link
                  href="#"
                  className={`link-vid absolute right-5 bottom-5 px-3 py-2 bg-white rounded-md text-center text-black font-bold text-[0.94vw] hover:bg-black hover:text-white uppercase ${
                    hoveredVid1 ? "opacity-100 z-30" : "opacity-0"
                  }`}
                >
                  play now
                </Link>
              </li>
              <li className="flex flex-col h-full gap-[1.30vw]">
                <div
                  onMouseEnter={handleMouseEnterPic1}
                  onMouseLeave={handleMouseleavePic1}
                  className={`ragnarok flex h-full w-full cursor-pointer rounded-3xl relative`}
                >
                  <div
                    className={`transition-all duration-300 shadow-[0_0_0_10000px_rgba(0,0,0,0.9)] z-30 ${
                      hoveredPic1 ? "opacity-100 " : "opacity-0"
                    }`}
                  ></div>
                  <div
                    className={`ragnarok-img-wrap rounded-3xl ${
                      hoveredPic1 ? "z-30 border-2 border-white" : ""
                    }`}
                  >
                    <h3 className="uppercase absolute left-5 bottom-4 text-white text-3xl font-bold">
                      ragnarok <br /> libre
                    </h3>
                    <Image
                      src="/images/games/ragnarok/img-game-ro.png"
                      alt="ragnarok"
                      width={442}
                      height={500}
                      className="object-cover w-full h-full"
                    />
                    <Link
                      href="#"
                      className={`link-vid z-40 absolute right-5 bottom-5 px-3 py-2 bg-white rounded-md text-center text-black font-bold text-[0.94vw] hover:bg-black hover:text-white uppercase ${
                        hoveredPic1 ? "opacity-100" : "opacity-0"
                      }`}
                    >
                      play now
                    </Link>
                  </div>
                </div>
                <div
                  onMouseEnter={handleMouseEnterVid2}
                  onMouseLeave={handleMouseLeaveVid2}
                  className={`racing flex h-full w-full cursor-pointer rounded-3xl relative`}
                >
                  <div
                    className={`transition-all duration-300 shadow-[0_0_0_10000px_rgba(0,0,0,0.9)] z-30 ${
                      hoveredVid2 ? "opacity-100 " : "opacity-0"
                    }`}
                  ></div>
                  <div
                    className={`racing-img-wrap rounded-3xl ${
                      hoveredVid2 ? "z-30 border-2 border-white" : ""
                    }`}
                  >
                    <h3 className="uppercase absolute left-5 bottom-4 text-white text-3xl font-bold">
                      Rumble <br /> Racing star
                    </h3>
                    {!hoveredVid2 && (
                      <Image
                        src="/images/games/racing/img-game-rrs.png"
                        alt="racing"
                        width={442}
                        height={500}
                        className="object-cover w-full h-full z-30 block"
                      />
                    )}
                    <video
                      ref={vidRef2}
                      src="/images/games/racing/racing-video.mp4"
                      muted
                      preload="auto"
                      className={`w-full h-full object-cover rounded-3xl ${
                        hoveredVid2 ? "block z-40" : "hidden"
                      }`}
                    ></video>
                    <Link
                      href="#"
                      className={`link-vid z-40 absolute right-5 bottom-5 px-3 py-2 bg-white rounded-md text-center text-black font-bold text-[0.94vw] hover:bg-black hover:text-white uppercase ${
                        hoveredVid2 ? "opacity-100" : "opacity-0"
                      }`}
                    >
                      play now
                    </Link>
                  </div>
                </div>
              </li>
              <li
                className={`flex w-[17.81vw] shrink-0 relative h-full cursor-pointer rounded-3xl ${
                  hoveredPic2 && "border-white border-2"
                }`}
                onMouseEnter={handleMouseEnterPic2}
                onMouseLeave={handleMouseleavePic2}
              >
                <div
                  className={`transition-all duration-300 shadow-[0_0_0_10000px_rgba(0,0,0,0.9)] ${
                    hoveredPic2 ? "z-30 opacity-100" : "opacity-0"
                  }`}
                ></div>
                <div
                  className={`img-giga-wrap overflow-hidden rounded-3xl ${
                    hoveredPic2 ? "border-white border-2 z-30" : ""
                  }`}
                >
                  <Image
                    src="/images/games/gigachad/img-game-gcb.png"
                    width={1000}
                    height={1000}
                    alt="box"
                    className="w-full h-full object-cover overflow-hidden"
                  />
                </div>
                <h3
                  className={`absolute bottom-5 left-5 uppercase text-3xl font-bold ${
                    hoveredPic2 ? "z-30" : ""
                  }`}
                >
                  giga <br /> chad <br /> bat
                </h3>
                <Link
                  href="#"
                  className={`link-vid absolute right-5 bottom-5 px-3 py-2 bg-white rounded-md text-center text-black font-bold text-[0.94vw] hover:bg-black hover:text-white uppercase ${
                    hoveredPic2 ? "opacity-100 z-30" : "opacity-0"
                  }`}
                >
                  play now
                </Link>
              </li>
            </ul>

            <ul className="game-text-wrap transition-all delay-300">
              <li
                className={`box-text transition-all delay-300 z-40 ${
                  hoveredVid1 ? "opacity-100 visible" : "opacity-0 hidden"
                }`}
              >
                <h3 className="box-logo block">
                  <Image
                    src="/images/games/box/img-logo-bsx.png"
                    width={200}
                    height={200}
                    alt="box-logo"
                  />
                </h3>
                <strong className="uppercase text-[#ff3033] text-[1.6vw] mt-7 block">
                  Knock'em all out with your Mega Punch!
                </strong>
                <p className="mt-[0.42vw] text-[0.94vw] text-[#bdc6db]">
                  Boxing Star X is the first boxing game for TG and
                  LINE,punching through expectations — redefining social gaming.
                  Start with a simple jab, hook, and upper cut, master your
                  boxing technique by training your skills, upgrading your
                  boxing gear, and knocking down opponents! Prove yourself as a
                  true hero of the ring and claim your championship belt in this
                  epic boxing game.
                </p>
              </li>

              <li
                className={`rog-text transition-all delay-300 z-50 ${
                  hoveredPic1 ? "opacity-100 visible" : "opacity-0 hidden"
                }`}
              >
                <h3 className="rog-logo block">
                  <Image
                    src="/images/games/ragnarok/img-logo-ro.png"
                    width={200}
                    height={200}
                    alt="logo-rognarok"
                  />
                </h3>
                <strong className="text-[#00a3dd] text-[1.67vw] leading-9 mt-[2.08vw] block">
                  Play Ragnarok Anywhere, Trade Freely.
                </strong>
                <p className="mt-[0.42vw] text-[#bdc6db] text-[0.94vw]">
                  Ragnarok Libre is a next-gen idle RPG that blends the <br />
                  charm of the iconic Ragnarok universe with the freedom <br />
                  of an open, player-driven economy. Trade gear & zeny,
                  <br />
                  and truly own your progress in a game designed for <br />
                  seamless play and real-world value. Whether you're
                  <br />
                  grinding dungeons or flipping items in the marketplace,
                  <br />
                  Ragnarok Libre gives you full control of your gameplay <br />
                  and economy.
                </p>
              </li>

              <li
                className={`racing-text transition-all delay-300 z-40 ${
                  hoveredVid2 ? "opacity-100 visible" : "opacity-0 hidden"
                }`}
              >
                <h3 className="racing-logo block">
                  <Image
                    src="/images/games/racing/img-logo-rrs.png"
                    width={200}
                    height={200}
                    alt="racing-logo"
                  />
                </h3>
                <strong className="uppercase text-[#aadd00] text-[1.67vw] mt-7 block">
                  Tussle to the Finish Line!
                </strong>
                <p className="mt-[0.42vw] text-[0.94vw] text-[#bdc6db]">
                  Compete with various drivers and PFPs in the lawnmower
                  <br />
                  racing game.
                  <br />
                  Use unique items and skills on dynamic tracks to beat <br />
                  Uniting Bored Apes, Goblins, y00ts, and MORE
                </p>
              </li>

              <li
                className={`giga-text transition-all delay-300 z-50 ${
                  hoveredPic2 ? "opacity-100 visible" : "opacity-0 hidden"
                }`}
              >
                <h3 className="giga-logo block">
                  <Image
                    src="/images/games/gigachad/img-logo-gcb.png"
                    width={200}
                    height={200}
                    alt="logo-rognarok"
                  />
                </h3>
                <strong className="text-[#374bff] text-[1.67vw] leading-9 mt-[2.08vw] block">
                  Yo, are you Giga Chad?
                </strong>
                <p className="mt-[0.42vw] text-[#bdc6db] text-[0.94vw]">
                  Show your Giga Chad play <br />
                  Hit BALL & Get BALL
                  <br />
                  Prove yourself in GIGA CHAD BAT
                </p>
              </li>
            </ul>
          </section>
        </div>
        <div className="cover">
          <div className="cover-bg"></div>
        </div>
      </section>
      <Token />
      <Partners />
      <Teams />
      <SecondSlider />
    </div>
  );
};

export default Ecosystem;
