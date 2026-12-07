import React from 'react';
import './MostPopular.css';
import { Card, SectionHeader, Sectionwrapper } from '../../Components/index';

// استيراد مصفوفة البيانات من ملفها الصحيح
import MostPopularDate from '../../Date/MostPopularDate';

const MostPopular = () => {
  // استخدام الـ map لتوليد الكروت بشكل ديناميكي من البيانات المُستوردة
  const cards = MostPopularDate.map(card => {
    return (
      <Card 
        key={card.id} 
        image={card.image} 
        title={card.title} 
        category={card.category} 
        rate={card.rate} 
        download={card.download} 
      />
    );
  });

  return (
    <Sectionwrapper>
      <SectionHeader>
        <h4><em>Most Popular</em> Right Now</h4>
      </SectionHeader>
      
      <div className='most-popular-items'>
        {cards}
      </div>
    </Sectionwrapper>
  );
};

export default MostPopular;