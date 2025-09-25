import React, { useState, useEffect } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

const HeaderSlider = () => {
  const sliderData = [
    {
      id: 1,
      title: "Experience Pure Sound - Your Perfect Headphones Awaits!",
      offer: "Limited Time Offer 30% Off",
      buttonText1: "Buy now",
      buttonText2: "Find more",
      imgSrc: "/heroimg2.jpg"
    },
    {
      id: 2,
      title: "Next-Level Gaming Starts Here - Discover PlayStation 5 Today!",
      offer: "Hurry up only few lefts!",
      buttonText1: "Shop Now",
      buttonText2: "Explore Deals",
      imgSrc: "/heroimg.png"
    },
    {
      id: 3,
      title: "Power Meets Elegance - Apple MacBook Pro is Here for you!",
      offer: "Exclusive Deal 40% Off",
      buttonText1: "Order Now",
      buttonText2: "Learn More",
      imgSrc: "/heroimg2.jpg"
    },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % sliderData.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [sliderData.length]);

  const handleSlideChange = (index) => {
    setCurrentSlide(index);
  };

  return (
    <div className="overflow-hidden relative w-full h-[500px] md:h-[600px] rounded-xl mt-6">
      <div
        className="flex transition-transform duration-700 ease-in-out h-full"
        style={{
          transform: `translateX(-${currentSlide * 100}%)`,
        }}
      >
        {sliderData.map((slide, index) => (
          <div
            key={slide.id}
            className="relative min-w-full h-full flex items-center justify-center"
          >
            {/* Background image */}
            <Image
  src={slide.imgSrc}
  alt={`Slide ${index + 1}`}
  fill
  className="object-cover object-center rounded-xl"
  priority={index === 0}
/>


            {/* Overlay for readability */}
            <div className="absolute inset-0 bg-black/40 rounded-xl"></div>

            {/* Content on top */}
            <div className="relative z-10 text-center md:text-left px-6 md:px-16 max-w-2xl">
              <p className="md:text-base text-sm text-orange-400 pb-2">
                {slide.offer}
              </p>
              <h1 className="md:text-4xl text-2xl font-bold text-white leading-snug">
                {slide.title}
              </h1>
              <div className="flex flex-col sm:flex-row items-center gap-4 mt-6">
                <button className="px-8 py-3 bg-orange-600 rounded-full text-white font-medium hover:bg-orange-700">
                  {slide.buttonText1}
                </button>
                <button className="group flex items-center gap-2 text-white font-medium">
                  {slide.buttonText2}
                  <ArrowRight className="group-hover:translate-x-1 transition" size={20} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-2 z-20">
        {sliderData.map((_, index) => (
          <div
            key={index}
            onClick={() => handleSlideChange(index)}
            className={`h-3 w-3 rounded-full cursor-pointer ${
              currentSlide === index ? "bg-orange-600" : "bg-white/50"
            }`}
          ></div>
        ))}
      </div>
    </div>
  );
};

export default HeaderSlider;


// "use client";

// import { ImageDown } from "lucide-react";
// // import { Image, Video, Edit3, Mic, Sparkles, Play, Running, BookOpen } from "lucide-react";

// const tools = [
//   {
//     icon: <ImageDown className="w-5 h-5" />,
//     title: "Image",
//     tag: "Beta",
//     description: "Generate images with custom styles in Flux and Ideogram.",
//   },
//   {
//     icon: <ImageDown className="w-5 h-5" />,
//     title: "Video",
//     description: "Generate videos with Haiku, Pika, Runway, Luma, and more.",
//   },
//   {
//     icon: <ImageDown className="w-5 h-5" />,
//     title: "Realtime",
//     description: "Realtime AI rendering on a canvas. Instant feedback loops.",
//   },
//   {
//     icon: <ImageDown className="w-5 h-5" />,
//     title: "Enhancer",
//     tag: "Pro",
//     description: "Upscale and enhance images and videos up to 22K.",
//   },
//   {
//     icon: <ImageDown className="w-5 h-5" />,
//     title: "Edit",
//     description: "Add objects, change style, or expand photos and generations.",
//   },
//   {
//     icon: <ImageDown className="w-5 h-5" />,
//     title: "Video Lipsync",
//     tag: "New",
//     description: "Lip sync any video to any audio.",
//   },
//   {
//     icon: <ImageDown className="w-5 h-5" />,
//     title: "Motion Transfer",
//     tag: "New",
//     description: "Transfer motion to images and animate characters.",
//   },
//   {
//     icon: <ImageDown className="w-5 h-5" />,
//     title: "Train",
//     description: "Teach AI to replicate your style, products, or characters.",
//   },
// ];

// export default function HeaderSlider() {
//   return (
//     <section className="max-w-6xl mx-auto px-6 py-10">
//       <h2 className="text-lg font-semibold mb-6">Generate</h2>
//       <h2 className="flex justify-end text-lg font-semibold mb-6">show all</h2>
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//         {tools.map((tool, index) => (
//           <div
//             key={index}
//             className="bg-white border border-gray-200 rounded-xl p-5 flex flex-col justify-between shadow-sm hover:shadow-md transition"
//           >
//             <div className="flex items-center gap-2 font-semibold text-gray-800">
//               {tool.icon}
//               <span className="flex items-center gap-2">
//                 {tool.title}
//                 {tool.tag && (
//                   <span
//                     className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
//                       tool.tag === "New"
//                         ? "bg-blue-100 text-blue-700"
//                         : tool.tag === "Beta"
//                         ? "bg-purple-100 text-purple-700"
//                         : "bg-yellow-100 text-yellow-700"
//                     }`}
//                   >
//                     {tool.tag}
//                   </span>
//                 )}
//               </span>
//             </div>
//             <p className="text-sm text-gray-600 mt-2 flex-grow">
//               {tool.description}
//             </p>
//             <button className="mt-4 text-blue-600 text-sm font-medium hover:underline self-start">
//               Open
//             </button>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }
