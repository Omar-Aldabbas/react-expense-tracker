import { Balance } from "../components/Balance"
import { Header } from "../components/Header"
import { IncomeExpenses } from "../components/IncomeExpenses"
import { TransactionForm } from "../components/TransactionForm"
import { TransactionList } from "../components/TransactionList"

export const HomePage = () => {

  return (
    <div className="flex flex-col px-1 py-1">

      <Header/>
      <Balance/>
      <IncomeExpenses/>
      <TransactionList/>
      <TransactionForm/>
    </div>
  )
}