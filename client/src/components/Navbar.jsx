import React from "react";
import { CIcon } from "@coreui/icons-react";
import * as icon from "@coreui/icons";
import { useNavigate, useLocation } from "react-router-dom";
import { replace } from "react-router-dom";
import axios from "axios";

export const Navbar = () => {
  // return (
  //   <nav className="flex w-full bg-yellow-200 shadow-md h-17 items-center gap-10">
  //     <div className='w-1/5 pl-5'>
  //       <h1 className="text-xl font-bold">
  //         BALINESE
  //       </h1>
  //     </div>
  //     <div className='w-3/5'>
  //       <ul className='flex gap-5 font-medium'>
  //         <li className='cursor-pointer'>Book</li>
  //         <li className='cursor-pointer'>Customer</li>
  //         <li className='cursor-pointer'>Staff</li>
  //       </ul>
  //     </div>
  //     <div className='w-1/5 pr-5'>
  //       <button className='bg-yellow-600 rounded-sm p-2 font-medium text-yellow-200'>Logout</button>
  //     </div>
  //   </nav>
  // )

  const navigate = useNavigate();
  const location = useLocation();

  const doLogout = async () => {
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_BASEURL}/logout`,
      );

      if (response.status == 200) {
        navigate("/login", { replace: true });
      }
    } catch (error) {
      console.error(error.response);
    }
  };

  const navbarStyles = {
    navbarContainer: {
      width: "100%",
      height: "75px",
      backgroundColor: "#fff",
      display: "flex",
      alignItems: "center",
      boxShadow: "rgba(100, 100, 111, 0.2) 0px 7px 29px 0px",
      position: "fixed",
      zIndex: "99999",
    },
    logoContainer: {
      width: "20%",
      height: "75px",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
    },
    listContainer: {
      width: "75%",
      height: "75px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    },
    logoutContainer: {
      width: "5%",
      height: "75px",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
    },
    list: {
      display: "flex",
      gap: "15px",
    },
    menuList: {
      fontWeight: "500",
      color: "",
      cursor: "pointer",
      border: "2px solid black",
      padding: "5px 20px",
      borderRadius: "5px"
    },
    logoutButton: {
      padding: "6px 7px",
      backgroundColor: "salmon",
      borderRadius: "5px",
      color: "#fff",
      fontWeight: "500",
      display: "flex",
      gap: "5px",
    },
  };

  return (
    <div className="navbarContainer" style={navbarStyles.navbarContainer}>
      <div className="logoContainer" style={navbarStyles.logoContainer}>
        {/* <img src="" alt="Logo" /> */}
      </div>
      <div className="listContainer" style={navbarStyles.listContainer}>
        <ul style={navbarStyles.list}>
          {new Array(
            "Book",
            "Customer",
            "Treatment",
            "Therapist",
            "Driver",
            "Group",
          ).map((val, index) => {
            return (
              <li
                onClick={() => {
                  navigate(`/${val.toLowerCase()}`, { replace: true });
                }}
                key={index}
                style={{
                  ...navbarStyles.menuList,
                  backgroundColor:
                    `/${val.toLowerCase()}` == location.pathname
                      ? "black"
                      : "transparent",
                  borderColor: 
                    `/${val.toLowerCase()}` == location.pathname
                      ? "transparent"
                      : "black",
                  color: 
                    `/${val.toLowerCase()}` == location.pathname
                      ? "#fff"
                      : "black",
                }}
              >
                {val}'s
              </li>
            );
          })}
        </ul>
      </div>
      <div className="logoutContainer" style={navbarStyles.logoContainer}>
        <button onClick={doLogout} style={navbarStyles.logoutButton}>
          <CIcon
            icon={icon.cilExitToApp}
            style={{ width: "30px", height: "25px" }}
          />
          LOG-OUT
        </button>
      </div>
    </div>
  );
};
