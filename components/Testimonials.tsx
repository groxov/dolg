import svgPaths from "../imports/svg-s4gcmstkjy";
import imgAvatar2 from "figma:asset/63c3c51178e9793d63d070572656b6ed2ed4e29e.png";

export function Testimonials() {
  return (
    <section className="relative w-full bg-white overflow-hidden" style={{ height: "37.03vw" }}>
      {/* Quote Background */}
      <div className="absolute left-[72.03vw] top-[6.15vw] w-[14.69vw] h-[12.19vw] opacity-48">
        <svg className="w-full h-full" viewBox="0 0 282 234" fill="none">
          <path d={svgPaths.p215300f0} fill="#EBF0E4" />
        </svg>
      </div>

      {/* Quote */}
      <p className="absolute left-[12.81vw] top-[6.15vw] w-[65.73vw] font-['Rufina'] font-bold text-[2.5vw] leading-[3.33vw] text-black">
        " Lorem ipsum dolor sit amet, consectetur adipiscing elit. Purus lorem id penatibus imperdiet. Turpis egestas ultricies purus  Lorem ipsum dolor sit amet.
      </p>

      {/* Client Info */}
      <div className="absolute left-[12.81vw] top-[20.63vw] flex items-center gap-[3.13vw]">
        <div className="w-[8.85vw] h-[8.85vw] overflow-hidden rounded-full">
          <img alt="" className="w-full h-full object-cover" src={imgAvatar2} />
        </div>
        <div className="flex flex-col gap-[0.31vw]">
          <h4 className="font-['Rufina'] font-bold text-[1.67vw] leading-[2.5vw] text-black">
            John Doe
          </h4>
          <p className="font-['Lato'] text-[0.94vw] leading-normal tracking-[0.019vw] text-[#4d4d4d]">
            Bloger
          </p>
        </div>
      </div>

      {/* Pagination */}
      <div className="absolute left-[75.68vw] bottom-[10.73vw] flex items-center gap-[2.08vw]">
        <button aria-label="Previous">
          <svg className="w-[2.5vw] h-[1.46vw]" viewBox="0 0 48 28" fill="none">
            <path d={svgPaths.p557e500} fill="#233000" />
          </svg>
        </button>
        
        <span className="font-['Rufina'] font-bold text-[1.67vw] leading-[2.5vw] text-black">
          2 / 3
        </span>
        
        <button aria-label="Next">
          <svg className="w-[2.5vw] h-[1.46vw]" viewBox="0 0 48 28" fill="none">
            <path d={svgPaths.p294bb340} fill="#233000" />
          </svg>
        </button>
      </div>
    </section>
  );
}