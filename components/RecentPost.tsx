import { BlogCard } from "./BlogCard";
import imgFeatureImage from "figma:asset/e3c42916cbf64212c40544839baa050f0b84a93a.png";
import imgFeatureImage1 from "figma:asset/499146bfe91cd47ae93cc8c80728627ce40947f8.png";
import imgAvatar from "figma:asset/3fc17b746a3b49e2fbd1815988ae256b2d3af7b4.png";
import imgAvatar1 from "figma:asset/83d4570e4079b5971308ba634466f2d082c8c896.png";

export function RecentPost() {
  return (
    <section className="relative w-full bg-white" style={{ height: "81.25vw" }}>
      <BlogCard
        position="left"
        image={imgFeatureImage}
        avatar={imgAvatar}
        author="Julie Christie"
        date="October 17,2021"
        time="3:33 pm"
        comments="2 comments"
        title="Fruit and vegetables and protection against diseases"
        excerpt="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
      />
      <BlogCard
        position="right"
        image={imgFeatureImage1}
        avatar={imgAvatar1}
        author="Dianne Russell"
        date="October 17,2021"
        time="3:33 pm"
        comments="2 comments"
        title="Asparagus Spring Salad with Rocket, Goat's Cheese"
        excerpt="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
      />
    </section>
  );
}