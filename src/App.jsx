import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import NavBar from "./components/NavBar";
import "./App.css";
import HomeMessage from "./components/HomeMessage";
import AboutUs from "./components/AboutUs";
import GameDemo from "./components/GameDemo";
import ScrollText from "./components/ScrollText";
import Footer from "./components/Footer.JSX";
import GamesPage from "./pages/GamesPage.jsx";
function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div>
        <NavBar id="navbar"></NavBar>
        {/* <HomeMessage id="homePage"></HomeMessage>
        <AboutUs></AboutUs>
        <GameDemo></GameDemo>
        <ScrollText name="GAM" highlight="ES"></ScrollText>
        <Footer></Footer> */}
        <GamesPage></GamesPage>
      </div>
    </>
  );
}

export default App;
