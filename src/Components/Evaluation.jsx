import React from 'react'
import './Evaluation.css'

const Evaluation = () => {
  return (
    <div className='evaluation__section'>
        <div className="main__container">
            <div className="main__heading__evaluation"><span>🧭</span>Evaluation Criteria</div>
            <div className="eval__cards">
                <div className="card__1">
                    <div className="card__no">1</div>
                    <div className="card__title">Card-based <br /> Design</div>
                    <div className="card__text">Are details presented modularly and beautifully?</div>
                </div>
                  <div className="card__1">
                    <div className="card__no">2</div>
                    <div className="card__title">UI/UX</div>
                    <div className="card__text">Clean,user-friendly navigation between main and detailed views?</div>
                </div>
                  <div className="card__1">
                    <div className="card__no">3</div>
                    <div className="card__title">Code Quality</div>
                    <div className="card__text">Code Quality and Scalabilty?</div>
                </div>
                  <div className="card__1">
                    <div className="card__no">4</div>
                    <div className="card__title">Creativity</div>
                    <div className="card__text">Animations, interactivity, design and uniqueness?</div>
                </div>
            </div>
            <div className="info__section1">
               <div className="line"></div>
               <div className="text__box"> Your implementation should demonstrate both technical proficiency and design sensibility,<br />  creating an engaging and intuitive product showcase.</div>
            </div>
        </div>
    </div>
  )
}

export default Evaluation
