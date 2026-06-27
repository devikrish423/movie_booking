import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { API_URL } from '../config';

const Booking = () => {
  const { showId } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [show, setShow] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    fetchShowDetails();
  }, [showId, user]);

  const fetchShowDetails = async () => {
    try {
      const response = await axios.get(`${API_URL}/shows/${showId}`);
      setShow(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error:', error);
      setLoading(false);
    }
  };

  const toggleSeat = (seat) => {
    if (selectedSeats.includes(seat)) {
      setSelectedSeats(selectedSeats.filter(s => s !== seat));
    } else {
      setSelectedSeats([...selectedSeats, seat]);
    }
  };

  const handleBooking = async () => {
    if (selectedSeats.length === 0) {
      alert('Please select at least one seat');
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const response = await axios.post(
        `${API_URL}/bookings`,
        {
          showId,
          seats: selectedSeats
        },
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      alert(`✅ Booking confirmed! Total: ₹${response.data.booking.totalPrice}`);
      navigate('/profile');
    } catch (error) {
      console.error('Booking error:', error);
      alert('Booking failed. Please try again.');
    }
  };

  if (loading) return <div style={styles.loading}>Loading...</div>;
  if (!show) return <div>Show not found</div>;

  const totalPrice = selectedSeats.length * show.price;

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>🎫 Select Your Seats</h1>
      
      <div style={styles.showInfo}>
        <h3>{show.movieId?.title || 'Movie'}</h3>
        <p>📍 {show.theatreId?.name || 'Theatre'}</p>
        <p>🕐 {show.time}</p>
        <p>💰 ₹{show.price} per seat</p>
      </div>

      <div style={styles.seatGrid}>
        {show.availableSeats?.map(seat => (
          <button
            key={seat}
            onClick={() => toggleSeat(seat)}
            style={{
              ...styles.seat,
              backgroundColor: selectedSeats.includes(seat) ? '#e94560' : '#4CAF50'
            }}
          >
            {seat}
          </button>
        ))}
      </div>

      <div style={styles.summary}>
        <p>Selected Seats: {selectedSeats.join(', ') || 'None'}</p>
        <p>Total: ₹{totalPrice}</p>
        <button onClick={handleBooking} style={styles.bookBtn}>
          Confirm Booking
        </button>
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: '30px',
    maxWidth: '800px',
    margin: '0 auto'
  },
  title: {
    textAlign: 'center',
    marginBottom: '30px'
  },
  showInfo: {
    backgroundColor: '#f5f5f5',
    padding: '20px',
    borderRadius: '10px',
    marginBottom: '30px'
  },
  seatGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(8, 1fr)',
    gap: '10px',
    marginBottom: '30px'
  },
  seat: {
    padding: '15px',
    border: 'none',
    borderRadius: '5px',
    color: 'white',
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: 'transform 0.2s'
  },
  summary: {
    textAlign: 'center',
    padding: '20px',
    backgroundColor: '#f5f5f5',
    borderRadius: '10px'
  },
  bookBtn: {
    backgroundColor: '#e94560',
    color: 'white',
    border: 'none',
    padding: '12px 40px',
    borderRadius: '5px',
    fontSize: '18px',
    cursor: 'pointer',
    marginTop: '10px'
  },
  loading: {
    textAlign: 'center',
    fontSize: '24px',
    marginTop: '100px'
  }
};

export default Booking;