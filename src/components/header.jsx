import InputUser from "./input";

export default function Header({ investments, setInvestments }) {
  function handleInvestments({ target }) {
    const updatedInvestments = {
      ...investments,
      [target.id]: Number(target.value),
    };

    setInvestments(updatedInvestments);
  }

  return (
    <header id="header">
      <div id="user-input">
        <div className="input-group">
          <InputUser
            labelName={"initialInvestment"}
            content={"Initial Investment"}
            handleInvestments={handleInvestments}
          />
          <InputUser
            labelName={"annualInvestment"}
            content={"Annual Investment"}
            handleInvestments={handleInvestments}
          />
          <InputUser
            labelName={"expectedReturn"}
            content={"Expected return"}
            handleInvestments={handleInvestments}
          />
          <InputUser
            labelName={"duration"}
            content={"Duration"}
            handleInvestments={handleInvestments}
          />
        </div>
      </div>
    </header>
  );
}
