import svgPaths from "../imports/svg-s4gcmstkjy";
import imgSpices1 from "figma:asset/67f3fa747b941b1b6666f3ccb0e6224fa2149340.png";
import imgSpices2 from "figma:asset/ac6627dc19d513a7bff4f1eaa9c71d9ea9eebf5d.png";
import imgImage from "figma:asset/d25e70053b29058b7c0ecef4aff0b191dcbd3106.png";
import imgImage1 from "figma:asset/cdeec9d77a7eea89ec18a43c343efe9b5421164a.png";
import imgImage2 from "figma:asset/1ca486bc7f72f429a86dc1d1631b231d1c241484.png";
import { useState } from "react";
import { NavigationMenu } from "./NavigationMenu";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="relative w-full bg-[#233000] overflow-hidden" style={{ height: "143.85vw" }}>
      {/* Navigation Menu Overlay */}
      <NavigationMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />

      {/* Navigation */}
      <nav className="absolute inset-x-0 top-0 h-[10.83vw] z-10">
        {/* Logo */}
        <div className="absolute left-[6.15vw] top-[2.4vw] w-[15.99vw] h-[5.99vw]">
          <svg className="w-full h-full" fill="none" preserveAspectRatio="xMidYMid meet" viewBox="0 0 307 115">
            <path d={svgPaths.p3a8a7e00} fill="white" />
            <path d={svgPaths.p17730a80} fill="white" />
            <path d={svgPaths.p3306d600} fill="white" />
            <path d={svgPaths.p2cce9600} fill="white" />
            <path d={svgPaths.p3b73ce00} fill="white" />
            <path d={svgPaths.p29a3b480} fill="white" />
            <path d={svgPaths.p16198580} fill="white" />
            <path d={svgPaths.p36003400} fill="white" />
            <path d={svgPaths.pa772200} fill="white" />
          </svg>
        </div>

        {/* Menu Button */}
        <button 
          className="absolute h-[3.7vw] w-[4.9vw] flex flex-col items-center justify-center gap-[0.73vw]" 
          style={{ left: "calc(16.67% + 7.81vw)", top: "3.54vw" }}
          aria-label="Menu"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <span className="w-[2.4vw] h-[0.1vw] bg-white"></span>
          <span className="w-[2.4vw] h-[0.1vw] bg-white"></span>
          <span className="w-[2.4vw] h-[0.1vw] bg-white"></span>
        </button>

        {/* Phone */}
        <div 
          className="absolute text-white text-[1.35vw] font-['Inter'] font-normal leading-[normal]"
          style={{ 
            left: "64.64%", 
            right: "23.39%",
            top: "37.02%",
            bottom: "37.5%",
            display: "flex",
            alignItems: "center"
          }}
        >
          +86 852 346 000
        </div>

        {/* Reservations Button */}
        <button 
          className="absolute border-2 border-white px-[2.4vw] py-[1.04vw] text-white text-[1.67vw] font-['Rufina'] font-bold"
          style={{ left: "calc(75% + 2.97vw)", top: "3.13vw" }}
        >
          Reservations
        </button>
      </nav>

      {/* Hero Content */}
      <div className="absolute left-[7.19vw] top-[16.15vw] w-[55.05vw] z-10">
        <div className="font-['Rufina'] font-bold text-white leading-[7.92vw] text-[7.71vw] mb-[2.6vw]">
          <p className="m-0">Healthy Eating</p>
          <p className="m-0">is important</p>
          <p className="m-0">part of lifestyle</p>
        </div>
        <p className="font-['Lato'] text-white text-[1.25vw] leading-[1.4] tracking-[0.025vw] w-[29.43vw]">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Neque congue arcu
        </p>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute left-[7.29vw] top-[48.65vw] w-[3.33vw] h-[29.27vw] z-10">
        <div className="absolute left-0 top-0 w-[6.77vw] h-[6.77vw] flex items-center justify-center" style={{ transform: "rotate(90deg)", transformOrigin: "left top" }}>
          <p className="font-['Rufina'] font-bold text-white text-[2.5vw] leading-[3.33vw] whitespace-nowrap">Scroll</p>
        </div>
        <div className="absolute left-[1.46vw] top-[7.71vw] w-0 h-[21.15vw]" style={{ transform: "rotate(90deg)", transformOrigin: "left top" }}>
          <svg className="absolute" width="21.15vw" height="0.1vw" viewBox="0 0 406 2" style={{ left: 0, top: "-0.1vw" }}>
            <line stroke="white" strokeDasharray="8 8" strokeLinecap="square" strokeWidth="2" x1="1" x2="405" y1="1" y2="1" />
          </svg>
        </div>
      </div>

      {/* Hero Image - Right */}
      <div className="absolute left-[51.56vw] top-[22.6vw] w-[41.25vw] h-[48.49vw] overflow-hidden">
        <img alt="" className="w-full h-full object-cover" src={imgImage2} />
      </div>

      {/* Bottom Images - Left */}
      <div className="absolute left-[7.19vw] top-[85.68vw] w-[41.25vw] flex flex-col gap-[2.81vw]">
        <div className="relative w-full h-[29.17vw] overflow-hidden">
          <img alt="" className="w-full h-full object-cover" src={imgImage} />
        </div>
        <h2 className="font-['Rufina'] font-bold text-white text-[3.54vw] leading-[4.38vw] w-[25.68vw]">
          Start to plan your diet today
        </h2>
        <p className="font-['Lato'] text-white text-[1.25vw] leading-[1.4] tracking-[0.025vw] w-[29.43vw]">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Neque congue arcu
        </p>
      </div>

      {/* Right Bottom Section */}
      <div className="absolute left-[66.35vw] top-[85.68vw] w-[26.46vw] flex flex-col gap-[4.38vw]">
        <p className="font-['Lato'] text-white text-[1.25vw] leading-[1.4] tracking-[0.025vw]">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Neque congue arcu
        </p>
      </div>
    </header>
  );
}