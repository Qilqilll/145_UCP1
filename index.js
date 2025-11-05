const express = require('express');
const app = express();
const port = process.env.PORT || 3000;
const db = require('./models');
const hotel = require('./models/hotel');

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

db.sequelize.sync()
    .then(() => {
        app.listen(port, '0.0.0.0', () => {
            console.log(`Server started on port ${port}`);
        });
    })
    .catch((err) => {
        console.error('DB sync error:', err);
    });