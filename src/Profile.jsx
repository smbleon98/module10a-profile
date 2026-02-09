import React from 'react';

function AuthorProfile(props) { 
  const { name, occupation, lifetime, quote} = props; 
  const [showQuote, setShowQuote] = React.useState(false); 

  const toggleQuote = () => {   
    setShowQuote(!showQuote);
  };

  return (
    <div style={{
      maxWidth: '350px',  
      padding: '20px',
      border: '1px solid #ccc',
      borderRadius: '12px',
      fontFamily: 'Arial, sans-serif',
      textAlign: 'center',
      margin: '20px auto',
      backgroundColor: '#f9f9f9',
      boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)'
    }}>
      <img
        src={'https://www.literaryladiesguide.com/wp-content/uploads/2019/03/Gabriela-Mistral.jpg'}
        alt={name + "'s profile"}
        style={{ width: '100px', height: '100px', borderRadius: '50%', objectFit: 'cover', marginBottom: '12px' }}
      />
      <h2 style={{ margin: '0', fontSize: '22px' }}>{name}</h2> 
      <p style={{ margin: '4px 0', fontSize: '16px' }}>{lifetime}</p>
      <p style={{ margin: '4px 0', fontSize: '16px' }}>{occupation}</p>

      <button onClick={toggleQuote} style={{
        marginTop: '12px',
        padding: '8px 16px',
        fontSize: '14px',
        borderRadius: '6px',
        border: 'none',
        cursor: 'pointer',
        backgroundColor: '#007BFF',
        color: 'white'
      }}>
        {showQuote ? 'Hide Quote' : 'Show Quote'}
      </button>

      {showQuote && <p style={{ marginTop: '16px', fontSize: '14px' }}><i>{quote}</i></p>}
    </div>
  );
}

export default AuthorProfile;
