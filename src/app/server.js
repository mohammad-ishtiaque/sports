const express = require('express');
const cors = require('cors');
const matchesRoutes = require('./Match/match.router');


const app = express();
const PORT =  3000;

app.use(cors());
app.use(express.json());

app.use('/matches', matchesRoutes);

app.get('/', (req, res) => {
  res.json({ 
    message: 'Sports Fixtures API is running!'  ,
  });
});

app.use((req, res) => {
  res.status(404).json({
    message: 'Route not found'
  });
});

app.listen(PORT, () => {
  console.log(`Server running on  http://localhost:${PORT}`);
});