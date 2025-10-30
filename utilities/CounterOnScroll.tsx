"use client";

import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";

export default function CounterOnScroll() {
  const { ref, inView } = useInView({ triggerOnce: true });

  return (
    <section ref={ref} className="">
      <div className="container mx-auto">
        <div className="grid gird-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 text-center justify-items-center">
          {" "}
          <div className="lg:col-span-1">
            {" "}
            <h1 className="bg-gradient-to-r from-[#136CB5] via-[#2FA7C5] to-[#49BBBD] bg-clip-text text-transparent font-bold text-4xl">
              {" "}
              {inView && <CountUp end={15} duration={2} />}K+{" "}
            </h1>{" "}
            <p>Students</p>{" "}
          </div>{" "}
          <div className="lg:col-span-1">
            {" "}
            <h1 className="bg-gradient-to-r from-[#136CB5] via-[#1790ae] to-[#49BBBD] bg-clip-text text-transparent font-bold text-4xl">
              {" "}
              ${inView && <CountUp end={75} duration={2.5} />}%{" "}
            </h1>{" "}
            <p>Total Success</p>{" "}
          </div>{" "}
          <div className="lg:col-span-1">
            {" "}
            <h1 className="bg-gradient-to-r from-[#136CB5] via-[#1790ae] to-[#49BBBD] bg-clip-text text-transparent font-bold text-4xl">
              {" "}
              ${inView && <CountUp end={75} duration={2.5} />}%{" "}
            </h1>{" "}
            <p>Total Success</p>{" "}
          </div>{" "}
          <div className="lg:col-span-1">
            {" "}
            <h1 className="bg-gradient-to-r from-[#136CB5] via-[#1790ae] to-[#49BBBD] bg-clip-text text-transparent font-bold text-4xl">
              {" "}
              ${inView && <CountUp end={75} duration={2.5} />}%{" "}
            </h1>{" "}
            <p>Total Success</p>{" "}
          </div>{" "}
          <div className="lg:col-span-1">
            {" "}
            <h1 className="bg-gradient-to-r from-[#136CB5] via-[#2FA7C5] to-[#49BBBD] bg-clip-text text-transparent font-bold text-4xl">
              {" "}
              {inView && <CountUp end={80} duration={3} />}%{" "}
            </h1>{" "}
            <p>Success Rate</p>{" "}
          </div>{" "}
        </div>
      </div>
    </section>
  );
}

// md:col-span-3 lg:col-span-2 flex md:justify-center gap-4 lg:justify-normal
