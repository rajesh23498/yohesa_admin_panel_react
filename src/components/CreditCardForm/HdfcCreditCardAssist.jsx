import React, { useState } from "react";
import "../bower_components/bootstrap/dist/css/bootstrap.min.css";
import "../bower_components/font-awesome/css/font-awesome.min.css";
import { Link } from "react-router-dom";

const HdfcCreditCardAssist = () => {
  const [userData, setUserData] = useState({
    CustomerPinCode: "",
    GrossMonthlyIncome: "",
    KYCNumber: "",
    ARNNumber: "",
    CompanyName: "",
    PANNumber: "",
    IPAStatus: "",
    Processby: "",
    CardActivationstatus: "",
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
                      Card activation status <span className="req">*</span>
                    </label>
                    <select
                      className="form-control"
                      name="cardactivation "
                      onChange={handleChange}
                      style={{
                        border: "2px solid #14657d",
                        borderRadius: "15px",
                      }}
                    >
                      <option>Select Card activation status</option>
                      <option>done </option>
                      <option>pending </option>
                      <option>v + active</option>
                      <option> transactions active </option>
                      <option>100 transactions active </option>
                    </select>
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="form-group">
                    <label>
                      Gross Monthly Income{" "}
                      <span style={{ color: "red" }}>*</span>
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      name="  GrossMonthlyIncome"
                      placeholder=" Gross Monthly Income"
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
                      ARN Number<span style={{ color: "red" }}>*</span>
                    </label>
                    <input
                      type="number"
                      className="form-control"
                      name="ARNNumber"
                      placeholder="ARN Number"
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
                      KYC Link<span style={{ color: "red" }}>*</span>
                    </label>
                    <input
                      type="url"
                      className="form-control"
                      name=" KYCLink"
                      placeholder=" KYC Link"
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
                      Company Name
                      <span style={{ color: "red" }}>*</span>
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      name=" CompanyName"
                      placeholder=" Company Name"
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
                      PAN Number
                      <span style={{ color: "red" }}>*</span>
                    </label>
                    <input
                      type="number"
                      className="form-control"
                      name="  PANNumber"
                      placeholder="  PAN Number"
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
                      Customer Pin Code
                      <span style={{ color: "red" }}>*</span>
                    </label>
                    <input
                      type="number"
                      className="form-control"
                      name=" customerpincode"
                      placeholder="customer pin code"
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
                      IPA Status<span className="req">*</span>
                    </label>
                    <select
                      className="form-control"
                      name="gender"
                      onChange={handleChange}
                      style={{
                        border: "2px solid #14657d",
                        borderRadius: "15px",
                      }}
                    >
                      <option>Select IPA Status</option>
                      <option>Approve</option>
                      <option>decline</option>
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

export default HdfcCreditCardAssist;
