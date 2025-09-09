const express = require('express');
const minionsRouter = express.Router();
const db = require('../db');

minionsRouter.param('minionId', (req, res, next, id) => {
  // Middleware to handle minionId parameter
  // TODO: Implement logic to verify minionId exists
  const found = db.getFromDatabaseById('minions', id);
  if (found) {
    req.minionId = id;
    next();
  } else {
    res.status(404).send();
  }
});

minionsRouter.param('workId', (req, res, next, id) => {
  // Middleware to handle workId parameter
  const found = db.getFromDatabaseById('work', id);
  if (found) {
    req.workId = id;
    next();
  } else {
    res.status(404).send();
  }
});

// Add your minion routes here
minionsRouter.get('/', (req, res) => {
  const minions = db.getAllFromDatabase('minions');
  res.send(minions);
});

minionsRouter.post('/', (req, res) => {
  const newMinion = req.body;
  db.addToDatabase('minions', newMinion);
  res.status(201).send(newMinion);
});

minionsRouter.get('/:minionId', (req, res) => {
  const minion = db.getFromDatabaseById('minions', req.minionId);
  res.send(minion);
});

minionsRouter.put('/:minionId', (req, res) => {
  const updatedMinion = req.body;
  const minion = db.getFromDatabaseById('minions', req.minionId);

  for (let key in minion) {
    if (!(key in updatedMinion)) {
      updatedMinion[key] = minion[key];
    }
  }

  db.updateInstanceInDatabase('minions', { id: req.minionId, ...updatedMinion });
  res.send(updatedMinion);
});

minionsRouter.delete('/:minionId', (req, res) => {
  db.deleteFromDatabasebyId('minions', req.minionId);
  res.sendStatus(204);
});

minionsRouter.get('/:minionId/work', (req, res) => {
  const work = db.getAllFromDatabase('work').filter((work) => work.minionId === req.minionId);
  res.send(work);
});

minionsRouter.put('/:minionId/work/:workId', (req, res) => {
  const updatedWork = req.body;
  const work = db.getFromDatabaseById('work', req.workId);

  if (req.minionId !== work.minionId) {
    return res.status(400).send();
  }

  for (let key in work) {
    if (!(key in updatedWork)) {
      updatedWork[key] = work[key];
    }
  }

  db.updateInstanceInDatabase('work', updatedWork);
  res.send(updatedWork);
});

minionsRouter.post('/:minionId/work', (req, res) => {
  const newWork = req.body;
  newWork.minionId = req.minionId;
  db.addToDatabase('work', newWork);
  res.status(201).send(newWork);
});

minionsRouter.delete('/:minionId/work/:workId', (req, res) => {
  const work = db.getFromDatabaseById('work', req.workId);
  if (work) {
    db.deleteFromDatabasebyId('work', req.workId);
    res.sendStatus(204);
  } else {
    res.status(404).send();
  }
});

module.exports = minionsRouter;
