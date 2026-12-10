const express = require('express')
const routes = require('./routes/about')
const app = express();



app.use(express.static('public'));
app.use(express.json());


app.use('/about', routes);
let html = `<h1 class="hmm" style="background = 'red'">Hello Tayyab<h1/>`;
app.get('/', (req, res) => {
    console.log(`Request URL: https//localhost:3000${req.originalUrl}`);
   
    res.send(`${html}`);

});


app.get('/:slug', (req, res) => {
    res.status(404).sendFile(__dirname + '/public/404.html');
});


const PORT = 3000;
const HOST = 'localhost';

app.listen(PORT, HOST, () => {
    console.log(`Server running at http://${HOST}:${PORT}/`);
});
