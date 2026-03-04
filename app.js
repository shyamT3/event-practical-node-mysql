require('dotenv').config()

const express = require('express');
const app = express();

const auth = require('./routes/auth.route')
const event = require('./routes/event.route')

// swagger
require('./config/swagger')(app)

app.use(express.json());
app.use(express.text());

app.use('/auth/',auth)
app.use('/event/',auth)


try{
	app.listen(process.env.PORT)
	console.log("Server connected successfully on ",process.env.PORT)
}catch(error){
	console.log("server connection failed: ",error)
}