var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var cors = require('cors');
var { connectDB } = require('./config/db');
var initMysql = require("./config/initMysql");

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
var goalsRouter = require('./routes/goals');
var tasksRouter = require('./routes/tasks');

var app = express();

let mysqlDB = null;
async function initializeDatabase() {
  try {
    if (process.env.DATABASE === 'MONGODB') {
      await connectDB();
      console.log("MongoDB conectado");
    }

    if (process.env.DATABASE === 'MYSQL') {
      mysqlDB = await initMysql();
      console.log("MySQL conectado y tablas verificadas");
    }
  } catch (error) {
    console.error("Error inicializando base de datos:", error);
  }
}

initializeDatabase();

// view engine setup

app.use(cors());
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'jade');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use((req, res, next) => {
  console.log('Time:', Date.now());

  if (req.headers.authorization && req.headers.authorization === '123456') {
    req.db = mysqlDB;
    next();
  } else {
    res.status(401).json({
      error: 'Authorization header missing or incorrect'
    });
  }
});

app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/goals', goalsRouter);
app.use('/tasks', tasksRouter);

app.use(function(req, res, next) {
  next(createError(404));
});

app.use(function(err, req, res, next) {
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;