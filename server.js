const express = require('express');
const app = express();
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Expenses API is running')
    });

let expenses = [
    { id: 1, description: 'kroger weekly shop', category: 'grocery', amount: 84.50, date: '2026-07-18' },
    {id: 2, description: 'cerave mosturizer', category: 'skincare', amount: 15.5, date: '2026-07-19'}
];
    app.get('/expenses', (req, res) => {
        res.json(expenses);
    });

 
app.post('/expenses', (req, res) => {
    const newExpenses = req.body;
    newExpenses.id =expenses.length+ 1; 
    expenses.push(newExpenses);
    res.status(201).json(newExpenses);
});

app.put('/expenses/:id', (req, res) => {
    const id = Number(req.params.id);
    const expense = expenses.find(e => e.id === id);
    expense.description =req.body.description;
    expense.category = req.body.category;
    expense.amount = req.body.amount;
    expense.date = req.body.date;
    res.json(expense);
});


app.delete('/expenses/:id', (req, res) => {
    const id = Number(req.params.id);
    expenses = expenses.filter(e => e.id !== id);
    res.json({message: 'expense deleted'});
});

app.listen(3000, () => {
    console.log('Server listening on port 3000' );
});
