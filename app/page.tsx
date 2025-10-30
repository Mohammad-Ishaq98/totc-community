"use client";
import Image from "next/image";
import CustomButtons from "./component/CustomButtons";
import CounterOnScroll from "@/utilities/CounterOnScroll";
export default function Home() {
  return (
    <main>
      {/* hero section start */}
      <section className="min-h-screen w-full bg-[url('/header-bg.png')] bg-cover bg-center">
        <div className="container grid grid-cols-1 lg:grid-cols-12 gap-y-6 md:gap-y-0 md:gap-x-6">
          <div className="md:col-span-5 2xl:mt-[15rem] lg:mt-[10rem] md:mt-5">
            {/* hero text */}
            {/* heading and text */}
            <div className="">
              <h1 className="text-white">
                <span className="text-[#F48C06]">Studying</span> Online is now
                much easier
              </h1>
              <h3 className="text-white mt-[3.75rem]">
                TOTC is an interesting platform that will teach you in more an
                interactive way
              </h3>
            </div>

            {/* btn and play button */}
            <div className="md:flex items-center mt-[2.5rem]">
              <CustomButtons
                title="Join for free"
                btnType="submit"
                containerStyles="
                   bg-secondary
                   text-black
                   md:text-sm
                   lg:text-base 
                   px-[2rem] py-[0.75rem] 
                   lg:px-[1.5rem] lg:py-[1rem]
                   xl:px-[3rem] xl:py-[0.95rem]
                   2xl:px-[3.125rem] 2xl:py-[1rem]
                   2xl:mr-[1.6rem]
                   lg:mr-[1rem]
                   md:mr-[0.5rem]
                   rounded-full 
                   hover:bg-primary-hover"
                handleClick={() => {}}
              />

              {/* <div className="">
              <div className="relative sm:mt-2 md:mt-3.5 xl:mt-5 w-10 h-10 md:w-10 md:h-10 lg:w-15 lg:h-15 xl:h-[54.5rem] xl:w-20">
                <Image
                  src="/hero-play-btn.png"
                  alt="play button"
                  fill
                  className="object-contain"
                />
              </div>
              <h3 className="text-black md:text-sm lg:text-base">
                Watch how it works
              </h3>
            </div> */}

              <div className="flex items-center">
                <div
                  className="flex items-center justify-center 
              lg:w-[5rem] lg:h-[5rem] xl:w-[5rem] xl:h-[5rem] 2xl:w-[5rem] 2xl:h-[5rem]
              sm:mt-[2rem] md:mt-[1.5rem] lg:mt-[0.9rem] xl:mt-[0.9rem] 2xl:mt-[1.5rem]"
                >
                  <Image
                    src="/play-btn.png"
                    alt="play button"
                    width={80}
                    height={80}
                    className="object-contain w-full h-full"
                  />
                </div>

                <h3 className="text-black max-sm:mb-5 text-sm md:text-base lg:text-lg font-medium leading-none">
                  Watch how it works
                </h3>
              </div>
            </div>
          </div>
          <div className="md:col-span-7 relative w-full h-[21.875rem] md:h-[28.125rem] lg:h-[37.5rem] xl:h-[43.75rem] 2xl:h-[54.375rem]">
            <Image
              src="/hero-image.png"
              alt="teenage girl image"
              fill
              className="object-contain mt-[5.5rem]"
            />
          </div>
        </div>
      </section>

      {/* hero section start // our success section start */}
      <section className="mt-[9.125rem]">
        {/* success stories */}
        <div className="container grid grid-cols-1 lg:grid-cols-12 gap-y-6 md:gap-y-0 md:gap-x-6">
          <div className="col-span-6 lg:col-start-4 text-center space-y-[1.5rem]">
            <h2 className="text-2xl font-bold">Our success</h2>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Ducimus
              architecto quisquam molestias debitis tempora quos sit quod magnam
              aspernatur, eaque
            </p>
          </div>
        </div>

        {/* counter up start */}
        <div className="mt-10 py-5">
          <CounterOnScroll />
        </div>
        {/* counter up end */}
      </section>
      {/* our success section end */}
    </main>
  );
}
