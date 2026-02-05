"use client";
import Link from "next/link";
import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faDiscord,
  faXTwitter,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";

const Footer = () => {
  const [icon1, setIcon1] = useState(false);
  const [icon2, setIcon2] = useState(false);

  const handleEnterIcon1 = () => {
    setIcon1(true);
  };

  const handleLeaveIcon1 = () => {
    setIcon1(false);
  };

  const handleEnterIcon2 = () => {
    setIcon2(true);
  };

  const handleLeaveIcon2 = () => {
    setIcon2(false);
  };

  return (
    <>
      <section className="footer pb-[4.17vw]">
        <div className="footer-inner px-[12.5vw]">
          <h2
            className="text-left text-white text-[2.5vw] uppercase font-bold"
            data-aos="fade-up"
            data-aos-once="false"
          >
            Contact us
          </h2>
          <div
            className="contact-wrap py-[4.17vw] gap-[6.88vw] flex flex-row"
            data-aos="fade-up"
            data-aos-once="false"
          >
            <ul>
              <li className="">
                <Link
                  href="#"
                  className="flex justify-between items-center w-[21.72vw] h-[4.06vw] px-[1.67vw] text-[#bdc6db] text-[1.04vw] border border-white rounded-full font-semibold shadow-[0px_4px_4px_0px_rgba(0, 0, 0, 0.25)] bg-[rgba(0, 0, 0, 0.6)] backdrop-blur-xl hover:bg-white hover:text-black !transition-all !duration-300 !ease-linear"
                  onMouseEnter={handleEnterIcon1}
                  onMouseLeave={handleLeaveIcon1}
                >
                  <span>delabs@delabs.gg</span>
                  <i
                    className={`w-[1.67vw] h-[1.67vw] ${
                      icon1 ? "black-email" : "gray-email"
                    }`}
                  ></i>
                </Link>
              </li>
              <li className="mt-[1.67vw]">
                <Link
                  href="#"
                  className="flex justify-between items-center w-[21.72vw] h-[4.06vw] px-[1.67vw] text-[#bdc6db] text-[1.04vw] border border-white rounded-full font-semibold shadow-[0px_4px_4px_0px_rgba(0, 0, 0, 0.25)] bg-[rgba(0, 0, 0, 0.6)] backdrop-blur-xl hover:bg-white hover:text-black !transition-all !duration-300 !ease-linear"
                  onMouseEnter={handleEnterIcon2}
                  onMouseLeave={handleLeaveIcon2}
                >
                  <span>get update on substack</span>
                  <i
                    className={`w-[1.67vw] h-[1.67vw] mt-2 ${
                      icon2 ? "black-arrow" : "gray-arrow"
                    }`}
                  ></i>
                </Link>
              </li>
            </ul>
            <ul className="flex flex-row gap-[2.08vw]">
              <li className="footer-list flex flex-col min-w-[12.7vw] text-left">
                <h3 className="text-white font-bold mb-[0.83vw] text-[1.25vw] uppercase">
                  Games
                </h3>
                <Link
                  href="#"
                  className="text-[#bdc6db] text-[0.94vw] whitespace-nowrap hover:text-white hover:font-bold leading-6"
                >
                  Boxing Star X
                </Link>
                <Link
                  href="#"
                  className="text-[#bdc6db] text-[0.94vw] whitespace-nowrap hover:text-white hover:font-bold leading-6"
                >
                  Ragnarok Libre
                </Link>
                <Link
                  href="#"
                  className="text-[#bdc6db] text-[0.94vw] whitespace-nowrap hover:text-white hover:font-bold leading-6"
                >
                  Rumble Racing Star
                </Link>
                <Link
                  href="#"
                  className="text-[#bdc6db] text-[0.94vw] whitespace-nowrap hover:text-white hover:font-bold leading-6 uppercase"
                >
                  gigachadbat
                </Link>
              </li>
              <li className="footer-list flex flex-col min-w-[12.7vw] text-left">
                <h3 className="text-white font-bold mb-[0.83vw] text-[1.25vw] uppercase">
                  SOCIALS
                </h3>
                <Link
                  href="#"
                  className="text-[#bdc6db] text-[0.94vw] whitespace-nowrap hover:text-white hover:font-bold leading-6 "
                >
                  Twitter
                </Link>
                <Link
                  href="#"
                  className="text-[#bdc6db] text-[0.94vw] whitespace-nowrap hover:text-white hover:font-bold leading-6 "
                >
                  Discord
                </Link>
                <Link
                  href="#"
                  className="text-[#bdc6db] text-[0.94vw] whitespace-nowrap hover:text-white hover:font-bold leading-6 "
                >
                  Telegram Announcements
                </Link>
                <Link
                  href="#"
                  className="text-[#bdc6db] text-[0.94vw] whitespace-nowrap hover:text-white hover:font-bold leading-6 "
                >
                  Telegram Community
                </Link>
              </li>
              <li className="footer-list flex flex-col min-w-[12.7vw] text-left">
                <h3 className="text-white font-bold mb-[0.83vw] text-[1.25vw] uppercase">
                  delabs
                </h3>
                <Link
                  href="#"
                  className="text-[#bdc6db] text-[0.94vw] whitespace-nowrap hover:text-white hover:font-bold leading-6 "
                >
                  Delabs Platform
                </Link>
                <Link
                  href="#"
                  className="text-[#bdc6db] text-[0.94vw] whitespace-nowrap hover:text-white hover:font-bold leading-6 "
                >
                  Adventure Pass Staking{" "}
                </Link>
                <Link
                  href="#"
                  className="text-[#bdc6db] text-[0.94vw] whitespace-nowrap hover:text-white hover:font-bold leading-6 "
                >
                  $DELABS
                </Link>
              </li>
            </ul>
          </div>
          <ul
            className="mt-[4.17vw] flex justify-start w-full flex-row gap-[1.25vw]"
            data-aos="fade-up"
            data-aos-once="false"
          >
            <li>
              <Link href="#" className="text-white text-[1.25vw]">
                ENG
              </Link>
            </li>
            <li>
              <Link href="#" className="text-[#868b98] text-[1.25vw]">
                日本語
              </Link>
            </li>
          </ul>
          <button
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              })
            }
            className="btn-page-top"
          ></button>
        </div>
      </section>
      <div className="footer-wrap">
        <div className="px-[12.5vw] w-full h-full flex justify-between items-center">
          <div className="text-[0.78vw] text-[#868b98]">
            COPYRIGHT © DELABS ALL RIGHTS RESERVED.
            <Link href="#" className="underline px-1">
              Terms of Use.
            </Link>
            <Link href="#" className="underline">
              Privacy Policy
            </Link>
          </div>
          <ul className="flex flex-row items-center gap-[1.25vw] justify-center">
            <li className="text-[#868b98] hover:text-white">
              <Link href="#">
                <FontAwesomeIcon icon={faXTwitter} />
              </Link>
            </li>
            <li className="text-[#868b98] hover:text-white">
              <Link href="#">
                <FontAwesomeIcon icon={faDiscord} />
              </Link>
            </li>
            <li className="text-[#868b98] hover:text-white">
              <Link href="#">
                <FontAwesomeIcon icon={faYoutube} />
              </Link>
            </li>
            <li className="text-[#868b98] hover:text-white">
              <Link href="#">
                <FontAwesomeIcon icon={faXTwitter} />
              </Link>
            </li>
            <li className="text-[#868b98] hover:text-white">
              <Link href="#">
                <FontAwesomeIcon icon={faDiscord} />
              </Link>
            </li>
            <li className="text-[#868b98] hover:text-white">
              <Link href="#">
                <FontAwesomeIcon icon={faYoutube} />
              </Link>
            </li>
            <li className="text-[#868b98] hover:text-white">
              <Link href="#">
                <FontAwesomeIcon icon={faXTwitter} />
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
};

export default Footer;
