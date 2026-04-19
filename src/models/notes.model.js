const mongoose = require("mongoose")

const noteSchema = new mongoose.Schema({
    title: String,
    description: String,
})

const notemodel = mongoose.model("Notes",noteSchema)// Notes uss collection(data of same format) ka naam hai jisme hum notes store krenge.

module.exports = notemodel