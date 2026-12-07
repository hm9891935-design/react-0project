import './PopularStreams.css';
import { SectionHeader, Sectionwrapper } from '../../Components/index';
import stream1 from '../../assets/images/stream-01.jpg';
import stream2 from '../../assets/images/stream-02.jpg';
import stream3 from '../../assets/images/stream-03.jpg';
import stream4 from '../../assets/images/stream-04.jpg';

const PopularStreams = () => {
  const streams = [
    {
      id: 1,
      streamer: 'KenganC',
      title: 'Just Talking With Fans',
      views: '1.2K',
      image: stream1,
      avatar: stream1,
    },
    {
      id: 2,
      streamer: 'LunaMa',
      title: 'CS-GO 36 Hours Live Stream',
      views: '2.4K',
      image: stream2,
      avatar: stream2,
    },
    {
      id: 3,
      streamer: 'Areluwa',
      title: 'Maybe Nathej Allnight Chillin\'',
      views: '1.8K',
      image: stream3,
      avatar: stream3,
    },
    {
      id: 4,
      streamer: 'GangTm',
      title: 'Live Streaming Till Morning',
      views: '3.1K',
      image: stream4,
      avatar: stream4,
    },
  ];

  return (
    <section className="popular-streams">
      <Sectionwrapper>
        <SectionHeader>
          <h4><em>Most Popular</em> Live Stream</h4>
        </SectionHeader>
        <div className="streams-grid">
          {streams.map((stream) => (
            <div className="stream-card" key={stream.id}>
              <div className="stream-thumb">
                <img src={stream.image} alt={stream.title} />
                <span className="stream-views">👁️ {stream.views}</span>
              </div>
              <div className="stream-meta">
                <img src={stream.avatar} alt={stream.streamer} className="stream-avatar" />
                <div>
                  <span className="streamer-name">✓ {stream.streamer}</span>
                  <h5>{stream.title}</h5>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="streams-action">
          <a href="/#" className="pink-btn">Discover All Streams</a>
        </div>
      </Sectionwrapper>
    </section>
  );
};

export default PopularStreams;