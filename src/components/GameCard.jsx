import React from "react";
import demovideo from "../assets/demovideo.mp4";
import "./GameCard.css";
const GameCard = () => {
  return (
    <div id="gamecardcontainer">
      <div id="gamevideosection">
        <video src={demovideo} autoPlay muted className="gamevideo"></video>
      </div>
      <div id="gamecontentsection">
        <p id="gamedetails">
          Introducing Palli-Pult: Once upon a time, in a faraway college
          canteen, a peculiar palli tumbled into a pot of sambar. The result?
          Six days of holidays and one epic strike! Inspired by this legendary
          mishap, we present Palli-Pult. Your goal: launch pallis into sambar
          and other objects to score 15 points within the time limit. Only then
          can you unlock even more holidays!
        </p>
        <div></div>
        <p id="gameevent">Ctrl+ Create — Winners</p>
        <p id="creators">
          AKHIL KRISHNA A PILLAI (EL 28), AMRITA REJI (EL 28), ASIYA BADUSHA
          KHAN S (EL 28)
        </p>
      </div>
      <div id="gamebottomsection">
        <p id="slno"></p>
        <p id="checkbtn">Check It Out</p>
      </div>
    </div>
  );
};

export default GameCard;
