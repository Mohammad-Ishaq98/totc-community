"use client";
import Image from "next/image";
import React from "react";
import CustomButtons from "./CustomButtons";

const Footer = () => {
  return (
    <footer className="bg-[#262745] pt-[4.75rem] pb-[3.0625rem]">
      <div className="footer_top flex items-center justify-center overflow-x-hidden">
        <div className="footer_logo relative ">
          <Image src="/logo.png" alt="logo" width={114} height={83} />
        </div>
        <div className="h-[5.2rem] w-[0.0625rem] bg-[#626381] mr-[2.5rem] ml-[5rem]"></div>
        <div className="footer_heading">
          <p className="text-[1.375rem] text-white font-semibold">
            Virtual Class for Zoom
          </p>
        </div>
      </div>

      <div className="footer_center text-center mt-[6rem] mb-[1.4375rem]">
        <p className="text-[#B2B3CF] text-2xl">
          Subscribe to get our Newsletter
        </p>
        <div className="subscribe_section flex items-center justify-center mt-[1.4375rem] ">
          <input
            type="text"
            placeholder="Your Emnail"
            className="inline-block px-[1.375rem] py-[.875rem] rounded-full border border-[#626381] bg-transparent text-white focus:outline-none focus:ring-2 focus:ring-[#136CB5] focus:border-transparent mr-[1.25rem]"
          />
          <CustomButtons
            title="Subscribe"
            btnType="submit"
            containerStyles="bg-primary text-white text-[1.375rem] font-medium rounded-full px-[1.375rem] py-[.875rem]"
            handleClick={() => {}}
          />
        </div>
      </div>

      <div className="footer_bottom text-center">
        <div className="flex flex-wrap justify-center -mx-3 lg:-mx-6">
        <div className="w-full md:w-auto p-3 md:px-6"><a href="/terms"
            className="inline-block text-lg text-[#B2B3CF] hover:text-gray-100 font-medium">Terms</a>
        </div>
        <div className="w-full md:w-auto p-3 md:px-6"><a href="/privacy"
            className="inline-block text-lg text-[#B2B3CF] hover:text-gray-100 font-medium">Privacy</a>
        </div>
        <div className="w-full md:w-auto p-3 md:px-6"><a
            className="inline-block text-lg text-[#B2B3CF] hover:text-gray-100 font-medium" href="">Contact Us</a>
        </div>
        <div className="w-full md:w-auto p-3 md:px-6"><a href="/careers"
            className="inline-block text-lg text-[#B2B3CF] hover:text-gray-100 font-medium">Careers</a>
        </div>
        <div className="w-full md:w-auto p-3 md:px-6"><a href="/pricing"
            className="inline-block text-lg text-[#B2B3CF] hover:text-gray-100 font-medium">Pricing</a>
        </div>
      </div>
      </div>
    </footer>
  );
};

export default Footer;
