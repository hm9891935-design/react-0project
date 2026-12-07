import './GameDetailsSection.css';
import { SectionHeader, Sectionwrapper } from '../../Components/index';
// عدّل أسماء الصور لتطابق الملفات الموجودة داخل src/assets/images
import mainImg from '../../assets/images/details-01.jpg';
import videoImg from '../../assets/images/details-02.jpg';
import shot1 from '../../assets/images/feature-left.jpg';
import shot2 from '../../assets/images/feature-right.jpg';
import shot3 from '../../assets/images/details-03.jpg';
import related1 from '../../assets/images/game-01.jpg';
import related2 from '../../assets/images/game-02.jpg';
import related3 from '../../assets/images/game-03.jpg';

const GameDetailsSection = () => {
  const relatedGames = [
    { id: 1, title: 'Dota 2', category: 'Sandbox', rate: '4.8', downloads: '2.3M', image: related1 },
    { id: 2, title: 'Dota 2', category: 'Sandbox', rate: '4.8', downloads: '2.3M', image: related2 },
    { id: 3, title: 'Dota 2', category: 'Sandbox', rate: '4.8', downloads: '2.3M', image: related3 },
    { id: 4, title: 'Dota 2', category: 'Sandbox', rate: '4.8', downloads: '2.3M', image: related1 },
    { id: 5, title: 'Dota 2', category: 'Sandbox', rate: '4.8', downloads: '2.3M', image: related2 },
    { id: 6, title: 'Dota 2', category: 'Sandbox', rate: '4.8', downloads: '2.3M', image: related3 },
  ];

  return (
    <div className="details-page-content">
      {/* 1. صورتا العرض العلويتان */}
      <Sectionwrapper>
        <div className="details-top-media">
          <div className="details-thumb">
            <img src={mainImg} alt="Fortnite Cover" />
          </div>
          <div className="details-thumb">
            <img src={videoImg} alt="Fortnite Gameplay" />
          </div>
        </div>

        {/* 2. عنوان التفاصيل */}
        <h2 className="details-main-title">FORTNITE DETAILS</h2>

        {/* 3. صندوق تفاصيل اللعبة واللقطات */}
        <div className="details-info-box">
          <div className="details-stats-bar">
            <div className="game-title-col">
              <h5>Fortnite</h5>
              <span>Sandbox</span>
            </div>
            <div className="stat-col">
              <span>⭐ 4.8</span>
              <span>⬇️ 2.3M</span>
            </div>
            <div className="stat-col">
              <span>💾 36 GB</span>
              <span>🎮 Action</span>
            </div>
          </div>

          <div className="details-screenshots">
            <img src={shot1} alt="Screenshot 1" />
            <img src={shot2} alt="Screenshot 2" />
            <img src={shot3} alt="Screenshot 3" />
          </div>

          <p className="details-description">
            Cyborg Gaming is free HTML CSS website template provided by TemplateMo.
            This is Bootstrap v5.2.0 layout. You can make a small contribution via PayPal
            to info [at] templatemo.com.
          </p>

          <div className="details-download-wrap">
            <a href="/#" className="details-download-btn">
              Download Fortnite Now!
            </a>
          </div>
        </div>
      </Sectionwrapper>

      {/* 4. قسم الألعاب ذات الصلة */}
      <Sectionwrapper>
        <SectionHeader>
          <h4><em>Other Related</em> Games</h4>
        </SectionHeader>

        <div className="related-games-grid">
          {relatedGames.map((game) => (
            <div className="related-game-card" key={game.id}>
              <img src={game.image} alt={game.title} />
              <div className="related-game-info">
                <h5>{game.title}</h5>
                <span>{game.category}</span>
              </div>
              <div className="related-game-stats">
                <span>⭐ {game.rate}</span>
                <span>⬇️ {game.downloads}</span>
              </div>
            </div>
          ))}
        </div>
      </Sectionwrapper>
    </div>
  );
};

export default GameDetailsSection;