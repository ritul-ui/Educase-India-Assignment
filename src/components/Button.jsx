import "../styles/button.css";

const Button = ({ title, primary, onClick }) => {
  return (
    <button
      className={primary ? "primaryBtn" : "secondaryBtn"}
      onClick={onClick}
    >
      {title}
    </button>
  );
};

export default Button;