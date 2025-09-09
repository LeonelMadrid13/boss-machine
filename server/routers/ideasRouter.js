const express = require('express');
const ideasRouter = express.Router();
const db = require('../db');
const checkMillionDollarIdea = require('../checkMillionDollarIdea.js');

ideasRouter.param('ideaId', (req, res, next, id) => {
    // Middleware to handle ideaId parameter
    // TODO: Implement logic to verify ideaId exists
    const found = db.getFromDatabaseById('ideas', id);
    if (found) {
        req.ideaId = id;
        next();
    } else {
        res.status(404).send();
    }
});

// Add your idea routes here
ideasRouter.get('/', (req, res) => {
    const ideas = db.getAllFromDatabase('ideas');
    res.send(ideas);
});

ideasRouter.post('/', checkMillionDollarIdea, (req, res) => {
    const newIdea = req.body;
    db.addToDatabase('ideas', newIdea);
    res.status(201).send(newIdea);
});

ideasRouter.get('/:ideaId', (req, res) => {
    const idea = db.getFromDatabaseById('ideas', req.ideaId);
    res.send(idea);
});

ideasRouter.put('/:ideaId', (req, res) => {
    const updatedIdea = req.body;

    const idea = db.getFromDatabaseById('ideas', req.ideaId);

    for (let key in idea) {
        if (!(key in updatedIdea)) {
            updatedIdea[key] = idea[key];
        }
    }

    db.updateInstanceInDatabase('ideas', updatedIdea);
    res.send(updatedIdea);
});

ideasRouter.delete('/:ideaId', (req, res) => {
    db.deleteFromDatabasebyId('ideas', req.ideaId);
    res.status(204).send();
});

module.exports = ideasRouter;