import { useEffect, useState } from "react";
import ExpensesOutput from "../components/ExpensesOutput/ExpensesOutput";
import { useExpenses } from "../store/expenses-context";
import { getDateMinusDays } from "../util/date";
import { fetchExpenses } from "../util/http";
import LoadingOverlay from "../components/UI/LoadingOverlay";
import ErrorOverlay from "../components/UI/ErrorOverlay";
export default function RecentExpenses() {
  const { expenses, setExpenses } = useExpenses();
  const [isFetching, setIsFetching] = useState(false);
  const [error, setError] = useState("");
  // const [expenses, setExpenses] = useState([]);
  useEffect(() => {
    setIsFetching(true);
    fetchExpenses()
      .then((val) => {
        setExpenses(val);
        setIsFetching(false);
      })
      .catch((err) => {
        setError("Could not fetch expenses");
        setIsFetching(false);
      });
  }, []);

  const recentExpenses = expenses.filter((expense) => {
    const today = new Date();
    const date7DaysAgo = getDateMinusDays(today, 7);
    return expense.date >= date7DaysAgo && expense.date <= today;
  });

  function errorHandler() {
    setError(null);
  }

  if (error) return <ErrorOverlay message={error} onConfirm={errorHandler} />;

  if (isFetching) return <LoadingOverlay />;
  return (
    <ExpensesOutput
      expensesPeriod="Last 7 Days"
      expenses={recentExpenses}
      fallbackText="No expenses register for the last 7 days"
    />
  );
}
