import svgPaths from "../imports/svg-s4gcmstkjy";

interface BlogCardProps {
  image: string;
  avatar: string;
  author: string;
  date: string;
  time: string;
  comments: string;
  title: string;
  excerpt: string;
  position: "left" | "right";
}

export function BlogCard({ image, avatar, author, date, time, comments, title, excerpt, position }: BlogCardProps) {
  const leftPosition = position === "left" ? "7.19vw" : "51.56vw";

  return (
    <article className="absolute w-[41.25vw] bg-white" style={{ left: leftPosition, top: "6.77vw", height: "69.01vw" }}>
      {/* Featured Image */}
      <div className="absolute left-0 top-0 w-[41.25vw] h-[41.25vw] overflow-hidden">
        <img alt="" className="w-full h-full object-cover" src={image} />
      </div>

      {/* Category Badge */}
      <div className="absolute top-[0.625vw] left-[30.05vw] bg-[#5e6600] px-[1.56vw] py-[0.52vw] shadow-[1px_1px_12px_0px_rgba(0,0,0,0.08)] w-[10.57vw] h-[3.23vw] flex items-center justify-center">
        <span className="font-['Rufina'] font-bold text-[1.35vw] leading-[2.5vw] text-white">
          Fashion
        </span>
      </div>

      {/* Meta Data */}
      <div className="absolute left-[3.75vw] top-[44.79vw] flex items-center gap-[0.73vw]">
        <div className="w-[3.13vw] h-[3.13vw] overflow-hidden rounded-full shadow-[1px_1px_12px_0px_rgba(0,0,0,0.08)]">
          <img alt="" className="w-full h-full object-cover" src={avatar} />
        </div>
        <span className="font-['Lato'] text-[0.94vw] leading-[normal] tracking-[0.019vw] text-[#5e6600]">
          {author}
        </span>
        <svg className="w-[0.21vw] h-[0.21vw]" viewBox="0 0 4 4">
          <circle cx="2" cy="2" r="2" fill="#5E6600" />
        </svg>
        <span className="font-['Lato'] text-[0.94vw] leading-[normal] tracking-[0.019vw] text-[#5e6600]">
          {date}
        </span>
        <svg className="w-[0.21vw] h-[0.21vw]" viewBox="0 0 4 4">
          <circle cx="2" cy="2" r="2" fill="#5E6600" />
        </svg>
        <span className="font-['Lato'] text-[0.94vw] leading-[normal] tracking-[0.019vw] text-[#5e6600]">
          {time}
        </span>
        <svg className="w-[0.21vw] h-[0.21vw]" viewBox="0 0 4 4">
          <circle cx="2" cy="2" r="2" fill="#5E6600" />
        </svg>
        <span className="font-['Lato'] text-[0.94vw] leading-[normal] tracking-[0.019vw] text-[#5e6600]">
          {comments}
        </span>
      </div>

      {/* Content */}
      <div className="absolute left-[3.75vw] top-[50.42vw] w-[33.59vw] flex flex-col gap-[0.94vw]">
        <h3 className="font-['Rufina'] font-bold text-[2.5vw] leading-[3.33vw] text-black">
          {title}
        </h3>
        
        <svg className="w-full h-[0.21vw]" viewBox="0 0 645 4" preserveAspectRatio="none">
          <line stroke="black" strokeDasharray="4 4" strokeMiterlimit="10.4714" strokeWidth="4" x2="645" y1="2" y2="2" />
        </svg>

        <p className="font-['Lato'] font-bold text-[1.15vw] leading-[1.4] tracking-[0.023vw] text-[#4d4d4d] whitespace-nowrap">
          {excerpt}
        </p>
      </div>

      {/* Read More */}
      <div className="absolute left-[3.75vw] top-[62.97vw] flex items-center gap-[0.52vw]">
        <span className="font-['Lato'] text-[1.25vw] leading-[1.4] tracking-[0.025vw] text-black">
          Read More
        </span>
        <div className="w-[2.5vw] h-[1.46vw]">
          <svg className="w-full h-full" viewBox="0 0 48 28" fill="none">
            <path d={svgPaths.p294bb340} fill="#233000" />
          </svg>
        </div>
      </div>
    </article>
  );
}