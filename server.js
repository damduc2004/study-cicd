const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('Hello CI/CD Study Dev!');
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
