import React, { useState } from 'react';

function App() {
    const [name, setName] = useState('');
    const [message, setMessage] = useState('');

    const addUser = async () => {
        const response = await fetch(
            'http://localhost:5000/add',
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ name })
            }
        );

        setMessage(await response.text());
        setName('');
    };

    return (
        <div>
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
