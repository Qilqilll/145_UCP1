const express = require('express');
const app = express();
const port = process.env.PORT || 3000;
const db = require('./models');
const hotel = require('./models/hotel');

app.use(express.json());
app.use(express.urlencoded({ extended: false }));