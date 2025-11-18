const express = require('express')
const app = express()
const sequelize = require('./util/db.js')
const cors = require('cors')
const path = require('path')
const route = require('./routes/route.js')
const port = 1000;
app.use(express.json())
app.use(express.static(path.join(__dirname, './public')))
app.use(cors())
app.get('/', (req, res) => {
    res.status(200).sendFile(path.join(__dirname, './public', '/index.html'))
})
app.use('/db', route)
app.use((req, res, next) => {
    const err = new Error('Page Not Found...!')
    err.statusCode = 404
    next(err)
})
app.use((err, req, res, next) => {
    const msg = err.message || 'Internal Server Error'
    const statusCode = err.statusCode || 500
    res.status(statusCode).json({
        success: false,
        message: msg
    })

});
(async () => {
    try {
        await sequelize.sync({ alter: true })
        app.listen(port, () => { console.log(`Listening at http://localhost:${port}`) })
    }
    catch (e) {
        console.log(e)
    }
})()