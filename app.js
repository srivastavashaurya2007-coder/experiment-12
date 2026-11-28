const e = React.createElement;
const useState = React.useState;

// Replace this with your deployed backend URL
const API_URL = "https://YOUR-BACKEND-URL";

function App() {
    const [name, setName] = useState('');
    const [message, setMessage] = useState('');

    async function addUser() {
        if (name.trim() === '') {
            setMessage('Please enter your name');
            return;
        }

        try {
            const response = await fetch(API_URL + '/add', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ name: name })
            });

            const result = await response.text();

            if (!response.ok) {
                throw new Error(result);
            }

            setMessage(result);
            setName('');

        } catch (error) {
            setMessage('Unable to connect to the backend');
        }
    }

    return e('div', { className: 'container' },
        e('h1', null, 'MERN Application'),
        e('h2', null, 'Welcome to My Website'),

        e('input', {
            type: 'text',
            placeholder: 'Enter your name',
            value: name,
            onChange: (event) => setName(event.target.value)
        }),

        e('button', { onClick: addUser }, 'Add User'),

        e('p', null, message)
    );
}

const root = ReactDOM.createRoot(
    document.getElementById('root')
);

root.render(e(App));
