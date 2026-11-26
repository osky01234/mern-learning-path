import express from 'express';

const app = express();

// TODO: add the middleware that parses JSON request bodies

const users = [];
let nextId = 1;

// TODO: POST /echo   → send back req.body

// TODO: POST /users  → validate, create, and respond 201 with the new user (see README)

// TODO: GET /users   → all users

export default app;
