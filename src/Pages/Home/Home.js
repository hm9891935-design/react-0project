import './Home.css';
import { Hero, MostPopular, Gaminglibraray } from '../../Section/index';

const Home = () => {
  return (
    <>
      <h1 className="profile-heading">Home PAGE</h1>
      <Hero />
      <MostPopular />
      <Gaminglibraray />
    </>
  );
};

export default Home;