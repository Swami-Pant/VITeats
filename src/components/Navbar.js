import React from 'react';
import { auth } from '../firebase';
import { GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';

function Navbar({ user }) {
  const handleLogin = async () => {
  try {
    const provider = new GoogleAuthProvider();
    await signInWithPopup(auth, provider);
  } catch (error) {
    if (error.code !== 'auth/cancelled-popup-request' && error.code !== 'auth/popup-closed-by-user') {
      console.error('Login error:', error);
    }
  }
};

  const handleLogout = async () => {
    await signOut(auth);
  };

  return (
    <nav style={{
      backgroundColor: '#ff6b35',
      padding: '15px 30px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      boxShadow: '0 2px 8px rgba(0,0,0,0.2)'
    }}>
      <h1 style={{ color: 'white', margin: 0, fontSize: '24px' }}>
        VITeats
      </h1>
      <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
        {user ? (
          <>
            <span style={{ color: 'white' }}>Hi, {user.displayName.split(' ')[0]}!</span>
            <button
              onClick={handleLogout}
              style={{ padding: '8px 16px', borderRadius: '20px', border: 'none', cursor: 'pointer' }}
            >
              Logout
            </button>
          </>
        ) : (
          <button
            onClick={handleLogin}
            style={{ padding: '8px 16px', borderRadius: '20px', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}
          >
            Login with Google
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;