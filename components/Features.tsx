import svgPaths from "../imports/svg-s4gcmstkjy";

interface FeatureItemProps {
  iconPath: string;
  title: string;
  description: string;
  position: "left" | "center" | "right";
}

function FeatureItem({ iconPath, title, description, position }: FeatureItemProps) {
  const leftPosition = 
    position === "left" ? "calc(16.67% + 3.75vw)" :
    position === "center" ? "50%" :
    "calc(83.33% - 3.75vw)";

  return (
    <div 
      className="absolute flex flex-col items-center gap-[2.03vw] w-[26.46vw]" 
      style={{ 
        left: leftPosition,
        top: "calc(50% + 0.44vw)",
        transform: "translate(-50%, -50%)"
      }}
    >
      <div className="w-[13.54vw] h-[13.54vw]">
        <svg className="w-full h-full" viewBox="0 0 260 260" fill="none">
          <circle cx="130" cy="130" r="130" fill="#EBF0E4" />
          <path d={iconPath} fill="black" />
        </svg>
      </div>
      <h3 className="font-['Rufina'] font-bold text-[2.5vw] leading-[3.33vw] text-black text-center whitespace-nowrap">
        {title}
      </h3>
      <p className="font-['Lato'] text-[1.25vw] leading-[1.4] tracking-[0.025vw] text-[#4d4d4d] text-center whitespace-nowrap">
        {description}
      </p>
    </div>
  );
}

export function Features() {
  return (
    <section className="relative w-full bg-white overflow-hidden" style={{ height: "45.16vw" }}>
      <FeatureItem
        position="left"
        iconPath={svgPaths.p12c54380}
        title="Premium Quality"
        description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Neque congue arcu"
      />
      <FeatureItem
        position="center"
        iconPath={svgPaths.p36662480}
        title="Seasonal Vegetables"
        description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Neque congue arcu"
      />
      <FeatureItem
        position="right"
        iconPath={svgPaths.p76fc100}
        title="Fresh Fruit"
        description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Neque congue arcu"
      />
    </section>
  );
}