import svgPaths from "../imports/svg-wpi7mye0fd";
import imgImage from "figma:asset/01da3a917dc0a5606756e8426f861fa4b58cbf22.png";
import imgImage1 from "figma:asset/af4e0b6648d6df24e70db94ee7c278d5a09f756b.png";
import imgImage2 from "figma:asset/3073731255724dd345a2b083eb2ac81588a7bd62.png";
import { useState } from "react";
import { NavigationMenu } from "./NavigationMenu";
import { Footer } from "./Footer";

export function ContactPage() {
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
          <div className="absolute inset-0 bg-[rgba(0,0,0,0.45)]" />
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

        {/* Open Time Section */}
        <div className="absolute left-[56.56vw] top-[39.48vw] w-[36.25vw] h-[10vw]">
          <div className="flex items-center justify-between mb-[2.5vw]">
            <h3 className="font-['Rufina'] font-bold text-white text-[1.67vw] leading-[2.5vw]">
              Open Time
            </h3>
            <p className="font-['Lato'] text-white text-[1.25vw] leading-[1.4] tracking-[0.025vw]">
              Sunday - Friday
            </p>
          </div>
          
          {/* Divider */}
          <div className="w-full h-[0.1vw] mb-[2.5vw]">
            <svg className="w-full h-full" viewBox="0 0 696 2" preserveAspectRatio="none">
              <line stroke="white" strokeDasharray="4 4" strokeWidth="2" x2="696" y1="1" y2="1" />
            </svg>
          </div>

          {/* Hours */}
          <div className="flex items-center justify-between font-['Lato'] text-white text-[1.25vw] leading-[1.4] tracking-[0.025vw]">
            <div>
              <p className="m-0">Brunch</p>
              <p className="m-0">11:00–12:00</p>
            </div>
            <div>
              <p className="m-0">Lunch</p>
              <p className="m-0">13:00–17:00</p>
            </div>
            <div>
              <p className="m-0">Dinner</p>
              <p className="m-0">18:00–20:00</p>
            </div>
          </div>
        </div>

        {/* Hero Content */}
        <div className="absolute left-[7.19vw] top-[21.61vw] z-10 w-[47.66vw]">
          <h1 className="font-['Rufina'] font-bold text-white text-[7.71vw] leading-[7.92vw] mb-[2.6vw]">
            Get in Touch
          </h1>
          <p className="font-['Rufina'] font-bold text-white text-[1.67vw] leading-[2.5vw]">
            The freshest ingredients for you every day
          </p>
        </div>
      </header>

      {/* Address + Location Section */}
      <section className="relative w-full py-[7.5vw] bg-white overflow-hidden" style={{ minHeight: "113.85vw" }}>
        <div className="max-w-[94.27vw] mx-auto relative">
          {/* Decorative Orange SVG */}
          <div className="absolute left-[39.95vw] top-[6.95vw] w-[23.23vw] h-[20.37vw] pointer-events-none rotate-180 scale-y-[-100%]">
            <svg className="w-full h-full" fill="none" viewBox="0 0 447.43 392.978">
              <path d={svgPaths.p117b1b70} stroke="black" strokeMiterlimit="10" />
            </svg>
          </div>

          {/* Left Image */}
          <div className="absolute left-[7.19vw] top-[14.17vw] w-[41.25vw] h-[30.88vw] overflow-hidden">
            <img alt="" className="w-[125.89%] h-[111.8%] max-w-none object-cover left-[-12.94%] relative" src={imgImage2} />
          </div>

          {/* Contact Info Text */}
          <div className="absolute left-[58.96vw] top-[33.44vw] w-[26.41vw] font-['Rufina'] font-bold text-[#233000] text-[1.67vw] leading-[2.5vw]">
            <p className="m-0">We can be contacted via</p>
            <p className="m-0">
              email <span className="text-[#9caa00]">info@foodzero.com</span>
            </p>
            <p className="m-0">
              or telephone on <span className="text-[#9caa00]">+86 852 346 000</span>
            </p>
          </div>

          {/* Right Image */}
          <div className="absolute left-[51.56vw] top-[52.6vw] w-[41.25vw] h-[51.59vw] overflow-hidden">
            <img alt="" className="w-[109.19%] h-[109.14%] max-w-none object-cover left-[-3.65%] top-[-4.55%] relative" src={imgImage1} />
          </div>

          {/* Address Text */}
          <p className="absolute left-[9.48vw] top-[74.9vw] w-[38.96vw] font-['Rufina'] font-bold text-[#233000] text-[1.67vw] leading-[2.5vw]">
            We are located in 1959 Sepulveda Blvd. Culver City, CA, 90230
          </p>

          {/* View in Maps Button */}
          <button className="absolute left-[9.48vw] top-[82.66vw] border-2 border-black px-[2.4vw] py-[1.04vw] text-black text-[1.67vw] font-['Rufina'] font-bold">
            View in maps
          </button>
        </div>
      </section>

      {/* Reservation Form Section */}
      <section className="relative w-full bg-[#ebf0e4] py-[11.15vw] overflow-hidden">
        <div className="max-w-[85.63vw] mx-auto relative">
          {/* Decorative Mint SVG */}
          <div className="absolute left-[8.28vw] top-[3.31vw] w-[26.69vw] h-[18.11vw] pointer-events-none">
            <svg className="w-full h-full" fill="none" viewBox="0 0 512.495 347.725">
              <path d={svgPaths.p100cbb00} stroke="black" strokeMiterlimit="10" />
            </svg>
          </div>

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
          <div className="flex flex-col gap-[2.4vw] mb-[6.56vw]">
            {/* First Name & Last Name */}
            <div className="flex gap-[2.4vw]">
              <div className="flex-1 border-2 border-black px-[2.08vw] py-[1.56vw]">
                <p className="font-['Lato'] text-[1.25vw] leading-[1.4] tracking-[0.025vw] text-black">
                  First Name
                </p>
              </div>
              <div className="flex-1 border-2 border-black px-[2.08vw] py-[1.56vw]">
                <p className="font-['Lato'] text-[1.25vw] leading-[1.4] tracking-[0.025vw] text-black">
                  Last Name
                </p>
              </div>
            </div>

            {/* Email */}
            <div className="border-2 border-black px-[2.08vw] py-[1.56vw]">
              <p className="font-['Lato'] text-[1.25vw] leading-[1.4] tracking-[0.025vw] text-black">
                Email
              </p>
            </div>

            {/* Phone */}
            <div className="border-2 border-black px-[2.08vw] py-[1.56vw]">
              <p className="font-['Lato'] text-[1.25vw] leading-[1.4] tracking-[0.025vw] text-black">
                Phone
              </p>
            </div>

            {/* Date & Time */}
            <div className="flex gap-[2.4vw]">
              <div className="flex-1 border-2 border-black px-[2.08vw] py-[1.56vw]">
                <p className="font-['Lato'] text-[1.25vw] leading-[1.4] tracking-[0.025vw] text-black">
                  16/22/2021
                </p>
              </div>
              <div className="flex-1 border-2 border-black px-[2.08vw] py-[1.56vw] flex items-center justify-between">
                <p className="font-['Lato'] text-[1.25vw] leading-[1.4] tracking-[0.025vw] text-black">
                  6:00 pm
                </p>
                <svg className="w-[1.46vw] h-[0.83vw]" viewBox="0 0 28 16" fill="none">
                  <path d="M1.5 1.5L14 14L26.5 1.5" stroke="black" strokeWidth="2"/>
                </svg>
              </div>
            </div>

            {/* Person Dropdown */}
            <div className="border-2 border-black px-[2.08vw] py-[1.56vw] flex items-center justify-between">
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
            <button className="bg-[#5e6600] border-2 border-black px-[2.4vw] py-[1.04vw] text-white text-[1.67vw] font-['Rufina'] font-bold">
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