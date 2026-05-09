var express = require('express');
var router = express.Router();
var taskSchema = require('../models/task');

router.get('/getTasks', async function(req, res, next) {
    try {
      let response = await taskSchema.find({});
      res.status(200).json(response);
    } catch (err) {
        res.status(500).json({"error": err.message || "Error fetching tasks"});
    }
});


router.delete('/removeTask/:id', async function(req, res, next) {
    if(req.params && req.params.id){
        let id = req.params.id;
        try {
            let response = await taskSchema.findByIdAndDelete(id);
            res.status(200).json({"message": "Task removed successfully"});
        } catch (err) {
            res.status(500).json({"error": err.message || "Error removing task"});
        }
    }else {
        res.status(400).json({"error": "Missing required fields: id"});
    }
});


router.post('/addTask', async function(req, res, next) {
    if(req.body && req.body.name && req.body.description && req.body.duedate){
        let task = new taskSchema(req.body);
        req.body.duedate = new Date(req.body.duedate);
        try {
            let response = await task.save();
            res.status(200).json(response);
        } catch (err) {
            res.status(500).json({"error": err.message || "Error saving task"});
        }
    }else {
        res.status(400).json({"error": "Missing required fields: name, description, duedate"});
    }
});

module.exports = router;
