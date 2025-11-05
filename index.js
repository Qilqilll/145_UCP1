const express = require('express');
const app = express();
const port = process.env.PORT || 3000;
const db = require('./models');
const hotel = require('./models/hotel');

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Sinkronisasi database terlebih dahulu, lalu mulai server sekali saja.
db.sequelize.sync()
    .then(() => {
        app.listen(port, '0.0.0.0', () => {
            console.log(`Server started on port ${port}`);
        });
    })
    .catch((err) => {
        console.error('DB sync error:', err);
    });

app.post('/hotel', async (req, res) => {
    const data = req.body;
    try {
        const hotel = await db.hotel.create(data);
        // Kembalikan objek yang dibuat dengan status 201
        res.status(201).send(hotel);
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
});

app.get('/hotel', async (req, res) => {
    try{
        const hotels = await db.hotel.findAll();
        res.send(hotels);
    }
    catch (error){
        res.send({message : error.message});
    }
});

app.put('/hotel/:id', async (req, res) => {
    const id = req.params.id;
    const data = req.body;
    try {
        const hotel = await db.hotel.findByPk(id);
        if (!hotel) {
            return res.status(404).send({ message: 'hotel not found' });
        }
        await hotel.update(data);   
        res.send({ message: 'hotel berhasil di update' });
    } 
    catch (error) {
        res.send({ message: error.message });
    }
});

app.delete('/hotel/:id', async (req, res) => {
    const id = req.params.id;
    try {
        const hotel = await db.hotel.findByPk(id);
        if (!hotel) {
            return res.status(404).send({ message: 'hotel not found' });
        }
        await hotel.destroy();
        res.send({ message: 'hotel berhasil dihapus' });
    } catch (error) {
        res.send({ message: error.message });
    }
});