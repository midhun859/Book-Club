const express = require("express");
const path = require("path");
const bodyParser = require("body-parser");

const app = express();

// view engine setup
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

// middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

let bookData = { title: "", pages: "" };

// routes
app.get("/", (req, res) => {
  res.render("index", { title: "Home" });
});

app.get("/add", (req, res) => {
  res.render("add", { title: "Add Book" });
});

app.post("/add", (req, res) => {
  bookData.title = req.body.title;
  bookData.pages = req.body.pages;
  res.redirect("/thankyou");
});

app.get("/thankyou", (req, res) => {
  res.render("thankyou", { title: "Thank You", book: bookData });
});

app.get("/title", (req, res) => {
  res.render("title", { title: "Book Title", book: bookData });
});

app.get("/pages", (req, res) => {
  res.render("pages", { title: "Book Pages", book: bookData });
});

// ✅ important: export app so bin/www can use it
module.exports = app;
