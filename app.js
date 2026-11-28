import React, { useState } from 'react';
import './App.css';

function App() {
    const [name, setName] = useState('');
    const [message, setMessage] = useState('');

    const addUser = async () => {
        if (!name.trim()) {
            setMessage("Please enter your name");
            return;
        }

        try {
            const response = await fetch('http://localhost:5000/add', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ name })
            });

            const result = await response.text();
            setMessage(result);
            setName('');
        } catch (error) {
            setMessage("Server connection failed");
        }
    };

    return (
        <div className="container">
            <h1>MERN Application</h1>

            <input
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />

            <button onClick={addUser}>Add User</button>

            <p>{message}</p>
        </div>
    );
}

export default App;
