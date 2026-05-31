import React from 'react';

function Navbar()
{
    return(
        <nav style ={{
            backgroundColor: '#ff6b35',
            padding: '15px 30px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            boxShadow: '0 2px 4px rgba(0, 0, 0, 0.2)'
        }}>

            <h1 style={{ color: 'white', margin: 0, fontSize:'24px' }}>FoodMap</h1>
            <p style={{ color: 'white', margin: 0 }}>Discover the best food spots around you!</p>

        </nav>
    );

}

export default Navbar;  