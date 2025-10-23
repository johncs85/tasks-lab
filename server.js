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

//  GET: /tasks
app.get('/tasks', async (req, res) => {
    const allTasks = await Task.find()
    console.log("ALl Tasks: ", allTasks)
    res.render('tasks/index.ejs', { tasks: allTasks })
})

// GET: /tasks/new
app.get('/tasks/new', (req, res) => {
    res.render('tasks/new.ejs')
})

// POST: /tasks
app.post('/tasks', async (req, res) => {
    if(req.body.completed === 'on') {
        req.body.completed = true
    } else {
        req.body.completed = false
    }

    await Task.create(req.body)
    res.redirect('/')
})

// GET: /tasks/:taskId
app.get('/tasks/:taskId', async (req, res) => {
    const foundTask = await Task.findById(req.params.taskId)
    console.log("found Task: ", foundTask)
    res.render('tasks/show.ejs', { task: foundTask})
})

// GET: /tasks/:tasksId/edit
app.get('/tasks/:taskId/edit', async (req, res) => {
    const foundTask = await Task.findById(req.params.taskId)
    console.log('Editing Task: ', foundTask)
    res.render('tasks/edit.ejs', { task: foundTask })
})

// PUT: /tasks/:taskId
app.put('/tasks/:taskId', async (req, res) => {
    if(req.body.completed === 'on') {
        req.body.completed = true
    } else {
        req.body.completed = false
    }
    await Task.findByIdAndUpdate(req.params.taskId, req.body)
    res.redirect('/')
})

// DELETE: /tasks/:taskId
app.delete('/tasks/:taskId', async (req, res) => {
    await Task.findByIdAndDelete(req.params.taskId)
    res.redirect('/')
})

 // Connect port
app.listen(3000, () => {
    console.log('server is running at Port 3000')
})
