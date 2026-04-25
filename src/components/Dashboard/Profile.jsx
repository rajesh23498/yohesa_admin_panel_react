import React, { useState } from "react";
import "../bower_components/bootstrap/dist/css/bootstrap.min.css";
import "../bower_components/font-awesome/css/font-awesome.min.css";
import profileImage from "../dist/img/user4-128x128.jpg";
const Profile = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobileNumber: "",
    address: "",
    password: "",
    confirmPassword: "",
    agreeTerms: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted", formData);
    // Add form validation and submission logic here
  };

  return (
    <div className="content-wrapper">
      <section className="content-header">
        <h1>User Profile</h1>
      </section>

      <section className="content">
        <div className="row">
          <div className="col-md-3">
            <div className="box">
              <div className="box-body box-profile">
                <img
                  className="profile-user-img img-responsive img-circle"
                  src={profileImage}
                  alt="User profile picture"
                />
                <h3 className="profile-username text-center">Nina Sharma</h3>
                <ul className="list-group list-group-unbordered">
                  <li className="list-group-item">
                    <form
                      className="form-horizontal"
                      style={{ padding: "10px" }}
                    >
                      <div className="form-group">
                        <label For="name" className="col-sm-2 control-label">
                          Name
                        </label>
                        <div className="col-sm-10">
                          <input
                            disabled
                            type="text"
                            className="form-control"
                            id="name"
                            name="name"
                            placeholder="Name"
                            value={formData.name}
                            onChange={handleChange}
                            style={{
                              border: "2px solid #14657d",
                              borderRadius: "15px",
                            }}
                          />
                        </div>
                      </div>
                      <div className="form-group">
                        <label For="email" className="col-sm-2 control-label">
                          Email
                        </label>
                        <div className="col-sm-10">
                          <input
                            disabled
                            type="email"
                            className="form-control"
                            id="email"
                            name="email"
                            placeholder="Email"
                            value={formData.email}
                            onChange={handleChange}
                            style={{
                              border: "2px solid #14657d",
                              borderRadius: "15px",
                            }}
                          />
                        </div>
                      </div>
                      <div className="form-group">
                        <label
                          For="mobileNumber"
                          className="col-sm-2 control-label"
                        >
                          Mobile
                        </label>
                        <div className="col-sm-10">
                          <input
                            disabled
                            type="number"
                            className="form-control"
                            id="mobileNumber"
                            name="mobileNumber"
                            placeholder="Mobile Number"
                            value={formData.mobileNumber}
                            onChange={handleChange}
                            style={{
                              border: "2px solid #14657d",
                              borderRadius: "15px",
                            }}
                          />
                        </div>
                      </div>
                      {/* <div className="form-group">
                        <label
                          htmlFor="address"
                          className="col-sm-2 control-label"
                        >
                          Address
                        </label>
                        <div className="col-sm-10">
                          <input
                            type="text"
                            className="form-control"
                            id="address"
                            name="address"
                            placeholder="Address"
                            value={formData.address}
                            onChange={handleChange}
                            style={{
                              border: "2px solid #14657d",
                              borderRadius: "15px",
                            }}
                          />
                        </div>
                      </div> */}
                    </form>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="col-md-9">
            <div className="nav-tabs-custom">
              <form
                className="form-horizontal"
                style={{ padding: "10px" }}
                onSubmit={handleSubmit}
              >
                <div className="form-group">
                  <label htmlFor="name" className="col-sm-2 control-label">
                    Name
                  </label>
                  <div className="col-sm-10">
                    <input
                      type="text"
                      className="form-control"
                      id="name"
                      name="name"
                      placeholder="Name"
                      value={formData.name}
                      onChange={handleChange}
                      style={{
                        border: "2px solid #14657d",
                        borderRadius: "15px",
                      }}
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="email" className="col-sm-2 control-label">
                    Email
                  </label>
                  <div className="col-sm-10">
                    <input
                      type="email"
                      className="form-control"
                      id="email"
                      name="email"
                      placeholder="Email"
                      value={formData.email}
                      onChange={handleChange}
                      style={{
                        border: "2px solid #14657d",
                        borderRadius: "15px",
                      }}
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label
                    htmlFor="mobileNumber"
                    className="col-sm-2 control-label"
                  >
                    Mobile Number
                  </label>
                  <div className="col-sm-10">
                    <input
                      type="number"
                      className="form-control"
                      id="mobileNumber"
                      name="mobileNumber"
                      placeholder="Mobile Number"
                      value={formData.mobileNumber}
                      onChange={handleChange}
                      style={{
                        border: "2px solid #14657d",
                        borderRadius: "15px",
                      }}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="password" className="col-sm-2 control-label">
                    Password
                  </label>
                  <div className="col-sm-10">
                    <input
                      type="password"
                      className="form-control"
                      id="password"
                      name="password"
                      placeholder="Password"
                      value={formData.password}
                      onChange={handleChange}
                      style={{
                        border: "2px solid #14657d",
                        borderRadius: "15px",
                      }}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label
                    htmlFor="confirmPassword"
                    className="col-sm-2 control-label"
                  >
                    Confirm Password
                  </label>
                  <div className="col-sm-10">
                    <input
                      type="password"
                      className="form-control"
                      id="confirmPassword"
                      name="confirmPassword"
                      placeholder="Confirm Password"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      style={{
                        border: "2px solid #14657d",
                        borderRadius: "15px",
                      }}
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label
                    htmlFor="profilePhoto"
                    className="col-sm-2 control-label"
                  >
                    Profile Photo
                  </label>
                  <div className="col-sm-10">
                    <input
                      type="file"
                      className="form-control"
                      id="profilePhoto"
                      name="profilePhoto"
                      onChange={handleChange}
                      style={{
                        border: "2px solid #14657d",
                        borderRadius: "15px",
                      }}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <div className="col-sm-offset-2 col-sm-10">
                    <button
                      type="submit"
                      className="btn btn-danger"
                      style={{
                        background: "#14657d",
                        border: "none",
                        padding: "10px 30px",
                        borderRadius: "10px",
                      }}
                    >
                      Submit
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Profile;
