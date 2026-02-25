import { useState } from "react";
import EmployeeList from "../Pages/EmployeeList";
import AddEmployee from "../Pages/AddEmployee";
import DepartmentList from "../Pages/DepartmentList";
import AddDepartment from "../Pages/AddDepartment";
import EmployeeAttendanceRegister from "../Pages/EmployeeAttendanceRegister";
import EmployeeAttendanceReport from "../Pages/EmployeeAttendanceReport";
import "../CSS/mainPage.css";



function MainPage({onLogout}:{onLogout:() => void}){
    
    //controls menu visibility
    const [activeMenu, setActiveMenu] = useState<string | null>(null);

    //control content area
    const [selectedMenu, setSelectedMenu] = useState<string>("dashboard");

    // For Employee Edit
    const [editEmployeeId, setEditEmployeeId] = useState<number | null>(null);

    //If clicked again it closes
    const toggleMenu = (menu:string) => {
        setActiveMenu(activeMenu === menu ? null : menu)
    }

    const renderContent = () => {
        switch(selectedMenu) {
            case "listEmployee":
                return (
                    <EmployeeList
                    onEdit = {(id:number) => {
                        setEditEmployeeId(id);
                        setSelectedMenu("editEmployee")
                    }}
                />
                );
            
            case "addEmployee":
                return <AddEmployee/>;

            case "listDepartment":
                return <DepartmentList/>;

            case "addDepartment":
                return <AddDepartment/>;

            case "employeeAttendanceRegister":
                return <EmployeeAttendanceRegister/>;

            case "employeeAttendanceReport":
                return <EmployeeAttendanceReport/>;

            case "editEmployee":
                return <AddEmployee employeeId={editEmployeeId} />

            case "logout":
                return <h2>Logout</h2>;

            default:
                return <h1 className="content-area-title">Welcome to Employee Panel</h1>
        }
    }

    return <>
    <div className="main-container">
        <div className="sidebar">
            <h3>Employee Panel</h3>
            {/* <ul style={{
                listStyle:"none",
                alignItems:"center",
                padding:"1px"
            }}> */}
                {/* Employee Menu */}
                {/* <li> */}
                    <div
                    className="menu-item"
                    onClick={() => toggleMenu("employee")}
                    >
                        Employee
                    </div>

                    {activeMenu === "employee" && (
                        <ul className="sub-menu">
                            <li
                            className={selectedMenu === "listEmployee" ? "active-link" : ""}
                            onClick={() => setSelectedMenu("listEmployee")}
                            >
                                List All Employees
                            </li>
                            <li
                            className={selectedMenu === "addEmployee" ? "active-link" : ""}
                            onClick={() => setSelectedMenu("addEmployee")}
                            >
                                Add Employee
                            </li>
                        </ul>
                    )}
                {/* </li> */}
                {/* Department menu */}
                {/* <li> */}
                    <div 
                    className="menu-item"
                    onClick={() => toggleMenu("department")}
                    >
                        Department
                    </div>
                    {activeMenu === "department" && (
                        <ul className="sub-menu">
                            <li className={selectedMenu === "listDepartment" ? "active-link" : ""}
                            onClick={() => setSelectedMenu("listDepartment")}
                            >
                                List All Departments
                            </li>
                            <li className={selectedMenu === "addDepartment" ? "active-link" : ""}
                            onClick={() => setSelectedMenu("addDepartment")}
                            >
                                Add Department
                            </li>
                        </ul>
                    )}
                {/* </li> */}

                {/* Attendance Register */}
                <div 
                className="menu-item"
                onClick={() => setSelectedMenu("employeeAttendanceRegister")}>
                Employee Attendance Register   
                </div>
                
                {/* Employee Attendance Report */}

                <div
                className="menu-item"
                onClick={() => setSelectedMenu("employeeAttendanceReport")}
                >
                    Employee Attendance Report
                </div>
                {/* <li
                style={{cursor:"pointer", fontWeight:"bold",padding:"5px", marginBottom:"5px", border:"6px"}}
                onClick={() => setSelectedMenu("employeeAttendanceReport")}
                >
                    Employee Attendance Report
                </li> */}

                {/* Logout */}

                <div
                className="menu-item"
                onClick={() =>{
                    const confirmLogout = window.confirm("Are you sure you want to logout?");
                    if(confirmLogout){
                        onLogout();
                    }
                }}
                >
                    Logout
                </div>
                {/* <li
                style={{cursor:"pointer", fontWeight:"bold",padding:"5px", marginBottom:"5px", border:"6px"}}
                onClick={() =>{
                    const confirmLogout = window.confirm("Are you sure you want to logout?");
                    if(confirmLogout){
                        onLogout();
                    }
                }}
                >
                    Logout
                </li> */}

            {/* </ul> */}
        </div>
        <div className="content-area">
            {renderContent()}
        </div>
    </div>
    </>
}

export default MainPage;