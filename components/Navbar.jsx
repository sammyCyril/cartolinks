"use client";
import { useState } from "react";
import Link from "next/link";
import { 
  Home, 
  Wand2, 
  Pencil, 
  Type, 
  Sliders, 
  Settings, 
  Menu, 
  X, 
  User 
} from "lucide-react";
import { ChevronDown } from "lucide-react";
import { Folder } from "lucide-react";
import { Video } from "lucide-react";
import { HeadsetIcon } from "lucide-react";
import { GalleryHorizontalEnd } from "lucide-react";
import { BellIcon } from "lucide-react";
import Logo from "@/app/ui/Logo";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="flex items-center justify-between px-12 py-3 text-gray-700">
      {/* Left - Logo + Username/Account */}
      <div className="flex items-center gap-2">
        <Logo className='dark:bg-white-background dark:rounded-3xl mr-4' />
        {/* <span className="text-2xl font-bold pr-4">B</span> */}
        

        {/* Desktop: username + chevron */}
        <div className="hidden md:flex items-center gap-1">
          <span className="w-8 h-8 rounded-full bg-gradient-to-tr from-pink-500 to-purple-500 cursor-pointer"></span>
          <span className="text-sm font-medium">benevolentnimblebat</span>
          <ChevronDown className="w-4 h-4 text-gray-600" />
        </div>

        {/* Mobile/Tablet: account icon */}
        <div className="flex md:hidden">
          <User className="w-5 h-5 text-gray-600" />
        </div>
      </div>

      {/* Desktop - Middle + Right */}
      <div className="hidden md:flex items-center gap-6 bg-gray-100 rounded-xl">
        <div className="flex items-center gap-3 dark:text-primary-text">
          <button className="bg-white py-0.5 px-3 rounded-xl ml-2">
            <Home className="w-5 h-5" />
          </button>
          <button className="p-2 ">
            <Wand2 className="w-5 h-5" />
          </button>
          <button className="p-2 ">
            <Video className="w-5 h-5" />
          </button>
          <button className="p-2">
            <Pencil className="w-5 h-5" />
          </button>
          <button className="p-2">
            <Type className="w-5 h-5" />
          </button>
          <button className="p-2">
            <Sliders className="w-5 h-5" />
          </button>
          <button className="p-2">
            <Folder className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Right links */}
      <div className="hidden md:flex items-center gap-2 ">
        <Link href="#" className="flex items-center gap-1 text-sm bg-gray-100 px-3 py-2 hover:bg-white transition rounded-lg"><GalleryHorizontalEnd className="w-4 h-4" />Gallery</Link>
        <Link href="#" className="flex items-center gap-1 text-sm bg-gray-100 px-3 py-2 hover:bg-white transition rounded-lg"><HeadsetIcon className="w-4 h-4" />Support</Link>

        <button className="flex items-center gap-1 bg-gray-100 px-3 py-2 rounded-md hover:bg-gray-200">
           <Settings className="w-5 h-5" />
        </button>

        <button className="flex items-center gap-1 bg-gray-100 px-3 py-2 rounded-md hover:bg-gray-200">
           <BellIcon className="w-5 h-5" />
        </button>
        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-pink-500 to-purple-500 cursor-pointer"></div>
      </div>

      {/* Mobile Menu Button */}
      <div className="relative md:hidden">
        <button 
          className="p-2 rounded-lg hover:bg-gray-500 transition"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        {mobileOpen && (
          <div className="absolute right-0 mt-2 w-48 bg-white shadow-lg rounded-lg p-4 flex flex-col gap-3 z-50">
            <div className="flex justify-between gap-3">
              <Home className="w-5 h-5" />
              <Wand2 className="w-5 h-5" />
              <Video className="w-5 h-5" />
              <Pencil className="w-5 h-5" />
              <Type className="w-5 h-5" />
              <Sliders className="w-5 h-5" />
              <Folder className="w-5 h-5" />
            </div>

            <Link href="#" className="w-10 h-10 rounded-full bg-gradient-to-tr from-pink-500 to-purple-500"></Link>
            <Link href="#" className="text-sm">Gallery</Link>
            <Link href="#" className="text-sm">Support</Link>
            <button className="flex items-center gap-2 text-sm">
              <Settings className="w-5 h-5" /> Settings
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}


// "use client";
// import { useState } from "react";
// import Link from "next/link";
// import { 
//   Home, 
//   Wand2, 
//   Pencil, 
//   Type, 
//   Sliders, 
//   Settings, 
//   Menu, 
//   X, 
//   User 
// } from "lucide-react";
// import { ChevronDown } from "lucide-react";
// import { PictureInPicture } from "lucide-react";
// import { Folder } from "lucide-react";
// import { Video } from "lucide-react";
// import { HeadsetIcon } from "lucide-react";
// import { GalleryHorizontal } from "lucide-react";
// import { GalleryHorizontalEnd } from "lucide-react";
// import { Bell } from "lucide-react";

// export default function Navbar() {
//   const [mobileOpen, setMobileOpen] = useState(false);

//   return (
//     <nav className="flex items-center justify-between px-6 md:px-16 lg:px-12 py-3 text-gray-700">
//       {/* Left - Logo + Username/Account */}
//       <div className="flex items-center gap-2">
//         <span className="text-2xl font-bold pr-4">B</span>
        

//         {/* Desktop: username + chevron */}
//         <div className="hidden md:flex items-center gap-1">
//           <span className="w-8 h-8 rounded-full bg-gradient-to-tr from-pink-500 to-purple-500 cursor-pointer"></span>
//           <span className="text-sm font-medium">benevolentnimblebat</span>
//           <ChevronDown className="w-4 h-4 text-gray-600" />
//         </div>

//         {/* Mobile/Tablet: account icon */}
//         <div className="flex md:hidden">
//           <User className="w-5 h-5 text-gray-600" />
//         </div>
//       </div>

//       {/* Desktop - Middle + Right */}
//       <div className="hidden md:flex items-center gap-6 bg-gray-100">
//         <div className="flex items-center gap-3">
//           <button className="p-2 rounded-lg hover:bg-white transition">
//             <Home className="w-5 h-5" />
//           </button>
//           <button className="p-2 rounded-lg hover:bg-white transition">
//             <Wand2 className="w-5 h-5" />
//           </button>
//           <button className="p-2 rounded-lg hover:bg-white transition">
//             <Video className="w-5 h-5" />
//           </button>
//           <button className="p-2 rounded-lg hover:bg-white transition">
//             <Pencil className="w-5 h-5" />
//           </button>
//           <button className="p-2 rounded-lg hover:bg-white transition">
//             <Type className="w-5 h-5" />
//           </button>
//           <button className="p-2 rounded-lg hover:bg-white transition">
//             <Sliders className="w-5 h-5" />
//           </button>
//           <button className="p-2 rounded-lg hover:bg-white transition">
//             <Folder className="w-5 h-5" />
//           </button>
//         </div>
//       </div>

//       {/* Right links */}
//       <div className="flex items-center gap-2">
//         <Link href="#" className="flex items-center gap-1 text-sm bg-gray-100"><GalleryHorizontalEnd className="w-4 h-4" />Gallery</Link>
//         <Link href="#" className="flex items-center gap-1 text-sm bg-gray-100"><HeadsetIcon className="w-4 h-4" />Support</Link>

//         <button className="p-2 rounded-lg hover:bg-gray-100 transition">
//           <Settings className="w-5 h-5 bg-gray-100" />
//         </button>
//         <button className="p-2 rounded-lg hover:bg-gray-100 transition">
//           <Bell className="w-5 h-5 bg-gray-100" />
//         </button>
//         <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-pink-500 to-purple-500 cursor-pointer"></div>
//       </div>

//       {/* Mobile Menu Button */}
//       <div className="relative md:hidden">
//         <button 
//           className="p-2 rounded-lg hover:bg-gray-500 transition"
//           onClick={() => setMobileOpen(!mobileOpen)}
//         >
//           {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
//         </button>

//         {mobileOpen && (
//           <div className="absolute right-0 mt-2 w-48 bg-white shadow-lg rounded-lg p-4 flex flex-col gap-3 z-50">
//             <div className="flex justify-between">
//               <Home className="w-5 h-5" />
//               <Wand2 className="w-5 h-5" />
//               <Pencil className="w-5 h-5" />
//               <Type className="w-5 h-5" />
//               <Sliders className="w-5 h-5" />
//             </div>

//             <Link href="#" className="w-10 h-10 rounded-full bg-gradient-to-tr from-pink-500 to-purple-500"></Link>
//             <Link href="#" className="text-sm">Gallery</Link>
//             <Link href="#" className="text-sm">Support</Link>
//             <button className="flex items-center gap-2 text-sm">
//               <Settings className="w-5 h-5" /> Settings
//             </button>
//           </div>
//         )}
//       </div>
//     </nav>
//   );
// }
