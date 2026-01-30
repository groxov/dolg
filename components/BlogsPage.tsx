import svgPaths from "../imports/svg-dn7nn0iy9z";
import imgImage from "figma:asset/4cda77a26f7a5e90b9082a643119f8195fac5665.png";
import imgAvatar from "figma:asset/3fc17b746a3b49e2fbd1815988ae256b2d3af7b4.png";
import imgImage1 from "figma:asset/e3c42916cbf64212c40544839baa050f0b84a93a.png";
import imgAvatar1 from "figma:asset/83d4570e4079b5971308ba634466f2d082c8c896.png";
import imgImage2 from "figma:asset/499146bfe91cd47ae93cc8c80728627ce40947f8.png";
import imgAvatar2 from "figma:asset/10d651824101375aaf114928dd95e3db497df5c3.png";
import imgImage3 from "figma:asset/0caa3d982c80c21565ffc5a90d1c11e0a2f5d912.png";
import imgAvatar3 from "figma:asset/76cdc23c4dd4dc9b9bff49e26439a4415897b8c5.png";
import imgImage4 from "figma:asset/5f6cb4754f308c4b22f2bca12c6d7974503cabf9.png";
import imgAvatar4 from "figma:asset/dde3560acb427b25531f1af93ecd95e4d721ad77.png";
import imgImage5 from "figma:asset/1f4967dd49ec6a8f451965cff6165df06529263a.png";
import { useState } from "react";
import { NavigationMenu } from "./NavigationMenu";
import { Footer } from "./Footer";

interface BlogPost {
  image: string;
  category: string;
  title: string;
  author: string;
  date: string;
  time: string;
  comments: string;
  avatar: string;
  excerpt: string;
}

const blogPosts: BlogPost[] = [
  {
    image: imgImage1,
    category: "Fashion",
    title: "Fruit and vegetables and protection against diseases",
    author: "Julie Christie",
    date: "October 17,2021",
    time: "3:33 pm",
    comments: "2 comments",
    avatar: imgAvatar,
    excerpt: "Lorem ipsum dolor sit amet, consectetur adipiscing elit."
  },
  {
    image: imgImage2,
    category: "Fashion",
    title: "Asparagus Spring Salad with Rocket, Goat's Cheese",
    author: "Dianne Russell",
    date: "October 17,2021",
    time: "3:33 pm",
    comments: "2 comments",
    avatar: imgAvatar1,
    excerpt: "Lorem ipsum dolor sit amet, consectetur adipiscing elit."
  },
  {
    image: imgImage3,
    category: "Fashion",
    title: "7 Reasons to Start Your Day With Lemon Water",
    author: "Jenifier Lopez",
    date: "October 17,2021",
    time: "3:33 pm",
    comments: "2 comments",
    avatar: imgAvatar2,
    excerpt: "Lorem ipsum dolor sit amet, consectetur adipiscing elit."
  },
  {
    image: imgImage4,
    category: "Fashion",
    title: "Three Ideas for Cooking Goat Meat at Home",
    author: "Theresa Webb",
    date: "October 17,2021",
    time: "3:33 pm",
    comments: "2 comments",
    avatar: imgAvatar3,
    excerpt: "Lorem ipsum dolor sit amet, consectetur adipiscing elit."
  },
  {
    image: imgImage5,
    category: "Fashion",
    title: "12 Sparkling Wines We're Loving This Summer",
    author: "Leslie Alexander",
    date: "October 17,2021",
    time: "3:33 pm",
    comments: "2 comments",
    avatar: imgAvatar4,
    excerpt: "Lorem ipsum dolor sit amet, consectetur adipiscing elit."
  }
];

export function BlogsPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="w-full bg-white">
      {/* Navigation Menu Overlay */}
      <NavigationMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />

      {/* Header Section */}
      <header className="relative w-full h-[44.27vw] overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 overflow-hidden">
            <img 
              alt="" 
              className="w-full h-full object-cover" 
              src={imgImage} 
            />
          </div>
          <div className="absolute inset-0 bg-[rgba(0,0,0,0.34)]" />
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
            className="absolute text-white text-[1.35vw] font-['Inter'] font-normal leading-[1.4]"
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
        <div className="absolute left-[16.04vw] top-[19.17vw] z-10 w-[67.92vw] text-center">
          <h1 className="font-['Rufina'] font-bold text-white text-[5.63vw] leading-[6.25vw] mb-[1.67vw]">
            Blog List - One Column
          </h1>
          <p className="font-['Lato'] text-white text-[1.25vw] leading-[1.4] tracking-[0.025vw]">
            It is easy way to create your beatiful blog for daily
          </p>
        </div>
      </header>

      {/* Breadcrumbs */}
      <div className="w-full py-[3.13vw] bg-white">
        <div className="max-w-[94.27vw] mx-auto">
          <div className="flex items-center gap-[0.52vw] font-['Lato'] text-[1.25vw] leading-[1.4] tracking-[0.025vw]">
            <span className="text-[#a6a6a6]">Home</span>
            <svg className="w-[0.52vw] h-[0.94vw]" viewBox="0 0 10 18" fill="none">
              <path d="M1 1L9 9L1 17" stroke="#A6A6A6" strokeWidth="2"/>
            </svg>
            <span className="text-black">Blog List - One Column</span>
          </div>
        </div>
      </div>

      {/* Blog Posts Section */}
      <section className="w-full bg-white py-[5.21vw]">
        <div className="max-w-[85.63vw] mx-auto">
          <div className="flex flex-col gap-[5.21vw]">
            {blogPosts.map((post, index) => (
              <article key={index} className="relative bg-white h-[41.25vw] w-full">
                {/* Image - Left Square */}
                <div className="absolute left-0 top-0 w-[41.25vw] h-[41.25vw]">
                  <img 
                    alt="" 
                    className="w-full h-full object-cover" 
                    src={post.image} 
                  />
                  
                  {/* Category Badge on Image */}
                  <div className="absolute left-[29.95vw] top-[0.63vw] bg-[#5e6600] px-[1.56vw] py-[0.52vw] shadow-[1px_1px_12px_0px_rgba(0,0,0,0.08)]">
                    <p className="font-['Rufina'] font-bold text-white text-[1.35vw] leading-[2.5vw] m-0">
                      {post.category}
                    </p>
                  </div>
                </div>

                {/* Content - Right Side */}
                <div className="absolute left-[47.4vw] top-[9.9vw]">
                  {/* Metadata */}
                  <div className="flex items-center gap-[0.73vw] mb-[5.57vw]">
                    <img 
                      alt="" 
                      className="w-[3.13vw] h-[3.13vw] rounded-full object-cover shadow-[1px_1px_12px_0px_rgba(0,0,0,0.08)]" 
                      src={post.avatar} 
                    />
                    <p className="font-['Lato'] text-[0.94vw] leading-[1.4] tracking-[0.019vw] text-[#5e6600]">
                      {post.author}
                    </p>
                    <svg className="w-[0.21vw] h-[0.21vw]" viewBox="0 0 4 4" fill="none">
                      <circle cx="2" cy="2" r="2" fill="#5E6600"/>
                    </svg>
                    <p className="font-['Lato'] text-[0.94vw] leading-[1.4] tracking-[0.019vw] text-[#5e6600]">
                      {post.date}
                    </p>
                    <svg className="w-[0.21vw] h-[0.21vw]" viewBox="0 0 4 4" fill="none">
                      <circle cx="2" cy="2" r="2" fill="#5E6600"/>
                    </svg>
                    <p className="font-['Lato'] text-[0.94vw] leading-[1.4] tracking-[0.019vw] text-[#5e6600]">
                      {post.time}
                    </p>
                    <svg className="w-[0.21vw] h-[0.21vw]" viewBox="0 0 4 4" fill="none">
                      <circle cx="2" cy="2" r="2" fill="#5E6600"/>
                    </svg>
                    <p className="font-['Lato'] text-[0.94vw] leading-[1.4] tracking-[0.019vw] text-[#5e6600]">
                      {post.comments}
                    </p>
                  </div>

                  {/* Title */}
                  <h2 className="font-['Rufina'] font-bold text-[2.5vw] leading-[3.33vw] text-black mb-[0.94vw] w-[33.59vw]">
                    {post.title}
                  </h2>

                  {/* Divider Line - Dashed */}
                  <div className="w-[33.59vw] mb-[0.94vw]">
                    <svg className="w-full h-[0.21vw]" preserveAspectRatio="none" viewBox="0 0 645 4" fill="none">
                      <line x1="0" y1="2" x2="645" y2="2" stroke="black" strokeWidth="4" strokeDasharray="4 4"/>
                    </svg>
                  </div>

                  {/* Excerpt */}
                  <p className="font-['Lato'] font-bold text-[1.15vw] leading-[1.4] tracking-[0.023vw] text-[#4d4d4d] mb-[0.94vw] w-[33.59vw]">
                    {post.excerpt}
                  </p>

                  {/* Read More */}
                  <button className="flex items-center gap-[0.52vw]">
                    <p className="font-['Lato'] text-[1.25vw] leading-[1.4] tracking-[0.025vw] text-black m-0">
                      Read More
                    </p>
                    <svg className="w-[2.5vw] h-[1.46vw]" viewBox="0 0 48 28" fill="none">
                      <path d={svgPaths.p294bb340} fill="#233000"/>
                    </svg>
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Load More Button */}
          <div className="flex justify-center mt-[7.29vw]">
            <button className="border-2 border-black px-[2.4vw] py-[1.04vw] font-['Rufina'] font-bold text-[1.67vw] text-black">
              Load More
            </button>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="relative w-full bg-[#233000] py-[7.29vw] overflow-hidden">
        <div className="max-w-[94.27vw] mx-auto">
          <div className="flex justify-between items-start">
            {/* Left - Logo and Copyright */}
            <div className="w-[18.75vw]">
              <div className="border-2 border-white px-[1.25vw] py-[0.73vw] inline-block mb-[2.08vw]">
                <p className="font-['Rufina'] font-bold text-white text-[2.5vw] leading-[3.13vw] m-0">
                  FoodZero
                </p>
              </div>
              <p className="font-['Lato'] text-white text-[1.04vw] leading-[1.4] tracking-[0.021vw]">
                © 2022 FoodZero. All rights Reserved.
              </p>
            </div>

            {/* Center - Contact Info */}
            <div>
              <h3 className="font-['Lato'] font-bold text-[1.25vw] leading-[1.4] tracking-[0.025vw] text-white mb-[1.04vw]">
                Contact
              </h3>
              <div className="font-['Lato'] text-[1.04vw] leading-[1.4] tracking-[0.021vw] text-white space-y-[0.52vw]">
                <p>+1+86 852 346 000</p>
                <p>info@foodzero.com</p>
                <p>1959 Sepulveda Blvd.<br/>Culver City, CA, 90230</p>
              </div>
            </div>

            {/* Right - Newsletter and Social */}
            <div className="w-[25vw]">
              <h3 className="font-['Lato'] font-bold text-[1.25vw] leading-[1.4] tracking-[0.025vw] text-white mb-[1.04vw]">
                Never Miss a Recipe
              </h3>
              <div className="flex gap-[1.04vw] mb-[2.08vw]">
                <input 
                  type="email" 
                  placeholder="Email Address"
                  className="flex-1 bg-transparent border-2 border-white px-[1.04vw] py-[0.83vw] text-white placeholder-white font-['Lato'] text-[1.04vw]"
                />
                <button className="bg-[#68773d] border-2 border-white px-[1.56vw] py-[0.83vw] text-white font-['Lato'] font-bold text-[1.04vw]">
                  Subscribe
                </button>
              </div>
              <p className="font-['Lato'] text-[0.83vw] leading-[1.4] tracking-[0.017vw] text-white mb-[1.56vw]">
                Join over 1,000+ people
              </p>
              <div className="flex gap-[1.04vw]">
                <a href="#" className="text-white hover:text-gray-300">
                  <svg className="w-[1.25vw] h-[1.25vw]" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>
                  </svg>
                </a>
                <a href="#" className="text-white hover:text-gray-300">
                  <svg className="w-[1.25vw] h-[1.25vw]" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/>
                  </svg>
                </a>
                <a href="#" className="text-white hover:text-gray-300">
                  <svg className="w-[1.25vw] h-[1.25vw]" viewBox="0 0 24 24" fill="currentColor">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                    <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" fill="none" stroke="#233000" strokeWidth="2"/>
                    <circle cx="17.5" cy="6.5" r="1.5"/>
                  </svg>
                </a>
                <a href="#" className="text-white hover:text-gray-300">
                  <svg className="w-[1.25vw] h-[1.25vw]" viewBox="0 0 24 24" fill="currentColor">
                    <circle cx="6" cy="6" r="2"/>
                    <circle cx="6" cy="18" r="2"/>
                    <path d="M20 4h-8a4 4 0 000 8h8M6 12h2M18 12h2"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}