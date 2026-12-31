const express = require('express');
const app = express();
const port = 3000;
const path = require("path");
const ejsMate = require("ejs-mate");
const mysql = require("mysql2");
const {randomUUID} = require("crypto");


app.set('view engine','ejs');
app.set("views",path.join(__dirname,"/views"));
app.use(express.static(path.join(__dirname,"/public")));
app.engine("ejs",ejsMate);
app.use(express.urlencoded({extended:true}));
app.use(express.json());

const connection = mysql.createConnection({
  host:'localhost',
  user:'root',
  database:'rentler',
  password:'par2005',
});

app.get('/', (req, res) => {
  res.redirect("/customers");
});

//View all customers
app.get("/customers",(req,res) => {
  let q = `SELECT customer_id,
          customer_name,
          phone_number,
          address,
          DATE_FORMAT(created_at, '%d-%b-%y %a') AS created_at,
          loyalty FROM customer;`;
  try{
    connection.query(q,(err,result) => {
      if (err) throw err;
      res.render("customers/customerListing.ejs",{result});

    });
  } catch(err) {
    console.log(err);
  }
});

//Add new Customer form
app.get("/customers/new", (req,res) => {
  res.render("customers/customerNew.ejs");
});

//Add new customer in DB
app.post("/customers",(req,res) => {
  let user = req.body.customer;
  let q = `INSERT INTO customer VALUES (?,?,?,?,CURDATE(),?)`;
  let newUser = [randomUUID(),user.name,user.phone,user.address,user.loyalty];
  try{
    connection.query(q,newUser,(err,result) => {
      if (err) throw err;
      console.log(result);
      res.redirect("/customers");
    });
  } catch(err) {
    console.log(err);
  }
});

app.listen(port, () => {
  console.log(`app listening on port ${port}`);
});