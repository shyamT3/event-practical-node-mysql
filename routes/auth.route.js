const express = require('express')
const Joi = require('joi')
const authModel = require('../models/auth.model')

const router = express.Router();

const { checkApiKey,checkToken,checkJoi } = require('../middleware/headerValidator')


/** @swagger /auth/register: { post: { summary: "Register user", tags: ["Auth"], security: [{ApiKeyAuth: []}], requestBody: { required: true, content: { "application/json": { schema: { type: "object", properties: { email: { type: "string" }, password: { type: "string" }, name: { type: "string" }, role: { type: "string" } }, required: ["email","password","name","role"] } } } } } } */
router.post('/register',checkApiKey,checkJoi(Joi.object({
	email : Joi.string().required(),
	password : Joi.string().required(),
	name: Joi.string().required(),
	role: Joi.string().required()
}).options({stripUnknown:true})),authModel.register)


/** @swagger /auth/login: { post: { summary: "Login user", tags: ["Auth"], security: [{ApiKeyAuth: []}], requestBody: { required: true, content: { "application/json": { schema: { type: "object", properties: { email: { type: "string" }, password: { type: "string" } }, required: ["email","password"] } } } } } } */
router.post('/login',checkApiKey,checkJoi(Joi.object({
	email : Joi.string().required(),
	password : Joi.string().required()
}).options({stripUnknown:true})),authModel.login)


module.exports = router;