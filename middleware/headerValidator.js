const jwt = require('jsonwebtoken')
const joi = require('joi');

const checkApiKey = (req,res,next) => {
    if(req.headers['api-key'] != undefined && req.headers['api-key'] == process.env.API_KEY){
        next()
    }else{
        sendResponse(req,res,401,0,{keyword:'api_key_invalid',component:{}})
    }
}

const checkToken = (req,res,next) => {
    if(req.headers['token'] != undefined && req.headers['token'] == ''){

        const data = jwt.validate(req.headers['token'],process.env.JWT_SECRET)

        req.login_user_id = data.id;
        req.role = data.role;

        next()
    }else{
        sendResponse(req,res,401,0,{keyword:'token_invalid',component:{}})
    }
}

const sendResponse = (req,res,statusCode,resCode,{keyword,component},resData) => {

    res.status(statusCode)
    res.send({code:resCode,message:keyword,data:resData})

}

const checkJoi = (schema) => {
    return(req,res,next) =>{

        const options = {
            errors : {
                wrap : {
                    label : false
                }
            }
        }

        req.body = req.body || {}

        const {error} = schema.validate(req.body,options)

        if(error){
            return sendResponse(req,res,200,0,{keyword:error.details[0].message,component:{}})
        }
        next()
        

    }
}


module.exports = {
    checkApiKey,
    checkToken,
    sendResponse,
    checkJoi
}