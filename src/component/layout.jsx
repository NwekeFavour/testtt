import { useState } from "react";
import ApiData from "./api";
import Hero from "./hero";
import Navbar from "./navbar";
import Pricing from "./pricing";
import Modal from "./modal";

export default function Layout() {
  const [showModal, setShowModal] = useState(false);
  const [dark, setDark] = useState(false);

  return (
    <main style={{ background: dark ? "#111" : "#fff", color: dark ? "#fff" : "#000" }}>
      <Navbar />

      <Hero />

      <section style={{ padding: "2rem" }}>
        <h2>Join Newsletter</h2>
        <input type="email" placeholder="Enter your email" />
      </section>

      <Pricing />

      <section style={{ padding: "2rem" }}>
        <button onClick={() => setShowModal(true)}>Open Modal</button>
      </section>

      <Modal show={showModal} close={() => setShowModal(false)} />

      <section style={{ padding: "2rem" }}>
        <button id="theme-switch" onClick={() => setDark(!dark)}>
          Toggle Dark Mode
        </button>
      </section>

      <ApiData />
    </main>
  );
}
