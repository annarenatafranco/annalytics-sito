import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import LoadingScreen from "./components/LoadingScreen";
import Navbar from "./components/NavBar";
import Hero from "./components/Hero";
import Servizi from "./components/Servizi";
import Progetti from "./components/Progetti";
import Processo from "./components/Processo";
import Fondatrice from "./components/Fondatrice";
import Identita from "./components/Identita";
import ContattoForm from "./components/ContattoForm";
import Footer from "./components/Footer";
import CustomCursor from "./components/ui/CustomCursor";
import Marquee from "./components/ui/Marquee";
import { MARQUEE_ITEMS } from "./data/content";

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      <AnimatePresence>
        {loading && <LoadingScreen onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <>
          <CustomCursor />
          <Navbar />
          <main>
            <Hero />
            <Marquee items={MARQUEE_ITEMS} variant="dark" />
            <Servizi />
            <Progetti />
            <Processo />
            <Fondatrice />
            <Identita />
            <ContattoForm />
          </main>
          <Footer />
        </>
      )}
    </>
  );
}