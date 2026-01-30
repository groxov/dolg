import svgPaths from "../imports/svg-s4gcmstkjy";
import imgImage4 from "figma:asset/52eff560286f12ad7657e35bab407aa59be35169.png";
import imgImage5 from "figma:asset/278120538202388f21efa4caaa0a9adec7dd2dc3.png";
import imgImage6 from "figma:asset/9ce271a311fbf026d7a1537a090dd25bd572f1f2.png";

interface CategoryCardProps {
  image: string;
  title: string;
  position: "left" | "center" | "right";
}

function CategoryCard({ image, title, position }: CategoryCardProps) {
  const leftPosition = 
    position === "left" ? "calc(16.67% + 3.75vw)" :
    position === "center" ? "50%" :
    "calc(83.33% - 3.75vw)";

  return (
    <div 
      className="absolute w-[26.46vw] h-[36.98vw] overflow-hidden cursor-pointer" 
      style={{ 
        left: leftPosition,
        top: "calc(50% + 10.63vw)",
        transform: "translate(-50%, -50%)"
      }}
    >
      <img alt="" className="w-full h-full object-cover" src={image} />
      
      {/* Gradient Overlay */}
      <div 
        className="absolute inset-x-0 top-0 h-[8.33vw]" 
        style={{ 
          backgroundImage: "linear-gradient(179.239deg, rgba(35, 48, 0, 0.2) 2.023%, rgba(35, 48, 0, 0) 97.977%)" 
        }} 
      />
      
      {/* Title */}
      <h3 className="absolute top-[2.5vw] left-[2.08vw] font-['Rufina'] font-bold text-[2.5vw] leading-[3.33vw] text-[#233000]">
        {title}
      </h3>
      
      {/* Arrow Icon */}
      <div className="absolute top-[2.55vw] left-[21.46vw] w-[2.5vw] h-[1.46vw]">
        <svg className="w-full h-full" viewBox="0 0 48 28" fill="none">
          <path d={svgPaths.p294bb340} fill="#233000" />
        </svg>
      </div>
    </div>
  );
}

export function Category() {
  return (
    <section className="relative w-full bg-white overflow-hidden" style={{ height: "72.6vw" }}>
      {/* Heading */}
      <div 
        className="absolute flex flex-col items-center gap-[0.94vw] text-center w-[57.34vw]" 
        style={{ 
          left: "calc(50% - 0.03vw)",
          top: "calc(50% - 22.03vw)",
          transform: "translate(-50%, -50%)"
        }}
      >
        <h2 className="font-['Rufina'] font-bold text-[5.625vw] leading-[6.25vw] text-black">
          Calories Energy Balance
        </h2>
        <p className="font-['Lato'] text-[1.25vw] leading-[1.4] tracking-[0.025vw] text-[#4d4d4d]">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>
      </div>

      {/* Categories */}
      <CategoryCard position="left" image={imgImage4} title="Starters" />
      <CategoryCard position="center" image={imgImage5} title="Mains" />
      <CategoryCard position="right" image={imgImage6} title="Soups" />
    </section>
  );
}