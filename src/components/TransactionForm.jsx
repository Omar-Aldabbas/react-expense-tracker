import { useContext, useState } from "react";
import { GlobalContext } from "../context/GlobalState";

export const TransactionForm = () => {
  const [text, setText] = useState("" );
  const [amount, setAmount] = useState(null);
  const { addTransaction } = useContext(GlobalContext);

  const handleSubmit = (e) => {
    e.preventDefault();

    const transaction = {
      id: Math.floor(Math.random() * 1000),
      text,
      amount: +amount,
    };

    addTransaction(transaction);
    return;
  };

  return (
    <div className="mt-3 space-y-2">
      <h3 className="text-xl  border-b-2 border-gray-400 py-3 font-semibold">
        Add new transaction
      </h3>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 ">
        <div className=" flex flex-col gap-1 text-semibold">
          <label className="font-semibold  text-lg">Text</label>
          <input
            className="border border-gray-200 p-1.5 bg-gray-100 shadow-inner focus:outline-none focus:shadow-md"
            type="text"
            id="text"
            placeholder="Enter text..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            required
          />
        </div>
        <div className=" flex flex-col gap-1 text-semibold">
          <label className="font-semibold text-lg">
            Amount <br />
            <span className="text-sm text-gray-500 text-shadow-lg">
              (negative - expense, positive - income)
            </span>
          </label>
          <input
            className="border border-gray-200 p-1.5 bg-gray-100 shadow-inner focus:outline-none focus:shadow-md"
            type="number"
            id="amount"
            placeholder="Enter amount..."
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="bg-blue-300 p-2 rounded-lg font-semibold hover:outline">
          Add transaction
        </button>
      </form>
    </div>
  );
};
