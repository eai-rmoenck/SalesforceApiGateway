const express = require("express");

const app = express();
const port = process.env.PORT || 8080;

app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.listen(port, () => {
  console.log(`Salesforce API Gateway running on port ${port}`);
});
