"use client";
import Image from "next/image";
import CustomButtons from "./component/CustomButtons";
import CounterOnScroll from "@/utilities/CounterOnScroll";
import Link from "next/link";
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

      {/*  our success section start */}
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

      {/* all in one section start */}
      <section className="mt-[9.0625rem]">
        <div className="container">
          {/*  */}
          <div className="flex justify-center items-center">
            <div className="text-center max-w-xl">
              <h3 className="text-primary mb-3">
                <span className="text-[#2F327D]">All-In-One</span> Cloud
                Software.
              </h3>
              <p className="mb-[7.0625rem]">
                TOTC is one powerful online software suite that combines all the
                tools needed to run a successful school or office.
              </p>
            </div>
          </div>
          {/* section intro */}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-14">
            <div className="intro_container relative text-center shadow-lg shadow-gray-500/50 rounded-xl md:pt-10 xl:pt-[8.125rem] xl:pb-[3.8rem] px-4 py-3 md:py-[1.2rem]">
              <div className="flex justify-center absolute left-[36%] top-[-43%] md:left-[27%] md:top-[-16%] lg:left-[36%] lg:top-[-18%] xl:left-[40%] xl:top-[-16%]">
                <Image
                  src="/all-in-one-logo1.png"
                  alt="all-in-one-logo"
                  width={100}
                  height={100}
                  className="object-contain"
                />
              </div>
              <h4 className="text-[#2F327D] md:mt-[1.5rem md:mb-[.5rem]xl:mt-[5.5rem] xl:mb-[2.25rem] text-base md:text-xl lg:text-3xl">
                Online Billing,
                <br className="hidden md:inline" /> Invoicing, & Contracts
              </h4>
              <p className="text-[#696984] text-[.9rem] mt-[2.9rem] md:text-[1rem] xl:text-[1.25rem]">
                Simple and secure control of your{" "}
                <br className="hidden lg:inline" /> organization’s financial and
                legal <br className="hidden lg:inline" /> transactions. Send
                customized <br className="hidden lg:inline" /> invoices and
                contr acts
              </p>
            </div>

            <div className="intro_container relative text-center shadow-lg shadow-gray-500/50 rounded-xl md:pt-10 xl:pt-[8.125rem] xl:pb-[3.8rem] px-4 py-3 md:py-[1.2rem]">
              <div className="flex justify-center absolute left-[36%] top-[-43%] md:left-[27%] md:top-[-16%] lg:left-[36%] lg:top-[-18%] xl:left-[40%] xl:top-[-16%]">
                <Image
                  src="/all-in-one-logo1.png"
                  alt="all-in-one-logo"
                  width={100}
                  height={100}
                  className="object-contain"
                />
              </div>
              <h4 className="text-[#2F327D] md:mt-[1.5rem md:mb-[.5rem]xl:mt-[5.5rem] xl:mb-[2.25rem] text-base md:text-xl lg:text-3xl">
                Online Billing,
                <br className="hidden md:inline" /> Invoicing, & Contracts
              </h4>
              <p className="text-[#696984] text-[.9rem] mt-[2.9rem] md:text-[1rem] xl:text-[1.25rem]">
                Simple and secure control of your{" "}
                <br className="hidden lg:inline" /> organization’s financial and
                legal <br className="hidden lg:inline" /> transactions. Send
                customized <br className="hidden lg:inline" /> invoices and
                contr acts
              </p>
            </div>

            <div className="intro_container relative text-center shadow-lg shadow-gray-500/50 rounded-xl md:pt-10 xl:pt-[8.125rem] xl:pb-[3.8rem] px-4 py-3 md:py-[1.2rem]">
              <div className="flex justify-center absolute left-[36%] top-[-43%] md:left-[27%] md:top-[-16%] lg:left-[36%] lg:top-[-18%] xl:left-[40%] xl:top-[-16%]">
                <Image
                  src="/all-in-one-logo1.png"
                  alt="all-in-one-logo"
                  width={100}
                  height={100}
                  className="object-contain"
                />
              </div>
              <h4 className="text-[#2F327D] md:mt-[1.5rem md:mb-[.5rem]xl:mt-[5.5rem] xl:mb-[2.25rem] text-base md:text-xl lg:text-3xl">
                Online Billing,
                <br className="hidden md:inline" /> Invoicing, & Contracts
              </h4>
              <p className="text-[#696984] text-[.9rem] mt-[2.9rem] md:text-[1rem] xl:text-[1.25rem]">
                Simple and secure control of your{" "}
                <br className="hidden lg:inline" /> organization’s financial and
                legal <br className="hidden lg:inline" /> transactions. Send
                customized <br className="hidden lg:inline" /> invoices and
                contr acts
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* all in one section end */}

      {/* what is totc section start */}
      <section className="mt-[10.8125rem]">
        <div className="container">
          {/* totc heading and image start*/}
          <div className="totc_heading text-center">
            <h3 className="text-[#00CBB8] text-5xl mb-5 lg:mb-14">
              {" "}
              <span className="text-[#2F327D]">What</span> is TOTC?
            </h3>
            <p>
              TOTC is a platform that allows educators to create online classes
              whereby they can <br className="hidden lg:inline" /> store the
              course materials online; manage assignments, quizzes and exams;
              monitor
              <br className="hidden lg:inline" /> due dates; grade results and
              provide students with feedback all in one place.
            </p>
          </div>

          {/* image section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 lg:gap-5 xl:gap-[6.25rem] md:mt-3 lg:mt-[5.4rem] md:mb-5 xl:mb-[10rem]">
            <div className="img_one relative w-full h-[24.75rem] bg-black rounded-xl overflow-hidden max-lg:mb-4">
              {/* img */}
              <Image
                src="/totc-img-one.png"
                alt="totc-img-one"
                fill
                className="object-cover"
              />
              {/* Black overlay */}
              <div className="absolute inset-0 bg-black/60 rounded"></div>

              {/* img overlay content */}
              <div className="img_overlat_content absolute z-20 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <h3 className="text-white text-center">For Instruction</h3>
                <CustomButtons
                  title="Start a class today"
                  btnType="submit"
                  containerStyles="
                   bg-transparent 
                   transition duration-300 ease-in-out
                   text-white
                   lg:text-sm md:text-base
                   px-[2rem] py-[0.75rem] 
                   md:px-[1.25rem] md:py-[1rem]
                   lg:px-[1.75rem] lg:py-[0.9rem]
                   xl:px-[3rem] xl:py-[0.95rem]
                   2xl:px-[3.125rem] 2xl:py-[1rem]
                   
                   rounded-full 
                   hover:bg-primary"
                  handleClick={() => {}}
                />
              </div>
            </div>

            {/*  */}

            <div className="img_two relative w-full h-[24.75rem] bg-black rounded-xl overflow-hidden">
              {/* img */}
              <Image
                src="/totc-img-two.png"
                alt="totc-img-two"
                fill
                className="object-cover"
              />
              {/* Black overlay */}
              <div className="absolute inset-0 bg-black/60 rounded"></div>

              {/* img overlay content */}
              <div className="img_overlay_content absolute z-20 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <h3 className="text-white text-center">For Instruction</h3>
                <CustomButtons
                  title="Start a class today"
                  btnType="submit"
                  containerStyles="
                   bg-[#23BDEE] opacity-70
                   transition duration-300 ease-in-out
                   text-white
                   lg:text-sm md:text-base
                   px-[2rem] py-[0.75rem] 
                   md:px-[1.25rem] md:py-[1rem]
                   lg:px-[1.75rem] lg:py-[0.9rem]
                   xl:px-[3rem] xl:py-[0.95rem]
                   2xl:px-[3.125rem] 2xl:py-[1rem]
                   rounded-full 
                   hover:bg-primary"
                  handleClick={() => {}}
                />
              </div>
            </div>
          </div>

          {/* totc heading and image end */}

          {/* totc physical classroom start */}

          <div className="grid grid-cols-1 lg:grid-cols-2 mt-5 md:mt-[9.9rem] gap-3 lg:gap-10">
            <div className="left_section relative text-left mt-[5rem]">
              <h3 className=" text-4xl text-accent mb-10 font-semibold leading-tight">
                <span className="text-[#2F327D] ">
                  Everything you can do in a physical{" "}
                  <br className="hidden lg:inline" /> classroom,
                </span>{" "}
                you can do with TOTC
              </h3>
              <p className="">
                TOTC’s school management software helps traditional{" "}
                <br className="hidden lg:inline" /> and online schools manage
                scheduling, attendance,
                <br className="hidden lg:inline" /> payments and virtual
                classrooms all in one secure cloud- <br className="hidden lg:inline" />based system.
                <br />
              </p>
              <Link href="/">
                <u>
                  <p className="mt-12">Learn more</p>
                </u>
              </Link>

              {/* 2 ellipse section */}
              <div className="big_ellipse absolute left-[-3%] top-[-6%] z-[-1]">
                <img src="/Ellipse-big.png" width={73} height={73}/>
              </div>
              <div className="small_ellipse absolute right-[47%] bottom-[58%]">
                <img src="/Ellipse-small.png" width={30} height={30}/>
              </div>
            </div>

            <div className="right_section">
              <div className="img_container relative w-full h-[25rem] lg:h-[32.6rem]  xl:h-[34.6rem] overflow-hidden">
                <Image
                  src="/physical-class.png"
                  alt="totc-img-physical-classroom"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* totc physical classroom end */}
        </div>
      </section>
      {/* what is totc section end */}



      {/* our features start */}
      <section className="pt-[12.1rem] pb-[2.9rem]">
          {/* user interface start */}

          <div className="intro">
            <h3 className="text-[#2F327D] text-3xl"><span className="text-accent">Our</span>Features</h3>
            <p className="mt-[3.5rem] mb-[11.3rem]">This very extraordinary feature, can make learning activities more efficient</p>
          </div>

          <div className="img_intro">
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="img_wrapper w-full h-[30.3rem]">
                <Image
                src="/totc-img-one.png"
                alt="totc-img-one"
                fill
                className="object-cover"
              />
              </div>
            </div>
          </div>
          {/* user interface end */}



          {/*tools for teacher start */}
          
          {/*tools for teacher end */}




          {/* assessments quizz start */}
          
          {/* assessments quizz end */}




          {/* class management start */}
          
          {/* class management end */}




          {/*one-one discussion start */}
          
          {/*one-one discussion end */}
      </section>
      {/* our features end */}


    </main>
  );
}
