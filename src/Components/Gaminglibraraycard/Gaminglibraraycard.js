import { SecondaryButton } from '../Buttons/Buttons';
import './Gaminglibraraycard.css';

const Gaminglibraraycard = (props) => {
  return (
    <div className='Gaming-libraray-card'>
      <ul>
        <li>
          <img src={props.image} alt={props.title || 'Game'} />
        </li>
        <li>
          <h4>{props.title}</h4>
          <span>{props.category}</span>
        </li>
        <li>
          <h4>Date Added</h4>
          <span>{props.date_added}</span>
        </li>
        <li>
          <h4>Hours played</h4>
          <span>{props.hours_played}</span>
        </li>
        <li>
          <h4>Currently</h4>
          <span>{props.download}</span>
        </li>
        <li>
          <SecondaryButton>Download</SecondaryButton>
          
        </li>
      </ul>
    </div>
  );
};

export default Gaminglibraraycard;