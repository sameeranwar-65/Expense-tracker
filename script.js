// Load transactions from localStorage
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

// Get HTML elements
const formEl = document.getElementById("transaction-form");
const balanceEl = document.getElementById("balance");
const incomeEl = document.getElementById("income");
const expenseEl = document.getElementById("expense");
const descriptionEl = document.getElementById("description");
const amountEl = document.getElementById("amount");
const typeEl = document.getElementById("type");
const listEl = document.getElementById("transaction-list");

// Add a transaction
formEl.addEventListener("submit", function (event) {
    event.preventDefault();

    const description = descriptionEl.value;
    const amount = Number(amountEl.value);
    const type = typeEl.value;

    // YOUR TASK: validation goes here (see below)
    const transaction = {
        id: Date.now(),
        description,
        amount,
        type
    };

    transactions.push(transaction);
    saveTransaction();
    renderTransaction();
    formEl.reset();
});

// Show the list
function renderTransaction() {
    listEl.innerHTML = "";

    transactions.forEach(function (t) {
        const li = document.createElement("li");
        li.textContent = `${t.description} - ${t.amount}`;

        const btn = document.createElement("button");
        btn.textContent = "Delete";
        btn.className = "delete-btn";
        btn.type = "button";

        btn.addEventListener("click", function () {
            deleteTransaction(t.id);
        });

        li.appendChild(btn);
        listEl.appendChild(li);
    });

    updateTotals();
}

renderTransaction();

// Delete a transaction
function deleteTransaction(id) {
    transactions = transactions.filter(function (t) {
        return t.id !== id;
    });

    saveTransaction();
    renderTransaction();
}

// Calculate income, expense and balance
function updateTotals() {
    const income = transactions
        .filter(function (t) {
            return t.type === "income";
        })
        .reduce(function (total, t) {
            return total + t.amount;
        }, 0);

    const expense = transactions
        .filter(function (t) {
            return t.type === "expense";
        })
        .reduce(function (total, t) {
            return total + t.amount;
        }, 0);

    const balance = income - expense;

    incomeEl.textContent = income;
    expenseEl.textContent = expense;
    balanceEl.textContent = balance;
}

// Save to localStorage
function saveTransaction() {
    localStorage.setItem("transactions", JSON.stringify(transactions));
}