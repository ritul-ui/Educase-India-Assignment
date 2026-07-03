import "../styles/input.css";

const Input = ({ label, placeholder, type = "text" }) => {
  return (
    <div className="inputBox">

      <label>{label}</label>

      <input
        type={type}
        placeholder={placeholder}
      />

    </div>
  );
};

export default Input;