import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const handleClick = () => {
    alert("Hey from React!");
  }
  return (
    <>
      <div>
        
        <button onClick={handleClick}>
          Click Me
        </button>
        </div>
        </>
  );
}

export default App;
