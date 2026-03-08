require('dotenv').config(); 

const express = require('express');
const { MongoClient, ObjectId } = require('mongodb');

const app = express();

app.use(express.json());
app.use(express.static('public'));

const PORT = process.env.PORT || 3000;

if (!process.env.MONGO_URI) {
  console.error("ERROR: MONGO_URI no está definida en .env");
  process.exit(1);
}

console.log("MONGO_URI leída correctamente:", process.env.MONGO_URI); 

const client = new MongoClient(process.env.MONGO_URI);

async function connectarDB() {
  try {
    await client.connect();

    const db = client.db('meteoDB');
    const alertesCol = db.collection('alertes');

    console.log("Connectat a MongoDB Atlas");

    app.get('/api/alertes', async (req, res) => {
      const resultat = await alertesCol.find().toArray();
      res.json(resultat);
    });

    app.post('/api/alertes', async (req, res) => {
      const resultat = await alertesCol.insertOne(req.body);
      res.status(201).json(resultat);
    });

    app.put('/api/alertes/:id', async (req, res) => {
      const id = req.params.id;
      await alertesCol.updateOne(
        { _id: new ObjectId(id) },
        { $set: req.body }
      );
      res.json({ missatge: "Actualitzat" });
    });

    app.delete('/api/alertes/:id', async (req, res) => {
      const id = req.params.id;
      await alertesCol.deleteOne({ _id: new ObjectId(id) });
      res.json({ missatge: "Eliminat" });
    });

    app.listen(PORT, () => {
      console.log(`Servidor executant-se a http://localhost:${PORT}`);
    });

  } catch (err) {
    console.error("Error connectant a MongoDB:", err);
  }
}

connectarDB();