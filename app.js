const e = React.createElement;
const useState = React.useState;

function App() {
    const [name, setName] = useState('');
    const [message, setMessage] = useState('');

    async function addUser() {
        if (name.trim() === '') {
            setMessage('Please enter your name');
            return;
        }

        try {
            const response = await fetch('/add', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ name: name })
            });

            const result = await response.text();
            setMessage(result);
            setName('');
        } catch (error) {
            setMessage('Server connection failed');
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
