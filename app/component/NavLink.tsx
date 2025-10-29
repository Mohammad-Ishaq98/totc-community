"use client";
import React from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";

interface NavLinkProps {
  link: {
    url: string;
    title: string;
  };
}

const NavLink = ({ link }: NavLinkProps) => {
  const pathName = usePathname();
  const isActive = pathName === link.url;
  return (
    <div className="">
      <Link
        href={link.url}
        className={`rounded p-3 lg:text-lg 2xl:text-2xl  transition-colors duration-200
        text-white hover:bg-secondary
        ${isActive ? "bg-secondary" : ""}`}
      >
        {link.title}
      </Link>
    </div>
  );
};

export default NavLink;
