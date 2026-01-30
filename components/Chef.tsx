import svgPaths from "../imports/svg-s4gcmstkjy";
import imgManInBlackCrewNeckTShirtEating1 from "figma:asset/537155514efa08fd41a39e5fb9d2df17c763f1b6.png";
import imgBrownWoodenRoundPlateWithFood1 from "figma:asset/eeba564e5ba96670b192eae720ca4cddb9a20c55.png";

export function Chef() {
  return (
    <section className="relative w-full bg-[#ebf0e4] overflow-hidden" style={{ height: "58.85vw" }}>
      {/* Decorative Leaf - Top Left */}
      <div 
        className="absolute w-[26.53vw] h-[26.58vw]" 
        style={{ 
          left: "calc(25% - 10.64vw)", 
          top: "3.7vw",
          transform: "translate(-50%, 0) rotate(213.149deg) scaleY(-1)"
        }}
      >
        <svg className="w-full h-full" viewBox="0 0 366.517 373.08" fill="none">
          <path d={svgPaths.p2329db00} stroke="black" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      {/* Decorative Leaf - Bottom Right */}
      <div 
        className="absolute w-[31.39vw] h-[31.61vw]" 
        style={{ 
          left: "calc(75% + 5.59vw)", 
          top: "31.25vw",
          transform: "translate(-50%, 0) rotate(336.688deg)"
        }}
      >
        <svg className="w-full h-full" viewBox="0 0 457.093 465.283" fill="none">
          <path d={svgPaths.p15a1d300} stroke="black" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      {/* Images Container */}
      <div className="absolute left-[7.14vw] top-[12.19vw] w-[48.7vw] h-[48.59vw]">
        {/* Main Chef Image */}
        <div className="absolute left-[0.94vw] top-0 w-[48.7vw] h-[48.59vw] shadow-[0px_0px_40px_0px_rgba(0,0,0,0.2)] overflow-hidden">
          <img alt="" className="w-full h-full object-cover" src={imgManInBlackCrewNeckTShirtEating1} />
        </div>
        
        {/* Plate Image */}
        <div 
          className="absolute left-[0.52vw] top-[1.37vw] w-[24.7vw] h-[43.89vw] overflow-hidden" 
          style={{ transform: "rotate(-1.085deg) skewX(-0.106deg)" }}
        >
          <img alt="" className="w-full h-full object-cover" src={imgBrownWoodenRoundPlateWithFood1} />
        </div>
      </div>

      {/* Text Content */}
      <div 
        className="absolute w-[33.8vw] flex flex-col gap-[0.94vw]" 
        style={{ 
          left: "calc(75% + 0.91vw)", 
          top: "11.56vw",
          transform: "translateX(-50%)"
        }}
      >
        <h2 className="font-['Rufina'] font-bold text-[5.625vw] leading-[6.25vw] text-black">
          Excellent cook
        </h2>
        <p className="font-['Lato'] text-[1.25vw] leading-[1.4] tracking-[0.025vw] text-[#4d4d4d]">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Purus lorem id penatibus imperdiet. Turpis egestas ultricies purus auctor tincidunt lacus nunc.
        </p>
      </div>
    </section>
  );
}