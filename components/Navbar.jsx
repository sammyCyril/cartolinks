"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Home,
  Wand2,
  Pencil,
  Type,
  Sliders,
  Menu,
  X,
  User,
  ChevronDown,
  Folder,
  Video,
  HeadsetIcon,
  GalleryHorizontalEnd,
  BellIcon,
  
} from "lucide-react";
import { useTheme } from "next-themes";
import Logo from "@/app/ui/Logo";
import { Moon } from "lucide-react";
import { Sun } from "lucide-react";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, setTheme } = useTheme();

   //track if mounted (prevents hydration mismatch)
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) {
    // render a skeleton or nothing until client has mounted
    return (
      <nav className="w-full bg-primary text-primary-text dark:bg-secondary dark:text-secondary-text shadow-none h-14" />
    );
  }

  return (
    <nav className="w-full bg-primary text-primary-text dark:bg-secondary dark:text-secondary-text shadow-none transition-colors">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-12 py-3">
        {/* left - logo + username */}
        <div className="flex items-center gap-2">
          <Logo className="mr-4 bg-white dark:bg-white rounded-3xl p-1" />



          <div className="hidden md:flex items-center gap-1">
            <span className="w-8 h-8 rounded-full bg-gradient-to-tr from-pink-500 to-purple-500 cursor-pointer"></span>
            <span className="text-sm font-medium">benevolentnimblebat</span>
            <ChevronDown className="w-4 h-4 dark:text-gray-400" />
          </div>

          <div className="flex md:hidden">
            <User className="w-5 h-5 text-gray-200 dark:text-gray-400" />
          </div>
        </div>

        {/* middle menu */}
        <div className="hidden md:flex items-center gap-6 bg-gray-100 rounded-xl transition-colors">
          <div className="flex items-center gap-3 text-black">
            <button className=" bg-white py-0.5 px-3 rounded-xl ml-2">
              <Home className="w-5 h-5" />
            </button>
            <button className="p-2 hover:bg-gray-200 rounded-lg">
              <Wand2 className="w-5 h-5" />
            </button>
            <button className="p-2 hover:bg-gray-200 rounded-lg">
              <Video className="w-5 h-5" />
            </button>
            <button className="p-2 hover:bg-gray-200 rounded-lg">
              <Pencil className="w-5 h-5" />
            </button>
            <button className="p-2 hover:bg-gray-200 rounded-lg">
              <Type className="w-5 h-5" />
            </button>
            <button className="p-2 hover:bg-gray-200 rounded-lg">
              <Sliders className="w-5 h-5" />
            </button>
            <button className="p-2 hover:bg-gray-200 rounded-lg">
              <Folder className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* right links */}
        <div className="hidden md:flex items-center gap-2 text-black">
          <Link
            href="#"
            className="flex items-center gap-1 text-sm px-3 py-2 rounded-lg bg-gray-100 "
          >
            <GalleryHorizontalEnd className="w-4 h-4" /> Gallery
          </Link>

          <Link
            href="#"
            className="flex items-center gap-1 text-sm px-3 py-2 rounded-lg bg-gray-100 "
          >
            <HeadsetIcon className="w-4 h-4" /> Support
          </Link>

          <button className="flex items-center gap-1 px-3 py-2 rounded-md bg-gray-100">
            <BellIcon className="w-5 h-5" />
          </button>

          {/* theme toggle */}
          <button
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            className="flex items-center gap-1 px-3 py-2 rounded-md bg-gray-100 "
          >
            {theme === "light" ? (
              <Sun className="w-5 h-5" />
            ) : (
              <Moon className="w-5 h-5" />
            )}
          </button>

          {/* <button className="flex items-center gap-1 px-3 py-2 rounded-md bg-gray-100">
            <BellIcon className="w-5 h-5" />
          </button> */}

          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-pink-500 to-purple-500 cursor-pointer"></div>
        </div>

        {/* mobile menu */}
        <div className="relative md:hidden">
          <button
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-black transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          {mobileOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-900 shadow-lg rounded-lg p-4 flex flex-col gap-3 z-50 transition-colors">
              <div className="flex justify-between gap-3 text-gray-700 dark:text-gray-200">
                <Home className="w-5 h-5" />
                <Wand2 className="w-5 h-5" />
                <Video className="w-5 h-5" />
                <Pencil className="w-5 h-5" />
                <Type className="w-5 h-5" />
                <Sliders className="w-5 h-5" />
                <Folder className="w-5 h-5" />
              </div>

              <Link href="#" className="w-10 h-10 rounded-full bg-gradient-to-tr from-pink-500 to-purple-500"></Link>
              <Link href="#" className="text-sm text-white">Gallery</Link>
              <Link href="#" className="text-sm text-white">Support</Link>
              <Link href="#" className="text-sm text-white">Settings</Link>

              {/* mobile theme toggle */}
              <button
                onClick={() => setTheme(theme === "light" ? "dark" : "light")}
                className="flex items-center gap-2 text-sm text-white"
              >
                {theme === "light" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                Theme
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
