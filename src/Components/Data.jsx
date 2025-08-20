import React from 'react'
import './Data.css'
import bonus  from '../assets/bonus.png'

const Data = () => {

  const product = `{
    "id": 1,
    "name": "Hedamo Organic Honey",
    "image": "url",
    "category": "Food",
    "description": "Pure wild honey harvested from organic farms.",
    "features": ["Unprocessed","Nutrient-rich","Eco-friendly"],
    "nutrition": {"calories": 70,"sugar":"15kg", ...},
    "traceability": {...},
    "reviews": [ ... ]
  }`;
  return (
    <div className='data__section'>
            <div className="inner__div">
                 <div className="main__data__heading">Data Handling</div>
      <div className="text__data">Use a dummy JSON (can be local or hardcoded) with detailed <br />product info,split into multiple sections(each for a card).</div>
      <span className='eg'>Example:</span>
        <div className="json__data">
         <pre>{product}</pre>
        </div>
        <div className="bonus__section">
           <div className="side__content__bonus">
             <div className="bonus__heading">Bonus <br />  Features <br />  (Optional)</div>
            <ul className='bonus__items'>
                <li>Search/select between multiple products on main page.</li>
                <li>Animations/micro-interactions between cards.</li>
                <li>filtering or sorting selections inside details view (e.g.,show only nutrition)</li>
                <li>Live deployment (Vercel/Netlify).</li>
            </ul>
           </div>
           <div className="bonus__img"><img src={bonus} alt="" /></div>
        </div>
            </div>
    </div>
  )
}

export default Data
