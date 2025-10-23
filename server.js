// Server Connection
const dotenv = require('dotenv')
dotenv.config()
const moongoose = require('mongoose')
const methodOverride = require("method-override")
const morgan = require("morgan")
const path = require("path")
const express = require('express')
const app = express()


// Dabatase and url connections
moongoose.connect(process.env.MONGODB_URI)
moongoose.connection.on('connected', () => {
    console.log(`Connected to MongoDB ${moongoose.connection.name}`)
})
const Task = require('./models/task.js')
app.use(express.urlencoded({ extended: false }))
app.use(methodOverride("_method"))
app.use(morgan("dev"))
app.use(express.static(path.join(__dirname, "public")))

// Routes

//  Root url
app.get('/', (req, res) => {
    res.send('This is the Home')
}) 

 // Connect port
app.listen(3000, () => {
    console.log('server is running at Port 3000')
})
