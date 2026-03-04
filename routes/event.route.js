const express = require('express')
const Joi = require('joi')
const eventModel = require('../models/event.model')

const router = express.Router();

const { checkApiKey,checkToken,checkJoi } = require('../middleware/headerValidator')

/** @swagger /event/create: { post: { summary: "Create Event", tags: ["Events"], security: [{ApiKeyAuth: []},{TokenAuth: []}], requestBody: { required: true, content: { "application/json": { schema: { type: "object", properties: { name: { type: "string" }, date: { type: "string" }, capacity: { type: "number" } }, required: ["name","date","capacity"] } } } } } } */
router.post('/create',checkApiKey,checkToken,checkJoi(Joi.object({
	name : Joi.string().required(),
	date : Joi.string().required(),
	capacity : Joi.number().required()
}).options({stripUnknown:true})),eventModel.createEvent)


/** @swagger /event/list: { get: { summary: "Get Events", tags: ["Events"], security: [{ApiKeyAuth: []},{TokenAuth: []}] } } */
router.get('/list',checkApiKey,checkToken,eventModel.getEvents)


/** @swagger /event/update/{id}: { put: { summary: "Update Event", tags: ["Events"], security: [{ApiKeyAuth: []},{TokenAuth: []}], parameters: [{ name: "id", in: "path", required: true, schema: { type: "integer" } }], requestBody: { required: true, content: { "application/json": { schema: { type: "object", properties: { name: { type: "string" }, date: { type: "string" }, capacity: { type: "number" }, availableSeats: { type: "number" } }, required: ["name","date","capacity","availableSeats"] } } } } } } */
router.put('/update/:id',checkApiKey,checkToken,checkJoi(Joi.object({
	name : Joi.string().required(),
	date : Joi.string().required(),
	capacity : Joi.number().required(),
	availableSeats : Joi.number().required()
}).options({stripUnknown:true})),eventModel.updateEvent)


/** @swagger /event/delete/{id}: { delete: { summary: "Delete Event", tags: ["Events"], security: [{ApiKeyAuth: []},{TokenAuth: []}], parameters: [{ name: "id", in: "path", required: true, schema: { type: "integer" } }] } } */
router.delete('/delete/:id',checkApiKey,checkToken,eventModel.deleteEvent)


module.exports = router;