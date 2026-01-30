import svgPaths from "../imports/svg-umvl6zi8fm";
import imgImage from "figma:asset/63d66eaab2574c8340e3a155bcee6a2af042b979.png";
import imgImage1 from "figma:asset/72e7bfcfc386c0404a3e9c3b413c07280f9adeb1.png";
import imgImage2 from "figma:asset/677ad2c5ed817efd4a6ae1103ffaf0edf86e7817.png";
import imgImage3 from "figma:asset/0686d714057e7189bb99a70952584881e3e533cf.png";
import { useState } from "react";
import { NavigationMenu } from "./NavigationMenu";
import { Footer } from "./Footer";

export function MenuPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="w-full bg-white">
      {/* Navigation Menu Overlay */}
      <NavigationMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />

      {/* Header Section */}
      <header className="relative w-full h-[56.25vw] overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 overflow-hidden">
            <img 
              alt="" 
              className="w-full h-full object-cover" 
              src={imgImage} 
            />
          </div>
          <div className="absolute inset-0 bg-[rgba(0,0,0,0.46)]" />
        </div>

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
            onClick={() => setIsMenuOpen(true)}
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
        <div className="absolute left-[7.19vw] top-[18.23vw] z-10">
          <h1 className="font-['Rufina'] font-bold text-white text-[7.71vw] leading-[7.92vw] mb-[2.6vw]">
            View Our New Menu
          </h1>
          <p className="font-['Lato'] text-white text-[1.67vw] leading-[2.5vw]">
            The freshest ingredients for you every day
          </p>
        </div>
      </header>

      {/* Starters Section */}
      <section className="relative w-full py-[6.35vw] bg-white overflow-hidden">
        <div className="max-w-[94.27vw] mx-auto relative">
          {/* Section Header */}
          <div className="text-center mb-[9.38vw]">
            <h2 className="font-['Rufina'] font-bold text-[5.63vw] leading-[6.25vw] text-black mb-[0.94vw]">
              Starters
            </h2>
            <p className="font-['Lato'] text-[1.25vw] leading-[1.4] tracking-[0.025vw] text-[#4d4d4d]">
              This is a section of your menu. Give your section a brief description
            </p>
          </div>

          {/* Content Grid */}
          <div className="flex gap-[10.21vw] items-start relative">
            {/* Image */}
            <div className="w-[41.25vw] h-[51.51vw] shrink-0 overflow-hidden">
              <img alt="" className="w-full h-full object-cover" src={imgImage1} />
            </div>

            {/* Menu Items */}
            <div className="flex-1 flex flex-col gap-[3.02vw] pt-[0.73vw]">
              {/* Item 1 */}
              <div className="flex flex-col gap-[1.25vw]">
                <div className="flex flex-col gap-[0.63vw]">
                  <p className="font-['Rufina'] font-bold text-[2.5vw] leading-[3.33vw] text-black text-right">
                    $20
                  </p>
                  <svg className="w-full h-[0.21vw]" viewBox="0 0 710 4" fill="none">
                    <line x1="0" y1="2" x2="710" y2="2" stroke="black" strokeWidth="4" strokeDasharray="4 4"/>
                  </svg>
                </div>
                <h3 className="font-['Rufina'] font-bold text-[3.54vw] leading-[4.38vw] text-black">
                  Grilled Okra and Tomatoes
                </h3>
                <p className="font-['Lato'] text-[1.25vw] leading-[1.4] tracking-[0.025vw] text-[#4d4d4d]">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                </p>
              </div>

              {/* Item 2 */}
              <div className="flex flex-col gap-[1.25vw]">
                <div className="flex flex-col gap-[0.63vw]">
                  <p className="font-['Rufina'] font-bold text-[2.5vw] leading-[3.33vw] text-black text-right">
                    $18
                  </p>
                  <svg className="w-full h-[0.21vw]" viewBox="0 0 710 4" fill="none">
                    <line x1="0" y1="2" x2="710" y2="2" stroke="black" strokeWidth="4" strokeDasharray="4 4"/>
                  </svg>
                </div>
                <h3 className="font-['Rufina'] font-bold text-[3.54vw] leading-[4.38vw] text-black">
                  Cucumber Salad
                </h3>
                <p className="font-['Lato'] text-[1.25vw] leading-[1.4] tracking-[0.025vw] text-[#4d4d4d]">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                </p>
              </div>

              {/* Item 3 */}
              <div className="flex flex-col gap-[1.25vw]">
                <div className="flex flex-col gap-[0.63vw]">
                  <p className="font-['Rufina'] font-bold text-[2.5vw] leading-[3.33vw] text-black text-right">
                    $12
                  </p>
                  <svg className="w-full h-[0.21vw]" viewBox="0 0 710 4" fill="none">
                    <line x1="0" y1="2" x2="710" y2="2" stroke="black" strokeWidth="4" strokeDasharray="4 4"/>
                  </svg>
                </div>
                <h3 className="font-['Rufina'] font-bold text-[3.54vw] leading-[4.38vw] text-black">
                  Basil Pancakes
                </h3>
                <p className="font-['Lato'] text-[1.25vw] leading-[1.4] tracking-[0.025vw] text-[#4d4d4d]">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                </p>
              </div>
            </div>
          </div>

          {/* Decorative Blueberry SVG */}
          <div className="absolute right-[-5vw] top-[-2.08vw] w-[26.88vw] h-[22.91vw] pointer-events-none">
            <svg className="w-full h-full" fill="none" viewBox="0 0 516.913 439.676">
              <path d={svgPaths.p3f8d7140} stroke="black" strokeMiterlimit="10" />
            </svg>
          </div>
        </div>
      </section>

      {/* Mains Section */}
      <section className="relative w-full py-[6.35vw] bg-white">
        <div className="max-w-[94.27vw] mx-auto">
          {/* Section Header */}
          <div className="text-center mb-[9.38vw]">
            <h2 className="font-['Rufina'] font-bold text-[5.63vw] leading-[6.25vw] text-black mb-[0.94vw]">
              Mains
            </h2>
            <p className="font-['Lato'] text-[1.25vw] leading-[1.4] tracking-[0.025vw] text-[#4d4d4d]">
              This is a section of your menu. Give your section a brief description
            </p>
          </div>

          {/* Content Grid - Reversed */}
          <div className="flex gap-[10.21vw] items-start">
            {/* Menu Items */}
            <div className="flex-1 flex flex-col gap-[3.02vw] pt-[0.73vw]">
              {/* Item 1 */}
              <div className="flex flex-col gap-[1.25vw]">
                <div className="flex flex-col gap-[0.63vw]">
                  <p className="font-['Rufina'] font-bold text-[2.5vw] leading-[3.33vw] text-black text-right">
                    $20
                  </p>
                  <svg className="w-full h-[0.21vw]" viewBox="0 0 710 4" fill="none">
                    <line x1="0" y1="2" x2="710" y2="2" stroke="black" strokeWidth="4" strokeDasharray="4 4"/>
                  </svg>
                </div>
                <h3 className="font-['Rufina'] font-bold text-[3.54vw] leading-[4.38vw] text-black">
                  Deep Sea Snow White Cod Fillet
                </h3>
                <p className="font-['Lato'] text-[1.25vw] leading-[1.4] tracking-[0.025vw] text-[#4d4d4d]">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                </p>
              </div>

              {/* Item 2 */}
              <div className="flex flex-col gap-[1.25vw]">
                <div className="flex flex-col gap-[0.63vw]">
                  <p className="font-['Rufina'] font-bold text-[2.5vw] leading-[3.33vw] text-black text-right">
                    $22
                  </p>
                  <svg className="w-full h-[0.21vw]" viewBox="0 0 710 4" fill="none">
                    <line x1="0" y1="2" x2="710" y2="2" stroke="black" strokeWidth="4" strokeDasharray="4 4"/>
                  </svg>
                </div>
                <h3 className="font-['Rufina'] font-bold text-[3.54vw] leading-[4.38vw] text-black">
                  Steak With Rosemary Butter
                </h3>
                <p className="font-['Lato'] text-[1.25vw] leading-[1.4] tracking-[0.025vw] text-[#4d4d4d]">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                </p>
              </div>

              {/* Item 3 */}
              <div className="flex flex-col gap-[1.25vw]">
                <div className="flex flex-col gap-[0.63vw]">
                  <p className="font-['Rufina'] font-bold text-[2.5vw] leading-[3.33vw] text-black text-right">
                    $20
                  </p>
                  <svg className="w-full h-[0.21vw]" viewBox="0 0 710 4" fill="none">
                    <line x1="0" y1="2" x2="710" y2="2" stroke="black" strokeWidth="4" strokeDasharray="4 4"/>
                  </svg>
                </div>
                <h3 className="font-['Rufina'] font-bold text-[3.54vw] leading-[4.38vw] text-black">
                  Steaks with Grilled Kimchi
                </h3>
                <p className="font-['Lato'] text-[1.25vw] leading-[1.4] tracking-[0.025vw] text-[#4d4d4d]">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                </p>
              </div>
            </div>

            {/* Image */}
            <div className="w-[41.25vw] h-[51.46vw] shrink-0 overflow-hidden">
              <img alt="" className="w-full h-full object-cover" src={imgImage2} />
            </div>
          </div>
        </div>
      </section>

      {/* Pastries & Drinks Section */}
      <section className="relative w-full py-[6.35vw] bg-white overflow-hidden">
        <div className="max-w-[94.27vw] mx-auto relative">
          {/* Section Header */}
          <div className="text-center mb-[9.38vw]">
            <h2 className="font-['Rufina'] font-bold text-[5.63vw] leading-[6.25vw] text-black mb-[0.94vw]">
              Pastries & Drinks
            </h2>
            <p className="font-['Lato'] text-[1.25vw] leading-[1.4] tracking-[0.025vw] text-[#4d4d4d]">
              This is a section of your menu. Give your section a brief description
            </p>
          </div>

          {/* Content Grid */}
          <div className="flex gap-[10.21vw] items-start relative">
            {/* Image */}
            <div className="w-[41.25vw] h-[51.46vw] shrink-0 overflow-hidden">
              <img alt="" className="w-full h-full object-cover" src={imgImage3} />
            </div>

            {/* Menu Items */}
            <div className="flex-1 flex flex-col gap-[3.02vw] pt-[0.73vw]">
              {/* Item 1 */}
              <div className="flex flex-col gap-[1.25vw]">
                <div className="flex flex-col gap-[0.63vw]">
                  <p className="font-['Rufina'] font-bold text-[2.5vw] leading-[3.33vw] text-black text-right">
                    $158
                  </p>
                  <svg className="w-full h-[0.21vw]" viewBox="0 0 710 4" fill="none">
                    <line x1="0" y1="2" x2="710" y2="2" stroke="black" strokeWidth="4" strokeDasharray="4 4"/>
                  </svg>
                </div>
                <h3 className="font-['Rufina'] font-bold text-[3.54vw] leading-[4.38vw] text-black">
                  Wine Pairing
                </h3>
                <p className="font-['Lato'] text-[1.25vw] leading-[1.4] tracking-[0.025vw] text-[#4d4d4d]">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                </p>
              </div>

              {/* Item 2 */}
              <div className="flex flex-col gap-[1.25vw]">
                <div className="flex flex-col gap-[0.63vw]">
                  <p className="font-['Rufina'] font-bold text-[2.5vw] leading-[3.33vw] text-black text-right">
                    $168
                  </p>
                  <svg className="w-full h-[0.21vw]" viewBox="0 0 710 4" fill="none">
                    <line x1="0" y1="2" x2="710" y2="2" stroke="black" strokeWidth="4" strokeDasharray="4 4"/>
                  </svg>
                </div>
                <h3 className="font-['Rufina'] font-bold text-[3.54vw] leading-[4.38vw] text-black">
                  Natural Wine Pairing
                </h3>
                <p className="font-['Lato'] text-[1.25vw] leading-[1.4] tracking-[0.025vw] text-[#4d4d4d]">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                </p>
              </div>

              {/* Item 3 */}
              <div className="flex flex-col gap-[1.25vw]">
                <div className="flex flex-col gap-[0.63vw]">
                  <p className="font-['Rufina'] font-bold text-[2.5vw] leading-[3.33vw] text-black text-right">
                    $90
                  </p>
                  <svg className="w-full h-[0.21vw]" viewBox="0 0 710 4" fill="none">
                    <line x1="0" y1="2" x2="710" y2="2" stroke="black" strokeWidth="4" strokeDasharray="4 4"/>
                  </svg>
                </div>
                <h3 className="font-['Rufina'] font-bold text-[3.54vw] leading-[4.38vw] text-black">
                  Whisky Flyer
                </h3>
                <p className="font-['Lato'] text-[1.25vw] leading-[1.4] tracking-[0.025vw] text-[#4d4d4d]">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                </p>
              </div>
            </div>
          </div>

          {/* Decorative Avocado SVG */}
          <div className="absolute left-[40vw] top-0 w-[18.18vw] h-[21.63vw] pointer-events-none">
            <svg className="w-full h-full" fill="none" viewBox="0 0 349.123 415.772">
              <path d={svgPaths.p852edf0} stroke="black" strokeMiterlimit="10" />
            </svg>
          </div>
        </div>
      </section>

      {/* Make a Reservation Section */}
      <section className="w-full py-[12.29vw] bg-[#ebf0e4]">
        <div className="max-w-[85.63vw] mx-auto">
          {/* Section Header */}
          <div className="text-center mb-[15.89vw]">
            <h2 className="font-['Rufina'] font-bold text-[5.63vw] leading-[6.25vw] text-black mb-[0.94vw]">
              Make a Reservation
            </h2>
            <p className="font-['Lato'] text-[1.25vw] leading-[1.4] tracking-[0.025vw] text-[#4d4d4d]">
              Get in touch with restaurant
            </p>
          </div>

          {/* Form */}
          <div className="flex gap-[2.5vw] mb-[11.98vw]">
            {/* Date Input */}
            <div className="flex-1 border-2 border-black px-[2.08vw] py-[1.56vw]">
              <p className="font-['Lato'] text-[1.25vw] leading-[1.4] tracking-[0.025vw] text-black">
                16/22/2021
              </p>
            </div>

            {/* Time Input */}
            <div className="flex-1 border-2 border-black px-[2.08vw] py-[1.56vw] flex items-center justify-between">
              <p className="font-['Lato'] text-[1.25vw] leading-[1.4] tracking-[0.025vw] text-black">
                6:00 pm
              </p>
              <svg className="w-[1.46vw] h-[0.83vw]" viewBox="0 0 28 16" fill="none">
                <path d="M1.5 1.5L14 14L26.5 1.5" stroke="black" strokeWidth="2"/>
              </svg>
            </div>

            {/* Person Input */}
            <div className="flex-1 border-2 border-black px-[2.08vw] py-[1.56vw] flex items-center justify-between">
              <p className="font-['Lato'] text-[1.25vw] leading-[1.4] tracking-[0.025vw] text-black">
                2 Person
              </p>
              <svg className="w-[1.46vw] h-[0.83vw]" viewBox="0 0 28 16" fill="none">
                <path d="M1.5 1.5L14 14L26.5 1.5" stroke="black" strokeWidth="2"/>
              </svg>
            </div>
          </div>

          {/* Book Now Button */}
          <div className="flex justify-center">
            <button className="bg-[#233000] border-2 border-black px-[2.4vw] py-[1.04vw] text-white text-[1.67vw] font-['Rufina'] font-bold">
              Book Now
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}