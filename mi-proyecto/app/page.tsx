import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import QuienesSomos from "@/components/QuienesSomos";
import Servicios from "@/components/Servicios";
export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      <Navbar />
      <Hero />
      <QuienesSomos />
      <Servicios />
      {/* Las demás secciones irán aquí */}
    </main>
  );
}