import React from 'react';

function RestaurantCard({ restaurant, onClick, isSelected }) {
    return (
        <div
            onClick={onClick}
            style={{
                backgroundColor: isSelected ? '#fff3ee' : 'white',
                border: isSelected ? '2px solid #ff6b35' : '2px solid #eee',
                borderRadius: '10px',
                padding: '15px',
                marginBottom: '10px',
                cursor: 'pointer',
            }}
        >
            <h3 style={{ margin: '0 0 5px 0', color: '#333' }}>
            <a
                href={'https://www.google.com/maps/dir/?api=1&destination=' + restaurant.lat + ',' + restaurant.lng}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#333', textDecoration: 'underline' }}
            >
                {restaurant.name}
            </a>
            </h3>

            <p style={{ margin: '0 0 3px 0', color: '#888', fontSize: '14px' }}>{restaurant.cuisine}</p>
      <p style={{ margin: 0, color: '#ff6b35', fontWeight: 'bold', fontSize: '14px' }}>{restaurant.priceRange}</p>



        </div>

    );
}

export default RestaurantCard;