const swaggerUi = require('swagger-ui-express')
const swaggerJsDoc = require('swagger-jsdoc')

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Event API",
      version: "1.0.0",
      description: "Event API Documentation"
    },
    servers: [
      {
        url: "http://localhost:3235"
      }
    ],
    components: {
      securitySchemes: {

        ApiKeyAuth: {
          type: "apiKey",
          in: "header",
          name: "api-key"
        },

        TokenAuth: {
          type: "apiKey",
          in: "header",
          name: "token"
        }

      }
    }
  },

  apis: ["./routes/*.js"]
}

const swaggerSpec = swaggerJsDoc(options)

module.exports = (app)=>{
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec))
}