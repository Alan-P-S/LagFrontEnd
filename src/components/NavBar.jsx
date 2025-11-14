import React from "react";
import "./NavBar.css";
import logo from "../assets/lagicon.png";
function NavBar() {
  return (
    <div id="navcontainer">
      <img src={logo} id="logo" alt="no image"></img>
      <p id="btn">Home</p>
      <p id="btn">Game</p>
      <p id="btn">Events</p>
      <p id="btn">Team</p>
      <p id="btn">Contact</p>
    </div>
  );
}

export default NavBar;
