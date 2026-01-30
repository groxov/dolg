import svgPaths from "../imports/svg-8whsmpvr8f";
import imgImage from "figma:asset/2d8ff60f92088be8852dd7e1792c882b01952864.png";
import imgImage1 from "figma:asset/8a4aaf068dc7c1f5f1ae759a29a4bfb2e9591b6c.png";
import imgImage2 from "figma:asset/e74a37b3b05a3ec157898a2e0b518a299ecd2f7d.png";
import imgImage3 from "figma:asset/ee982a29041f7e97e635a0cbf13b65babe193321.png";
import imgImage4 from "figma:asset/73283fd1e818cd4e8c39f5d864393fb7b4f095a4.png";
import imgImage5 from "figma:asset/711ab1938c80db907f8625d445e87487eecd6a93.png";
import imgImage6 from "figma:asset/c4fc79cb030d15a5c182bc3f3d9829232ad760a0.png";
import imgImage7 from "figma:asset/c136fad364815e95f272695082dc28c00fe99fc4.png";
import { useState } from "react";
import { NavigationMenu } from "./NavigationMenu";
import { Footer } from "./Footer";

export function AboutPage() {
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
          <div className="absolute inset-0 bg-[rgba(0,0,0,0.42)]" />
        </div>

        {/* Navigation */}
        <nav className="absolute inset-x-0 top-0 h-[10.83vw] z-10">
          {/* Logo with Border */}
          <div className="absolute left-[6.15vw] top-[2.4vw]">
            <div className="border-2 border-white px-[1.25vw] py-[0.73vw]">
              <p className="font-['Rufina'] font-bold text-white text-[2.5vw] leading-[3.13vw] m-0">
                FoodZero
              </p>
            </div>
          </div>

          {/* Menu Button */}
          <button 
            className="absolute h-[3.7vw] w-[4.9vw] flex flex-col items-center justify-center gap-[0.73vw]" 
            style={{ left: "calc(6.15vw + 17vw)", top: "3.54vw" }}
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
        <div className="absolute left-[40.94vw] top-[21.35vw] z-10 w-[47.66vw]">
          <h1 className="font-['Rufina'] font-bold text-white text-[7.71vw] leading-[7.92vw] mb-[2.6vw]">
            Who We Are
          </h1>
          <p className="font-['Rufina'] font-bold text-white text-[1.67vw] leading-[2.5vw]">
            The most important thing for us is to give you the comfortable dining experience
          </p>
        </div>
      </header>

      {/* Our Story Section */}
      <section className="relative w-full py-[11.15vw] bg-white overflow-hidden" style={{ minHeight: "46.98vw" }}>
        <div className="max-w-[94.27vw] mx-auto relative">
          {/* Decorative Tomato SVG */}
          <div className="absolute left-[33.91vw] top-[4.9vw] w-[21.26vw] h-[18.59vw] pointer-events-none rotate-[341.379deg]">
            <svg className="w-full h-full" fill="none" viewBox="0 0 328.913 273.06">
              <path d={svgPaths.p3612e100} stroke="black" strokeMiterlimit="10" />
            </svg>
          </div>

          {/* Left Content */}
          <div className="absolute left-[11.2vw] top-[23.49vw] w-[34.79vw]">
            <h2 className="font-['Rufina'] font-bold text-[5.63vw] leading-[6.25vw] text-black mb-[0.94vw]">
              Our Story
            </h2>
            <p className="font-['Lato'] text-[1.25vw] leading-[1.4] tracking-[0.025vw] text-[#4d4d4d]">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Purus lorem id penatibus imperdiet. Turpis egestas ultricies purus auctor tincidunt lacus nunc. 
            </p>
          </div>

          {/* Right Image */}
          <div className="absolute left-[51.56vw] top-[11.35vw] w-[41.25vw] h-[29.53vw] overflow-hidden">
            <img alt="" className="w-full h-[207.25%] max-w-none object-cover relative top-[-86.79%]" src={imgImage1} />
          </div>
        </div>
      </section>

      {/* Staff Section */}
      <section className="relative w-full py-[11.15vw] bg-white overflow-hidden" style={{ minHeight: "108.28vw" }}>
        <div className="max-w-[94.27vw] mx-auto relative">
          {/* Manager */}
          <div className="absolute left-[8.91vw] top-[8.44vw] w-[37.81vw]">
            <div className="text-center mb-[1.25vw]">
              <h3 className="font-['Rufina'] font-bold text-[3.54vw] leading-[4.38vw] text-black mb-[1.25vw]">
                Restuarant Manager
              </h3>
              <p className="font-['Lato'] text-[1.25vw] leading-[1.4] tracking-[0.025vw] text-black">
                Carson Hugn
              </p>
            </div>
            <div className="w-full h-[44.84vw] overflow-hidden">
              <img alt="" className="w-[184.47%] h-[103.7%] max-w-none object-cover relative left-[-44.18%] top-[-3.72%]" src={imgImage2} />
            </div>
          </div>

          {/* Manager Description */}
          <p className="absolute left-[52.5vw] top-[16.77vw] w-[26.56vw] font-['Lato'] text-[1.25vw] leading-[1.4] tracking-[0.025vw] text-[#4d4d4d]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Et in sed in pellentesque ornare nunc nisl. 
          </p>

          {/* Chef */}
          <div className="absolute left-[53.02vw] top-[39.22vw] w-[37.81vw]">
            <div className="text-center mb-[1.25vw]">
              <h3 className="font-['Rufina'] font-bold text-[3.54vw] leading-[4.38vw] text-black mb-[1.25vw]">
                Executive Chef
              </h3>
              <p className="font-['Lato'] text-[1.25vw] leading-[1.4] tracking-[0.025vw] text-black">
                Jane Cooper
              </p>
            </div>
            <div className="w-full h-[44.84vw] overflow-hidden">
              <img alt="" className="w-[101.24%] h-[101.98%] max-w-none object-cover relative left-[-1.24%] top-[-1.97%]" src={imgImage3} />
            </div>
          </div>

          {/* Chef Description */}
          <p className="absolute left-[9.48vw] top-[85.31vw] w-[26.56vw] font-['Lato'] text-[1.25vw] leading-[1.4] tracking-[0.025vw] text-[#4d4d4d] text-right">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Et in sed in pellentesque ornare nunc nisl. Augue habitant accumsan, ut parturient orci ac etiam congue mi. 
          </p>
        </div>
      </section>

      {/* Video Section - It looks delicious */}
      <section className="relative w-full h-[42.4vw] overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img alt="" className="w-full h-full object-cover" src={imgImage4} />
          <div className="absolute inset-0 bg-[#233000] opacity-70" />
        </div>

        {/* Play Button */}
        <div className="absolute left-[46.51vw] top-[25.63vw] w-[6.98vw] h-[6.98vw]">
          <svg className="w-full h-full" fill="none" viewBox="0 0 142 142">
            <circle cx="71" cy="71" r="69" stroke="white" strokeWidth="4" />
            <circle cx="71" cy="71" fill="black" opacity="0.32" r="69" stroke="white" strokeWidth="4" />
            <path d={svgPaths.p10983b00} stroke="white" strokeWidth="4" />
          </svg>
        </div>

        {/* Content */}
        <div className="absolute left-[23.7vw] top-[12.4vw] w-[52.66vw] text-center text-white z-10">
          <h2 className="font-['Rufina'] font-bold text-[5.63vw] leading-[6.25vw] mb-[0.94vw]">
            It looks delicious
          </h2>
          <p className="font-['Lato'] text-[1.25vw] leading-[1.4] tracking-[0.025vw]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
          </p>
        </div>
      </section>

      {/* Sophisticated Process Section */}
      <section className="relative w-full py-[11.15vw] bg-white overflow-hidden" style={{ minHeight: "132.71vw" }}>
        <div className="max-w-[94.27vw] mx-auto relative">
          {/* Decorative Rosemary Top */}
          <div className="absolute left-[72.71vw] top-[0.38vw] w-[35.63vw] h-[28.46vw] pointer-events-none">
            <svg className="w-full h-full" fill="none" viewBox="0 0 684.148 546.324">
              <path d={svgPaths.p374b9280} stroke="#233000" strokeMiterlimit="10" />
            </svg>
          </div>

          {/* Decorative Rosemary Bottom */}
          <div className="absolute left-[-13.59vw] top-[109.84vw] w-[30.73vw] h-[16.96vw] pointer-events-none">
            <svg className="w-full h-full" fill="none" viewBox="0 0 590.147 325.62">
              <path d={svgPaths.p35b03900} stroke="#233000" strokeMiterlimit="10" />
            </svg>
          </div>

          {/* Section Title */}
          <h2 className="absolute left-[19.27vw] top-[13.91vw] font-['Rufina'] font-bold text-[5.63vw] leading-[6.25vw] text-black">
            Sophisticated Process
          </h2>

          {/* 01. Slice */}
          <div className="absolute left-[7.19vw] top-[29.22vw] w-[41.25vw] h-[33.23vw] overflow-hidden">
            <img alt="" className="w-[173.58%] h-[143.57%] max-w-none object-cover relative left-[-23.74%] top-[-43.57%]" src={imgImage7} />
          </div>

          <div className="absolute left-[53.75vw] top-[37.29vw]">
            <h3 className="font-['Rufina'] font-bold text-[4.58vw] leading-[1.2] text-black mb-[0.94vw]">
              01.Slice
            </h3>
            <p className="w-[32.08vw] font-['Lato'] text-[1.25vw] leading-[1.4] tracking-[0.025vw] text-[#4d4d4d]">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Purus lorem id penatibus imperdiet. Turpis egestas ultricies purus auctor tincidunt lacus nunc. Convallis pellentesque quis fringilla sagittis. Egestas in risus sit nunc nunc, arcu donec nam etiam. 
            </p>
          </div>

          {/* 02. Pickled */}
          <div className="absolute left-[58.96vw] top-[68.59vw] w-[33.85vw] h-[27.76vw] overflow-hidden">
            <img alt="" className="w-[123.19%] h-full max-w-none object-cover relative left-[-13.83%]" src={imgImage6} />
          </div>

          <div className="absolute left-[63.23vw] top-[98.75vw]">
            <h3 className="font-['Rufina'] font-bold text-[4.58vw] leading-[1.2] text-black mb-[0.94vw]">
              02.Pickled
            </h3>
            <p className="w-[22.45vw] font-['Lato'] text-[1.25vw] leading-[1.4] tracking-[0.025vw] text-[#4d4d4d]">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Purus lorem id penatibus imperdiet.
            </p>
          </div>

          {/* 03. Bake */}
          <div className="absolute left-[10.89vw] top-[89.53vw] w-[33.8vw] h-[26.51vw] overflow-hidden">
            <img alt="" className="w-[152.39%] h-[109.41%] max-w-none object-cover relative left-[-40.12%]" src={imgImage5} />
          </div>

          <div className="absolute left-[10.89vw] top-[76.62vw]">
            <h3 className="font-['Rufina'] font-bold text-[4.58vw] leading-[1.2] text-black mb-[0.94vw]">
              03.Bake
            </h3>
            <p className="w-[32.55vw] font-['Lato'] text-[1.25vw] leading-[1.4] tracking-[0.025vw] text-[#4d4d4d]">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Purus lorem id penatibus imperdiet. 
            </p>
          </div>
        </div>
      </section>

      {/* Reservation Form Section */}
      <section className="relative w-full bg-[#ebf0e4] py-[11.15vw] overflow-hidden">
        <div className="max-w-[85.63vw] mx-auto relative">
          {/* Section Header */}
          <div className="text-center mb-[15vw]">
            <h2 className="font-['Rufina'] font-bold text-[5.63vw] leading-[6.25vw] text-black mb-[0.94vw]">
              Make a Reservation
            </h2>
            <p className="font-['Lato'] text-[1.25vw] leading-[1.4] tracking-[0.025vw] text-[#4d4d4d]">
              Get in touch with restaurant
            </p>
          </div>

          {/* Form */}
          <div className="flex gap-[2.5vw] mb-[6.56vw]">
            {/* Date */}
            <div className="flex-1 border-2 border-black px-[2.08vw] py-[1.56vw]">
              <p className="font-['Lato'] text-[1.25vw] leading-[1.4] tracking-[0.025vw] text-black">
                16/22/2021
              </p>
            </div>

            {/* Time */}
            <div className="flex-1 border-2 border-black px-[2.08vw] py-[1.56vw] flex items-center justify-between">
              <p className="font-['Lato'] text-[1.25vw] leading-[1.4] tracking-[0.025vw] text-black">
                6:00 pm
              </p>
              <svg className="w-[1.46vw] h-[0.83vw]" viewBox="0 0 28 16" fill="none">
                <path d="M1.5 1.5L14 14L26.5 1.5" stroke="black" strokeWidth="2"/>
              </svg>
            </div>

            {/* Person */}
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