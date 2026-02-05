import React from "react";
import FlickityWrapper from "./FlickityWrapper";
import Image from "next/image";

const SecondSlider = () => {
  return (
    <section className="bg-black pb-[12.5vw]">
      <h3 className="text-white text-center text-[2.5vw] uppercase font-bold" data-aos="fade-up" data-aos-once="false">
        Advisors
      </h3>
      <div className="mt-[4.20vw]" data-aos="fade-up" data-aos-once="false">
        <FlickityWrapper>
          <div className="carousel-cell w-[12vw] h-[22.4vw] overflow-hidden rounded-3xl relative"></div>
          <div className="carousel-cell w-[14.01vw] h-[20.99vw] mx-[0.63vw] rounded-3xl flex shrink flex-col overflow-hidden">
            <div className="img-wrap-ad">
              <Image
                src="/images/SecondSlider/advisor-img-08.png"
                width={300}
                height={300}
                alt="ad1.jpg"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="text-wrap-ad">
              <h3 className="text-[1.04vw] text-[#bdc6db] font-bold">
                Grail.eth
              </h3>
            </div>
          </div>

          <div className="carousel-cell w-[14.01vw] h-[20.99vw] mx-[0.63vw] rounded-3xl flex shrink flex-col overflow-hidden">
            <div className="img-wrap-ad">
              <Image
                src="/images/SecondSlider/advisor-img-07.png"
                width={300}
                height={300}
                alt="ad1.jpg"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="text-wrap-ad">
              <h3 className="text-[1.04vw] text-[#bdc6db] font-bold">
                Dingaling
              </h3>
            </div>
          </div>

          <div className="carousel-cell w-[14.01vw] h-[20.99vw] mx-[0.63vw] rounded-3xl flex shrink flex-col overflow-hidden">
            <div className="img-wrap-ad">
              <Image
                src="/images/SecondSlider/advisor-img-06.png"
                width={300}
                height={300}
                alt="ad1.jpg"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="text-wrap-ad">
              <h3 className="text-[1.04vw] text-[#bdc6db] font-bold">
                Gabby Dizon
              </h3>
              <p className="text-[0.68vw] text-[#868b98]">Founder of YGG</p>
            </div>
          </div>

          <div className="carousel-cell w-[14.01vw] h-[20.99vw] mx-[0.63vw] rounded-3xl flex shrink flex-col overflow-hidden">
            <div className="img-wrap-ad">
              <Image
                src="/images/SecondSlider/advisor-img-05.png"
                width={300}
                height={300}
                alt="ad1.jpg"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="text-wrap-ad">
              <h3 className="text-[1.04vw] text-[#bdc6db] font-bold">
                Giulio Xiloyannis
              </h3>
              <p className="text-[0.68vw] text-[#868b98]">
                CEO of Pixelmon <br />
                Founder of LiquidX
              </p>
            </div>
          </div>

          <div className="carousel-cell w-[14.01vw] h-[20.99vw] mx-[0.63vw] rounded-3xl flex shrink flex-col overflow-hidden">
            <div className="img-wrap-ad">
              <Image
                src="/images/SecondSlider/advisor-img-01.png"
                width={300}
                height={300}
                alt="ad1.jpg"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="text-wrap-ad">
              <h3 className="text-[1.04vw] text-[#bdc6db] font-bold">
                Justin Hyun
              </h3>
              <p className="text-[0.68vw] text-[#868b98]">
                Founder and CEO of Shake and Bake <br />
                Advisor of Solana <br />
                Former Advisor of SoftBank, TPG <br />
                LP of a a16z, Pantera, and Galaxy Digital
              </p>
            </div>
          </div>

          <div className="carousel-cell w-[14.01vw] h-[20.99vw] mx-[0.63vw] rounded-3xl flex shrink flex-col overflow-hidden">
            <div className="img-wrap-ad">
              <Image
                src="/images/SecondSlider/advisor-img-02.png"
                width={300}
                height={300}
                alt="ad1.jpg"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="text-wrap-ad">
              <h3 className="text-[1.04vw] text-[#bdc6db] font-bold">
                Kevin Chou
              </h3>
              <p className="text-[0.68vw] text-[#868b98]">
                Founder of <br />
                SuperLayer Labs, <br />
                Rally, Forte, Kabam <br />
                Fortune 40 under 40
              </p>
            </div>
          </div>

          <div className="carousel-cell w-[14.01vw] h-[20.99vw] mx-[0.63vw] rounded-3xl flex shrink flex-col overflow-hidden">
            <div className="img-wrap-ad">
              <Image
                src="/images/SecondSlider/advisor-img-03.png"
                width={300}
                height={300}
                alt="ad1.jpg"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="text-wrap-ad">
              <h3 className="text-[1.04vw] text-[#bdc6db] font-bold">
                Sangwoo Park
              </h3>
              <p className="text-[0.68vw] text-[#868b98]">
                Professional Game Economist <br />
                Former CEO of Action Square <br />
                Senior Advisor for the Ministry of <br />
                Culture for the Game Industry
              </p>
            </div>
          </div>

          <div className="carousel-cell w-[14.01vw] h-[20.99vw] mx-[0.63vw] rounded-3xl flex shrink flex-col overflow-hidden">
            <div className="img-wrap-ad">
              <Image
                src="/images/SecondSlider/advisor-img-06.png"
                width={300}
                height={300}
                alt="ad1.jpg"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="text-wrap-ad">
              <h3 className="text-[1.04vw] text-[#bdc6db] font-bold">
                Gabby Dizon
              </h3>
              <p className="text-[0.68vw] text-[#868b98]">Founder of YGG</p>
            </div>
          </div>

          <div className="carousel-cell w-[14.01vw] h-[20.99vw] mx-[0.63vw] rounded-3xl flex shrink flex-col overflow-hidden">
            <div className="img-wrap-ad">
              <Image
                src="/images/SecondSlider/advisor-img-05.png"
                width={300}
                height={300}
                alt="ad1.jpg"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="text-wrap-ad">
              <h3 className="text-[1.04vw] text-[#bdc6db] font-bold">
                Giulio Xiloyannis
              </h3>
              <p className="text-[0.68vw] text-[#868b98]">
                CEO of Pixelmon <br />
                Founder of LiquidX
              </p>
            </div>
          </div>

          <div className="carousel-cell w-[14.01vw] h-[20.99vw] mx-[0.63vw] rounded-3xl flex shrink flex-col overflow-hidden">
            <div className="img-wrap-ad">
              <Image
                src="/images/SecondSlider/advisor-img-01.png"
                width={300}
                height={300}
                alt="ad1.jpg"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="text-wrap-ad">
              <h3 className="text-[1.04vw] text-[#bdc6db] font-bold">
                Justin Hyun
              </h3>
              <p className="text-[0.68vw] text-[#868b98]">
                Founder and CEO of Shake and Bake <br />
                Advisor of Solana <br />
                Former Advisor of SoftBank, TPG <br />
                LP of a a16z, Pantera, and Galaxy Digital
              </p>
            </div>
          </div>

          <div className="carousel-cell w-[14.01vw] h-[20.99vw] mx-[0.63vw] rounded-3xl flex shrink flex-col overflow-hidden">
            <div className="img-wrap-ad">
              <Image
                src="/images/SecondSlider/advisor-img-02.png"
                width={300}
                height={300}
                alt="ad1.jpg"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="text-wrap-ad">
              <h3 className="text-[1.04vw] text-[#bdc6db] font-bold">
                Kevin Chou
              </h3>
              <p className="text-[0.68vw] text-[#868b98]">
                Founder of <br />
                SuperLayer Labs, <br />
                Rally, Forte, Kabam <br />
                Fortune 40 under 40
              </p>
            </div>
          </div>

          <div className="carousel-cell w-[14.01vw] h-[20.99vw] mx-[0.63vw] rounded-3xl flex shrink flex-col overflow-hidden">
            <div className="img-wrap-ad">
              <Image
                src="/images/SecondSlider/advisor-img-03.png"
                width={300}
                height={300}
                alt="ad1.jpg"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="text-wrap-ad">
              <h3 className="text-[1.04vw] text-[#bdc6db] font-bold">
                Sangwoo Park
              </h3>
              <p className="text-[0.68vw] text-[#868b98]">
                Professional Game Economist <br />
                Former CEO of Action Square <br />
                Senior Advisor for the Ministry of <br />
                Culture for the Game Industry
              </p>
            </div>
          </div>
        </FlickityWrapper>
      </div>
    </section>
  );
};

export default SecondSlider;
