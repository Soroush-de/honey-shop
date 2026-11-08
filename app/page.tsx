import Header from "@/components/Header";
import { Hero, Why, Products, Story, Testimonials, Footer } from "@/components/sections";

export default function Home() {
  return (
    <>
      <Header />
      <main className="relative">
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
