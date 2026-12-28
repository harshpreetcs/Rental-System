const express = require('express');
const app = express();
const port = 3000;
const path = require("path");
const ejsMate = require("ejs-mate");
const mysql = require("mysql2");


app.set('view engine','ejs');
app.set("views",path.join(__dirname,"/views"));
app.use(express.static(path.join(__dirname,"/public")));
app.engine("ejs",ejsMate);

const connection = mysql.createConnection({
  host:'localhost',
  user:'root',
  database:'rentler',
  password:'par2005',
});

app.get('/', (req, res) => {
  res.send("welcome in rentler");
});

app.get("/customers",(req,res) => {
  let q = `SELECT * FROM customer;`;
  try{
    connection.query(q,(err,result) => {
      if (err) throw err;
      // console.log(result[2]);
      res.render("customers/customerListing.ejs",{result});

    });
  } catch(err) {
    console.log(err);
  }
});

app.listen(port, () => {
  console.log(`app listening on port ${port}`);
});