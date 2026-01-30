import svgPaths from "../imports/svg-f4wlladbgp";
import imgImage from "figma:asset/795cb8d2aabeaf2c64de05359ea23a321e0384d6.png";
import { useNavigation, type Page } from "../App";

interface NavigationMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function NavigationMenu({ isOpen, onClose }: NavigationMenuProps) {
  const { navigateTo } = useNavigation();

  if (!isOpen) return null;

  const handleNavigate = (page: Page) => {
    navigateTo(page);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50">
      {/* Background Image */}
      <div className="absolute inset-0 overflow-hidden rotate-180 scale-y-[-1]">
        <img 
          alt="" 
          className="w-full h-full object-cover" 
          src={imgImage} 
        />
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-[#233000] opacity-80" />

      {/* Content */}
      <div className="relative w-full h-full">
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute left-[2.4vw] top-[1.77vw] w-[4.38vw] h-[3.28vw]"
          aria-label="Close menu"
        >
          <svg className="w-full h-full" fill="none" viewBox="0 0 84 63">
            <path d={svgPaths.p1dd83400} fill="black" />
          </svg>
        </button>

        {/* Navigation Items */}
        <nav className="absolute left-[15.63vw] top-[11.56vw] flex flex-col gap-[1.46vw]">
          {/* Home */}
          <button onClick={() => handleNavigate("home")} className="flex flex-col gap-[0.63vw] text-left">
            <div className="flex gap-[0.73vw] items-center">
              <div className="w-[0.63vw] h-[0.63vw]">
                <svg className="w-full h-full" viewBox="0 0 12 12" fill="none">
                  <circle cx="6" cy="6" r="6" fill="white" />
                </svg>
              </div>
              <p className="font-['Rufina'] font-bold text-[3.44vw] text-white uppercase leading-none">
                Home
              </p>
            </div>
          </button>

          {/* Menu */}
          <button onClick={() => handleNavigate("menu")} className="flex flex-col gap-[0.63vw] text-left">
            <div className="flex gap-[0.73vw] items-center">
              <div className="w-[0.63vw] h-[0.63vw]">
                <svg className="w-full h-full" viewBox="0 0 12 12" fill="none">
                  <circle cx="6" cy="6" r="6" fill="white" />
                </svg>
              </div>
              <p className="font-['Rufina'] font-bold text-[3.44vw] text-white uppercase leading-none">
                Menu
              </p>
            </div>
          </button>

          {/* Blogs */}
          <div className="flex flex-col gap-[0.63vw] text-left">
            <div className="flex gap-[0.73vw] items-center">
              <div className="w-[0.63vw] h-[0.63vw]">
                <svg className="w-full h-full" viewBox="0 0 12 12" fill="none">
                  <circle cx="6" cy="6" r="6" fill="#9CAA00" />
                </svg>
              </div>
              <p className="font-['Rufina'] font-bold text-[3.44vw] text-[#9caa00] uppercase leading-none">
                Blogs
              </p>
            </div>
            <div className="flex flex-col gap-[0.31vw] pl-[2.08vw] font-['Rufina'] text-white text-[1.25vw]">
              <button onClick={() => handleNavigate("blogs")} className="text-left hover:text-[#9caa00] transition-colors">
                1 Column
              </button>
              <button onClick={() => handleNavigate("blogs-two-columns")} className="text-left hover:text-[#9caa00] transition-colors">
                2 Columns
              </button>
              <button onClick={() => handleNavigate("blogs-sidebar")} className="text-left hover:text-[#9caa00] transition-colors">
                Sidebar Post
              </button>
            </div>
          </div>

          {/* About */}
          <button onClick={() => handleNavigate("about")} className="flex flex-col gap-[0.63vw] text-left">
            <div className="flex gap-[0.73vw] items-center">
              <div className="w-[0.63vw] h-[0.63vw]">
                <svg className="w-full h-full" viewBox="0 0 12 12" fill="none">
                  <circle cx="6" cy="6" r="6" fill="white" />
                </svg>
              </div>
              <p className="font-['Rufina'] font-bold text-[3.44vw] text-white uppercase leading-none">
                About
              </p>
            </div>
          </button>

          {/* Contact */}
          <button onClick={() => handleNavigate("contact")} className="flex flex-col gap-[0.63vw] text-left">
            <div className="flex gap-[0.73vw] items-center">
              <div className="w-[0.63vw] h-[0.63vw]">
                <svg className="w-full h-full" viewBox="0 0 12 12" fill="none">
                  <circle cx="6" cy="6" r="6" fill="white" />
                </svg>
              </div>
              <p className="font-['Rufina'] font-bold text-[3.44vw] text-white uppercase leading-none">
                Contact
              </p>
            </div>
          </button>
        </nav>

        {/* Contact Widget */}
        <div className="absolute right-[25.16vw] top-[28.96vw] w-[15.47vw] flex flex-col gap-[1.98vw]">
          {/* Title */}
          <div className="flex flex-col gap-[0.42vw]">
            <p className="font-['Rufina'] font-bold text-white text-[1.67vw] leading-[2.5vw] w-[19.01vw]">
              Contact
            </p>
            <svg className="w-full h-[0.21vw]" viewBox="0 0 297 4" fill="none">
              <line x1="0" y1="2" x2="297" y2="2" stroke="white" strokeWidth="4" strokeDasharray="4 4" />
            </svg>
          </div>

          {/* Phone & Email */}
          <div className="font-['Lato'] text-white text-[0.94vw] leading-[1.3] tracking-[0.019vw]">
            <p>+86 852 346 000</p>
            <p>info@foodzero.com</p>
          </div>

          {/* Address */}
          <div className="font-['Lato'] text-white text-[0.94vw] leading-[1.3] tracking-[0.019vw]">
            <p>1959 Sepulveda Blvd.</p>
            <p>Culver City, CA, 90230</p>
          </div>

          {/* Social Icons */}
          <div className="flex gap-[0.94vw]">
            <button aria-label="Instagram" className="w-[1.46vw] h-[1.46vw]">
              <svg className="w-full h-full" viewBox="0 0 28 28" fill="none">
                <path d={svgPaths.p23c1a580} fill="white" />
              </svg>
            </button>
            <button aria-label="Twitter" className="w-[1.46vw] h-[1.15vw]">
              <svg className="w-full h-full" viewBox="0 0 28 22" fill="none">
                <path d={svgPaths.p182d1b00} fill="white" />
              </svg>
            </button>
            <button aria-label="Facebook" className="w-[1.35vw] h-[1.35vw]">
              <svg className="w-full h-full" viewBox="0 0 26 26" fill="none">
                <path d={svgPaths.p2bbb3600} fill="white" />
              </svg>
            </button>
            <button aria-label="YouTube" className="w-[1.46vw] h-[1.15vw]">
              <svg className="w-full h-full" viewBox="0 0 28 22" fill="none">
                <path d={svgPaths.p1eb1b640} fill="white" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}