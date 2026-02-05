"use client";
import Link from "next/link";
import React from "react";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import FirstSlider from "./FirstSlider";

gsap.registerPlugin(ScrollTrigger);

const Teams = () => {
  const textRef = useRef<HTMLParagraphElement | null>(null);
  const text =
    "James Joonmo Kwon is a veteran entrepreneur with over 25 years of leadership in the global gaming industry. As the founder and CEO of Delabs Games, he is driving the next generation of gaming innovation, building on a legacy that includes serving as CEO of Nexon Mobile and founding Four Thirty Three Inc., one of the world's top mobile game publishers. His career highlights include launching blockbuster titles like Crazy Racing Kart Rider and pioneering the first mobile-PC cross-platform game for Maplestory. James brings a unique blend of academic insight and business acumen to the future of gaming.";

  useEffect(() => {
    const el = textRef.current;
    if (!el) return;
    const chars = text.split("");

    let intervalId: ReturnType<typeof setInterval> | null = null;

    function startTyping() {
      const currentEl = textRef.current;
      if (!currentEl) return;
      if (intervalId) clearInterval(intervalId);
      currentEl.textContent = "";
      let i = 0;
      intervalId = setInterval(() => {
        const elToUpdate = textRef.current;
        if (!elToUpdate) return;
        if (i < chars.length) {
          elToUpdate.textContent += chars[i];
          i++;
        } else {
          if (intervalId) clearInterval(intervalId);
          intervalId = null;
        }
      }, 15);
    }

    const scrollTriggerInstance = ScrollTrigger.create({
      trigger: el,
      start: "top 80%",
      end: "bottom 20%",
      toggleActions: "restart none none reverse",
      once: true,
      onEnter: () => startTyping(),
      onEnterBack: () => startTyping(),
    });

    return () => {
      scrollTriggerInstance.kill();
      if (intervalId) clearInterval(intervalId);
    };
  }, []);

  return (
    <section className="overflow-hidden bg-black py-2 relative text-white w-full z-30">
      <div className="bg-team"></div>
      <section className="Movement w-full mt-36 z-30">
        <h3
          className="text-center text-[2.5vw] text-white uppercase font-bold"
          data-aos="fade-up"
          data-aos-once="false"
        >
          join the Movement
        </h3>
        <p
          className="mt-[1.25vw] text-[#bdc6db] text-center text-[1.04vw]"
          data-aos="fade-up"
          data-aos-once="false"
        >
          Whether you're a gamer, a trader, or a builder <br />
          there's a place for you in the Delabs Ecosystem.
        </p>
        <ul
          className="movement-box flex flex-row justify-center mx-auto mt-[4.17vw] py-[3.33vw] items-center border border-[rgba(255, 255, 255, 0.5)] rounded-3xl gap-[1.88vw] w-[62.5vw] backdrop-blur-[4px] shadow-[0px 4px 4px 0px rgba(0, 0, 0, 0.25)] bg-[rgba(rgba(0, 0, 0, 0.1))]"
          data-aos="fade-up"
          data-aos-once="false"
        >
          <li className="movement-item flex flex-col justify-center items-center">
            <Link
              href="/"
              className="movement-link relative text-white text-[1.04vw] font-bold text-center rounded-full w-[16.35vw] h-[3.33vw] flex justify-center border border-white items-center mt-[8vw]"
            >
              Play Ragnarok Libre
            </Link>
          </li>
          <li className="movement-item flex flex-col justify-center items-center">
            <Link
              href="/"
              className="movement-link relative text-white text-[1.04vw] font-bold text-center rounded-full w-[16.35vw] h-[3.33vw] flex justify-center border border-white items-center mt-[8vw]"
            >
              Play Ragnarok Libre
            </Link>
          </li>
          <li className="movement-item flex flex-col justify-center items-center">
            <Link
              href="/"
              className="movement-link relative text-white text-[1.04vw] font-bold text-center rounded-full w-[16.35vw] h-[3.33vw] flex justify-center border border-white items-center mt-[8vw]"
            >
              Play Ragnarok Libre
            </Link>
          </li>
        </ul>
      </section>
      <section className="Team w-full mt-[12.5vw] z-30">
        <h3 className="text-center text-white text-[2.5vw] font-bold uppercase" data-aos="fade-up" data-aos-once="false">
          the team
        </h3>
        <div className="team-james relative flex flex-row w-[75vw] rounded-3xl mx-auto mt-[4.17vw] h-[25.63vw] justify-center items-center bg-[rgb(24, 24, 24) border border-[rgba(255, 255, 255, 0.5)] backdrop-blur-[2.6vw] shadow-[0px_4px_4px_0px_rgba(0, 0, 0, 0.25)] pl-[3.02vw] pr-[3.13vw]" data-aos="fade-up" data-aos-once="false">
          <h3 className="text-white text-[5.21vw] uppercase font-bold z-10 flex justify-start">
            james <br />
            joonmo <br />
            kwon
          </h3>
          <div className="w-[21.61vw] h-full shrink inline ml-[-5.47vw] z-20">
            <Image
              src="/images/img-james.png"
              width={280}
              height={300}
              alt="james.png"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-[32.66vw] z-30">
            <h3 className="text-white text-[1.67vw] font-bold uppercase">
              Founder & ceo
            </h3>
            <p className="text-white mt-[0.42vw] text-[1.04vw]">
              Founder and Chairman of 4:33 <br />
              Former CEO of Nexon <br />
              Chairman of Korea Association of <br />
              Game Industry <br />
              Ph.D in Psychology, Columbia University
            </p>
            <p
              ref={textRef}
              className="h-[8.02vw] mt-[1.25vw] text-[#bdc6db] text-[0.73vw] after:content-['|'] after:animate-ping"
            ></p>
          </div>
        </div>
      </section>
      <FirstSlider />
    </section>
  );
};

export default Teams;
