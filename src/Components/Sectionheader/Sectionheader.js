import React from 'react';

const Sectionheader = (props) => {
  return (
    <div className='section-header'>
      {props.children}
    </div>
  );
};

export default Sectionheader;