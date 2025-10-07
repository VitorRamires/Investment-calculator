import { useState } from "react";
import Header from "./components/header";
import Result from "./components/result";
import { calculateInvestmentResults } from "./util/investment";

function App() {
  const [investments, setInvestments] = useState({});
  const resultList = calculateInvestmentResults(investments);
  const initialInvestment =
    resultList.length > 0
      ? resultList[0].valueEndOfYear -
        resultList[0].interest -
        resultList[0].annualInvestment
      : 0;
  return (
    <>
      <Header investments={investments} setInvestments={setInvestments} />
      <Result resultList={resultList} initialInvestment={initialInvestment} />
    </>
  );
}

export default App;
