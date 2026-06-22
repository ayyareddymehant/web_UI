const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
app.use(express.json());

// Folder where files will be saved
const SAVE_FOLDER = path.join(__dirname, "WEB_UI");

app.post("/save", (req, res) => {
    const { filename, data } = req.body;

    if (!filename || !data) {
        return res.status(400).send("Missing data");
    }

    const filePath = path.join(SAVE_FOLDER, filename + ".json");

    fs.writeFile(filePath, JSON.stringify(data, null, 2), (err) => {
        if (err) return res.status(500).send("Error saving file");

        res.send("File saved successfully");
    });
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});