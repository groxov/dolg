import imgImage3 from "figma:asset/ce0b3acfc0d9388caade32a3d346d110e813588e.png";

interface PriceItemProps {
  price: string;
  title: string;
  description: string;
}

function PriceItem({ price, title, description }: PriceItemProps) {
  return (
    <div className="flex flex-col gap-[1.25vw] w-full">
      <div className="flex flex-col gap-[0.625vw]">
        <p className="font-['Rufina'] font-bold text-[2.5vw] leading-[3.33vw] text-black text-right">
          {price}
        </p>
        <svg className="w-full h-[0.21vw]" viewBox="0 0 792 4" preserveAspectRatio="none">
          <line stroke="black" strokeDasharray="4 4" strokeMiterlimit="10.4714" strokeWidth="4" x2="792" y1="2" y2="2" />
        </svg>
      </div>
      <h3 className="font-['Rufina'] font-bold text-[3.54vw] leading-[4.38vw] text-black">
        {title}
      </h3>
      <p className="font-['Lato'] text-[1.25vw] leading-[1.4] tracking-[0.025vw] text-[#4d4d4d]">
        {description}
      </p>
    </div>
  );
}

export function Menu() {
  return (
    <section className="relative w-full bg-white overflow-hidden" style={{ height: "74.69vw" }}>
      {/* Background Image */}
      <div 
        className="absolute w-[64.2vw] h-[49.28vw] opacity-60" 
        style={{ 
          left: "calc(50% + 3.75vw)", 
          top: "-15.89vw",
          transform: "rotate(244.52deg)"
        }}
      >
        <img alt="" className="absolute h-[159.83%] left-0 top-[-10.2%] w-full object-cover" src={imgImage3} />
      </div>

      {/* Heading */}
      <div className="absolute left-[7.19vw] top-[9.17vw] w-[27.71vw] flex flex-col gap-[0.94vw]">
        <h2 className="font-['Rufina'] font-bold text-[5.625vw] leading-[6.25vw] text-black">
          Our Menu
        </h2>
        <p className="font-['Lato'] text-[1.25vw] leading-[1.4] tracking-[0.025vw] text-[#4d4d4d]">
          This is a section of your menu. Give your section a brief description
        </p>
      </div>

      {/* Price Items */}
      <div className="absolute left-[7.19vw] top-[28.13vw] w-[41.25vw]">
        <PriceItem 
          price="$20" 
          title="Deep Sea Snow White Cod Fillet" 
          description="Lorem ipsum dolor sit amet, consectetur adipiscing elit." 
        />
      </div>

      <div className="absolute top-[28.13vw] w-[41.25vw]" style={{ left: "calc(50% + 1.56vw)" }}>
        <PriceItem 
          price="$22" 
          title="Steak With Rosemary Butter" 
          description="Lorem ipsum dolor sit amet, consectetur adipiscing elit." 
        />
      </div>

      <div className="absolute left-[7.19vw] top-[50.73vw] w-[41.25vw]">
        <PriceItem 
          price="$18" 
          title="Cucumber Salad" 
          description="Lorem ipsum dolor sit amet, consectetur adipiscing elit." 
        />
      </div>

      <div className="absolute top-[50.73vw] w-[41.25vw]" style={{ left: "calc(50% + 1.56vw)" }}>
        <PriceItem 
          price="$90" 
          title="Natural Wine Pairing" 
          description="Lorem ipsum dolor sit amet, consectetur adipiscing elit." 
        />
      </div>
    </section>
  );
}