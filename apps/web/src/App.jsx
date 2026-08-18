import React from 'react';
import './App.css';
import LoginCard from './components/organisms/LoginCard';

function App() {
  return (
    <main className="app-shell">
      <div className="background-mark" aria-hidden="true">
        <span>C</span>
        <span>C</span>
      </div>
      <LoginCard />
    </main>
  );
}

export default App;
