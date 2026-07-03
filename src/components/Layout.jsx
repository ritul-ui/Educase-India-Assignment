import BottomNav from "./BottomNav";
import "../styles/layout.css";

export default function Layout({ children }) {
  return (
    <div className="app">
      <div className="mobile">
        <div className="content">
          {children}
        </div>

        <BottomNav />
      </div>
    </div>
  );
}