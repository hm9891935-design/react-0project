import React from 'react';
import './Cotainer.css';

const Cotainer = (props) => {
  return (
    <div className="main-cotainer">
      {props.children}
    </div>
  );
};

export default Cotainer;