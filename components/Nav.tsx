"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";

const Nav = () => {
  const [openMenu, setOpenMenu] = useState<null | "nfts" | "community">(null);

  const [openNav, setOpenNav] = useState(false);

  useEffect(() => {
    const handleNav = () => {
      if (window.scrollY >= 500) {
        setOpenNav(true);
      } else setOpenNav(false);
    };

    window.addEventListener("scroll", handleNav);

    return () => {
      window.removeEventListener("scroll", handleNav);
    };
  }, []);

  return (
    <div
      className={`${
        openNav ? "translate-y-0" : "translate-y-[-100%]"
      } nav w-full h-[4.17vw] items-center z-50 fixed top-0 right-0 bg-black/70 before:backdrop-blur-2xl before:w-full before:block before:h-full before:z-[-1] before:absolute before:top-0 before:left-0`}
    >
      <div className="flex justify-between px-[12.5vw] text-gray-500 items-center h-full">
        <Link href="/" className="w-[8.23vw] h-[1.67vw]">
          <Image
            src="/images/img-logo-text.svg"
            width={200}
            height={200}
            alt="logo"
          />
        </Link>

        <ul className="text-sm text-[#bdc6db] flex items-center gap-2.5">
          <li className="nav-item-list">
            <Link className="item-link px-2 py-1.5 rounded-full block" href="/">
              Delabs App
            </Link>
          </li>
          <li className="nav-item-list w-14 text-center">
            <Link className="item-link px-2 py-1.5 rounded-full block" href="/">
              Blog
            </Link>
          </li>
          <li
            className="nav-item-list w-14 text-center"
            onMouseEnter={() => setOpenMenu("nfts")}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <Link className="item-link px-2 py-1.5 rounded-full block" href="/">
              NFTs
            </Link>
            {openMenu === "nfts" && (
              <div className="absolute pt-[0.73vw]">
                <ul className="p-[0.83vw] rounded-[0.83vw] bg-dp overflow-hidden relative">
                  <li>
                    <Link
                      href="/"
                      className="text-[0.83vw] text-[#bdc6db] hover:text-white flex gap-1 items-center whitespace-nowrap"
                    >
                      <i className="icon icon-1"></i>
                      <span>AP Stacking</span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/"
                      className="text-[0.83vw] text-[#bdc6db] hover:text-white flex gap-1 items-center whitespace-nowrap mt-2"
                    >
                      <i className="icon icon-1"></i>
                      <span>Adventure Pass</span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/"
                      className="text-[0.83vw] text-[#bdc6db] hover:text-white flex gap-1 items-center whitespace-nowrap mt-2"
                    >
                      <i className="icon icon-2"></i>
                      <span>AP Stacking</span>
                    </Link>
                  </li>
                </ul>
              </div>
            )}
          </li>
          <li
            className="nav-item-list w-25 text-center"
            onMouseEnter={() => setOpenMenu("community")}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <Link
              className="item-link px-2 py-1.5 rounded-full block relative box-border"
              href="/"
            >
              Community
            </Link>
            {openMenu === "community" && (
              <div className="absolute pt-[0.73vw]">
                <ul className="p-[0.83vw] rounded-[0.83vw] bg-dp overflow-hidden relative">
                  <li>
                    <Link
                      href="/"
                      className="text-[0.83vw] text-[#bdc6db] hover:text-white flex gap-2 items-center whitespace-nowrap"
                    >
                      <i className="icon icon-x"></i>
                      <span>Twitter</span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/"
                      className="text-[0.83vw] text-[#bdc6db] hover:text-white flex gap-2 items-center whitespace-nowrap mt-2"
                    >
                      <i className="icon icon-discord"></i>
                      <span>Discord</span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/"
                      className="text-[0.83vw] text-[#bdc6db] hover:text-white flex gap-2 items-center whitespace-nowrap mt-2"
                    >
                      <i className="icon icon-telegram"></i>
                      <span>Telegram</span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/"
                      className="text-[0.83vw] text-[#bdc6db] hover:text-white flex gap-2 items-center whitespace-nowrap mt-2"
                    >
                      <i className="icon icon-substack"></i>
                      <span>Substack</span>
                    </Link>
                  </li>
                </ul>
              </div>
            )}
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Nav;
