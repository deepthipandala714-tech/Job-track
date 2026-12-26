const express = require("express");
const router = express.Router();

const Job = require("../models/Job");

// 1. Add a new job application
router.post("/", async (req, res) => {
    try {
        const newJob = new Job(req.body);
        const savedJob = await newJob.save();

        res.status(201).json({
            message: "Job application added successfully!",
            job: savedJob
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

// 2. Get all job applications
router.get("/", async (req, res) => {
    try {
        const jobs = await Job.find();

        res.status(200).json(jobs);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// 3. Update a job application
router.put("/:id", async (req, res) => {
    try {
        const updatedJob = await Job.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!updatedJob) {
            return res.status(404).json({
                message: "Job application not found"
            });
        }

        res.status(200).json({
            message: "Job application updated successfully!",
            job: updatedJob
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

// 4. Delete a job application
router.delete("/:id", async (req, res) => {
    try {
        const deletedJob = await Job.findByIdAndDelete(req.params.id);

        if (!deletedJob) {
            return res.status(404).json({
                message: "Job application not found"
            });
        }

        res.status(200).json({
            message: "Job application deleted successfully!"
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

module.exports = router;