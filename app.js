const express = require('express');
const app = express();
const port = 3000;
const path = require("path");
const ejsMate = require("ejs-mate");


app.set('view engine','ejs');
app.set("views",path.join(__dirname,"/views"));
app.use(express.static(path.join(__dirname,"/public")));
app.engine("ejs",ejsMate);

app.get('/', (req, res) => {
  res.send("welcome in rentler");
});

app.get("/customers",(req,res) => {
  res.render("customers/customerListing.ejs");
});

app.listen(port, () => {
  console.log(`app listening on port ${port}`);
});