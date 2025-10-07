export default function InputUser({ labelName, content, handleInvestments }) {
  return (
    <div className="input">
      <label htmlFor={labelName}>{content}</label>
      <input type="number" onChange={handleInvestments} id={labelName} />
    </div>
  );
}
