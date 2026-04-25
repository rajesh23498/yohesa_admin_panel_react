import React, { useState } from "react";
import "../bower_components/bootstrap/dist/css/bootstrap.min.css";
import "../bower_components/font-awesome/css/font-awesome.min.css";
import { Link } from "react-router-dom";

const SbiCreditCardNext = () => {
  const [userData, setUserData] = useState({
    BOB: "",
    MatherName: "",
    ResidenceAddress: "",
    CompanyName: "",
    Designation: "",
    Email: "",
    ApplicationNumber: "",
    Surrogate: "",
    VKYCStatus: "",
    FinalStage: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("User Data Submitted: ", userData);
    // Add form submission logic here.
  };

  return (
    <div className="content-wrapper">
      <section className="content-header">
        <h1>HDFC Credit card Assist</h1>
      </section>

      <section className="content">
        <div
          className="box box-default"
          style={{
            border: "3px solid black",
            borderRadius: "15px",
            boxShadow: "0px 0px 10px 0px #14657d",
          }}
        >
          <div className="box-body">
            <div className="row">
              <div className="col-md-12">
                <h4
                  style={{
                    background: "#14657d",
                    padding: "5px",
                    fontWeight: 700,
                    color: "white",
                    textAlign: "center",
                    borderRadius: "15px",
                  }}
                >
                  HDFC Credit card Assist
                </h4>
                <div className="col-md-6 mt-5 pb-5">
                  <div className="box-footer" style={{ textAlign: "center" }}>
                    <Link to="">
                      <button
                        type="submit"
                        className="btn btn-primary"
                        style={{
                          background: "#14657d",
                          borderRadius: "15px",
                          fontSize: "20px",
                          fontWeight: 900,
                          width: "100%",
                          padding: "40px",
                        }}
                      >
                        Card Assist Process
                      </button>
                    </Link>
                  </div>
                </div>

                <div className="col-md-6 mt-5 pb-5">
                  <div className="box-footer" style={{ textAlign: "center" }}>
                    <Link to="">
                      <button
                        type="submit"
                        className="btn btn-primary"
                        style={{
                          background: "#14657d",
                          borderRadius: "15px",
                          fontWeight: 900,
                          fontSize: "20px",
                          width: "100%",
                          padding: "40px",
                        }}
                      >
                        Adobe Process
                      </button>
                    </Link>
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="form-group">
                    <label>
                      BOB
                      <span style={{ color: "red" }}>*</span>
                    </label>
                    <input
                      type="bob"
                      className="form-control"
                      name=" bob"
                      placeholder="BOB"
                      value={userData.name}
                      onChange={handleChange}
                      style={{
                        border: "2px solid #14657d",
                        borderRadius: "15px",
                      }}
                    />
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="form-group">
                    <label>
                      Mather Name <span style={{ color: "red" }}>*</span>
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      name="  MatherName "
                      placeholder=" Mather Name "
                      value={userData.name}
                      onChange={handleChange}
                      style={{
                        border: "2px solid #14657d",
                        borderRadius: "15px",
                      }}
                    />
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="form-group">
                    <label>
                      Residence Address<span style={{ color: "red" }}>*</span>
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      name="ResidenceAddress"
                      placeholder="Residence Address"
                      value={userData.name}
                      onChange={handleChange}
                      style={{
                        border: "2px solid #14657d",
                        borderRadius: "15px",
                      }}
                    />
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="form-group">
                    <label>
                      Company Name<span style={{ color: "red" }}>*</span>
                    </label>
                    <input
                      type="url"
                      className="form-control"
                      name=" Company"
                      placeholder=" Company Name"
                      value={userData.mobile}
                      onChange={handleChange}
                      style={{
                        border: "2px solid #14657d",
                        borderRadius: "15px",
                      }}
                    />
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="form-group">
                    <label>
                      Designation
                      <span style={{ color: "red" }}>*</span>
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      name=" designation"
                      placeholder=" Designation"
                      value={userData.bankDetails}
                      onChange={handleChange}
                      style={{
                        border: "2px solid #14657d",
                        borderRadius: "15px",
                      }}
                    />
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="form-group">
                    <label>
                      Email Id
                      <span style={{ color: "red" }}>*</span>
                    </label>
                    <input
                      type="email"
                      className="form-control"
                      name="  email"
                      placeholder="  Email Id"
                      value={userData.bankDetails}
                      onChange={handleChange}
                      style={{
                        border: "2px solid #14657d",
                        borderRadius: "15px",
                      }}
                    />
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="form-group">
                    <label>
                      Application Number
                      <span style={{ color: "red" }}>*</span>
                    </label>
                    <input
                      type="number"
                      className="form-control"
                      name="  ApplicationNumber"
                      placeholder="  Application Number"
                      value={userData.bankDetails}
                      onChange={handleChange}
                      style={{
                        border: "2px solid #14657d",
                        borderRadius: "15px",
                      }}
                    />
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="form-group">
                    <label>
                      Surrogate <span className="req">*</span>
                    </label>
                    <select
                      className="form-control"
                      name="Surrogate"
                      onChange={handleChange}
                      style={{
                        border: "2px solid #14657d",
                        borderRadius: "15px",
                      }}
                    >
                      <option>Select Surrogate </option>
                      <option>NSDP</option>
                      <option>Income</option>
                      <option>C2C</option>
                      <option>Pending</option>
                    </select>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="form-group">
                    <label>
                      V KYC Status <span className="req">*</span>
                    </label>
                    <select
                      className="form-control"
                      name="Processby "
                      onChange={handleChange}
                      style={{
                        border: "2px solid #14657d",
                        borderRadius: "15px",
                      }}
                    >
                      <option>Select V KYC Status</option>
                      <option>Done</option>
                      <option>Pending</option>
                      <option>Decline </option>
                      <option> error punching </option>
                      <option>Adhar error </option>
                    </select>
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="form-group">
                    <label>
                      Final Stage <span className="req">*</span>
                    </label>
                    <select
                      className="form-control"
                      name=" FinalStage "
                      onChange={handleChange}
                      style={{
                        border: "2px solid #14657d",
                        borderRadius: "15px",
                      }}
                    >
                      <option>Select Final Stage</option>
                      <option>Dispatch </option>
                      <option>Done </option>
                      <option>Approved</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SbiCreditCardNext;
