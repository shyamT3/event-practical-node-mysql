# Event API

## Tech Stack

- Node.js
- Express.js
- MySQL
- JWT Authentication
- Swagger Documentation

## Setup

1 Install dependencies

npm install

2 Import database

Import event.sql into MySQL

3 Start server

node server.js

---

## API Endpoints

### Auth

POST /register  
POST /login

### Events

POST /events  
GET /events  
PUT /events/:id  
DELETE /events/:id

---

## Filtering

GET /events?start=2026-01-01&end=2026-01-31

---

## Pagination

GET /events?page=1&limit=10

---

## Swagger Docs

http://localhost:3235/api-docs