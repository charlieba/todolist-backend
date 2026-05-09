var express = require('express');
var router = express.Router();
var GoalSchema = require('../models/goal');



router.get('/getGoals', async function(req, res, next) {
    try {
      let response = await GoalSchema.find({});
      res.status(200).json(response);
    } catch (err) {
        res.status(500).json({"error": err.message || "Error fetching goals"});
    }
});


router.delete('/removeGoal/:id', async function(req, res, next) {
    if(req.params && req.params.id){
        let id = req.params.id;
        try {
            let response = await GoalSchema.findByIdAndDelete(id);
            res.status(200).json({"message": "Goal removed successfully"});
        } catch (err) {
            res.status(500).json({"error": err.message || "Error removing goal"});
        }
    }else {
        res.status(400).json({"error": "Missing required fields: id"});
    }
});


router.post('/addGoal', async function(req, res, next) {
    if(req.body && req.body.name && req.body.description && req.body.duedate){
        let goal = new GoalSchema(req.body);
        req.body.duedate = new Date(req.body.duedate);
        try {
            let response = await goal.save();
            res.status(200).json(response);
        } catch (err) {
            res.status(500).json({"error": err.message || "Error saving goal"});
        }
    }else {
        res.status(400).json({"error": "Missing required fields: name, description, duedate"});
    }
});

module.exports = router;