"use client";
import React, { useState } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import Image from "next/image";

export const Page = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);
//   for check user selection
const [selectedUser, setSelectedUser] = useState(null);
  const springConfig = { stiffness: 100, damping: 5 };

  const x = useMotionValue(0); // going to set this value on mouse move

  // rotate the tooltip
  const rotate = useSpring(
    useTransform(x, [-100, 100], [-45, 45]),
    springConfig
  );

  // translate the tooltip
  const translateX = useSpring(
    useTransform(x, [-100, 100], [-50, 50]),
    springConfig
  );

  const handleMouseMove = (event) => {
    const halfWidth = event.target.offsetWidth / 2;
    x.set(event.nativeEvent.offsetX - halfWidth);
  };

  const people = [
    {
      id: 1,
      name: "John Doe",
      designation: "Frontend Developer",
      image:
        "/profile.jpg",
    },
    {
      id: 2,
      name: "Robert Johnson",
      designation: "Product Manager",
      image:
        "/profile7.jpg",
    },
    {
      id: 3,
      name: "Nandha Kumar",
      designation: "Data Scientist",
      image:
        "/profile2.jpg",
    },
    {
      id: 4,
      name: "Priya",
      designation: "UX Designer",
      image:
        "/profile5.jpg",
    },
    {
      id: 5,
      name: "Kavisudar",
      designation: "Software Developer",
      image:
        "/profile4.jpg",
    },
    {
      id: 6,
      name: "Muthu Kumar",
      designation: "The Explorer",
      image:
        "/profile6.jpg",
    },
  ];

  return (
    <div div className="relative -top-120 -right-40">
        <h1 className="relative -right-80 -top-30 font-bold text-8xl">𝓗𝓮𝔂 !</h1>
    <div className="mb-10"> 
    <div className="flex flex-row items-center justify-center mb-10 w-full">
      {people.map((testimonial) => (
        <div
          className="-mr-4 relative group"
          key={testimonial.id}
          onClick={()=> setSelectedUser(person)}
          onMouseEnter={() => setHoveredIndex(testimonial.id)}
          onMouseLeave={() => setHoveredIndex(null)}
        >
          <AnimatePresence mode="wait">
            {hoveredIndex === testimonial.id && (
              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.6 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  transition: {
                    type: "spring",
                    stiffness: 260,
                    damping: 10,
                  },
                }}
                exit={{ opacity: 0, y: 20, scale: 0.6 }}
                style={{
                  translateX: translateX,
                  rotate: rotate,
                  whiteSpace: "nowrap",
                }}
                className="absolute -top-16 -left-1/2 translate-x-1/2 flex text-xs flex-col items-center justify-center rounded-md bg-black z-50 shadow-xl px-4 py-2"
              >
                <div className="absolute inset-x-10 z-30 w-[20%] -bottom-px bg-gradient-to-r from-transparent via-emerald-500 to-transparent h-px" />
                <div className="absolute left-10 w-[40%] z-30 -bottom-px bg-gradient-to-r from-transparent via-sky-500 to-transparent h-px" />
                <div className="font-bold text-white relative z-30 text-base">
                  {testimonial.name}
                </div>
                <div className="text-white text-xs">{testimonial.designation}</div>
              </motion.div>
            )}
          </AnimatePresence>

          <Image
            onMouseMove={handleMouseMove}
            height={100}
            width={100}
            src={testimonial.image}
            alt={testimonial.name}
            className="object-cover !m-0 !p-0 object-top rounded-full h-36 w-36 border-2 group-hover:scale-105 group-hover:z-30 border-white relative transition duration-500"
          />
        </div>
      ))}
    </div>
    </div>
    </div>
  );
};

