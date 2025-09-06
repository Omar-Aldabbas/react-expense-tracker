import { useContext } from "react";
import { GlobalContext } from "../context/GlobalState";
import { Transaction } from "./Transaction";

export const TransactionList = () => {
  // const context = useContext(GlobalContext)
  const { transactions } = useContext(GlobalContext);

  return (
    <div className="space-y-2">
      <h3 className="font-semibold text-xl py-3 border-b-2 border-gray-400">
        History
      </h3>
      <ul className="list-none space-y-1">
        {transactions.map((trans) => (
          <Transaction key={trans.id} trans={trans} />
        ))}
      </ul>
    </div>
  );
};
