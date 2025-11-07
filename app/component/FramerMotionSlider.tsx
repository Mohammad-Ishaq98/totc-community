import React, { useRef } from 'react'
import { SliderImageProps } from '@/types';
import Image from 'next/image';
const Images: string[] = [
  "/testimonial.png",
  "/testimonial-2.png",
  "/testimonial-3.png"
];

const FramerMotionSlider = ({url} : SliderImageProps) => {
    const imgRef = useRef<HTMLImageElement | null>(null);
  return (
    <div>
        <Image src={Images[0]} alt="slider image!" fill ref={imgRef} />
    </div>
  )
}

export default FramerMotionSlider