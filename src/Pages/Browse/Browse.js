// src/Pages/Browse/Browse.js
import './Browse.css';
import { FeaturedGames, LiveStreamSteps, PopularStreams } from '../../Section/index';

const Browse = () => {
  return (
    <>
      <h1 className="profile-heading">BROWSE PAGE</h1>
      <FeaturedGames />
      <LiveStreamSteps />
      <PopularStreams />
    </>
  );
};

export default Browse;