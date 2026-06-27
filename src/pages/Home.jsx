import React, { useState, useEffect } from 'react';
import axios from 'axios';
import MovieCard from '../components/MovieCard';
import { API_URL } from '../config';

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchMovies();
  }, []);

  const fetchMovies = async () => {
    try {
      const response = await axios.get(`${API_URL}/movies`);
      console.log('Response data:', response.data);
      
      if (Array.isArray(response.data)) {
        setMovies(response.data);
      } else {
        setMovies([]);
        setError('Invalid data format received from server');
      }
      setLoading(false);
    } catch (error) {
      console.error('Error fetching movies:', error);
      setError('Failed to load movies');
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div style={styles.container}>
        <h1 style={styles.title}>🎬 Now Showing</h1>
        <div style={styles.loadingGrid}>
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} style={styles.skeletonCard}>
              <div style={styles.skeletonImage}></div>
              <div style={styles.skeletonContent}>
                <div style={styles.skeletonTitle}></div>
                <div style={styles.skeletonText}></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={styles.container}>
        <h1 style={styles.title}>🎬 Now Showing</h1>
        <div style={styles.errorContainer}>
          <p>⚠️ {error}</p>
          <button onClick={fetchMovies} style={styles.retryBtn}>Retry</button>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>🎬 Now Showing</h1>
      {movies.length === 0 ? (
        <div style={styles.noMovies}>
          <p>No movies available. Please add some movies to the database.</p>
        </div>
      ) : (
        <div style={styles.movieGrid}>
          {movies.map(movie => (
            <MovieCard key={movie._id} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    padding: '30px',
    maxWidth: '1200px',
    margin: '0 auto'
  },
  title: {
    fontSize: '32px',
    marginBottom: '30px',
    color: '#1a1a2e'
  },
  movieGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
    gap: '30px'
  },
  loadingGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
    gap: '30px'
  },
  skeletonCard: {
    backgroundColor: 'white',
    borderRadius: '10px',
    overflow: 'hidden',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
  },
  skeletonImage: {
    width: '100%',
    height: '350px',
    backgroundColor: '#e0e0e0',
    animation: 'pulse 1.5s ease-in-out infinite'
  },
  skeletonContent: {
    padding: '15px'
  },
  skeletonTitle: {
    height: '20px',
    backgroundColor: '#e0e0e0',
    marginBottom: '10px',
    borderRadius: '5px',
    animation: 'pulse 1.5s ease-in-out infinite'
  },
  skeletonText: {
    height: '40px',
    backgroundColor: '#e0e0e0',
    borderRadius: '5px',
    animation: 'pulse 1.5s ease-in-out infinite'
  },
  noMovies: {
    textAlign: 'center',
    padding: '50px',
    backgroundColor: '#f5f5f5',
    borderRadius: '10px'
  },
  errorContainer: {
    textAlign: 'center',
    padding: '50px',
    backgroundColor: '#ffebee',
    borderRadius: '10px',
    color: '#c62828'
  },
  retryBtn: {
    backgroundColor: '#e94560',
    color: 'white',
    border: 'none',
    padding: '10px 30px',
    borderRadius: '5px',
    fontSize: '16px',
    cursor: 'pointer',
    marginTop: '15px'
  }
};

export default Home;