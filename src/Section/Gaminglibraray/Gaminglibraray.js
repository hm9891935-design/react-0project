import './Gaminglibraray.css';
import { Gaminglibraraycard, SectionHeader, Sectionwrapper } from '../../Components/index';
import GaminglibrarayDate from '../../Date/GaminglibrarayDate';

const Gaminglibrary = () => {
  const cards = GaminglibrarayDate.map((card) => (
    <Gaminglibraraycard
      key={card.id}
      title={card.title}
      image={card.image}
      category={card.category}
      date_added={card.date_added}
      hours_played={card.hours_played}
      download={card.download}
    />
  ));

  return (
    <Sectionwrapper>
      <SectionHeader>
        <h4><em>Gaming Library</em></h4>
      </SectionHeader>
      <div className='gaming-library-cards'>
        {cards}
      </div>
    </Sectionwrapper>
  );
};

export default Gaminglibrary;