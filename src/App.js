import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Map from './components/Map';
import RestaurantCard from './components/RestaurantCard';
import { auth } from './firebase';
import { onAuthStateChanged } from 'firebase/auth';
import './App.css';

const restaurants = [
  { id: 1, name: "Murugan Idli Shop", lat: 12.9712, lng: 79.1583, cuisine: "South Indian", priceRange: "₹50-150" },
  { id: 2, name: "Vrindavan Restaurant", lat: 12.9681, lng: 79.1521, cuisine: "North Indian", priceRange: "₹100-250" },
  { id: 3, name: "Hotel Darbar", lat: 12.9650, lng: 79.1540, cuisine: "Biryani", priceRange: "₹80-200" },
  { id: 4, name: "Anjappar Chettinad", lat: 12.9720, lng: 79.1600, cuisine: "Chettinad", priceRange: "₹150-350" },
  { id: 5, name: "Pizza Corner", lat: 12.9665, lng: 79.1570, cuisine: "Fast Food", priceRange: "₹200-400" },
];

function App() {
  const [selected, setSelected] = useState(null);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return unsubscribe;
  }, []);

  return (
    <div className="App">
      <Navbar user={user} />
      <div style={{ display: 'flex', height: '90vh' }}>
        <div style={{ width: '30%', overflowY: 'auto', backgroundColor: '#f9f9f9', padding: '10px' }}>
          {restaurants.map(r => (
            <RestaurantCard
              key={r.id}
              restaurant={r}
              onClick={() => setSelected(r)}
              isSelected={selected && selected.id === r.id}
              user={user}
            />
          ))}
        </div>
        <div style={{ width: '70%' }}>
          <Map restaurants={restaurants} selected={selected} setSelected={setSelected} />
        </div>
      </div>
    </div>
  );
}

export default App;