import { Nav } from "@/components/manilla/Nav";
import { Hero } from "@/components/manilla/Hero";
import { Products } from "@/components/manilla/Products";
import { Story } from "@/components/manilla/Story";
import { Origin } from "@/components/manilla/Origin";
import { Process } from "@/components/manilla/Process";
import { Journal } from "@/components/manilla/Journal";
import { Waitlist } from "@/components/manilla/Waitlist";
import { Footer } from "@/components/manilla/Footer";
import { useReveal } from "@/hooks/use-reveal";

const Index = () => {
  useReveal();
  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-foreground">
      <Nav />
      <Hero />
      <Products />
      <Story />
      <Origin />
      <Process />
      <Journal />
      <Waitlist />
      <Footer />
    </main>
  );
};

export default Index;
