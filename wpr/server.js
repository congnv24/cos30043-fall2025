// include library
const express = require('express');

// create new express app
const app = express();

// == 5. static files
app.use(express.static('public'));

//== 4. decode json body
app.use(express.json());
// decode form data -> req.body
app.use(express.urlencoded());

//== routes
app.get('/', (req, res) => {
    res.send('hello');
});

// 1. hello name - route param /hello/Na/2002
app.get('/hello/:name/:yob', (req, res) => {
    const name = req.params.name;
    const yob = req.params.yob;
    const age = 2025 - yob; 

    res.send('hello ' + name + ', your age: ' + age);
});

// 2. hello name - route query /hello?name=NA&yob=2002
app.get('/hello', (req, res) => {
    const name = req.query.name;
    const yob = req.query.yob;
    const age = 2025-yob;

    res.send('hello ' + name + ', your age: ' + age);
});

// 3. request body
app.post('/login', (req, res) => {
    const username = req.body.username;
    const password = req.body.password;

    const data = {
        message: 'hello ' + username
    }
    res.json(data);
});

// 5. start listening on port 
app.listen(3000, () => {
    console.log('server listening on port 3000...');
});