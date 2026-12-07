import './FeaturedGames.css';
import { SectionHeader, Sectionwrapper } from '../../Components/index';
// استورد الصور من مجلد assets/images حسب الأسماء الموجودة عندك
import featured1 from '../../assets/images/featured-01.jpg';
import featured2 from '../../assets/images/featured-02.jpg';
import featured3 from '../../assets/images/featured-03.jpg';
import game1 from '../../assets/images/game-01.jpg';
import game2 from '../../assets/images/game-02.jpg';
import game3 from '../../assets/images/game-03.jpg';

const FeaturedGames = () => {
  const featuredList = [
    { id: 1, title: 'Island Rusty', downloads: '249K Downloads', rate: '4.8', count: '2.3M', image: featured1 },
    { id: 2, title: 'CS-GO', downloads: '249K Downloads', rate: '4.8', count: '2.3M', image: featured2 },
    { id: 3, title: 'Gamezer', downloads: '249K Downloads', rate: '4.8', count: '2.3M', image: featured3 },
  ];

  const topDownloaded = [
    { id: 1, title: 'Fortnite', category: 'Sandbox', rate: '4.9', downloads: '2.2M', image: game1 },
    { id: 2, title: 'CS-GO', category: 'Legendary', rate: '4.9', downloads: '2.2M', image: game2 },
    { id: 3, title: 'PugG', category: 'Battle Royale', rate: '4.9', downloads: '2.2M', image: game3 },
  ];

  return (
    <div className="browse-top-section">
      {/* العمود الأيسر: Featured Games */}
      <div className="featured-games-box">
        <Sectionwrapper>
          <SectionHeader>
            <h4><em>Featured</em> Games</h4>
          </SectionHeader>
          <div className="featured-grid">
            {featuredList.map((item) => (
              <div className="featured-card" key={item.id}>
                <img src={item.image} alt={item.title} />
                <div className="featured-info">
                  <div>
                    <h5>{item.title}</h5>
                    <span>{item.downloads}</span>
                  </div>
                  <div className="featured-stats">
                    <span>⭐ {item.rate}</span>
                    <span>⬇️ {item.count}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Sectionwrapper>
      </div>

      {/* العمود الأيمن: Top Downloaded */}
      <div className="top-downloaded-box">
        <Sectionwrapper>
          <SectionHeader>
            <h4><em>Top</em> Downloaded</h4>
          </SectionHeader>
          <ul className="top-downloaded-list">
            {topDownloaded.map((game) => (
              <li className="top-game-item" key={game.id}>
                <img src={game.image} alt={game.title} />
                <div className="top-game-info">
                  <h5>{game.title}</h5>
                  <span>{game.category}</span>
                  <div className="top-game-meta">
                    <span>⭐ {game.rate}</span>
                    <span>⬇️ {game.downloads}</span>
                  </div>
                </div>
                <a href="/#" className="download-circle-btn">⬇️</a>
              </li>
            ))}
          </ul>
          <div className="view-all-link">
            <a href="/#">View All Games</a>
          </div>
        </Sectionwrapper>
      </div>
    </div>
  );
};

export default FeaturedGames;