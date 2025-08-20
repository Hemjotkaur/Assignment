import React from "react";
import "./Guidelines.css";
import guide from "../assets/guide.png";

const Guidelines = () => {
  return (
    <div className="guide__section">
      <div className="guide__content">
        <div className="upper__guide__container">
          <div className="main__heading__container">UI/UX Flow</div>
          <div className="text__container">
            On the main page, display a product preview (e.g., image, short
            name/summary).
            <br />
            <br />
            when the user clicks the product (or a CTA like "Know More"), open a
            product details view (modal or new page).
            <br />
            <div className="list__content">
              In the details view:
              <ul>
                <li>
                  Display different aspects/attributes of the
                  product(images,features,specs,pricing,user
                  reviews,traceability info,etc.) as individual cards.
                </li>
                <li>
                  Each card should be visually appealing and clearly
                  separated-think of Samsung Weather, where
                  temperature,wind,humidity,etc.have thier own cards.
                </li>
              </ul>
            </div>
          </div>
          <div className="lower__guide__container">
            <div className="heading">Design Guidelines</div>
            <ul className="design__items">
              <li>
                <div className="list__item">
                  <div className="text">
                    Technology Stack <br />{" "}
                    <span>Use Next.js & Tailwind CSS.</span>
                  </div>
                </div>
              </li>
              <li>
                <div className="list__item">
                  <div className="text">
                    Responsive Design <br />{" "}
                    <span>
                      Product cards must be responsive, with a modern feel.
                    </span>
                  </div>
                </div>
              </li>
              <li>
                <div className="list__item">
                  <div className="text">
                    Interactive Elements <br />{" "}
                    <span>
                      Add smooth hover and subtle animation effects to cards.
                    </span>
                  </div>
                </div>
              </li>
              <li>
                <div className="list__item">
                  <div className="text">
                    Visual Consistency <br />{" "}
                    <span>Maintain visual consistency throughout.</span>
                  </div>
                </div>
              </li>
              <li>
                <div className="list__item">
                  <div className="text">
                    Accessibility <br />{" "}
                    <span>
                      (optional) Basic accessibility: alt text,keyboard <br />{" "}
                      navigation.
                    </span>
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="guide__img">
          <img src={guide} alt="" />
        </div>
      </div>
    </div>
  );
};

export default Guidelines;
