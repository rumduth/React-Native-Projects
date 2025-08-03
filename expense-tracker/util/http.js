import axios from "axios";
const BACK_END_URL =
  "https://react-native-expense-tra-b96bd-default-rtdb.firebaseio.com";

export async function addExpense(expenseData) {
  const res = await axios.post(BACK_END_URL + "/expenses.json", expenseData);
  const id = res.data.name;
  return id;
}

export async function fetchExpenses() {
  const res = await axios.get(BACK_END_URL + "/expenses.json");
  const expenses = [];
  for (const key in res.data) {
    expenses.push({
      id: key,
      ...res.data[key],
      date: new Date(res.data[key].date),
    });
  }
  expenses.reverse();

  return expenses;
}

export async function updateExpense(id, expenseData) {
  await axios.put(BACK_END_URL + `/expenses/${id}.json`, expenseData);
}

export async function deleteExpense(id) {
  await axios.delete(`${BACK_END_URL}/expenses/${id}.json`);
}
