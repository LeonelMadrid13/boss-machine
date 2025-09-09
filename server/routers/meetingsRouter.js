const express = require('express');
const meetingsRouter = express.Router();
const db = require('../db');

// Add your meeting routes here
meetingsRouter.get('/', (req, res) => {
    const meetings = db.getAllFromDatabase('meetings');
    res.send(meetings);
});

meetingsRouter.post('/', (req, res) => {
    const newMeeting = db.createMeeting();
    db.addToDatabase('meetings', newMeeting);
    res.status(201).send(newMeeting);
});

meetingsRouter.delete('/', (req, res) => {
    db.deleteAllFromDatabase('meetings');
    res.status(204).send();
});

module.exports = meetingsRouter;