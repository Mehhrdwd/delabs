import Image from "next/image";
import React from "react";

const Partners = () => {
  return (
    <section className="bg-black pt-5">
      <h3 className="text-white text-[2.5vw] font-bold uppercase text-center" data-aos="fade-up" data-aos-once="false">
        Backers and partners
      </h3>
      <ul className="partners-ul w-full relative mt-12 overflow-hidden" data-aos="fade-up" data-aos-once="false">
        <li className="partners-top"></li>
        <li className="partners-bottom mt-4"></li>
      </ul>
    </section>
  );
};

export default Partners;
