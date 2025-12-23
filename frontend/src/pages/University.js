import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getUniversityInfo } from '../services/universityService';
import './University.css';

const byblosStatic = {
  name: 'Lebanese American University',
  campus: 'Byblos',
  description:
    "The Lebanese American University's Byblos campus is located in the historic city of Byblos, one of the oldest continuously inhabited cities in the world. The campus offers a modern learning environment with state-of-the-art facilities set against the backdrop of the beautiful Mediterranean Sea. Since its establishment, the Byblos campus has become a vibrant academic community, hosting a diverse student body from Lebanon and around the world. The campus features modern academic buildings, research laboratories, sports facilities, and student housing.",
  address: 'Lebanese American University, Byblos Campus, Byblos, Lebanon',
  contactPhone: '+961 9 547254',
  contactEmail: 'info@lau.edu.lb',
  website: 'http://www.lau.edu.lb',
  images: ['https://images.unsplash.com/photo-1487958449943-2429e8be8625'],
};

const beirutStatic = {
  name: 'Lebanese American University',
  campus: 'Beirut',
  description:
    "Located in the heart of Beirut, LAU's Beirut campus offers a dynamic academic environment within a historic and vibrant city. The campus hosts a range of faculties and is known for its modern learning spaces, university services, and proximity to Beirut's major cultural attractions.",
  address: 'Lebanese American University, Beirut Campus, Beirut, Lebanon',
  contactPhone: '+961 1 786456',
  contactEmail: 'info@lau.edu.lb',
  website: 'http://www.lau.edu.lb',
  images: ['https://images.unsplash.com/photo-1488972685288-c3fd157d7c7a'],
};

const University = () => {
  const { campus } = useParams();
  const [university, setUniversity] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (campus === 'byblos' || campus === 'beirut') {
      setUniversity(campus === 'byblos' ? byblosStatic : beirutStatic);
      setLoading(false);
      setError('');
    } else {
      const fetchUniversity = async () => {
        try {
          const data = await getUniversityInfo();
          setUniversity(data);
        } catch (err) {
          setError('Failed to load university information');
        } finally {
          setLoading(false);
        }
      };
      fetchUniversity();
    }
  }, [campus]);

  if (loading) {
    return (
      <div className='university-loading'>
        <div className='container'>
          <p>Loading university information...</p>
        </div>
      </div>
    );
  }

  if (error || !university) {
    return (
      <div className='university-page'>
        <div className='container'>
          <div className='university-header'>
            <h1>Lebanese American University</h1>
          </div>
          <div className='university-image'>
            <img
              src='https://source.unsplash.com/random/1200x600/?university'
              alt='LAU Campus'
            />
          </div>
          <div className='university-content'>
            <div className='university-section'>
              <h2>About LAU</h2>
              <p>
                Lebanese American University (LAU) is a leading academic
                institution in Lebanon with campuses in Beirut and Byblos.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className='university-page'>
      <div className='container'>
        <div className='university-header'>
          <h1>
            {university.name} - {university.campus} Campus
          </h1>
        </div>
        <div className='university-image'>
          {university.images && university.images.length > 0 ? (
            <img src={university.images[0]} alt={university.name} />
          ) : (
            <img
              src='https://source.unsplash.com/random/1200x600/?university'
              alt={university.name}
            />
          )}
        </div>
        <div className='university-content'>
          <div className='university-section'>
            <h2>About {university.campus}</h2>
            <p>{university.description}</p>
          </div>
          <div className='university-section'>
            <h2>Location</h2>
            <p>{university.address}</p>
          </div>
          <div className='university-section'>
            <h2>Contact Information</h2>
            <div className='university-contact'>
              <p>
                <span>Address:</span> {university.address}
              </p>
              <p>
                <span>Phone:</span> {university.contactPhone}
              </p>
              <p>
                <span>Email:</span> {university.contactEmail}
              </p>
              <p>
                <span>Website:</span>{' '}
                <a
                  href={university.website}
                  target='_blank'
                  rel='noopener noreferrer'
                >
                  {university.website}
                </a>
              </p>
            </div>
          </div>
        </div>
        {campus === 'byblos' && (
          <div className='university-map-section' style={{ marginTop: 40 }}>
            <h2 style={{ fontSize: '1.5rem', color: '#333', marginBottom: 15 }}>
              Byblos Campus Map
            </h2>
            <div
              style={{
                width: '100%',
                height: 400,
                borderRadius: 8,
                overflow: 'hidden',
                boxShadow: '0 2px 10px rgba(0,0,0,0.08)',
              }}
            >
              <iframe
                title='LAU Byblos Campus Map'
                src='https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3303.202650010604!2d35.67185441195605!3d34.11556137302112!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x151f5b485f22ba8b%3A0xb777d642de56b49a!2sLebanese%20American%20University%2C%20Byblos%20Campus!5e0!3m2!1sen!2slb!4v1745336568748!5m2!1sen!2slb'
                width='100%'
                height='400'
                style={{ border: 0 }}
                allowFullScreen=''
                loading='lazy'
                referrerPolicy='no-referrer-when-downgrade'
              ></iframe>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default University;
