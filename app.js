async function addUser() {
    const name = document.getElementById('username').value;

    if (name.trim() === '') {
        document.getElementById('message').innerText =
            'Please enter your name';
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

        document.getElementById('message').innerText = result;
        document.getElementById('username').value = '';
    } catch (error) {
        document.getElementById('message').innerText =
            'Server connection failed';
    }
}
