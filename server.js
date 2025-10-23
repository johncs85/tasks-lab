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
app.get('/', async (req, res) => {
    const allTasks = await Task.find()
    console.log("ALl Tasks: ", allTasks)
    res.render('tasks/index.ejs', { tasks: allTasks })
})

//  Get: /tasks
app.get('/tasks', async (req, res) => {
    const allTasks = await Task.find()
    console.log("ALl Tasks: ", allTasks)
    res.render('tasks/index.ejs', { tasks: allTasks })
})

// Get: /tasks/new
app.get('/tasks/new', (req, res) => {
    res.render('tasks/new.ejs')
})

app.post('/tasks', async (req, res) => {
    if(req.body.completed === 'on') {
        req.body.completed = true
    } else {
        req.body.completed = false
    }

    await Task.create(req.body)
    res.redirect('/')
})

 // Connect port
app.listen(3000, () => {
    console.log('server is running at Port 3000')
})
