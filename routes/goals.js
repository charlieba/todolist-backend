var express = require('express');
var router = express.Router();

let goals = [
    {_id: 1, name: 'Goal 1', description: 'Description for Goal 1', duedate: '2024-12-31'},
    {_id: 2, name: 'Goal 2', description: 'Description for Goal 2', duedate: '2024-11-30'},
    {_id: 3, name: 'Goal 3', description: 'Description for Goal 3', duedate: '2024-10-31'}
];

/* GET users listing. */
router.get('/getGoals', function(req, res, next) {
    res.json(goals)
});


router.delete('/removeGoal/:id', function(req, res, next) {
    if(req.params && req.params.id){
        let id = req.params.id;
        goals = goals.filter(goal => goal._id != id); 
        res.status(200).json(goals)
    }else {
        res.status(400).json({"error": "Missing required fields: id"});
    }
});


router.post('/addGoal', function(req, res, next) {
    let timestamp = Math.floor(Date.now() + Math.random());
    if(req.body && req.body.name && req.body.description && req.body.duedate){
        req.body._id = timestamp;
        goals.push(req.body);
    }else {
        res.status(400).json({"error": "Missing required fields: name, description, duedate"});
    }
    res.status(200).json(goals);
});

module.exports = router;