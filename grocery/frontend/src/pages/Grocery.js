import React from 'react';

export default function Grocery() {
  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      minHeight: '80vh',
      backgroundImage: "url('/welcome.png')",
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
      width: '100vw',
      height: '100vh',
    }}>
      <h1 style={{ 
        color: '#fff', 
        fontWeight: 700, 
        fontSize: '2.5rem', 
        letterSpacing: '1px', 
        textShadow: '2px 2px 8px #0008'
      }}>
        Welcome to Shopping!
      </h1>
    </div>
  );
}
