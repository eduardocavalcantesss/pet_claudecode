import Header from "./_components/header";
import Hero from "./_components/hero";
import Services from "./_components/services";
import Testimonials from "./_components/testimonials";
import WhyUs from "./_components/why-us";
import Footer from "./_components/footer";

export default function HomePage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <Services />
        <Testimonials />
        <WhyUs />
      </main>
      <Footer />
    </>
  );
}
