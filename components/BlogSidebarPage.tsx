import svgPaths from "../imports/svg-kxxx5es9nu";
import imgAvatar from "figma:asset/3fc17b746a3b49e2fbd1815988ae256b2d3af7b4.png";
import imgImage from "figma:asset/9c1eca2e6399196262da018cdbce7451f177f3cb.png";
import imgImage1 from "figma:asset/accca2c52e8c03c51b98902985c1d6810efe148c.png";
import imgImage2 from "figma:asset/5f6cb4754f308c4b22f2bca12c6d7974503cabf9.png";
import imgImage3 from "figma:asset/957e198447c647c4a397d01f0564c56901e7923f.png";
import imgImage4 from "figma:asset/0ee7fc672c4cb5a45bd5abc198f6518e6f8ad9a2.png";
import imgImage5 from "figma:asset/0f45eb4870035b5af8aa12bb2b07cdc9b66dc3d1.png";
import imgImage6 from "figma:asset/0caa3d982c80c21565ffc5a90d1c11e0a2f5d912.png";
import imgImage7 from "figma:asset/3dceda2b1abeb5d92e983aa64fd8732f6a50c728.png";
import imgImage8 from "figma:asset/1f4967dd49ec6a8f451965cff6165df06529263a.png";
import imgAvatar1 from "figma:asset/10d651824101375aaf114928dd95e3db497df5c3.png";
import imgAvatar2 from "figma:asset/dde3560acb427b25531f1af93ecd95e4d721ad77.png";
import imgAvatar3 from "figma:asset/7671b3704b4d5bd160bcbbc76948cd5e01cec538.png";
import imgAvatar4 from "figma:asset/53938f4a2e819d9a2cf71166e8ea0a776e4522b9.png";
import { useState } from "react";
import { NavigationMenu } from "./NavigationMenu";
import { Footer } from "./Footer";

export function BlogSidebarPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="bg-white w-full min-h-screen">
      {/* Navigation Menu Overlay */}
      <NavigationMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />

      {/* Header Section */}
      <div className="relative w-full h-0" style={{ paddingBottom: "44.27%" }}>
        <div className="absolute inset-0 overflow-hidden">
          {/* Background Image with Overlay */}
          <div className="absolute inset-0">
            <img 
              alt="" 
              className="absolute h-[161.02%] left-0 max-w-none top-[-47.54%] w-[106.93%]"
              src={imgImage} 
            />
          </div>
          <div className="absolute bg-[rgba(0,0,0,0.5)] inset-0" />

          {/* Navigation Bar */}
          <div className="absolute h-[10.83%] left-0 top-0 w-full">
            {/* Menu Button */}
            <button 
              className="absolute h-[34.13%] left-[calc(16.67%+7.81%)] top-[32.69%] w-[4.9%]"
              aria-label="Menu"
              onClick={() => setIsMenuOpen(true)}
            >
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 94 71">
                <line stroke="white" strokeWidth="2" x1="24" x2="70" y1="21" y2="21" />
                <line stroke="white" strokeWidth="2" x1="24" x2="70" y1="35" y2="35" />
                <line stroke="white" strokeWidth="2" x1="24" x2="70" y1="49" y2="49" />
              </svg>
            </button>

            {/* Phone Number */}
            <div className="absolute flex flex-col font-['Inter'] font-normal justify-center text-[1.35vw] text-white" style={{ inset: "37.02% 23.39% 37.5% 64.64%" }}>
              <p className="leading-[1.4]">+86 852 346 000</p>
            </div>

            {/* Reservations Button */}
            <div className="absolute content-stretch flex items-center justify-center left-[calc(75%+2.97vw)] px-[2.4vw] py-[1.04vw] top-[28.85%]">
              <div aria-hidden="true" className="absolute border-2 border-solid border-white inset-0 pointer-events-none" />
              <p className="font-['Rufina'] font-bold leading-[2.5vw] text-[1.67vw] text-white">Reservations</p>
            </div>

            {/* Logo */}
            <div className="absolute h-[55.29%] left-[6.15%] top-[22.12%] w-[15.99%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 307 115">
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
          </div>

          {/* Blog Category Badge */}
          <div className="absolute content-stretch flex h-[7.29%] items-center justify-center left-[18.91%] px-[1.56vw] py-[0.52vw] top-[28.47%] w-[10.57%]">
            <div aria-hidden="true" className="absolute border-2 border-solid border-white inset-0 pointer-events-none shadow-[1px_1px_12px_0px_rgba(0,0,0,0.08)]" />
            <p className="font-['Rufina'] font-bold leading-[2.5vw] text-[1.35vw] text-white">Fashion</p>
          </div>

          {/* Hero Title */}
          <p className="absolute font-['Rufina'] font-bold leading-[1.2] text-[4.58vw] text-white" style={{ inset: "41.18% 18.91% 33.88% 18.91%" }}>
            Three Ideas for Cooking Goat Meat at Home
          </p>

          {/* Blog Metadata */}
          <div className="absolute content-stretch flex gap-[0.73vw] items-center left-[18.91%] top-[69.88%]">
            <div className="relative shadow-[1px_1px_12px_0px_rgba(0,0,0,0.08)] shrink-0 size-[5vw]">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgAvatar} />
            </div>
            <p className="font-['Lato'] leading-[normal] text-[0.94vw] text-white tracking-[0.019vw]">Julie Christie</p>
            <div className="relative shrink-0 size-[0.21vw]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 4">
                <circle cx="2" cy="2" fill="white" r="2" />
              </svg>
            </div>
            <p className="font-['Lato'] leading-[normal] text-[0.94vw] text-white tracking-[0.019vw]">October 17,2021</p>
            <div className="relative shrink-0 size-[0.21vw]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 4">
                <circle cx="2" cy="2" fill="white" r="2" />
              </svg>
            </div>
            <p className="font-['Lato'] leading-[normal] text-[0.94vw] text-white tracking-[0.019vw]">3:33 pm</p>
            <div className="relative shrink-0 size-[0.21vw]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 4">
                <circle cx="2" cy="2" fill="white" r="2" />
              </svg>
            </div>
            <p className="font-['Lato'] leading-[normal] text-[0.94vw] text-white tracking-[0.019vw]">2 comments</p>
          </div>
        </div>
      </div>

      {/* Main Container */}
      <div className="relative w-full" style={{ height: "136.35vw" }}>
        <div className="absolute h-full left-[7.19%] top-0 w-[85.63%]">
          
          {/* Content Area */}
          <div className="absolute h-full left-0 top-0 w-[74.09%]">
            {/* Breadcrumbs */}
            <div className="absolute h-[1.88vw] left-0 top-0 w-full">
              <p className="absolute font-['Lato'] text-[#b0b0b0] text-[1.25vw] tracking-[0.025vw]" style={{ inset: "2.78% 0 2.78% -0.06%" }}>
                <span className="leading-[1.4]">Home / Blog </span>
                <span className="leading-[1.4]">/ </span>
                <span className="leading-[1.4] text-[#4d4d4d]">Three Ideas for Cooking Goat Meat at Home</span>
              </p>
            </div>

            {/* First Paragraph */}
            <p className="absolute font-['Lato'] leading-[1.4] left-0 text-[#4d4d4d] text-[1.25vw] top-[6.35vw] tracking-[0.025vw] w-full">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Purus lorem id penatibus imperdiet. Turpis egestas ultricies purus auctor tincidunt lacus nunc. Convallis pellentesque quis fringilla sagittis. Egestas in risus sit nunc nunc, arcu donec nam etiam. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Purus lorem id penatibus imperdiet. Turpis egestas ultricies purus auctor tincidunt lacus nunc.
            </p>

            {/* Image - Small Right 1 */}
            <div className="absolute h-[20.52vw] left-[43.95%] top-[17.92vw] w-[18.88%]">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage1} />
            </div>

            {/* Image - Small Right 2 */}
            <div className="absolute h-[20.52vw] left-[43.95%] top-[41.56vw] w-[18.88%]">
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <img alt="" className="absolute h-[135.28%] left-[-4.61%] max-w-none top-[-23.35%] w-[109.22%]" src={imgImage2} />
              </div>
            </div>

            {/* Image - Large Left */}
            <div className="absolute h-[44.17vw] left-0 top-[17.92vw] w-[40.85%]">
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <img alt="" className="absolute h-[138.51%] left-[-10.37%] max-w-none top-[-18.76%] w-[119.1%]" src={imgImage3} />
              </div>
            </div>

            {/* Second Paragraph */}
            <p className="absolute font-['Lato'] leading-[1.4] left-0 text-[#4d4d4d] text-[1.25vw] top-[65.83vw] tracking-[0.025vw] w-[51.23%]">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Purus lorem id penatibus imperdiet. Turpis egestas ultricies purus auctor tincidunt lacus nunc. Convallis pellentesque quis fringilla sagittis. Egestas in risus sit nunc nunc, arcu donec nam etiam. Lorem ipsum dolor sit amet, consectetur adipiscing elit
            </p>

            {/* Quote Section */}
            <div className="absolute left-0 top-[79.58vw]">
              <div className="absolute h-[12.19vw] left-[43.23%] top-0 w-[14.55%]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 282 234">
                  <path d={svgPaths.p215300f0} fill="#EBF0E4" opacity="0.48" />
                </svg>
              </div>
              <p className="absolute font-['Lato'] font-bold italic leading-[1.4] left-[5.05vw] text-[#5e6600] text-[1.98vw] top-[1.2vw] w-[51.67vw]">
                " Lorem ipsum dolor sit amet, consectetur adipiscing elit. Purus lorem id penatibus imperdiet. Turpis egestas ultricies purus auctor tincidunt lacus nunc.
              </p>
            </div>

            {/* Third Paragraph */}
            <p className="absolute font-['Lato'] leading-[1.4] left-0 text-[#4d4d4d] text-[1.25vw] top-[96.25vw] tracking-[0.025vw] w-full">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Purus lorem id penatibus imperdiet. Turpis egestas ultricies purus auctor tincidunt lacus nunc. Convallis pellentesque quis fringilla sagittis. Egestas in risus sit nunc nunc, arcu donec nam etiam. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Purus lorem id penatibus imperdiet. Turpis egestas ultricies purus auctor tincidunt lacus nunc. Convallis pellentesque quis fringilla sagittis. Egestas in risus sit nunc nunc, arcu donec nam etiam. Lorem ipsum dolor sit amet, consectetur adipiscing elit.Lorem ipsum dolor sit amet, consectetur adipiscing elit. Purus lorem id penatibus imperdiet.
            </p>

            {/* Tags */}
            <div className="absolute content-stretch flex gap-[0.94vw] items-center left-0 top-[116.04vw]">
              <div className="flex flex-col font-['Rufina'] font-bold justify-center leading-[0] relative shrink-0 text-[1.67vw] text-black">
                <p className="leading-[2.5vw]">Tags:</p>
              </div>
              <div className="content-stretch flex items-center px-[1.04vw] py-[0.52vw] relative shrink-0">
                <div aria-hidden="true" className="absolute border border-black border-solid inset-0 pointer-events-none" />
                <p className="font-['Lato'] leading-[normal] relative shrink-0 text-[0.94vw] text-black tracking-[0.019vw]">Design</p>
              </div>
              <div className="content-stretch flex items-center px-[1.04vw] py-[0.52vw] relative shrink-0">
                <div aria-hidden="true" className="absolute border border-black border-solid inset-0 pointer-events-none" />
                <p className="font-['Lato'] leading-[normal] relative shrink-0 text-[0.94vw] text-black tracking-[0.019vw]">Photography</p>
              </div>
              <div className="content-stretch flex items-center px-[1.04vw] py-[0.52vw] relative shrink-0">
                <div aria-hidden="true" className="absolute border border-black border-solid inset-0 pointer-events-none" />
                <p className="font-['Lato'] leading-[normal] relative shrink-0 text-[0.94vw] text-black tracking-[0.019vw]">Images</p>
              </div>
              <div className="content-stretch flex items-center px-[1.04vw] py-[0.52vw] relative shrink-0">
                <div aria-hidden="true" className="absolute border border-black border-solid inset-0 pointer-events-none" />
                <p className="font-['Lato'] leading-[normal] relative shrink-0 text-[0.94vw] text-black tracking-[0.019vw]">Video</p>
              </div>
              <div className="content-stretch flex items-center px-[1.04vw] py-[0.52vw] relative shrink-0">
                <div aria-hidden="true" className="absolute border border-black border-solid inset-0 pointer-events-none" />
                <p className="font-['Lato'] leading-[normal] relative shrink-0 text-[0.94vw] text-black tracking-[0.019vw]">Music</p>
              </div>
              <div className="content-stretch flex items-center px-[1.04vw] py-[0.52vw] relative shrink-0">
                <div aria-hidden="true" className="absolute border border-black border-solid inset-0 pointer-events-none" />
                <p className="font-['Lato'] leading-[normal] relative shrink-0 text-[0.94vw] text-black tracking-[0.019vw]">Travel</p>
              </div>
            </div>

            {/* Author Box */}
            <div className="absolute content-stretch flex gap-[3.13vw] items-center left-0 top-[123.02vw] w-full">
              <div className="relative shadow-[1px_1px_12px_0px_rgba(0,0,0,0.08)] shrink-0 size-[11.46vw]">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgAvatar} />
              </div>
              <div className="content-stretch flex flex-col gap-[1.46vw] items-start relative shrink-0 w-[41.46vw]">
                <p className="font-['Rufina'] font-bold leading-[2.5vw] relative shrink-0 text-[1.67vw] text-black">Julie Christie</p>
                <p className="font-['Lato'] leading-[1.4] min-w-full relative shrink-0 text-[#4d4d4d] text-[1.25vw] tracking-[0.025vw] w-[min-content]">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Purus lorem id penatibus imperdiet. </p>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="absolute content-stretch flex flex-col gap-[9.17vw] items-end left-[77.74%] top-0 w-[22.26%]">
            
            {/* Search Input */}
            <div className="content-stretch flex flex-col gap-[0.42vw] items-start relative shrink-0 w-full">
              <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
                <p className="font-['Lato'] leading-[1.4] relative shrink-0 text-[1.25vw] text-black tracking-[0.025vw]">Search......</p>
                <div className="flex items-center justify-center relative shrink-0">
                  <div className="flex-none rotate-[180deg] scale-y-[-100%]">
                    <div className="relative size-[1.35vw]">
                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 26.0002 26">
                        <path d={svgPaths.p4eaeb00} fill="black" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
              <div className="h-0 relative shrink-0 w-full">
                <div className="absolute inset-[-0.1vw_0_0_0]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 366 2">
                    <line stroke="black" strokeWidth="2" x2="366" y1="1" y2="1" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Categories */}
            <div className="content-stretch flex flex-col gap-[1.98vw] items-start relative shrink-0 w-full">
              <div className="content-stretch flex flex-col gap-[0.42vw] items-start relative shrink-0">
                <p className="font-['Rufina'] font-bold leading-[2.5vw] relative shrink-0 text-[1.67vw] text-black w-[19.01vw]">Categories</p>
                <div className="h-0 relative shrink-0 w-[19.01vw]">
                  <div className="absolute inset-[-0.21vw_0_0_0]">
                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 365 4">
                      <line stroke="black" strokeDasharray="4 4" strokeWidth="4" x2="365" y1="2" y2="2" />
                    </svg>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col font-['Lato'] gap-[1.46vw] items-start leading-[1.4] relative shrink-0 text-[1.25vw] text-black tracking-[0.025vw] w-full">
                <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
                  <p className="relative shrink-0">Fashion</p>
                  <p className="relative shrink-0">16</p>
                </div>
                <div className="content-stretch flex items-center justify-between relative shrink-0 w-[19.01vw]">
                  <p className="relative shrink-0">Food</p>
                  <p className="relative shrink-0">20</p>
                </div>
                <div className="content-stretch flex items-center justify-between relative shrink-0 w-[19.01vw]">
                  <p className="relative shrink-0">Music</p>
                  <p className="relative shrink-0">12</p>
                </div>
                <div className="content-stretch flex items-center justify-between relative shrink-0 w-[19.01vw]">
                  <p className="relative shrink-0">Travel</p>
                  <p className="relative shrink-0">36</p>
                </div>
              </div>
            </div>

            {/* Recent Comments */}
            <div className="content-stretch flex flex-col gap-[1.98vw] items-start relative shrink-0 w-[18.96vw]">
              <div className="content-stretch flex flex-col gap-[0.42vw] items-start relative shrink-0">
                <p className="font-['Rufina'] font-bold leading-[2.5vw] relative shrink-0 text-[1.67vw] text-black w-[19.01vw]">Recent Comments</p>
                <div className="h-0 relative shrink-0 w-[19.01vw]">
                  <div className="absolute inset-[-0.21vw_0_0_0]">
                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 365 4">
                      <line stroke="black" strokeDasharray="4 4" strokeWidth="4" x2="365" y1="2" y2="2" />
                    </svg>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col font-['Lato'] gap-[1.15vw] items-start leading-[0] relative shrink-0 text-[0.73vw] text-black tracking-[0.015vw] w-full">
                <p className="flex-[1_0_0] min-h-px min-w-px relative w-[18.96vw]">
                  <span className="leading-[normal] text-[#b0b0b0]">John Mccain</span>
                  <span className="leading-[normal]"> Vegan baked oatmeal with fresh berries</span>
                </p>
                <p className="flex-[1_0_0] min-h-px min-w-px relative w-[18.96vw]">
                  <span className="leading-[normal] text-[#b0b0b0]">Ana</span>
                  <span className="leading-[normal]"> 50 Foods That Are Super Healthy</span>
                </p>
                <p className="flex-[1_0_0] min-h-px min-w-px relative w-[18.96vw]">
                  <span className="leading-[normal] text-[#b0b0b0]">Camilla</span>
                  <span className="leading-[normal]"> How Many Carbs Should You Eat for Weight Loss?</span>
                </p>
                <p className="flex-[1_0_0] min-h-px min-w-px relative w-[18.96vw]">
                  <span className="leading-[normal] text-[#b0b0b0]">Dailey</span>
                  <span className="leading-[normal]"> 22 Foods That Can Give You More Energy</span>
                </p>
              </div>
            </div>

            {/* Archives */}
            <div className="content-stretch flex flex-col gap-[1.98vw] items-start relative shrink-0">
              <div className="content-stretch flex flex-col gap-[0.42vw] items-start relative shrink-0">
                <p className="font-['Rufina'] font-bold leading-[2.5vw] relative shrink-0 text-[1.67vw] text-black w-[19.01vw]">Archives</p>
                <div className="h-0 relative shrink-0 w-[19.01vw]">
                  <div className="absolute inset-[-0.21vw_0_0_0]">
                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 365 4">
                      <line stroke="black" strokeDasharray="4 4" strokeWidth="4" x2="365" y1="2" y2="2" />
                    </svg>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col font-['Lato'] gap-[1.98vw] items-start leading-[1.4] relative shrink-0 text-[1.25vw] text-black tracking-[0.025vw]">
                <div className="content-stretch flex items-center justify-between relative shrink-0 w-[19.01vw]">
                  <p className="relative shrink-0">October 2021</p>
                  <p className="relative shrink-0">12</p>
                </div>
                <div className="content-stretch flex items-center justify-between relative shrink-0 w-[19.01vw]">
                  <p className="relative shrink-0">September 2021</p>
                  <p className="relative shrink-0">6</p>
                </div>
                <div className="content-stretch flex items-center justify-between relative shrink-0 w-[19.01vw]">
                  <p className="relative shrink-0">August 2021</p>
                  <p className="relative shrink-0">23</p>
                </div>
              </div>
            </div>

            {/* Recent Posted */}
            <div className="content-stretch flex flex-col gap-[1.98vw] items-start relative shrink-0 w-[19.06vw]">
              <div className="content-stretch flex flex-col gap-[0.42vw] items-start relative shrink-0">
                <p className="font-['Rufina'] font-bold leading-[2.5vw] relative shrink-0 text-[1.67vw] text-black w-[19.01vw]">Recent Posted</p>
                <div className="h-0 relative shrink-0 w-[19.01vw]">
                  <div className="absolute inset-[-0.21vw_0_0_0]">
                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 365 4">
                      <line stroke="black" strokeDasharray="4 4" strokeWidth="4" x2="365" y1="2" y2="2" />
                    </svg>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[1.67vw] items-start relative shrink-0 w-full">
                {/* Recent Post 1 */}
                <div className="content-stretch flex gap-[1.35vw] items-center relative shrink-0 w-full">
                  <div className="relative shrink-0 size-[4.27vw]">
                    <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage4} />
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] flex-col gap-[0.42vw] items-start min-h-px min-w-px relative">
                    <p className="font-['Rufina'] leading-[1.26] text-[1.04vw] text-black w-full">Vegan baked oatmeal with fresh berries</p>
                    <div className="content-stretch flex gap-[0.52vw] items-center relative shrink-0 w-full">
                      <p className="font-['Lato'] leading-[normal] relative shrink-0 text-[#b0b0b0] text-[0.73vw] tracking-[0.015vw]">Julie Christie</p>
                      <div className="relative shrink-0 size-[0.21vw]">
                        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 4">
                          <circle cx="2" cy="2" fill="#B0B0B0" r="2" />
                        </svg>
                      </div>
                      <p className="font-['Lato'] leading-[normal] relative shrink-0 text-[#b0b0b0] text-[0.73vw] tracking-[0.015vw]">October 17,2021</p>
                    </div>
                  </div>
                </div>

                {/* Recent Post 2 */}
                <div className="content-stretch flex gap-[1.35vw] items-center relative shrink-0 w-full">
                  <div className="relative shrink-0 size-[4.27vw]">
                    <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage5} />
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] flex-col gap-[0.42vw] items-start min-h-px min-w-px relative">
                    <p className="font-['Rufina'] leading-[1.26] text-[1.04vw] text-black w-full">Vegan baked oatmeal with fresh berries</p>
                    <div className="content-stretch flex gap-[0.52vw] items-center relative shrink-0 w-full">
                      <p className="font-['Lato'] leading-[normal] relative shrink-0 text-[#b0b0b0] text-[0.73vw] tracking-[0.015vw]">Julie Christie</p>
                      <div className="relative shrink-0 size-[0.21vw]">
                        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 4">
                          <circle cx="2" cy="2" fill="#B0B0B0" r="2" />
                        </svg>
                      </div>
                      <p className="font-['Lato'] leading-[normal] relative shrink-0 text-[#b0b0b0] text-[0.73vw] tracking-[0.015vw]">October 17,2021</p>
                    </div>
                  </div>
                </div>

                {/* Recent Post 3 */}
                <div className="content-stretch flex gap-[1.35vw] items-center relative shrink-0 w-full">
                  <div className="relative shrink-0 size-[4.27vw]">
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                      <img alt="" className="absolute h-[175.61%] left-[-4.88%] max-w-none top-[-54.13%] w-[117.07%]" src={imgImage6} />
                    </div>
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] flex-col gap-[0.42vw] items-start min-h-px min-w-px relative">
                    <p className="font-['Rufina'] leading-[1.26] text-[1.04vw] text-black w-full">Vegan baked oatmeal with fresh berries</p>
                    <div className="content-stretch flex gap-[0.52vw] items-center relative shrink-0 w-full">
                      <p className="font-['Lato'] leading-[normal] relative shrink-0 text-[#b0b0b0] text-[0.73vw] tracking-[0.015vw]">Julie Christie</p>
                      <div className="relative shrink-0 size-[0.21vw]">
                        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 4">
                          <circle cx="2" cy="2" fill="#B0B0B0" r="2" />
                        </svg>
                      </div>
                      <p className="font-['Lato'] leading-[normal] relative shrink-0 text-[#b0b0b0] text-[0.73vw] tracking-[0.015vw]">October 17,2021</p>
                    </div>
                  </div>
                </div>

                {/* Recent Post 4 */}
                <div className="content-stretch flex gap-[1.35vw] items-center relative shrink-0 w-full">
                  <div className="relative shrink-0 size-[4.27vw]">
                    <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage7} />
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] flex-col gap-[0.42vw] items-start min-h-px min-w-px relative">
                    <p className="font-['Rufina'] leading-[1.26] text-[1.04vw] text-black w-full">Vegan baked oatmeal with fresh berries</p>
                    <div className="content-stretch flex gap-[0.52vw] items-center relative shrink-0 w-full">
                      <p className="font-['Lato'] leading-[normal] relative shrink-0 text-[#b0b0b0] text-[0.73vw] tracking-[0.015vw]">Julie Christie</p>
                      <div className="relative shrink-0 size-[0.21vw]">
                        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 4">
                          <circle cx="2" cy="2" fill="#B0B0B0" r="2" />
                        </svg>
                      </div>
                      <p className="font-['Lato'] leading-[normal] relative shrink-0 text-[#b0b0b0] text-[0.73vw] tracking-[0.015vw]">October 17,2021</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Tags */}
            <div className="content-stretch flex flex-col gap-[1.98vw] items-start relative shrink-0 w-full">
              <div className="content-stretch flex flex-col gap-[0.42vw] items-start relative shrink-0">
                <p className="font-['Rufina'] font-bold leading-[2.5vw] relative shrink-0 text-[1.67vw] text-black w-[19.01vw]">Tags</p>
                <div className="h-0 relative shrink-0 w-[19.01vw]">
                  <div className="absolute inset-[-0.21vw_0_0_0]">
                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 365 4">
                      <line stroke="black" strokeDasharray="4 4" strokeWidth="4" x2="365" y1="2" y2="2" />
                    </svg>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[0.63vw] items-start relative shrink-0 w-full">
                <div className="content-stretch flex gap-[0.63vw] items-center relative shrink-0 w-full">
                  <div className="content-stretch flex items-center px-[1.04vw] py-[0.52vw] relative shrink-0">
                    <div aria-hidden="true" className="absolute border border-black border-solid inset-0 pointer-events-none" />
                    <p className="font-['Lato'] leading-[normal] relative shrink-0 text-[0.94vw] text-black tracking-[0.019vw]">Design</p>
                  </div>
                  <div className="content-stretch flex items-center px-[1.04vw] py-[0.52vw] relative shrink-0">
                    <div aria-hidden="true" className="absolute border border-black border-solid inset-0 pointer-events-none" />
                    <p className="font-['Lato'] leading-[normal] relative shrink-0 text-[0.94vw] text-black tracking-[0.019vw]">Photography</p>
                  </div>
                  <div className="content-stretch flex items-center px-[1.04vw] py-[0.52vw] relative shrink-0">
                    <div aria-hidden="true" className="absolute border border-black border-solid inset-0 pointer-events-none" />
                    <p className="font-['Lato'] leading-[normal] relative shrink-0 text-[0.94vw] text-black tracking-[0.019vw]">Images</p>
                  </div>
                </div>
                <div className="content-stretch flex gap-[0.63vw] items-center relative shrink-0">
                  <div className="content-stretch flex items-center px-[1.04vw] py-[0.52vw] relative shrink-0">
                    <div aria-hidden="true" className="absolute border border-black border-solid inset-0 pointer-events-none" />
                    <p className="font-['Lato'] leading-[normal] relative shrink-0 text-[0.94vw] text-black tracking-[0.019vw]">Video</p>
                  </div>
                  <div className="content-stretch flex items-center px-[1.04vw] py-[0.52vw] relative shrink-0">
                    <div aria-hidden="true" className="absolute border border-black border-solid inset-0 pointer-events-none" />
                    <p className="font-['Lato'] leading-[normal] relative shrink-0 text-[0.94vw] text-black tracking-[0.019vw]">Music</p>
                  </div>
                  <div className="content-stretch flex items-center px-[1.04vw] py-[0.52vw] relative shrink-0">
                    <div aria-hidden="true" className="absolute border border-black border-solid inset-0 pointer-events-none" />
                    <p className="font-['Lato'] leading-[normal] relative shrink-0 text-[0.94vw] text-black tracking-[0.019vw]">Travel</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}