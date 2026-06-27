import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const MovieCard = ({ movie }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  return (
    <div className="movie-card" style={styles.card}>
      {/* Loading Skeleton */}
      {!imageLoaded && !imageError && (
        <div style={styles.skeleton}>
          <div style={styles.skeletonImage}></div>
        </div>
      )}
      
      {/* Image */}
      <img
        src={imageError ? `https://via.placeholder.com/300x450/1a1a2e/e94560?text=${encodeURIComponent(movie.title)}` : movie.image}
        alt={movie.title}
        style={{
          ...styles.image,
          display: imageLoaded ? 'block' : 'none'
        }}
        onLoad={() => setImageLoaded(true)}
        onError={() => {
          setImageError(true);
          setImageLoaded(true);
        }}
      />
      
      <div style={styles.content}>
        <h3 style={styles.title}>{movie.title}</h3>
        <p style={styles.description}>
          {movie.description?.substring(0, 80)}...
        </p>
        <div style={styles.footer}>
          <span style={styles.rating}>⭐ {movie.rating}/10</span>
          <Link to={`/movies/${movie._id}`} style={styles.button}>
            Book Now
          </Link>
        </div>
      </div>
    </div>
  );
};

const styles = {
  card: {
    backgroundColor: 'white',
    borderRadius: '10px',
    overflow: 'hidden',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
    transition: 'transform 0.3s, boxShadow 0.3s',
    cursor: 'pointer',
    position: 'relative'
  },
  image: {
    width: '100%',
    height: '350px',
    objectFit: 'cover',
    backgroundColor: '#1a1a2e'
  },
  skeleton: {
    width: '100%',
    height: '350px',
    backgroundColor: '#1a1a2e'
  },
  skeletonImage: {
    width: '100%',
    height: '100%',
    background: 'linear-gradient(90deg, #1a1a2e 25%, #2a2a4e 50%, #1a1a2e 75%)',
    backgroundSize: '200% 100%',
    animation: 'shimmer 1.5s infinite'
  },
  content: {
    padding: '15px'
  },
  title: {
    margin: '0 0 10px 0',
    fontSize: '18px',
    color: '#1a1a2e'
  },
  description: {
    color: '#666',
    fontSize: '14px',
    marginBottom: '10px'
  },
  footer: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  rating: {
    color: '#f5a623',
    fontWeight: 'bold'
  },
  button: {
    backgroundColor: '#e94560',
    color: 'white',
    padding: '6px 12px',
    borderRadius: '5px',
    textDecoration: 'none',
    fontSize: '14px'
  }
};

export default MovieCard;