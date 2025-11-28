document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("login-form");
  if (!form) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault(); // prevent HTTP POST /login.html

    const name = document.getElementById("name").value.trim();
    const password = document.getElementById("password").value;

    // Demo-only fake credentials
    const fakeUser = {
      name: "demo",
      password: "password123",
    };

    if (name === fakeUser.name && password === fakeUser.password) {
      // Mark as "logged in" for demo
      localStorage.setItem("loggedInUser", JSON.stringify({ name: fakeUser.name }));
      alert("Login successful! (demo)");
      window.location.href = "home.html"; // your dashboard page
    } else {
      alert("Invalid name or password. Try name: demo, password: password123");
    }
  });
});

// js/fake-dashboard.js

document.addEventListener("DOMContentLoaded", () => {
  // Fake user data
  const user = {
    id: 1,
    name: "Demo User",
    expLimit: 30000,
    expTotal: 18500,
    income: 45000,
  };

  // Fake categories
  let categories = [
    { id: 1, category: "Food", expLimit: 10000, expTotal: 6500 },
    { id: 2, category: "Transport", expLimit: 5000, expTotal: 3200 },
    { id: 3, category: "Entertainment", expLimit: 7000, expTotal: 5400 },
    { id: 4, category: "Utilities", expLimit: 8000, expTotal: 3400 },
  ];

  // Fake recent expenses (show last 3)
  const expenses = [
    { id: 1, expCategory: "Food", expense: 250, expDate: "2025-11-01" },
    { id: 2, expCategory: "Transport", expense: 120, expDate: "2025-11-03" },
    { id: 3, expCategory: "Entertainment", expense: 799, expDate: "2025-11-05" },
    { id: 4, expCategory: "Food", expense: 450, expDate: "2025-11-07" },
  ];

  // Fill top metrics
  const nameEl = document.getElementById("user-name-display");
  const budgetEl = document.getElementById("monthly-budget");
  const incomeEl = document.getElementById("monthly-income");
  const savingsEl = document.getElementById("monthly-savings");

  if (nameEl) nameEl.textContent = user.name;
  if (budgetEl) budgetEl.textContent = "₱ " + user.expLimit.toLocaleString();
  if (incomeEl) incomeEl.textContent = "₱ " + user.income.toLocaleString();
  if (savingsEl) {
    const savings = user.income - user.expTotal;
    savingsEl.textContent = "₱ " + savings.toLocaleString();
  }

  // Recent expenses table
  const recentBody = document.getElementById("recent-expenses-body");
  if (recentBody) {
    recentBody.innerHTML = "";
    const recent = expenses.slice(-3); // last 3
    recent.forEach((e) => {
      const tr = document.createElement("tr");
      const tdCat = document.createElement("td");
      const tdAmt = document.createElement("td");
      tdCat.textContent = e.expCategory;
      tdAmt.textContent = "₱ " + e.expense.toLocaleString();
      tr.appendChild(tdCat);
      tr.appendChild(tdAmt);
      recentBody.appendChild(tr);
    });
  }

  // Categories breakdown table
  const categoriesBody = document.getElementById("categories-body");
  const totalLimitEl = document.getElementById("total-limit");
  const totalExpensesEl = document.getElementById("total-expenses");

  function renderCategories() {
    if (!categoriesBody) return;
    categoriesBody.innerHTML = "";

    let totalLimit = 0;
    let totalExp = 0;

    categories.forEach((c) => {
      totalLimit += c.expLimit;
      totalExp += c.expTotal;

      const percent = c.expLimit > 0 ? (c.expTotal / c.expLimit) * 100 : 0;
      const overLimit = c.expTotal > c.expLimit;

      const tr = document.createElement("tr");

      const tdName = document.createElement("td");
      tdName.textContent = c.category;

      const tdBar = document.createElement("td");
      const bar = document.createElement("div");
      bar.className = "exp-bar";
      const fill = document.createElement("div");
      fill.className = "exp-fill" + (overLimit ? " over-limit-bar" : "");
      fill.style.width = Math.min(percent, 100) + "%";
      bar.appendChild(fill);
      tdBar.appendChild(bar);

      const tdLimit = document.createElement("td");
      tdLimit.textContent = "₱ " + c.expLimit.toLocaleString();

      const tdExp = document.createElement("td");
      tdExp.textContent = "₱ " + c.expTotal.toLocaleString();
      if (overLimit) tdExp.classList.add("over-limit");

      const tdDetails = document.createElement("td");
      const link = document.createElement("a");
      link.href = "expenses.html";
      link.textContent = "Details";
      link.className = "details";
      tdDetails.appendChild(link);

      tr.appendChild(tdName);
      tr.appendChild(tdBar);
      tr.appendChild(tdLimit);
      tr.appendChild(tdExp);
      tr.appendChild(tdDetails);

      categoriesBody.appendChild(tr);
    });

    if (totalLimitEl) totalLimitEl.textContent = "₱ " + totalLimit.toLocaleString();
    if (totalExpensesEl) totalExpensesEl.textContent = "₱ " + totalExp.toLocaleString();
  }

  renderCategories();

  // Budget modal fake behavior
  const budgetBody = document.getElementById("budget-body");
  const totalBudgetEl = document.getElementById("total-budget");
  const addButton = document.getElementById("add-button");
  const addModal = document.getElementById("add-modal");
  const budgetModal = document.getElementById("budget-modal");
  const addCategoryForm = document.getElementById("add-category-form");
  const budgetForm = document.getElementById("budget-form");

  function renderBudgetRows() {
    if (!budgetBody) return;
    budgetBody.innerHTML = "";

    // Income row
    const incomeRow = document.createElement("tr");
    incomeRow.innerHTML = `
      <td>Income</td>
      <td>₱</td>
      <td><input type="number" name="income" value="${user.income}" required></td>
    `;
    budgetBody.appendChild(incomeRow);

    // Category budget rows
    categories.forEach((c) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${c.category}</td>
        <td>₱</td>
        <td><input type="number" data-category-id="${c.id}" value="${c.expLimit}" required></td>
      `;
      budgetBody.appendChild(tr);
    });

    updateTotalBudget();
  }

  function updateTotalBudget() {
    if (!budgetBody || !totalBudgetEl) return;
    const inputs = budgetBody.querySelectorAll('input[type="number"]');
    let total = 0;
    inputs.forEach((input, idx) => {
      if (idx === 0) return; // skip income for total
      const val = parseFloat(input.value) || 0;
      total += val;
    });
    totalBudgetEl.textContent = total.toFixed(2);
  }

  if (budgetBody) {
    renderBudgetRows();
    budgetBody.addEventListener("input", updateTotalBudget);
  }

  // Open "Add category" modal
  if (addButton && addModal) {
    addButton.addEventListener("click", () => {
      addModal.style.display = "block";
    });
  }

  // Handle new category in demo
  if (addCategoryForm) {
    addCategoryForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = addCategoryForm.categName.value.trim();
      const amount = parseFloat(addCategoryForm.categBudget.value) || 0;
      if (!name) return;

      const newId = categories.length ? categories[categories.length - 1].id + 1 : 1;
      categories.push({
        id: newId,
        category: name,
        expLimit: amount,
        expTotal: 0,
      });

      renderCategories();
      renderBudgetRows();
      addCategoryForm.reset();
      if (addModal) addModal.style.display = "none";
      alert("Category added (demo only).");
    });
  }

  // Fake save of budget form
  if (budgetForm) {
    budgetForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const inputs = budgetBody.querySelectorAll('input[type="number"]');
      inputs.forEach((input, idx) => {
        if (idx === 0) {
          user.income = parseFloat(input.value) || user.income;
        } else {
          const id = parseInt(input.getAttribute("data-category-id"), 10);
          const cat = categories.find((c) => c.id === id);
          if (cat) cat.expLimit = parseFloat(input.value) || cat.expLimit;
        }
      });

      if (budgetEl) budgetEl.textContent = "₱ " + user.expLimit.toLocaleString();
      if (incomeEl) incomeEl.textContent = "₱ " + user.income.toLocaleString();
      renderCategories();
      renderBudgetRows();
      alert("Budget saved (demo only, not persistent).");
    });
  }
});

// js/fake-expenses.js

document.addEventListener("DOMContentLoaded", () => {
  // Fake categories
  const categories = [
    { id: 1, name: "Food" },
    { id: 2, name: "Transport" },
    { id: 3, name: "Entertainment" },
    { id: 4, name: "Utilities" },
  ];

  // Fake expenses
  let expenses = [
    { id: 1, categoryId: 1, category: "Food", date: "2025-11-01", price: 250.0 },
    { id: 2, categoryId: 2, category: "Transport", date: "2025-11-03", price: 120.0 },
    { id: 3, categoryId: 3, category: "Entertainment", date: "2025-11-05", price: 799.0 },
    { id: 4, categoryId: 1, category: "Food", date: "2025-11-07", price: 450.0 },
    { id: 5, categoryId: 4, category: "Utilities", date: "2025-11-10", price: 1300.0 },
  ];

  // State for sorting
  let currentSort = "expDate"; // "expDate" | "expense" | "expCategory"

  const expenseTableBody = document.getElementById("expenseTableBody");
  const totalExpensesAmount = document.getElementById("totalExpensesAmount");
  const categorySelect = document.getElementById("categorySelect");
  const addExpenseForm = document.getElementById("addExpenseForm");

  // 1) Populate category dropdown
  if (categorySelect) {
    categories.forEach((c) => {
      const opt = document.createElement("option");
      opt.value = c.id;
      opt.textContent = c.name;
      categorySelect.appendChild(opt);
    });
  }

  // 2) Render expenses table
  function renderExpenses() {
    if (!expenseTableBody) return;
    expenseTableBody.innerHTML = "";

    let total = 0;

    // Sort by currentSort
    const sorted = [...expenses].sort((a, b) => {
      if (currentSort === "expDate") {
        return a.date.localeCompare(b.date);
      }
      if (currentSort === "expense") {
        return a.price - b.price;
      }
      if (currentSort === "expCategory") {
        return a.category.localeCompare(b.category);
      }
      return 0;
    });

    if (sorted.length === 0) {
      const tr = document.createElement("tr");
      const td = document.createElement("td");
      td.colSpan = 4;
      td.textContent = "No expenses found.";
      tr.appendChild(td);
      expenseTableBody.appendChild(tr);
    } else {
      sorted.forEach((row) => {
        total += row.price;
        const tr = document.createElement("tr");

        const tdCat = document.createElement("td");
        tdCat.textContent = row.category;

        const tdDate = document.createElement("td");
        tdDate.textContent = row.date;

        const tdPrice = document.createElement("td");
        tdPrice.textContent = "₱" + row.price.toFixed(2);

        const tdAction = document.createElement("td");
        const delImg = document.createElement("img");
        delImg.src = "img/del-icon.png";
        delImg.className = "del-icon";
        delImg.style.cursor = "pointer";
        delImg.addEventListener("click", () => {
          if (confirm("Delete this expense? (demo only)")) {
            expenses = expenses.filter((e) => e.id !== row.id);
            renderExpenses();
          }
        });
        tdAction.appendChild(delImg);

        tr.appendChild(tdCat);
        tr.appendChild(tdDate);
        tr.appendChild(tdPrice);
        tr.appendChild(tdAction);

        expenseTableBody.appendChild(tr);
      });
    }

    if (totalExpensesAmount) {
      totalExpensesAmount.textContent = "₱" + total.toFixed(2);
    }
  }

  renderExpenses();

  // 3) Handle Add Expense (front-end only)
  if (addExpenseForm) {
    addExpenseForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const categoryId = parseInt(categorySelect.value, 10);
      const dateInput = document.getElementById("date");
      const priceInput = document.getElementById("price");

      if (!categoryId || !dateInput.value || !priceInput.value) {
        alert("Please fill out all fields.");
        return;
      }

      const category = categories.find((c) => c.id === categoryId);
      const price = parseFloat(priceInput.value);

      const newExpense = {
        id: expenses.length ? expenses[expenses.length - 1].id + 1 : 1,
        categoryId: categoryId,
        category: category ? category.name : "Unknown",
        date: dateInput.value,
        price: price,
      };

      expenses.push(newExpense);
      renderExpenses();

      addExpenseForm.reset();
      // Keep the "Category" placeholder selected again
      if (categorySelect.options.length > 0) {
        categorySelect.selectedIndex = 0;
      }

      alert("Expense added (demo only, not saved).");
    });
  }

  // 4) Hook up sort dropdown (if you keep the <select>)
  const sortSelectForm = document.querySelector(".btn-container form");
  const sortSelect = sortSelectForm ? sortSelectForm.querySelector("select[name='sort']") : null;

  if (sortSelect) {
    // Prevent form submit, just sort in JS
    sortSelectForm.addEventListener("submit", (e) => e.preventDefault());
    sortSelect.addEventListener("change", () => {
      currentSort = sortSelect.value || "expDate";
      renderExpenses();
    });
  }

  // 5) Add Expense button to open modal
  const addBtn = document.getElementById("addBtn");
  const addModal = document.getElementById("addModal");

  if (addBtn && addModal) {
    addBtn.addEventListener("click", () => {
      addModal.style.display = "block";
    });

    // Close the modal when clicking outside its content
    addModal.addEventListener("click", (e) => {
      if (e.target === addModal) {
        addModal.style.display = "none";
      }
    });
  }
});