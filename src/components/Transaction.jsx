import { useContext } from "react";
import { GlobalContext } from "../context/GlobalState";

export const Transaction = ({ trans }) => {
  const { deleteTransaction } = useContext(GlobalContext);

  const sign = Number(trans.amount) > 0 ? "+" : "-";

  return (
    <li
      className={`flex justify-between items-center group border-r-5 p-2 
    ${Number(trans.amount) > 0 ? "border-green-400" : "border-red-400"}

    shadow-[0_4px_6px_-1px_rgba(0,0,0,0.4)]
    `}
    >
      {trans.text}
      <span className="space-x-1 flex items-center">
        <span>
          {sign}${Math.abs(trans.amount)}
        </span>
        <button
          onClick={() => deleteTransaction(trans.id)}
          className="text-red-400 hover:text-white hover:bg-red-400 rounded-lg font-bold px-2   opacity-0 translate-x-2
                     group-hover:opacity-100 group-hover:translate-x-0
                     transition-all duration-300 ease-in-out"
        >
          X
        </button>
      </span>
    </li>
  );
};
