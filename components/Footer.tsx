import svgPaths from "../imports/svg-s4gcmstkjy";

export function Footer() {
  return (
    <footer className="relative w-full bg-[#233000] border-2 border-black overflow-hidden" style={{ height: "34.95vw" }}>
      {/* Logo */}
      <div className="absolute left-[7.08vw] top-[8.33vw] font-['Rufina'] font-bold text-[3.54vw] leading-normal text-white">
        <p className="m-0">Food</p>
        <p className="m-0">Zero.</p>
      </div>

      {/* Contact Section */}
      <div className="absolute left-[29.27vw] top-[6.77vw] flex flex-col gap-[2.08vw]">
        <h3 className="font-['Rufina'] font-bold text-[1.67vw] leading-[2.5vw] text-white">
          Contact
        </h3>
        <div className="font-['Lato'] text-[0.94vw] leading-[1.39] tracking-[0.019vw] text-white">
          <p className="m-0">+1+86 852 346 000</p>
          <p className="m-0">info@foodzero.com</p>
        </div>
        <div className="font-['Lato'] text-[0.94vw] leading-[1.39] tracking-[0.019vw] text-white">
          <p className="m-0">1959 Sepulveda Blvd.</p>
          <p className="m-0">Culver City, CA, 90230</p>
        </div>
      </div>

      {/* Newsletter Section */}
      <div className="absolute left-[51.46vw] top-[6.77vw] flex flex-col">
        <h3 
          className="font-['Rufina'] font-bold text-[1.67vw] leading-[2.5vw] text-white mb-[4.06vw]"
          style={{ transform: "translateY(-50%)", top: "2.5vw", position: "relative" }}
        >
          Never Miss a Recipe
        </h3>
        <p 
          className="font-['Lato'] text-[0.73vw] leading-normal tracking-[0.015vw] text-white mb-[4.06vw]"
          style={{ transform: "translateY(-50%)", top: "6.77vw", position: "relative" }}
        >
          Join our subscribers and get best recipe delivered each week!
        </p>
        
        {/* Subscribe Form */}
        <div className="flex gap-0 w-[41.25vw]">
          <input
            type="email"
            placeholder="Email Address"
            className="flex-1 bg-transparent border-2 border-white px-[2.08vw] py-[1.56vw] font-['Lato'] text-[1.25vw] leading-[1.4] tracking-[0.025vw] text-white placeholder:text-white outline-none h-[5vw]"
          />
          <button className="bg-[#5e6600] px-[2.4vw] py-[1.04vw] font-['Rufina'] font-bold text-[1.67vw] leading-[2.5vw] text-white whitespace-nowrap">
            Subscribe
          </button>
        </div>
      </div>

      {/* Social Icons */}
      <div className="absolute left-[81.35vw] top-[29.17vw] flex gap-[1.46vw]">
        <button aria-label="Instagram">
          <svg className="w-[1.46vw] h-[1.46vw]" viewBox="0 0 28 28" fill="none">
            <path d={svgPaths.p23c1a580} fill="white" />
          </svg>
        </button>
        <button aria-label="Twitter">
          <svg className="w-[1.46vw] h-[1.15vw]" viewBox="0 0 28 22" fill="none">
            <path d={svgPaths.p182d1b00} fill="white" />
          </svg>
        </button>
        <button aria-label="Facebook">
          <svg className="w-[1.35vw] h-[1.35vw]" viewBox="0 0 26 26" fill="none">
            <path d={svgPaths.p2bbb3600} fill="white" />
          </svg>
        </button>
        <button aria-label="YouTube">
          <svg className="w-[1.46vw] h-[1.15vw]" viewBox="0 0 28 22" fill="none">
            <path d={svgPaths.p1eb1b640} fill="white" />
          </svg>
        </button>
      </div>

      {/* Divider */}
      <div className="absolute left-0 top-[25.94vw] w-full h-[0.1vw]">
        <svg className="w-full h-full" viewBox="0 0 1920 2" preserveAspectRatio="none">
          <line stroke="white" strokeDasharray="4 4" strokeWidth="2" x2="1920" y1="1" y2="1" />
        </svg>
      </div>

      {/* Copyright */}
      <p className="absolute left-[7.08vw] top-[28.96vw] font-['Lato'] text-[1.25vw] leading-[2.03vw] tracking-[0.025vw] text-white h-[2.03vw]">
        © 2020 Zero Inc. All rights Reserved
      </p>
    </footer>
  );
}