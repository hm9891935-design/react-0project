import './Gaminglibraray.css'
import { Gaminglibraraycard, SectionHeader, Sectionwrapper } from '../../Components/index';
import Gaminglibraray from '../../Date/MostPopularDate';


const GamingLibrary = () => {
    const cards = GaminglibrarayDate.map(card => {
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
    <div>
         <Sectionwrapper>
      <SectionHeader>
        <h4><em>Gaminglibraray</em> Right Now</h4>
      </SectionHeader>
      
      <div className='most-popular-items'>
        <Gaminglibraraycard />
        
      </div>
    </Sectionwrapper>
      
    </div>
  )
}

export default GamingLibrary
