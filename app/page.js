import LatestBlogs from "@/components/Blogs/LatestBlogs";
import Newsletter from "@/components/Blogs/Newsletter";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbarpage from "@/components/Navbar";

export default function Home() {
  return (
    // Main Header Background (Sada color)
    <div>
      <Navbarpage />
      <Hero />
      <main>
        <LatestBlogs />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}
