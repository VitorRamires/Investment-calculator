import { formatter } from "../util/investment";

export default function Result({ resultList, initialInvestment }) {
  return (
    <div className="center">
      <div id="result">
        <table>
          <thead>
            <tr>
              <td>Year</td>
              <td>Investment value</td>
              <td>Interest Year</td>
              <td>Total Interest</td>
              <td>Invested capital </td>
            </tr>
          </thead>
          <tbody>
            {resultList.map((item) => {
              let totalInterest =
                item.valueEndOfYear -
                item.annualInvestment * item.year -
                initialInvestment;
              let totalAmoutInvestment = item.valueEndOfYear - totalInterest;
              return (
                <tr key={item.year}>
                  <td>{item.year}</td>
                  <td>{formatter.format(item.valueEndOfYear)}</td>
                  <td>{formatter.format(item.interest)}</td>
                  <td>{formatter.format(totalInterest)}</td>
                  <td>{formatter.format(totalAmoutInvestment)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
