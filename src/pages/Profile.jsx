import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { API_URL } from '../config';

const Profile = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('bookings');

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    fetchUserBookings();
  }, [user, navigate]);

  const fetchUserBookings = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(`${API_URL}/bookings/user`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setBookings(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching bookings:', error);
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  if (loading) {
    return <div style={styles.loading}>Loading profile...</div>;
  }

  return (
    <div style={styles.container}>
      <div style={styles.profileHeader}>
        <div style={styles.avatar}>
          {user?.name?.charAt(0).toUpperCase()}
        </div>
        <h1 style={styles.userName}>{user?.name}</h1>
        <p style={styles.userEmail}>{user?.email}</p>
        <p style={styles.userPhone}>📱 {user?.phone}</p>
        <button onClick={logout} style={styles.logoutBtn}>
          Logout
        </button>
      </div>

      <div style={styles.tabs}>
        <button
          style={{
            ...styles.tab,
            backgroundColor: activeTab === 'bookings' ? '#e94560' : 'transparent',
            color: activeTab === 'bookings' ? 'white' : '#333'
          }}
          onClick={() => setActiveTab('bookings')}
        >
          My Bookings
        </button>
        <button
          style={{
            ...styles.tab,
            backgroundColor: activeTab === 'profile' ? '#e94560' : 'transparent',
            color: activeTab === 'profile' ? 'white' : '#333'
          }}
          onClick={() => setActiveTab('profile')}
        >
          Profile Settings
        </button>
      </div>

      <div style={styles.content}>
        {activeTab === 'bookings' ? (
          <div>
            <h2 style={styles.sectionTitle}>Your Bookings</h2>
            {bookings.length === 0 ? (
              <div style={styles.noBookings}>
                <p>No bookings yet. Start booking your favorite movies! 🎬</p>
                <button
                  onClick={() => navigate('/movies')}
                  style={styles.browseBtn}
                >
                  Browse Movies
                </button>
              </div>
            ) : (
              <div style={styles.bookingList}>
                {bookings.map((booking) => (
                  <div key={booking._id} style={styles.bookingCard}>
                    <div style={styles.bookingHeader}>
                      <h3>{booking.showId?.movieId?.title || 'Movie'}</h3>
                      <span style={styles.bookingStatus}>✅ Confirmed</span>
                    </div>
                    <div style={styles.bookingDetails}>
                      <p>📍 {booking.showId?.theatreId?.name || 'Theatre'}</p>
                      <p>🕐 {booking.showId?.time || 'Time'}</p>
                      <p>📅 {formatDate(booking.showId?.date)}</p>
                      <p>💺 Seats: {booking.seats.join(', ')}</p>
                      <p>💰 Total: ₹{booking.totalPrice}</p>
                      <p style={styles.bookingDate}>
                        Booked on: {formatDate(booking.bookingDate)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div style={styles.profileSettings}>
            <h2 style={styles.sectionTitle}>Profile Settings</h2>
            <div style={styles.settingsForm}>
              <div style={styles.formGroup}>
                <label style={styles.label}>Full Name</label>
                <input
                  type="text"
                  value={user?.name || ''}
                  style={styles.input}
                  disabled
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Email</label>
                <input
                  type="email"
                  value={user?.email || ''}
                  style={styles.input}
                  disabled
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Phone</label>
                <input
                  type="tel"
                  value={user?.phone || ''}
                  style={styles.input}
                  disabled
                />
              </div>
              <p style={styles.updateNote}>
                ⚠️ To update your profile, please contact support
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: '30px',
    maxWidth: '1000px',
    margin: '0 auto'
  },
  profileHeader: {
    textAlign: 'center',
    padding: '30px',
    backgroundColor: 'white',
    borderRadius: '10px',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
    marginBottom: '30px'
  },
  avatar: {
    width: '80px',
    height: '80px',
    borderRadius: '50%',
    backgroundColor: '#e94560',
    color: 'white',
    fontSize: '36px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 15px'
  },
  userName: {
    fontSize: '28px',
    margin: '10px 0 5px',
    color: '#1a1a2e'
  },
  userEmail: {
    color: '#666',
    margin: '5px 0'
  },
  userPhone: {
    color: '#666',
    margin: '5px 0 15px'
  },
  logoutBtn: {
    backgroundColor: '#e94560',
    color: 'white',
    border: 'none',
    padding: '10px 30px',
    borderRadius: '5px',
    fontSize: '16px',
    cursor: 'pointer'
  },
  tabs: {
    display: 'flex',
    gap: '10px',
    marginBottom: '30px'
  },
  tab: {
    padding: '12px 24px',
    border: 'none',
    borderRadius: '5px',
    fontSize: '16px',
    cursor: 'pointer',
    transition: 'background-color 0.3s'
  },
  content: {
    backgroundColor: 'white',
    padding: '30px',
    borderRadius: '10px',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
  },
  sectionTitle: {
    marginBottom: '20px',
    color: '#1a1a2e'
  },
  bookingList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px'
  },
  bookingCard: {
    border: '1px solid #eee',
    padding: '20px',
    borderRadius: '8px',
    transition: 'box-shadow 0.3s'
  },
  bookingHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '10px'
  },
  bookingStatus: {
    backgroundColor: '#4CAF50',
    color: 'white',
    padding: '4px 12px',
    borderRadius: '12px',
    fontSize: '14px'
  },
  bookingDetails: {
    color: '#666'
  },
  bookingDate: {
    marginTop: '10px',
    fontSize: '12px',
    color: '#999'
  },
  noBookings: {
    textAlign: 'center',
    padding: '40px 0'
  },
  browseBtn: {
    backgroundColor: '#e94560',
    color: 'white',
    border: 'none',
    padding: '10px 30px',
    borderRadius: '5px',
    fontSize: '16px',
    cursor: 'pointer',
    marginTop: '15px'
  },
  profileSettings: {
    maxWidth: '500px',
    margin: '0 auto'
  },
  settingsForm: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px'
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '5px'
  },
  label: {
    fontWeight: 'bold',
    color: '#333',
    fontSize: '14px'
  },
  input: {
    padding: '12px',
    border: '1px solid #ddd',
    borderRadius: '5px',
    fontSize: '16px',
    backgroundColor: '#f9f9f9'
  },
  updateNote: {
    textAlign: 'center',
    color: '#666',
    marginTop: '10px',
    fontSize: '14px'
  },
  loading: {
    textAlign: 'center',
    fontSize: '24px',
    marginTop: '100px'
  }
};

export default Profile;