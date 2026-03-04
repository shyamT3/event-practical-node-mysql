const {sendResponse} = require('../middleware/headerValidator')
const db = require('../config/common') 


const eventModel = {

	createEvent: async(req,res)=>{

		try{

			const request = req.body

			const insertQuery = `INSERT INTO events (name,date,capacity,availableSeats,user_id) VALUES (?,?,?,?,?)`

			const eventId = await db.CON_INSERT(insertQuery,[
				request.name,
				request.date,
				request.capacity,
				request.capacity,
				req.login_user_id
			])

			sendResponse(req,res,200,1,{keyword:'success',component:{}},{
				eventId:eventId
			})

		}catch(e){
			sendResponse(req,res,200,0,{keyword:e.message,component:{}})
		}

	},

	getEvents: async(req,res)=>{

		try{

			const page = req.query.page || 1
			const limit = req.query.limit || 10
			const offset = (page-1)*limit

			let condition = "";

			if(req.query.start && req.query.end){
				condition += ` AND date BETWEEN '${req.query.start}' AND '${req.query.end}'`
			}

			const query = `SELECT * FROM events${condition} LIMIT ${limit} OFFSET ${offset}
			`

			const events = await db.CON_SELECT(query,'Multiple',false)

			sendResponse(req,res,200,1,{keyword:'success',component:{}},events)

		}catch(e){
			sendResponse(req,res,200,0,{keyword:e.message,component:{}})
		}

	},

	updateEvent: async(req,res)=>{

		try{

			const id = req.params.id
			const request = req.body

			const query = `UPDATE events SET name=?,date=?,capacity=?,availableSeats=? WHERE id=?`;

			await db.CON_UPDATE(query,[
				request.name,
				request.date,
				request.capacity,
				request.availableSeats,
				id
			])

			sendResponse(req,res,200,1,{keyword:'success',component:{}},{})

		}catch(e){
			sendResponse(req,res,200,0,{keyword:e.message,component:{}})
		}

	},


	deleteEvent: async(req,res)=>{

		try{

			const id = req.params.id

			await db.CON_DELETE(`DELETE FROM events WHERE id=${id}`)

			sendResponse(req,res,200,1,{keyword:'success',component:{}},{})

		}catch(e){
			sendResponse(req,res,200,0,{keyword:e.message,component:{}})
		}

	},



}

module.exports = eventModel;