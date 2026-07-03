import {
  FaHome,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";

import { useNavigate, useLocation } from "react-router-dom";

import "../styles/bottomNav.css";

export default function BottomNav() {

  const navigate = useNavigate();

  const location = useLocation();

  const pages = [
    "/",
    "/login",
    "/register",
    "/account"
  ];

  const index = pages.indexOf(location.pathname);

  return (

    <div className="bottom-nav">

      <FaHome
        className="icon"
        onClick={() => navigate("/")}
      />

      <div className="pageNumber">

        <FaChevronLeft
          className={index === 0 ? "disabled" : ""}
          onClick={() => {
            if(index>0)
              navigate(pages[index-1])
          }}
        />

        <span>

          {index+1} of {pages.length}

        </span>

        <FaChevronRight
          className={index===pages.length-1 ? "disabled":""}
          onClick={()=>{
            if(index<pages.length-1)
              navigate(pages[index+1])
          }}
        />

      </div>

    </div>

  );

}