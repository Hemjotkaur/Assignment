import React from "react";
import "./Objective.css";
import img from "../assets/img.png";

const Objective = () => {
  return (
    <div className="obj__section">
      <div className="side__img">
        <img src={img} alt="" />
      </div>

      <div className="side__content">
        <div className="upper__div">
          <div className="main__heading1">
            <span>🎯</span>Objective
          </div>
          <p className="lower__text2">
            Build a Product Details Showcase for the Hedamo platform. Display a
            product summary on the main page, and when users click on it, show
            detailed information using a card-based layout- each key aspect of
            the product gets its own card, inspired by the modular design of
            samsung Weather's app.
          </p>
        </div>
        <div className="lower__div">
          <div className="main__heading1">
            <span>📌</span>Requirements
          </div>
          <div className="cards">
            <div className="card1">
              <div className="card__heading">Product Summary</div>
              <div className="card__text">
                Create a clean, attractice product review on the main page that
                entices user to learn more
              </div>
            </div>
            <div className="card1">
              <div className="card__heading">Card-Based Details</div>
              <div className="card__text">
                Design a modular system where each product aspect has its own distinct card
              </div>
            </div>
            <div className="card1">
              <div className="card__heading">Samsung Weather Inspiration</div>
              <div className="card__text">
                Follow the clean, Seaprated card design pattern used in Samsung's weather app
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Objective;
