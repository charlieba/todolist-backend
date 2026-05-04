var express = require('express');
var router = express.Router();

let tasks = [
    {_id: 1, name: 'Task 1', description: 'Description for Task 1', duedate: '2024-12-31'},
    {_id: 2, name: 'Task 2', description: 'Description for Task 2', duedate: '2024-11-30'},
    {_id: 3, name: 'Task 3', description: 'Description for Task 3', duedate: '2024-10-31'}
];

/* GET users listing. */
router.get('/getTasks', function(req, res, next) {
    res.json(tasks)
});


router.delete('/removeTask/:id', function(req, res, next) {
    if(req.params && req.params.id){
        let id = req.params.id;
        tasks = tasks.filter(task => task._id != id); 
        res.status(200).json(tasks)
    }else {
        res.status(400).json({"error": "Missing required fields: id"});
    }
});


router.post('/addTask', function(req, res, next) {
    let timestamp = Math.floor(Date.now() + Math.random());
    if(req.body && req.body.name && req.body.description && req.body.duedate){
        req.body._id = timestamp;
        tasks.push(req.body);
    }else {
        res.status(400).json({"error": "Missing required fields: name, description, duedate"});
    }
    res.status(200).json(tasks);
});

module.exports = router;
