import express from "express";

const app = express();

app.get("/", (req, res) => {
    res.status(200).json("Hey it is a joke.")
});

app.get("/get-joke", (req, res) => {
    res.status(200).json("Hey it is also a joke.");
});

app.listen(3000)