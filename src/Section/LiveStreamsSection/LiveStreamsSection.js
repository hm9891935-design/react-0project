import { useState } from 'react';
import './LiveStreamsSection.css';
import { SectionHeader, Sectionwrapper } from '../../Components/index';
// عدّل أسماء الصور حسب الملفات الموجودة داخل src/assets/images
import live1 from '../../assets/images/featured-01.jpg';
import live2 from '../../assets/images/featured-02.jpg';
import live3 from '../../assets/images/featured-03.jpg';
import avatar1 from '../../assets/images/stream-01.jpg';
import avatar2 from '../../assets/images/stream-02.jpg';
import avatar3 from '../../assets/images/stream-03.jpg';
import avatar4 from '../../assets/images/stream-04.jpg';

const LiveStreamsSection = () => {
  const [followedIds, setFollowedIds] = useState([]);

  const liveList = [
    { id: 1, title: 'Island Rusty', downloads: '249K Downloads', rate: '4.8', count: '2.3M', image: live1 },
    { id: 2, title: 'CS-GO', downloads: '249K Downloads', rate: '4.8', count: '2.3M', image: live2 },
    { id: 3, title: 'Gamezer', downloads: '249K Downloads', rate: '4.8', count: '2.3M', image: live3 },
  ];

  const topStreamers = [
    { id: 1, rank: '01', name: 'LahutaM', avatar: avatar1 },
    { id: 2, rank: '02', name: 'Kengan', avatar: avatar2 },
    { id: 3, rank: '03', name: 'Areluwa', avatar: avatar3 },
    { id: 4, rank: '04', name: 'Omeg', avatar: avatar4 },
    { id: 5, rank: '05', name: 'GangTeam', avatar: avatar1 },
  ];

  const popularStreams = [
    { id: 1, streamer: 'Kengan Omeg', title: 'Just Talking With Fans', image: avatar1, avatar: avatar1 },
    { id: 2, streamer: 'LahutaMalc', title: 'CS-GO 36 Hours Live Stream', image: avatar2, avatar: avatar2 },
    { id: 3, streamer: 'Areluwa', title: 'Maybe Nathej Allnight Chillin\'', image: avatar3, avatar: avatar3 },
    { id: 4, streamer: 'NewGangTeam', title: 'Live Streaming Till Morning', image: avatar4, avatar: avatar4 },
    { id: 5, streamer: 'Kengan Omeg', title: 'Just Talking With Fans', image: avatar1, avatar: avatar1 },
    { id: 6, streamer: 'LahutaMalc', title: 'CS-GO 36 Hours Live Stream', image: avatar2, avatar: avatar2 },
    { id: 7, streamer: 'Areluwa', title: 'Maybe Nathej Allnight Chillin\'', image: avatar3, avatar: avatar3 },
    { id: 8, streamer: 'NewGangTeam', title: 'Live Streaming Till Morning', image: avatar4, avatar: avatar4 },
  ];

  const toggleFollow = (id) => {
    setFollowedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="streams-page-content">
      {/* 1. الصف العلوي: Live Streams + Top Streamers */}
      <div className="streams-top-row">
        <div className="live-streams-col">
          <Sectionwrapper>
            <SectionHeader>
              <h4><em>Live</em> Streams</h4>
            </SectionHeader>
            <div className="live-cards-grid">
              {liveList.map((item) => (
                <div className="live-stream-card" key={item.id}>
                  <img src={item.image} alt={item.title} />
                  <div className="live-card-footer">
                    <div>
                      <h5>{item.title}</h5>
                      <span>{item.downloads}</span>
                    </div>
                    <div className="live-card-stats">
                      <span>⭐ {item.rate}</span>
                      <span>⬇️ {item.count}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Sectionwrapper>
        </div>

        <div className="top-streamers-col">
          <Sectionwrapper>
            <SectionHeader>
              <h4><em>Top</em> Streamers</h4>
            </SectionHeader>
            <ul className="top-streamers-list">
              {topStreamers.map((streamer) => {
                const isFollowed = followedIds.includes(streamer.id);
                return (
                  <li className="top-streamer-item" key={streamer.id}>
                    <span className="streamer-rank">{streamer.rank}</span>
                    <img src={streamer.avatar} alt={streamer.name} className="top-streamer-avatar" />
                    <span className="top-streamer-name">✓ {streamer.name}</span>
                    <button
                      type="button"
                      className={`follow-btn ${isFollowed ? 'followed' : ''}`}
                      onClick={() => toggleFollow(streamer.id)}
                    >
                      {isFollowed ? 'Following' : 'Follow'}
                    </button>
                  </li>
                );
              })}
            </ul>
          </Sectionwrapper>
        </div>
      </div>

      {/* 2. القسم السفلي: Most Popular Live Stream */}
      <Sectionwrapper>
        <SectionHeader>
          <h4><em>Most Popular</em> Live Stream</h4>
        </SectionHeader>
        <div className="popular-streams-grid-4">
          {popularStreams.map((stream) => (
            <div className="popular-stream-item" key={stream.id}>
              <img src={stream.image} alt={stream.title} className="popular-stream-cover" />
              <div className="popular-stream-info">
                <img src={stream.avatar} alt={stream.streamer} className="popular-stream-avatar" />
                <div>
                  <span className="popular-streamer-label">✓ {stream.streamer}</span>
                  <h5>{stream.title}</h5>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="load-more-wrap">
          <a href="/#" className="pink-btn">Load More Streams</a>
        </div>
      </Sectionwrapper>
    </div>
  );
};

export default LiveStreamsSection;