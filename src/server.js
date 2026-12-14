const app = require('./app');
const { connectDatabase } = require('./config/database');
require('dotenv').config();

const PORT = process.env.PORT || 3000;

connectDatabase().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
  });
});