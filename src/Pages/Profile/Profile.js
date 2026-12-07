import { useState } from 'react';
import './Profile.css';
import { SectionHeader, Sectionwrapper } from '../../Components/index';
import { Gaminglibraray } from '../../Section/index';
// عدّل أسماء الصور حسب الملفات الموجودة داخل src/assets/images
import profileAvatar from '../../assets/images/profile.jpg';
import clip1 from '../../assets/images/clip-01.jpg';
import clip2 from '../../assets/images/clip-02.jpg';
import clip3 from '../../assets/images/clip-03.jpg';
import clip4 from '../../assets/images/clip-04.jpg';

const Profile = () => {
  const [isLive, setIsLive] = useState(false);

  const clips = [
    { id: 1, title: 'First Clip', views: '250', image: clip1 },
    { id: 2, title: 'Second Clip', views: '183', image: clip2 },
    { id: 3, title: 'Third Clip', views: '141', image: clip3 },
    { id: 4, title: 'Fourth Clip', views: '91', image: clip4 },
  ];

  return (
    <div className="profile-page-wrapper">
      <h1 className="profile-heading">PROFILE PAGE</h1>

      {/* 1. بطاقة معلومات البروفايل */}
      <Sectionwrapper>
        <div className="profile-main-card">
          <div className="profile-avatar-box">
            <img src={profileAvatar} alt="Alan Smithee" />
          </div>

          <div className="profile-bio-box">
            <span className={`status-badge ${isLive ? 'online' : 'offline'}`}>
              {isLive ? 'Online' : 'Offline'}
            </span>
            <h4>Alan Smithee</h4>
            <p>
              You Haven&apos;t Gone Live yet. Go Live By Touching The Button Below.
            </p>
            <button
              type="button"
              className="profile-outline-btn"
              onClick={() => setIsLive((prev) => !prev)}
            >
              {isLive ? 'Stop Live Stream' : 'Start Live Stream'}
            </button>
          </div>

          <ul className="profile-stats-box">
            <li>
              <span>Games Downloaded</span>
              <strong>3</strong>
            </li>
            <li>
              <span>Friends Online</span>
              <strong>16</strong>
            </li>
            <li>
              <span>Live Streams</span>
              <strong>{isLive ? '1' : 'None'}</strong>
            </li>
            <li>
              <span>Clips</span>
              <strong>29</strong>
            </li>
          </ul>
        </div>

        {/* 2. قسم Your Most Popular Clips */}
        <div className="popular-clips-section">
          <SectionHeader>
            <h4><em>Your Most Popular</em> Clips</h4>
          </SectionHeader>

          <div className="clips-grid">
            {clips.map((clip) => (
              <div className="clip-card" key={clip.id}>
                <div className="clip-thumb">
                  <img src={clip.image} alt={clip.title} />
                  <span className="clip-play-icon">▶</span>
                </div>
                <div className="clip-footer">
                  <h5>{clip.title}</h5>
                  <span>👁️ {clip.views}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="clips-load-more">
            <a href="/#" className="profile-solid-btn">Load More Clips</a>
          </div>
        </div>
      </Sectionwrapper>

      {/* 3. قسم Your Gaming Library */}
      <Gaminglibraray />
    </div>
  );
};

export default Profile;