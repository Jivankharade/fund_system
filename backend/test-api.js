fetch('http://localhost:4001/api/issues', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json'
    },
    body: JSON.stringify({
        title: 'Test Issue',
        description: 'Testing issue submission',
        location: 'Ward 1',
        category: 'Test',
        image: ''
    })
})
    .then(res => {
        if (!res.ok) {
            throw new Error('Network response was not ok');
        }
        return res.json();
    })
    .then(data => console.log('Success:', data))
    .catch(error => console.error('Error:', error));
