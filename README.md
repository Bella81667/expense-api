# Expense API

A simple API to create, read, update, and delete expenses. It is made to track expenses.

## Getting started

npm install
node server.js

## Routes

GET    /expenses       — get all expenses
POST   /expenses       — add a new expense
PUT    /expenses/:id   — update an expense by id
DELETE /expenses/:id   — delete an expense by id

## Example

curl -X POST http://localhost:3000/expenses -H "Content-Type: application/json" -d '{"description":"thai takeout","category":"restaurant","amount":32.75,"date":"2026-07-24"}'

## Notes

Data is stored in memory inside the server, in a list — not in a database. Any expenses you add will be lost when the server restarts, and the list resets to its original data.