// server.js
const express = require("express");
const path = require("path");
const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));
const port = process.env.PORT || 3000;

const projekte = [
  { id: 1, projektName: "Onlineshop", entwickler: "Anna", stunden: 20 },
  { id: 2, projektName: "Schulwebsite", entwickler: "Thomas", stunden: 40 },
  { id: 3, projektName: "Portfolio", entwickler: "Julia", stunden: 60 },
  { id: 4, projektName: "Blog", entwickler: "Markus", stunden: 30 },
  { id: 5, projektName: "Buchungsportal", entwickler: "Michael", stunden: 50 },
  { id: 6, projektName: "Firmenwebsite", entwickler: "Sarah", stunden: 80 },
  { id: 7, projektName: "Dashboard", entwickler: "David", stunden: 10 },
  { id: 8, projektName: "Forum", entwickler: "Lena", stunden: 45 },
  { id: 9, projektName: "Intranet", entwickler: "Paul", stunden: 25 },
  { id: 10, projektName: "Veranstaltungsseite", entwickler: "Laura", stunden: 35 },
];

app.get("/",(req, res) => {
    res.send("Hello, Violetta Gett!"); 
});

app.get("/projekte/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const projekt = projekte.find(p => p.id === id);

    if(!projekt){
        return res.status(404).json({error: "Projekt nicht gefunden!"});
    }
    res.json(projekt);
});

app.get("/projekte", (req, res) => {
    res.json(projekte);
});

app.post("/projekte", (req, res) => {
    const { projektName, entwickler, stunden } = req.body;
    if(!projektName || !entwickler || !stunden) {
        return res.status(400).json({error: "Alle Felder müssen ausgefüllt sein!"});
    }
    const newId = projekte.length ? projekte[projekte.length - 1].id + 1 : 1;
    const newProjekt = { id: newId, projektName, entwickler, stunden };
    projekte.push(newProjekt);
    res.status(201).json(newProjekt);
});

app.put("/projekte/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const { projektName, entwickler, stunden } = req.body;
    if(!projektName || !entwickler || !stunden) {
        return res.status(400).json({error: "Alle Felder müssen ausgefüllt sein!"});
    }
    const pos = projekte.findIndex(p => p.id === id);
    if(pos === -1){
        return res.status(404).json({error: "Projekt nicht gefunden!"});
    }
    projekte[pos] = { id, projektName, entwickler, stunden };
    res.json(projekte[pos]);
});

app.patch("/projekte/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const { projektName, entwickler, stunden } = req.body;
    const projekt = projekte.find(p => p.id === id);
    if(!projekt){
        return res.status(404).json({error: "Projekt nicht gefunden!"});
    }
    if(projektName !== undefined) projekt.projektName = projektName;
    if(entwickler !== undefined) projekt.entwickler = entwickler;
    if(stunden !== undefined) projekt.stunden = stunden;
    res.json(projekt);
});

app.delete("/projekte/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const pos = projekte.findIndex(p => p.id === id);
    if(pos === -1){
        return res.status(404).json({error: "Projekt nicht gefunden!"});
    }
    projekte.splice(pos, 1);
    return res.status(204).send();
});

// Start the server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});