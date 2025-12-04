
import React from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Salom from "./components/Salom";
import ToggleText from "./components/ToggleText";
import ItemsList from "./components/ItemsList";

function App() {
  return (
    <div style={{ fontFamily: "Arial, sans-serif", padding: 20 }}>
      <h1>React ga xush kelibsiz!</h1>

      <Header />
      
      <div style={{ marginTop: 16 }}>
        <h2>Props bilan ishlash :</h2>
        <Salom name="Ali" />
        <Salom name="Laylo" />
        <Salom name="Javlon" />
      </div>

  
      <div style={{ marginTop: 16 }}>
        <h2> matnni almashtirish:</h2>
        <ToggleText />
      </div>

      <div style={{ marginTop: 16 }}>
        <h2>ItemsList </h2>
        <ItemsList />
      </div>

      <Footer />
    </div>
  );
}

export default App;