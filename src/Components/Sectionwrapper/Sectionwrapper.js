import React from 'react';
import './Sectionwarpper.css'; // تأكد من مطابقة الاسم الموجود فعلياً في المجلد

const Sectionwrapper = (props) => {
  return (
    <div className='section-wrapper'>
      {props.children}
    </div>
  );
};

export default Sectionwrapper;