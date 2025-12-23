import React from 'react';
import { useNavigate } from 'react-router-dom';
import UniversityCard from '../components/UniversityCard';
import './Universities.css';

const universities = [
  {
    key: 'byblos',
    name: 'Lebanese American University (Byblos)',
    location: 'Byblos, Lebanon',
    image: '/laubyblos1.png',
    available: true,
  },
  {
    key: 'beirut',
    name: 'Lebanese American University (Beirut)',
    location: 'Beirut, Lebanon',
    image: '/laubeirut1.png',
    available: false,
  },
  {
    key: 'aub',
    name: 'American University of Beirut (AUB)',
    location: 'Beirut, Lebanon',
    image: '/aub1.png',
    available: false,
  },
  {
    key: 'usj',
    name: 'Université Saint-Joseph de Beyrouth (USJ)',
    location: 'Beirut, Lebanon',
    image: '/usj1.png',
    available: false,
  },
  {
    key: 'ndu',
    name: 'Notre Dame University–Louaize (NDU)',
    location: 'Zouk Mosbeh, Lebanon',
    image: '/ndu1.png',
    available: false,
  },
  {
    key: 'bau',
    name: 'Beirut Arab University (BAU)',
    location: 'Beirut, Lebanon',
    image: '/bau1.png',
    available: false,
  },
];

const Universities = () => {
  const navigate = useNavigate();

  const handleCardClick = (key, available) => {
    if (key === 'byblos' && available) {
      navigate('/university/byblos');
    }
  };

  return (
    <div className='universities-page'>
      <div className='container'>
        <h1 className='universities-title'>Universities in Lebanon</h1>
        <div className='universities-grid'>
          {universities.map((uni) => (
            <UniversityCard
              key={uni.key}
              name={uni.name}
              location={uni.location}
              image={uni.image}
              available={uni.available}
              onClick={() => handleCardClick(uni.key, uni.available)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Universities;
