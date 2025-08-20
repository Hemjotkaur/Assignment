import React from "react";
import "./Submission.css";
import desk from "../assets/desk.png";

const Submission = () => {
  return (
    <div className="submission__section">
      <div className="sub__container">
        <div className="main__heading__sub">
          <span>📦</span>Submission
        </div>
        <div className="lower__container__sub">
          <div className="desk">
            <img src={desk} alt="" />
          </div>
          <div className="reqd__section">
            <div className="main__reqd__heading">
              Required 
              Deliverables:
            </div>
            <div className="cards">
              <div className="cards__reqd">
                <div className="card__heading">Github Link</div>
                <div className="card__text">
                    Repository containing all source code and documentation
                </div>
              </div>
              <div className="cards__reqd">
                <div className="card__heading">Live Demo Link</div>
                <div className="card__text">
                 Working deployment of your implementation
                </div>
              </div>
             <div className="info__container">
             <div>   <span>🪟</span> </div>
               <div className="info__text"> Make sure your repository includes <br /> clear instructions for setup and any <br /> special features you've implemented.</div>
             </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Submission;
