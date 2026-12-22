import { useState } from "react";
import { ContactDock, Footer, Header } from "./components/Chrome";
import Hero from "./components/Hero";
import Catalog from "./components/Catalog";
import Estimator from "./components/Estimator";
import { Offers, About, Questions } from "./components/Services";
import Modal from "./components/Modal";
import LeadForm from "./components/LeadForm";
import CarDetail from "./pages/CarDetail";
import { useMotion } from "./hooks/useMotion";
import { needs } from "./data/site";
import { cars, baseVersion } from "./data/cars";

export default function App() {
  useMotion();
  const [dialog, set] = useState(null);
  const [calc, estimate] = useState({
    car: cars[0],
    version: baseVersion(cars[0]),
    revision: 0,
  });
  const close = () => set(null);
  const consult = (car, need = 0, version = "") => set({ car, need, version });
  const detail = (car) => set({ detail: car });
  function calculate(car, version) {
    close();
    estimate((s) => ({ car, version, revision: s.revision + 1 }));
    requestAnimationFrame(() =>
      document.getElementById("du-toan")?.scrollIntoView(),
    );
  }
  return (
    <>
      <Header />
      <main>
        <Hero consult={consult} detail={detail} />
        <Catalog consult={consult} detail={detail} />
        <Estimator initial={calc} key={calc.revision} consult={consult} />
        <Offers consult={consult} />
        <About />
        <Questions />
      </main>
      <Footer />
      <ContactDock />
      {dialog &&
        (dialog.detail ? (
          <CarDetail car={dialog.detail} close={close} calculate={calculate} />
        ) : (
          <Modal
            label={needs[dialog.need]}
            close={close}
            styleName="form-panel"
          >
            <div className="kicker">Quốc Bảo Hyundai Ngọc Phát</div>
            <h2>{needs[dialog.need]}</h2>
            <LeadForm {...dialog} />
          </Modal>
        ))}
    </>
  );
}
