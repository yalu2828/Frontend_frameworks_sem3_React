import React, { useState } from 'react';

function ChangeMode() {
  let [count, setCount] = useState(true);

  function handleMode() {
    setCount(!count);
  }

  const pageStyle = {
    backgroundColor: count ? 'white' : 'black',
    color: count ? 'black' : 'white',
    height: '100vh',
    textAlign: 'center',
    paddingTop: '50px'
  };

  return (
    <div style={pageStyle}>
      <h1>{count ? 'Light Mode' : 'Dark Mode'}</h1>
      <button onClick={handleMode}>Change Mode</button>
    </div>
  );
}

export default ChangeMode;
