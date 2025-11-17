const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const bodyParser = require('body-parser');
const connectDB = require('./config/db');
const productRoutes = require('./routes/productroutes');
const contactRoutes = require('./routes/contactroutes');
const path = require("path");

dotenv.config();
connectDB();

const app = express();

// Middlewares
app.use(cors());
app.use(bodyParser.json());
app.use(express.urlencoded({ extended: true }));

// Serve uploaded images
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.get('/', (req, res) => {
  res.send('Welcome to the backend API!');
});

// Routes
app.use('/api/products', productRoutes);
app.use('/api/contact', contactRoutes);

// PORT
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => 
  console.log(`Server running at http://localhost:${PORT}`)
);
