require('dotenv').config();
const express = require('express');

const connectDB = require('./config/db');
const logger = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');
const articleRoutes = require('./routes/article.routes');
const authRoutes = require('./routes/auth.routes');

const app = express();

connectDB();

app.use(express.json());
app.use(logger);

app.get('/', (req, res) => {
  res.json({ message: 'Blog API is running. Try /api/articles' });
});

app.use('/api/auth', authRoutes);
app.use('/api/articles', articleRoutes);

app.use(errorHandler); // always last

const PORT = process.env.PORT || 5003;
app.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
});
