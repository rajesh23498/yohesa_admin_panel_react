import React, { useState, useEffect } from "react";

import group from "../dist/img/group.png";
import wallet from "../dist/img/wallet.png";
import receptionist from "../dist/img/receptionist.png";
import appDevelopment from "../dist/img/app-development.png";
import category from "../dist/img/category.png";
import folder from "../dist/img/folder.png";
import application from "../dist/img/application.png";
import exam from "../dist/img/exam.png";
import lecture from "../dist/img/lecture.png";
import information from "../dist/img/information.png";
import Privacy from "../dist/img/Privacy.png";
import term from "../dist/img/term.png";
import upload from "../dist/img/upload.png";
import { useNavigate } from "react-router-dom";

const AdminDashboard = () => {
  const [clock, setClock] = useState("");

  const navigate = useNavigate();

  const goAdminDashbord = () => {
    navigate("/dashboard/Dashbord");
  };

  useEffect(() => {
    // Set interval to update clock every second
    const interval = setInterval(() => {
      const currentTime = new Date().toLocaleTimeString();
      setClock(currentTime);
    }, 1000);

    // Clear interval on component unmount
    return () => clearInterval(interval);
  }, []);
  return (
    <div className="content-wrapper">
      <section className="content-header">
        <h1>Dashboard</h1>
      </section>

      <section className="content">
        <div className="row">
          {boxes.map((box, index) => (
            <>
              <div key={index} className="col-lg-3 col-xs-6">
                <div className="small-box" style={box.style}>
                  <div className="inner">
                    <h3>0</h3>
                    <p>{box.label}</p>
                  </div>
                  <div className="icon">
                    <img
                      src={box.img}
                      alt={box.label}
                      style={{ width: "100px", height: "auto" }}
                    />
                  </div>
                  <a href="#" className="small-box-footer">
                    More info <i className="fa fa-arrow-circle-right"></i>
                  </a>
                </div>
              </div>
            </>
          ))}
          {box.map((box) => (
            <div className="col-lg-3 col-xs-6">
              <div className="small-box" style={box.style}>
                <div className="inner">
                  <div className="clock2">{clock}</div>
                </div>
                <div className="icon"></div>
                <a href="#" className="small-box-footer">
                  More info <i className="fa fa-arrow-circle-right"></i>
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

const boxes = [
  {
    label: "Role",
    img: group,
    style: {
      borderRadius: "10px",
      background: "#008B8B",
      color: "white",
      boxShadow: "0px 0px 10px 0px #14657d",
      border: "3px solid black",
    },
  },
  {
    label: "Employee",
    img: wallet,
    style: {
      borderRadius: "10px",
      background: "#e67e22",
      color: "white",
      boxShadow: "0px 0px 10px 0px #14657d",
      border: "3px solid black",
    },
  },
  {
    label: "Application",
    img: receptionist,
    style: {
      borderRadius: "10px",
      background: "#3498db",
      color: "white",
      boxShadow: "0px 0px 10px 0px #14657d",
      border: "3px solid black",
    },
  },
  {
    label: "Category",
    img: lecture,
    style: {
      borderRadius: "10px",
      background: "#58d68d",
      color: "white",
      boxShadow: "0px 0px 10px 0px #14657d",
      border: "3px solid black",
    },
  },
  {
    label: "Sub  Category",
    img: category,
    style: {
      borderRadius: "10px",
      background: "#4B6F44",
      color: "white",
      boxShadow: "0px 0px 10px 0px #14657d",
      border: "3px solid black",
    },
  },
  {
    label: "Product",
    img: folder,
    style: {
      borderRadius: "10px",
      background: "#9F2B68",
      color: "white",
      boxShadow: "0px 0px 10px 0px #14657d",
      border: "3px solid black",
    },
  },
  {
    label: "Upload",
    img: upload,
    style: {
      borderRadius: "10px",
      background: "#9932CC",
      color: "white",
      boxShadow: "0px 0px 10px 0px #14657d",
      border: "3px solid black",
    },
  },
  {
    label: "Permission",
    img: exam,
    style: {
      borderRadius: "10px",
      background: "#6F4E37",
      color: "white",
      boxShadow: "0px 0px 10px 0px #14657d",
      border: "3px solid black",
    },
  },
  {
    label: "Abouts",
    img: information,
    style: {
      borderRadius: "10px",
      background: "#b03a2e",
      color: "white",
      boxShadow: "0px 0px 10px 0px #14657d",
      border: "3px solid black",
    },
  },
  {
    label: "PrivacyPolicy",
    img: Privacy,
    style: {
      borderRadius: "10px",
      background: "#0000FF",
      color: "white",
      boxShadow: "0px 0px 10px 0px #14657d",
      border: "3px solid black",
    },
  },
  {
    label: "Term&Condition",
    img: term,
    style: {
      borderRadius: "10px",
      background: "#FF0000",
      color: "white",
      boxShadow: "0px 0px 10px 0px #14657d",
      border: "3px solid black",
    },
  },
  {
    label: "Setting",
    img: appDevelopment,
    style: {
      borderRadius: "10px",
      background: "#00FF00",
      color: "white",
      boxShadow: "0px 0px 10px 0px #14657d",
      border: "3px solid black",
    },
  },
];

const box = [
  // {
  //   label: "User",
  //   img: group,
  //   style: {
  //     borderRadius: "10px",
  //     background: "#fb1a0a",
  //     color: "white",
  //     boxShadow: "0px 0px 10px 0px #14657d",
  //     border: "3px solid black",
  //   },
  // },
];

export default AdminDashboard;
