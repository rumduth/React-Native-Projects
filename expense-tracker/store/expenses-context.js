import { createContext, useContext, useReducer } from "react";

const ExpensesContext = createContext({
  expenses: [],
  addExpense: ({ description, amount, date }) => {},
  setExpenses: (expenses) => {},
  deleteExpense: (id) => {},
  updateExpense: (id, { description, amount, date }) => {},
});

function expenseReducer(state, action) {
  switch (action.type) {
    case "ADD":
      return [action.payload, ...state];
    case "SET":
      return action.payload;
    case "UPDATE":
      let idx = state.findIndex((x) => x.id === action.payload.id);
      let newState = [...state];
      newState[idx] = { ...newState[idx], ...action.payload.data };
      return newState;

    case "DELETE":
      return state.filter((el) => el.id !== action.payload);

    default:
      return state;
  }
}

export default function ExpensesContextProvider({ children }) {
  const [expenses, dispatch] = useReducer(expenseReducer, []);
  function addExpense(data) {
    dispatch({ type: "ADD", payload: data });
  }
  function deleteExpense(id) {
    dispatch({ type: "DELETE", payload: id });
  }

  function updateExpense({ id, data }) {
    dispatch({
      type: "UPDATE",
      payload: { id, data },
    });
  }
  function setExpenses(expenses) {
    dispatch({ type: "SET", payload: expenses });
  }

  return (
    <ExpensesContext.Provider
      value={{
        expenses,
        addExpense,
        deleteExpense,
        updateExpense,
        setExpenses,
      }}
    >
      {children}
    </ExpensesContext.Provider>
  );
}

export const useExpenses = () => {
  const ctx = useContext(ExpensesContext);
  if (!ctx) throw new Error("Wrong location!");
  return ctx;
};
