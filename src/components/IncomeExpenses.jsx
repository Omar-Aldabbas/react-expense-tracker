import { useContext } from "react";
import { GlobalContext } from "../context/GlobalState";

export const IncomeExpenses = () => {
  const { transactions } = useContext(GlobalContext);
  const amounts = transactions.map((tran) => tran.amount);
  const income = amounts
    .filter((e) => e > 0)
    .reduce((acc, curr) => acc + curr, 0)
    .toFixed(2);
  const expense = amounts
    .filter((e) => e < 0)
    .reduce((acc, curr) => acc + curr, 0);

  return (
    <div className="grid grid-cols-2 gap-16 px-12 py-6 uppercase font-semibold shadow-lg items-center justify-center">
      <div className="flex flex-col gap-2 text-center">
        <h4>Income</h4>
        <p className="text-green-400 text-xl">+${income}</p>
      </div>
      <div className="flex flex-col gap-2 text-center">
        <h4>Expense</h4>
        <p className="text-red-400 text-xl">-${Math.abs(expense).toFixed(2)}</p>
      </div>
    </div>
  );
};
