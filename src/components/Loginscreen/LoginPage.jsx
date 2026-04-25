import React, { useEffect } from "react";
import "../bower_components/bootstrap/dist/css/bootstrap.min.css";
import "../bower_components/font-awesome/css/font-awesome.min.css";
import "../bower_components/Ionicons/css/ionicons.min.css";
import "../plugins/iCheck/icheck.min.js";
import logo from "../dist/img/logo.png";
import finance from "../dist/img/finance.jpg";

const LoginPage = () => {
  useEffect(() => {
    // window.$("input").iCheck({
    //   checkboxClass: "icheckbox_square-blue",
    //   radioClass: "iradio_square-blue",
    //   increaseArea: "20%", // optional
    // });
  }, []);

  return (
    <div>
      <div
        className=""
        style={{
          minHeight: "100vh",
          backgroundImage: `url(${finance})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 10,
        }}
      >
        <div
          className="login-box"
          style={{ marginTop: "-4px", paddingTop: "120px" }}
        >
          <div className="login-logo">
            <a href="#">
              <img
                src={logo}
                alt="logo"
                style={{ width: "80%", height: "auto" }}
              />
            </a>
          </div>
          <div
            className="login-box-body"
            style={{ borderRadius: "10px", background: "#14657d" }}
          >
            <p className="login-box-msg" style={{ color: "#fff" }}>
              Sign in to start your session
            </p>
            <form action="#" method="post">
              <div className="form-group has-feedback">
                <input
                  type="email"
                  className="form-control"
                  placeholder="Email"
                />
                <span className="glyphicon glyphicon-envelope form-control-feedback"></span>
              </div>
              <div className="form-group has-feedback">
                <input
                  type="password"
                  className="form-control"
                  placeholder="Password"
                />
                <span className="glyphicon glyphicon-lock form-control-feedback"></span>
              </div>
              <div className="row">
                <div className="col-xs-8">
                  <div className="checkbox icheck">
                    <label>
                      <input type="checkbox" />
                      <span style={{ color: "#fff" }}> Remember Me</span>
                    </label>
                  </div>
                </div>
                <div className="col-xs-4">
                  <button
                    type="submit"
                    className="btn btn-primary btn-block btn-flat"
                    style={{ borderRadius: "15px" }}
                  >
                    Sign In
                  </button>
                </div>
              </div>
            </form>

            <a href="#" style={{ color: "#fff" }}>
              I forgot my password
            </a>
            <br />
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
