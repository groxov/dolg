import svgPaths from "../imports/svg-byn5bfkum8";
import imgImage from "figma:asset/4cda77a26f7a5e90b9082a643119f8195fac5665.png";
import imgAvatar from "figma:asset/3fc17b746a3b49e2fbd1815988ae256b2d3af7b4.png";
import imgFeatureImage from "figma:asset/e3c42916cbf64212c40544839baa050f0b84a93a.png";
import imgAvatar1 from "figma:asset/83d4570e4079b5971308ba634466f2d082c8c896.png";
import imgFeatureImage1 from "figma:asset/499146bfe91cd47ae93cc8c80728627ce40947f8.png";
import imgAvatar2 from "figma:asset/10d651824101375aaf114928dd95e3db497df5c3.png";
import imgFeatureImage2 from "figma:asset/d4e82c32e64a244f88277764d2a9b4dcc9ee5695.png";
import imgAvatar3 from "figma:asset/76cdc23c4dd4dc9b9bff49e26439a4415897b8c5.png";
import imgFeatureImage3 from "figma:asset/0caa3d982c80c21565ffc5a90d1c11e0a2f5d912.png";
import imgAvatar4 from "figma:asset/0be271ea1aa4b4c41c4448906253fbea10fadcc8.png";
import imgFeatureImage4 from "figma:asset/5f6cb4754f308c4b22f2bca12c6d7974503cabf9.png";
import imgAvatar5 from "figma:asset/dde3560acb427b25531f1af93ecd95e4d721ad77.png";
import imgFeatureImage5 from "figma:asset/1f4967dd49ec6a8f451965cff6165df06529263a.png";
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
    image: imgFeatureImage,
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
    image: imgFeatureImage1,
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
    image: imgFeatureImage2,
    category: "Fashion",
    title: "The Best Style of Dough for Dumplings",
    author: "Courtney Henry",
    date: "October 17,2021",
    time: "3:33 pm",
    comments: "2 comments",
    avatar: imgAvatar2,
    excerpt: "Lorem ipsum dolor sit amet, consectetur adipiscing elit."
  },
  {
    image: imgFeatureImage3,
    category: "Fashion",
    title: "7 Reasons to Start Your Day With Lemon Water",
    author: "Jane Cooper",
    date: "October 17,2021",
    time: "3:33 pm",
    comments: "2 comments",
    avatar: imgAvatar3,
    excerpt: "Lorem ipsum dolor sit amet, consectetur adipiscing elit."
  },
  {
    image: imgFeatureImage4,
    category: "Fashion",
    title: "Three Ideas for Cooking Goat Meat at Home",
    author: "Theresa Webb",
    date: "October 17,2021",
    time: "3:33 pm",
    comments: "2 comments",
    avatar: imgAvatar4,
    excerpt: "Lorem ipsum dolor sit amet, consectetur adipiscing elit."
  },
  {
    image: imgFeatureImage5,
    category: "Fashion",
    title: "12 Sparkling Wines We're Loving This Summer",
    author: "Leslie Alexander",
    date: "October 17,2021",
    time: "3:33 pm",
    comments: "2 comments",
    avatar: imgAvatar5,
    excerpt: "Lorem ipsum dolor sit amet, consectetur adipiscing elit."
  }
];

export function BlogsTwoColumnsPage() {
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
            Blogs - Two Columns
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
            <span className="text-[#b0b0b0]">Home / Blog</span>
            <span className="text-[#4d4d4d]">/ Blog Two Columns</span>
          </div>
        </div>
      </div>

      {/* Blog Posts Section - Two Columns */}
      <section className="w-full bg-white py-[5.21vw]">
        <div className="max-w-[94.27vw] mx-auto">
          <div className="grid grid-cols-2 gap-[3.75vw]">
            {blogPosts.map((post, index) => (
              <article key={index} className="relative bg-white h-[69.01vw] w-full">
                {/* Feature Image - Top */}
                <div className="relative w-full h-[41.25vw]">
                  <img 
                    alt="" 
                    className="w-full h-full object-cover" 
                    src={post.image} 
                  />
                  
                  {/* Category Badge on Image */}
                  <div className="absolute right-[3.13vw] top-[0.63vw] bg-[#5e6600] px-[1.56vw] py-[0.52vw] shadow-[1px_1px_12px_0px_rgba(0,0,0,0.08)]">
                    <p className="font-['Rufina'] font-bold text-white text-[1.35vw] leading-[2.5vw] m-0">
                      {post.category}
                    </p>
                  </div>
                </div>

                {/* Content - Bottom */}
                <div className="px-[3.75vw] pt-[3.44vw]">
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
                  <h2 className="font-['Rufina'] font-bold text-[2.5vw] leading-[3.33vw] text-black mb-[0.94vw]">
                    {post.title}
                  </h2>

                  {/* Divider Line - Dashed */}
                  <div className="w-full mb-[0.94vw]">
                    <svg className="w-full h-[0.21vw]" preserveAspectRatio="none" viewBox="0 0 645 4" fill="none">
                      <line x1="0" y1="2" x2="645" y2="2" stroke="black" strokeWidth="4" strokeDasharray="4 4"/>
                    </svg>
                  </div>

                  {/* Excerpt */}
                  <p className="font-['Lato'] font-bold text-[1.15vw] leading-[1.4] tracking-[0.023vw] text-[#4d4d4d] mb-[0.94vw]">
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

          {/* Pagination */}
          <div className="flex justify-center items-center gap-[1.04vw] mt-[7.29vw]">
            <button className="border-2 border-black px-[1.04vw] py-[0.52vw] text-black font-['Lato'] text-[1.25vw]">
              Prev
            </button>
            <button className="border-2 border-black bg-black text-white px-[1.04vw] py-[0.52vw] font-['Lato'] text-[1.25vw] min-w-[2.6vw] text-center">
              1
            </button>
            <button className="border-2 border-black px-[1.04vw] py-[0.52vw] text-black font-['Lato'] text-[1.25vw] min-w-[2.6vw] text-center">
              2
            </button>
            <button className="border-2 border-black px-[1.04vw] py-[0.52vw] text-black font-['Lato'] text-[1.25vw] min-w-[2.6vw] text-center">
              3
            </button>
            <button className="border-2 border-black px-[1.04vw] py-[0.52vw] text-black font-['Lato'] text-[1.25vw] min-w-[2.6vw] text-center">
              4
            </button>
            <button className="border-2 border-black px-[1.04vw] py-[0.52vw] text-black font-['Lato'] text-[1.25vw]">
              Next
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}