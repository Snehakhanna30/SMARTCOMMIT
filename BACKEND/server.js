const dotenv = require('dotenv');
dotenv.config();
const cors = require('cors');

const express = require('express');
const aiRoutes = require('./src/routes/ai.routes'); // <-- FIXED path

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/ai', aiRoutes);
 


app.get('/', (req, res) => {
  res.send('Server is running!');
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
