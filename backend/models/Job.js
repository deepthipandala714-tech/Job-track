const mongoose = require("mongoose");

// Create Job Schema
const jobSchema = new mongoose.Schema({

    companyName: {
        type: String,
        required: true
    },

    jobRole: {
        type: String,
        required: true
    },

    location: {
        type: String,
        default: "Not specified"
    },

    status: {
        type: String,
        enum: ["Applied", "Interview", "Selected", "Rejected"],
        default: "Applied"
    },

    appliedDate: {
        type: Date,
        default: Date.now
    }

});

// Create Job Model
const Job = mongoose.model("Job", jobSchema);

module.exports = Job;