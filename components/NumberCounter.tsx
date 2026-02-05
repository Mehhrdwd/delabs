import React from "react";
import CountUp from "react-countup";

const NumberCounter = () => {
  return (
    <div className="flex flex-col gap-[1.25vw] mt-[1.88vw] text-white" data-aos="fade-up" data-aos-once="false">
      <div className="flex flex-row gap-4 items-center">
        <span className="number-title">wallet</span>
        <CountUp
          className="font-bold text-[1.25vw]"
          start={0}
          end={585211542}
          delay={0}
          separator=","
          enableScrollSpy
          scrollSpyOnce
        />
      </div>
      <div className="flex flex-row gap-4 items-center">
        <span className="number-title">users</span>
        <CountUp
          className="font-bold text-[1.25vw]"
          start={0}
          end={25211542}
          delay={0}
          separator=","
          enableScrollSpy
          scrollSpyOnce
        />0
      </div>
      <div className="flex flex-row gap-4 items-center">
        <span className="number-title">txs</span>
        <CountUp
          className="font-bold text-[1.25vw]"
          start={0}
          end={45211556}
          delay={0}
          separator=","
          enableScrollSpy
          scrollSpyOnce
        />
      </div>
    </div>
  );
};

export default NumberCounter;
