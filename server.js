const express = require("express");

const app = express();
const PORT = 3000;

app.set("view engine", "ejs");

app.use(express.static("public"));
app.use(express.json());

// Home page
app.get("/", (req, res) => {
    res.render("index");
});

// Server-side coin flip
app.post("/flip", (req, res) => {

    const result = Math.random() < 0.5 ? "Heads" : "Tails";

    res.json({
        result
    });

});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});