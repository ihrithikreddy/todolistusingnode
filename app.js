const express = require("express");
const bodyParser = require("body-parser");

const app = express();
app.set("view engine", "ejs");
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

let todos = [];

app.get("/", (req, res) => {
    res.render("index", { todos: todos });
});

app.post("/add", (req, res) => {
    todos.push(req.body.task);
    res.redirect("/");
});

app.post("/delete", (req, res) => {
    todos.splice(req.body.index, 1);
    res.redirect("/");
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});