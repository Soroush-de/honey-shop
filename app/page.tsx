import Header from "@/components/Header";
import BeeTrail from "@/components/BeeTrail";
import { Hero, Why, Products, Story, Testimonials, Footer } from "@/components/sections";

export default function Home() {
  return (
    <>
      <Header />
      <main className="relative">
        <BeeTrail />
        <Hero />
        <Why />
        <Products />
        <Story />
        <Testimonials />
      </main>
      <Footer />
    </>
  );
}
