import React, { useEffect } from "react";
import "../bower_components/bootstrap/dist/css/bootstrap.min.css";
import "../bower_components/font-awesome/css/font-awesome.min.css";
import "../bower_components/datatables.net-bs/css/dataTables.bootstrap.min.css";

const RoleList = () => {
  const users = [
    {
      firstName: "John",
      lastName: "Doe",
      staffId: "12345",
      mobileNumber: "9876543210",
      email: "john.doe@example.com",
      dateOfBirth: "1990-05-15",
      dateOfJoining: "2015-07-20",
      gender: "Male",
      picture: "https://via.placeholder.com/50",
      password: "********",
      confirmPassword: "********",
      assignRole: "Admin",
    },
    {
      firstName: "Jane",
      lastName: "Smith",
      staffId: "67890",
      mobileNumber: "9876543211",
      email: "jane.smith@example.com",
      dateOfBirth: "1985-10-10",
      dateOfJoining: "2010-03-25",
      gender: "Female",
      picture: "https://via.placeholder.com/50",
      password: "********",
      confirmPassword: "********",
      assignRole: "User",
    },
  ];

  useEffect(() => {
    const table = $("#example1").DataTable({
      paging: true,
      searching: true,
      ordering: true,
      info: true,
      autoWidth: false,
    });

    // Cleanup to destroy DataTable instance on component unmount
    return () => {
      table.destroy();
    };
  }, []);

  return (
    <div className="content-wrapper">
      <section className="content-header">
        <h1>Role List</h1>
      </section>

      <section className="content">
        <div className="row">
          <div className="col-xs-12">
            <div className="box">
              <div className="box-body">
                <table
                  id="example1"
                  className="table table-bordered table-striped"
                >
                  <thead>
                    <tr>
                      <th>First Name</th>
                      <th>Last Name</th>
                      <th>Staff ID</th>
                      <th>Mobile Number</th>
                      <th>Email Address</th>
                      <th>Date of Birth</th>
                      <th>Date of Joining</th>
                      <th>Gender</th>
                      <th>Picture</th>
                      <th>Assign Role</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user, index) => (
                      <tr key={index}>
                        <td>{user.firstName}</td>
                        <td>{user.lastName}</td>
                        <td>{user.staffId}</td>
                        <td>{user.mobileNumber}</td>
                        <td>{user.email}</td>
                        <td>{user.dateOfBirth}</td>
                        <td>{user.dateOfJoining}</td>
                        <td>{user.gender}</td>
                        <td>
                          <img
                            src={user.picture}
                            alt="Profile"
                            style={{ width: "50px", height: "50px" }}
                          />
                        </td>
                        <td>{user.assignRole}</td>
                        <td>
                          <a href="#">
                            <i
                              className="fa fa-pencil-square-o"
                              style={{ fontSize: "20px", color: "#5dbcc8" }}
                            ></i>
                          </a>
                          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                          <a href="#">
                            <i
                              className="fa fa-trash"
                              style={{ fontSize: "20px", color: "red" }}
                            ></i>
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default RoleList;
