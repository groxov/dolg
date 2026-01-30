import { Header } from "./Header";
import { Menu } from "./Menu";
import { Chef } from "./Chef";
import { Features } from "./Features";
import { RecentPost } from "./RecentPost";
import { Reservation } from "./Reservation";
import { Category } from "./Category";
import { Testimonials } from "./Testimonials";
import { Footer } from "./Footer";

export function HomePage() {
  return (
    <div className="w-full min-h-screen bg-white">
      <Header />
      <Menu />
      <Chef />
      <Features />
      <RecentPost />
      <Reservation />
      <Category />
      <Testimonials />
      <Footer />
    </div>
  );
}
