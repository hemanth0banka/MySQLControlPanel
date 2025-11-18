const sequelize = require('../util/db.js')
const tables = async (req, res, next) => {
    try {
        let [result] = await sequelize.query('show tables')
        res.status(200).send(result)
    }
    catch (e) {
        next(e)
    }
}

const cols = async (req, res, next) => {
    try {
        let { tableName } = req.query;
        let [r] = await sequelize.query(`describe ${tableName}`)
        res.status(200).send(r)
    }
    catch (e) {
        next(e)
    }
}

const create = async (req, res, next) => {
    try {
        let { tableName, data } = req.body
        let str = 'id int auto_increment primary key,'
        for (let x = 0; x < data.length; x++) {
            str += data[x].col + ' '
            str += data[x].type + ','
        }
        str += 'createdAt datetime, updatedAt datetime'
        let r = await sequelize.query(`create table ${tableName}(${str})`)
        res.status(201).send(r)
    }
    catch (e) {
        next(e)
    }
}

const gettable = async (req, res, next) => {
    try {
        let { tableName } = req.query
        let [result] = await sequelize.query(`select * from ${tableName}`)
        let [r] = await sequelize.query(`describe ${tableName}`)
        res.status(200).send([result, r])
    }
    catch (e) {
        next(e)
    }
}

const posttable = async (req, res, next) => {
    try {
        let { tableName } = req.query
        let obj = req.body
        let keys = Object.keys(obj)
        let values = Object.values(obj)
        let str = ""
        for (let x in values) {
            str += '?,'
        }
        keys.push('createdAt')
        keys.push('updatedAt')
        values.push(new Date())
        values.push(new Date())
        str += '?,'
        str += '?'
        let s = await sequelize.query(`insert into ${tableName}(${keys.toString()}) values(${str})`, { replacements: values })
        let [result] = await sequelize.query(`select * from ${tableName}`)
        res.status(201).send(result)
    }
    catch (e) {
        next(e)
    }
}

const deletetable = async (req, res, next) => {
    try {
        let r = await sequelize.query(`drop table ${req.body.tableName}`)
        res.status(200).send(r)
    }
    catch (e) {
        next(e)
    }
}

const del = async (req, res, next) => {
    try {
        let { tableName, name, key } = req.body
        let result = await sequelize.query(`delete from ${tableName} where ${name} = ${key}`)
        res.status(200).send(result)
    }
    catch (e) {
        next(e)
    }
}

module.exports = { tables, cols, create, gettable, posttable, deletetable, del }