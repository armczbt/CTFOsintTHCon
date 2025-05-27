import { useNavigate } from 'react-router-dom';
import { fakeAuth, removeToken, getToken } from './auth';
import { useEffect } from 'react';
import './Home.css'; 

const Home = () => {
  const navigate = useNavigate();

  useEffect(() => {
    if (!getToken()) {
      navigate('/login');
    }
  }, [navigate]);

  const handleLogout = () => {
    fakeAuth.signout(() => {
      removeToken();
      navigate('/login');
    });
  };

  const audioMessages = [
    {
      sectionTitle: "February 2025",
      messages: [
        { id: 1, title: 'Audio Message 20/02/2025 - 08:30 am', src: `${process.env.PUBLIC_URL}/audios/VOC1.wav` },
        { id: 2, title: 'Audio Message 20/02/2025 - 09:17 am', src: `${process.env.PUBLIC_URL}/audios/VOC2.wav` },
        { id: 3, title: 'Audio Message 20/02/2025 - 09:49 am', src: `${process.env.PUBLIC_URL}/audios/VOC3.wav` },
        { id: 4, title: 'Audio Message 20/02/2025 - 10:00 am', src: `${process.env.PUBLIC_URL}/audios/VOC4.wav` },
      ]
    },
    {
      sectionTitle: "December 2024",
      messages: [
        { id: 10, title: 'Audio Message 23/12/2024 - 10:20 pm', src: `${process.env.PUBLIC_URL}/audios/COVER1.wav` },
      ]
    }
  ];

  return (
    <div className="home-container">
      <header>
        <div className="header-content">
          <h2>Welcome M4mmoth!</h2>
          <button onClick={handleLogout}>Log out</button>
        </div>
      </header>
      <div className="audio-messages-container">
        <h3>Audio Messages List</h3>
        {audioMessages.map((section, index) => (
          <div key={index} className="audio-section">
            <h3 className="section-title">{section.sectionTitle}</h3>
            <ul>
              {section.messages.map((message) => (
                <li key={message.id} className="audio-message">
                  <h4>{message.title}</h4>
                  <audio controls>
                    <source 
                      src={message.src} 
                      type={message.src.endsWith('.mp3') ? 'audio/mpeg' : 
                            message.src.endsWith('.m4a') ? 'audio/mp4' :
                            message.src.endsWith('.wav') ? 'audio/wav' : 'audio/mpeg'} 
                    />
                    Votre navigateur ne supporte pas l'élément audio.
                  </audio>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="pdf-download-section">
        <a 
          href={`${process.env.PUBLIC_URL}/audios/GeoMeet.pdf`} 
          download
          className="pdf-link"
        >
          GeoMeet Application User Guide
        </a>
      </div>
    </div>
  );
};

export default Home;
