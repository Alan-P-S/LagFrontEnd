import React from "react";
import logo from "../assets/lagicon.png";
import "./HomeMessage.css";
const HomeMessage = () => {
  return (
    <div id="homecontainer">
      {/* <img src={logo} className="logo"></img> */}
      <p id="club">LAG</p>
      <div id="messagecontainer">
        <p id="message">
          MTI <span id="red">FIRST</span> GAME DEV CLUB
        </p>
      </div>
    </div>
  );
};

export default HomeMessage;
