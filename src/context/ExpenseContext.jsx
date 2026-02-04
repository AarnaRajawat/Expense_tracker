import { createContext, useContext, useEffect, useReducer } from "react";

const ExpenseContext = createContext();

const initialState = {
  expenses: [],       // will be loaded from localStorage
};

const expenseReducer = (state, action) => {
  switch (action.type) {
    case "LOAD_EXPENSES":
      return { ...state, expenses: action.payload };

    case "ADD_EXPENSE":
      return { ...state, expenses: [...state.expenses, action.payload] };

    case "DELETE_EXPENSE":
      return {
        ...state,
        expenses: state.expenses.filter((e) => e.id !== action.payload),
      };

    case "UPDATE_EXPENSE":
      return {
        ...state,
        expenses: state.expenses.map((expense) =>
          expense.id === action.payload.id ? action.payload : expense
        ),
      };

    default:
      return state;
  }
};

export const ExpenseProvider = ({ children }) => {
  const [state, dispatch] = useReducer(expenseReducer, initialState);

  // 🔥 Load once on app start
  useEffect(() => {
    const saved = localStorage.getItem("expenses");
    if (saved) {
      dispatch({ type: "LOAD_EXPENSES", payload: JSON.parse(saved) });
    }
  }, []);

  // 🔥 Save only when expenses actually change
  useEffect(() => {
    if (state.expenses.length > 0) {
      localStorage.setItem("expenses", JSON.stringify(state.expenses));
    }
  }, [state.expenses]);

  // Public functions
  const addExpense = (expense) => {
    const newExpense = { ...expense, id: crypto.randomUUID() };
    dispatch({ type: "ADD_EXPENSE", payload: newExpense });
  };

  const deleteExpenses = (id) => {
    dispatch({ type: "DELETE_EXPENSE", payload: id });
  };

  const updateExpense = (expense) => {
    dispatch({ type: "UPDATE_EXPENSE", payload: expense });
  };

  return (
    <ExpenseContext.Provider
      value={{
        expenses: state.expenses,
        addExpense,
        deleteExpenses,
        updateExpense,
      }}
    >
      {children}
    </ExpenseContext.Provider>
  );
};

export const useExpenses = () => {
  const ctx = useContext(ExpenseContext);
  if (!ctx) throw new Error("useExpenses must be used inside ExpenseProvider");
  return ctx;
};

