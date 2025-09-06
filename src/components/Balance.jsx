import { useContext } from "react";
import { GlobalContext } from "../context/GlobalState";

export const Balance = () => {
  const { transactions } = useContext(GlobalContext);
  const amounts = transactions.map((tran) => tran.amount);
  const balance = amounts.reduce((acc, curr) => acc + curr, 0).toFixed(2);

  return (
    <>
      <h4 className="uppercase -mb-2 ">Your Balance</h4>
      <h1 className="font-semibold text-2xl mb-3">${balance}</h1>
    </>
  );
};
