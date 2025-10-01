import React from "react";
import "./app.css";
import Header from "./components/Header";
import PostBlock from "./components/PostBlock";
import InfoBlock from "./components/InfoBlock";
import Reviews from "./components/Reviews";
import Cards from "./components/Cards";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen bg-gray-300 font-karantina">
      <Header />
      <PostBlock />
      <InfoBlock />
      <Reviews />
      <Cards />
      <Footer />
    </div>
  );
}

export default App;
