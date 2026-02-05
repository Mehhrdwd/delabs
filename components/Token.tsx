import Image from "next/image";
import Link from "next/link";
import React from "react";

const Token = () => {
  return (
    <>
      <div className="text-white z-40 bg-black h-full pb-7">
        <div className="pl-[12rem] pr-[8rem]">
          <div className="flex justify-between">
            <div className="left-side-token flex justify-center items-center align-middle flex-col w-full" data-aos="fade-up" data-aos-once="false">
              <h2 className="uppercase text-white text-[4.36vw] font-bold block text-left w-full">
                $delabs
              </h2>
              <strong className="text-left uppercase text-[2.5vw] w-full leading-12">
                the token <br />
                that power its all
              </strong>
              <div className="w-full mt-[1.25vw]">
                <Image
                  src="/images/token/img-token-info.svg"
                  width={200}
                  height={200}
                  alt="token"
                  className="w-[21.15vw] h-[2.81vw]"
                />
              </div>
              <p className="mt-3.5 text-[1.04vw] w-full text-left">
                $DELABS fuels in-game economies, rewards players,<br />
                 and drives adoption across the ecosystem.
              </p>
              <div className="w-full text-left mt-6 items-center">
                <Link href="#" className="btn-link-token border border-white text-center w-[10.89vw] h-[2.81vw] text-[1.04vw] font-bold block rounded-full py-2 hover:bg-white hover:text-black" >learn more</Link>
              </div>
            </div>
            <div className="right-side-token">
              <video
                src="/images/token/video-token.mp4"
                muted
                preload="auto"
                loop
                autoPlay
                className="cursor-default"
              ></video>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Token;
