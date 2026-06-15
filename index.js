const express = require('express');
const app = express();
const port = 3000;

const summarizeText = require('./summarize.js');

app.use(express.json());
app.use(express.static('public'));

app.post('/summarize', (req, res) => {
  const text = req.body.text_to_summarize;

  if (!text) {
    return res.status(400).send("No text provided.");
  }

  summarizeText(text)
    .then(response => {
      res.send(response);
    })
    .catch(error => {
      console.log(error.message);
      res.status(500).send("An error occurred.");
    });
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});