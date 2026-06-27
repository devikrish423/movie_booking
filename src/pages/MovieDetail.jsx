import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { API_URL } from '../config';

const MovieDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [shows, setShows] = useState([]);
  const [selectedShow, setSelectedShow] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMovieDetails = async () => {
      try {
        const movieRes = await axios.get(`${API_URL}/movies/${id}`);
        setMovie(movieRes.data);

        const showsRes = await axios.get(`${API_URL}/shows/movie/${id}`);
        setShows(showsRes.data);
        setLoading(false);
      } catch (error) {
        console.error('Error:', error);
        setLoading(false);
      }
    };
    
    fetchMovieDetails();
  }, [id]);

  const handleBooking = () => {
    if (selectedShow) {
      navigate(`/booking/${selectedShow}`);
    } else {
      alert('Please select a show time');
    }
  };

  if (loading) return <div style={styles.loading}>Loading...</div>;
  if (!movie) return <div style={styles.loading}>Movie not found</div>;

  return (
    <div style={styles.container}>
      <div style={styles.mainContent}>
        <img 
          src={movie.image} 
          alt={movie.title} 
          style={styles.poster}
          onError={(e) => {
            e.target.src = `https://via.placeholder.com/300x450/1a1a2e/e94560?text=${encodeURIComponent(movie.title)}`;
          }}
        />
        <div style={styles.info}>
          <h1>{movie.title}</h1>
          <p style={styles.genre}>{movie.genre?.join(' • ')}</p>
          <p>⏱️ {movie.duration} minutes</p>
          <p style={styles.rating}>⭐ {movie.rating}/10</p>
          <p style={styles.description}>{movie.description}</p>
          
          <div style={styles.bookingSection}>
            <h3>Select Show Time</h3>
            <select
              value={selectedShow}
              onChange={(e) => setSelectedShow(e.target.value)}
              style={styles.select}
            >
              <option value="">Choose a show</option>
              {shows.map(show => (
                <option key={show._id} value={show._id}>
                  {show.theatreId?.name || 'Theatre'} - {show.time} (₹{show.price})
                </option>
              ))}
            </select>
            <button onClick={handleBooking} style={styles.bookBtn}>
              Book Tickets
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: '30px',
    maxWidth: '1200px',
    margin: '0 auto'
  },
  mainContent: {
    display: 'flex',
    gap: '40px',
    flexWrap: 'wrap'
  },
  poster: {
    width: '300px',
    height: '450px',
    objectFit: 'cover',
    borderRadius: '10px'
  },
  info: {
    flex: 1,
    minWidth: '300px'
  },
  genre: {
    color: '#666',
    fontSize: '16px',
    margin: '10px 0'
  },
  rating: {
    color: '#f5a623',
    fontSize: '18px',
    fontWeight: 'bold'
  },
  description: {
    margin: '20px 0',
    lineHeight: '1.6'
  },
  bookingSection: {
    marginTop: '30px',
    padding: '20px',
    backgroundColor: '#f5f5f5',
    borderRadius: '10px'
  },
  select: {
    width: '100%',
    padding: '10px',
    margin: '10px 0',
    fontSize: '16px',
    borderRadius: '5px',
    border: '1px solid #ddd'
  },
  bookBtn: {
    backgroundColor: '#e94560',
    color: 'white',
    border: 'none',
    padding: '12px 30px',
    borderRadius: '5px',
    fontSize: '18px',
    cursor: 'pointer'
  },
  loading: {
    textAlign: 'center',
    fontSize: '24px',
    marginTop: '100px'
  }
};

export default MovieDetail;