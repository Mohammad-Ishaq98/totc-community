"use client";
import type { NextPage } from "next";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { useReducer, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

// Each slide now includes rating instead of title
interface Slide {
  img: string;
  text: string;
  name: string;
  rating: number;
}

const Slides: Slide[] = [
  {
    img: "/testimonial.png",
    text: "Thank you so much for your help. It's exactly what I've been looking for. You won't regret it. It really saves me time and effort. TOTC is exactly what our business has been lacking.",
    name: "Micheal Gough",
    rating: 5,
  },
  {
    img: "/testimonial-2.png",
    text: "This tool saves us hours every week. Our entire team switched to it within days — it’s that good.",
    name: "Sarah Lynn",
    rating: 4,
  },
  {
    img: "/testimonial-3.png",
    text: "An elegant solution that grows with your business. The support team is outstanding!",
    name: "Adam Reed",
    rating: 4.5,
  },
];

interface StateType {
  index: number;
}

interface ActionType {
  type: "next" | "prev";
}

const SliderPage: NextPage = () => {
  const initialState: StateType = { index: 0 };
  const [currentSlide, setCurrentSlide] = useReducer(reducer, initialState);
  const [direction, setDirection] = useState<number>(1);

  function reducer(state: StateType, action: ActionType): StateType {
    switch (action.type) {
      case "next":
        return { index: (state.index + 1) % Slides.length };
      case "prev":
        return { index: (state.index - 1 + Slides.length) % Slides.length };
      default:
        return state;
    }
  }

  const slideTransition = {
    initial: (direction: number) => ({
      x: direction > 0 ? 500 : -500,
      opacity: 0,
    }),
    animate: { x: 0, opacity: 1 },
    exit: (direction: number) => ({
      x: direction > 0 ? -500 : 500,
      opacity: 0,
    }),
  };

  const slide = Slides[currentSlide.index];

  return (
    <section className="relative flex flex-col items-center">
      <AnimatePresence initial={false} custom={direction}>
        <motion.img
          key={slide.img}
          src={slide.img}
          alt="testimonial"
          className="h-[20rem] xl:h-[43.75rem] rounded-md object-contain"
          variants={slideTransition}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={{
            type: "spring",
            stiffness: 120,
            mass: 0.2,
            damping: 10,
          }}
          custom={direction}
        />
      </AnimatePresence>

      {/* Testimonial Text */}
      <div className="container mx-auto">
        <section className="absolute bg-white shadow-md w-[42.3125rem] rounded-md xl:right-[-17%] xl:bottom-[0%]">
        {/* text and rating wrapper */}
        <div className="py-[3.25rem] pl-[5rem] pr-[4rem]">
          {/* red line div */}
          <div className="absolute left-0 top-0 bottom-0 w-2 bg-[#F3705A] rounded-l-xl"></div>
          <p className="text-xl text-[#5F5F7E] dark:text-white text-pretty">
            “{slide.text}”
          </p>
          <figcaption className="flex flex-col items-center justify-center mt-6 space-y-2">
            <div className="name_and_rating w-full flex justify-between">
              <div className="text-gray-900 font-semibold dark:text-white">{slide.name}</div>
              {/* Rating stars */}
              <div className="flex space-x-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className={
                      i < Math.floor(slide.rating)
                        ? "text-yellow-400 fill-yellow-400"
                        : i < slide.rating
                        ? "text-yellow-400 fill-yellow-400/70"
                        : "text-gray-300"
                    }
                  />
                ))}
              </div>
            </div>
          </figcaption>
        </div>
      </section>
      </div>

      {/* Navigation Buttons */}
      <button
        className="z-10 absolute right-4 top-[38%] -translate-y-1/2 size-20 grid place-items-center rounded-full bg-white text-[#1EA4CE] border border-white/35 backdrop-blur-lg hover:border-white/60"
        onClick={() => {
          setDirection(1);
          setCurrentSlide({ type: "next" });
        }}
      >
        <ChevronRight size={36} />
      </button>
    </section>
  );
};

export default SliderPage;
