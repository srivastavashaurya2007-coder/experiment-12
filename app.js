import React, { useState } from 'react';
import './App.css';

function App() {
    const [name, setName] = useState('');

    return (
        <div className="container">
            <h1>MERN Application</h1>

            <h2>Welcome to My Website</h2>

            <input
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />

            <button onClick={async () => {
                const response = await fetch('http://localhost:5000/add', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ name })
                });
                alert(await response.text());
            }}>
                Add User
            </button>
        </div>
    );
}

export default App;
