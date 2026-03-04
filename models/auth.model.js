const {sendResponse} = require('../middleware/headerValidator')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt')
const db = require('../config/common') 


const authModel = {

	register: async (req, res) => {

		try{

			const request = req.body

			const role = request.role ? request.role : 'user'

			
			let checkEmail = await db.CON_SELECT(`SELECT id FROM users WHERE email='${request.email}'`,'Single',false)

			if(checkEmail){
				throw new Error('Email already registered')
			}

			// hash password
			const hashedPassword = await bcrypt.hash(request.password,10)

			// insert user
			const insertQuery = `INSERT INTO users (name,email,password,role) VALUES (?,?,?,?)`

			const insertData = [
				request.name,
				request.email,
				hashedPassword,
				role
			]

			const userId = await db.CON_INSERT(insertQuery, insertData)

			// generate token
			const token = jwt.sign(
				{ id: userId,role:role },
				process.env.JWT_SECRET,
				{ expiresIn: '1h' }
			)

			// store token
			await db.CON_UPDATE(`UPDATE users SET token=? WHERE id=?`,[token,userId]);

			const response = {
				id: userId,
				name: request.name,
				email: request.email,
				role: role,
				token: token
			}

			sendResponse(req,res,200,1,{keyword:'success',component:{}},response)

		}catch(e){

			sendResponse(req,res,200,0,{keyword:e.message,component:{}})

		}

	},

	login: async(req,res)=>{

		try{

			const request = req.body

			let user = await db.CON_SELECT(`SELECT * FROM users WHERE email='${request.email}'`,'Single')

			const match = await bcrypt.compare(request.password,user.password)

			if(!match){
				throw new Error("Invalid password")
			}

			const token = jwt.sign({id:user.id,role:user.role},process.env.JWT_SECRET,{expiresIn:'1h'})

			delete user.password

			user.token = token

			sendResponse(req,res,200,1,{keyword:'success',component:{}},user)

		}catch(e){
			sendResponse(req,res,200,0,{keyword:e.message,component:{}})
		}

	},



}

module.exports = authModel;