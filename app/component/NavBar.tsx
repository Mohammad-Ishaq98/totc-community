"use client";
import CustomButtons from "./CustomButtons";
import NavLink from "./NavLink";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useState } from "react";
const links = [
  { url: "/", title: "Home" },
  { url: "/about", title: "About" },
  { url: "/portfolio", title: "Portfolio" },
  { url: "/contact", title: "Contact" },
];

const NavBar = () => {
  const [open, setOpen] = useState(false);

  const topVariants = {
    closed: {
      rotate: 0,
    },
    opened: {
      rotate: 45,
      backgroundColor: "rgb(255,255,255)",
    },
  };

  const centerVariants = {
    closed: {
      opacity: 1,
    },
    opened: {
      opacity: 0,
    },
  };
  const bottomVariants = {
    closed: {
      rotate: 0,
    },
    opened: {
      rotate: -45,
      backgroundColor: " rgb(255,255,255)",
    },
  };

  const listVariants = {
    closed: {
      x: "100vw",
    },
    opened: {
      x: 0,
      transition: {
        when: "beforeChildren",
        staggerChildren: 0.2,
      },
    },
  };

  const listItemVariants = {
    closed: {
      x: -10,
      opacity: 0,
    },
    opened: {
      x: 0,
      opacity: 1,
    },
  };
  return (
    // <nav className="w-full bg-primary">
    //   <div className="container grid grid-cols-12 w-full">
    //     {/* logo */}
    //     <div className="col-span-3">
    //       <Link href="./">
    //         <Image src="/logo.png" alt="Logo" width={114} height={83} />
    //       </Link>
    //     </div>

    //     {/* navabr */}
    //     <div className="col-span-9 flex justify-between items-center">
    //       <div className="flex space-x-[14px]">
    //         {links.map((link) => (
    //           <NavLink link={link} key={link.title} />
    //         ))}
    //       </div>

    //       {/* btn container start */}
    //       <div className="flex ">
    //           {/* login btn */}
    //       <div>
    //         <CustomButtons
    //           title="Login"
    //           btnType="submit"
    //           containerStyles="bg-white mr-[1.56rem] text-black text-xl px-[3.125rem] py-[1rem] rounded-full hover:bg-primary-hover"
    //           handleClick={() => {}}
    //         />
    //       </div>

    //       {/* sign up btn */}
    //       <div>
    //         <CustomButtons
    //           title="Sign Up"
    //           btnType="submit"
    //           containerStyles="bg-secondary text-white text-xl px-[3.125rem] py-[1rem] rounded-full hover:bg-primary-hover"
    //           handleClick={() => {}}
    //         />
    //       </div>
    //       </div>
    //       {/* btn container end */}
    //     </div>
    //   </div>

    //   {/* responsive menu start */}
    //   <div className="md:hidden">
    //     <button
    //       className="w-10 h-8 flex flex-col justify-between z-50 relative cursor-pointer mt-5"
    //       onClick={() => setOpen(!open)}
    //     >
    //       <motion.div
    //         variants={topVariants}
    //         animate={open ? "opened" : "closed"}
    //         className="w-10 h-1 bg-black rounded origin-left"
    //       ></motion.div>
    //       <motion.div
    //         variants={centerVariants}
    //         animate={open ? "opened" : "closed"}
    //         className="w-10 h-1 bg-black rounded"
    //       ></motion.div>
    //       <motion.div
    //         variants={bottomVariants}
    //         animate={open ? "opened" : "closed"}
    //         className="w-10 h-1 bg-black rounded origin-left"
    //       ></motion.div>
    //      </button>{" "}
    //      {open && (
    //       <motion.div
    //         variants={listVariants}
    //         initial="closed"
    //         animate="opened"
    //         className="absolute z-50 top-0 left-0 w-screen h-screen bg-black text-white flex flex-col items-center justify-center gap-8 text-4xl"
    //       >
    //         {" "}
    //         {links.map((link) => (
    //           <motion.div
    //             variants={listItemVariants}
    //             className=""
    //             key={link.title}
    //           >
    //             <Link href={link.url}>{link.title}</Link>
    //           </motion.div>
    //         ))}

    //   </div>

    //   {/* responsive menu end */}
    // </nav>
    <nav className="w-full bg-primary">
      <div className="container grid grid-cols-12 w-full">
        {/* logo */}
        <div className="col-span-3">
          <Link href="./">
            <Image src="/logo.png" alt="Logo" width={114} height={83} />
          </Link>
        </div>

        {/* navabr */}
        <div className="hidden col-span-9 md:flex justify-between items-center">
          <div className="flex space-x-[14px]">
            {links.map((link) => (
              <NavLink link={link} key={link.title} />
            ))}
          </div>

          {/* btn container start */}
          <div className="flex">
            {/* login btn */}
            <div>
              <CustomButtons
                title="Login"
                btnType="submit"
                containerStyles="
                   bg-white
                   text-black
                   lg:text-sm md:text-base
                   px-[2rem] py-[0.75rem] 
                   md:px-[1.25rem] md:py-[1rem]
                   lg:px-[1.75rem] lg:py-[0.9rem]
                   xl:px-[3rem] xl:py-[0.95rem]
                   2xl:px-[3.125rem] 2xl:py-[1rem]
                   2xl:mr-[1.6rem]
                   lg:mr-[1rem]
                   md:mr-[0.5rem]
                   rounded-full 
                   hover:bg-primary-hover"
                handleClick={() => {}}
              />
            </div>

            {/* sign up btn */}
            <div>
              <CustomButtons
                title="Sign Up"
                btnType="submit"
                containerStyles="
                 bg-secondary
                 text-white lg:text-sm md:text-base 
                 px-[2rem] py-[0.75rem] 
                 md:px-[1.25rem] md:py-[1rem]
                 lg:px-[1.75rem] lg:py-[0.9rem]
                 xl:px-[3rem] xl:py-[0.95rem]
                 2xl:px-[3.125rem] 2xl:py-[1rem] 
                 rounded-full 
                 hover:bg-primary-hover"
                handleClick={() => {}}
              />
            </div>
          </div>
          {/* btn container end */}
        </div>

        {/* responsive menu start */}
        <div className="md:hidden col-span-9 flex justify-end items-center">
          <button
            className="w-10 h-8 flex flex-col justify-between z-50 relative cursor-pointer md:mt-5 "
            onClick={() => setOpen(!open)}
          >
            <motion.div
              variants={topVariants}
              animate={open ? "opened" : "closed"}
              className="w-10 h-1 bg-white rounded origin-left"
            ></motion.div>
            <motion.div
              variants={centerVariants}
              animate={open ? "opened" : "closed"}
              className="w-10 h-1 bg-white rounded"
            ></motion.div>
            <motion.div
              variants={bottomVariants}
              animate={open ? "opened" : "closed"}
              className="w-10 h-1 bg-white rounded origin-left"
            ></motion.div>
          </button>
          {open && (
            <motion.div
              variants={listVariants}
              initial="closed"
              animate="opened"
              className="absolute z-10 top-0 left-0 w-screen h-screen bg-black text-white flex flex-col items-center justify-center gap-8 text-4xl"
            >
              {links.map((link) => (
                <motion.div
                  variants={listItemVariants}
                  className=""
                  key={link.title}
                >
                  <Link href={link.url}>{link.title}</Link>
                </motion.div>
              ))}

              {/* btn container start */}
              <div className="flex">
                {/* login btn */}
                <div>
                  <CustomButtons
                    title="Login"
                    btnType="submit"
                    containerStyles="bg-white mr-[1.56rem] text-black text-xl px-[3.125rem] py-[1rem] rounded-full hover:bg-primary-hover"
                    handleClick={() => {}}
                  />
                </div>

                {/* sign up btn */}
                <div>
                  <CustomButtons
                    title="Sign Up"
                    btnType="submit"
                    containerStyles="bg-[#7FCDCF] text-white text-xl px-[3.125rem] py-[1rem] rounded-full hover:bg-primary-hover"
                    handleClick={() => {}}
                  />
                </div>
              </div>
              {/* btn container end */}
            </motion.div>
          )}
        </div>
        {/* responsive menu end */}
      </div>
    </nav>
  );
};

export default NavBar;
