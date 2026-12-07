import React from 'react';
import './Card.css';
import { FaStar, FaDownload } from 'react-icons/fa'; // استخدام الأيقونات الصحيحة من المكتبة

const Card = (props) => {
  return (
    <div className='most-popular-item'>
      <div className='card-wrapper'>
        <img src={props.image} alt="Popular Game" className='main-image' />
        <div className='most-popular-item-content'>
          <h4 className='most-popular-item-title'>
            {props.title} <span>{props.category}</span>
          </h4>
          <ul>
            <li><FaStar style={{color: "yellow"}} /> {props.rate}</li>
            <li><FaDownload style={{color: "#ec6090"}} /> {props.download}</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Card;