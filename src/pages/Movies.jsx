import React, { useState, useEffect } from 'react';
import axios from 'axios';
import MovieCard from '../components/MovieCard';
import { API_URL } from '../config';

const Movies = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchMovies();
  }, []);

  const fetchMovies = async () => {
    try {
      const response = await axios.get(`${API_URL}/movies`);
      console.log('Movies response:', response.data);
      
      if (Array.isArray(response.data)) {
        setMovies(response.data);
      } else {
        setMovies([]);
        setError('Invalid data format');
      }
      setLoading(false);
    } catch (error) {
      console.error('Error fetching movies:', error);
      setError('Failed to load movies');
      setLoading(false);
    }
  };

  const filteredMovies = Array.isArray(movies) 
    ? movies.filter(movie =>
        movie.title?.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : [];

  if (loading) {
    return <div style={styles.loading}>Loading movies...</div>;
  }

  if (error) {
    return (
      <div style={styles.container}>
        <h1 style={styles.title}>All Movies</h1>
        <div style={styles.errorContainer}>
          <p>⚠️ {error}</p>
          <button onClick={fetchMovies} style={styles.retryBtn}>Retry</button>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>All Movies</h1>
      <input
        type="text"
        placeholder="Search movies..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={styles.searchInput}
      />
      <div style={styles.movieGrid}>
        {filteredMovies.length === 0 ? (
          <div style={styles.noMovies}>
            {searchTerm ? 'No movies match your search' : 'No movies available'}
          </div>
        ) : (
          filteredMovies.map(movie => (
            <MovieCard key={movie._id} movie={movie} />
          ))
        )}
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
  title: {
    fontSize: '32px',
    marginBottom: '20px',
    color: '#1a1a2e'
  },
  searchInput: {
    width: '100%',
    padding: '12px',
    fontSize: '16px',
    borderRadius: '8px',
    border: '1px solid #ddd',
    marginBottom: '30px'
  },
  movieGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
    gap: '30px'
  },
  loading: {
    textAlign: 'center',
    fontSize: '24px',
    marginTop: '100px'
  },
  noMovies: {
    textAlign: 'center',
    padding: '50px',
    backgroundColor: '#f5f5f5',
    borderRadius: '10px',
    gridColumn: '1 / -1'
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

export default Movies;