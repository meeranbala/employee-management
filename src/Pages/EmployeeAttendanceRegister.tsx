import { useEffect, useState } from "react";
import "../CSS/employeeAttendanceRegister.css";

interface Employee {
    employeeId: number;
    employeeName: string;
}

interface Department {
    departmentId: number;
    deptName: string;
}

interface AttendanceForm {
    employeeId: number;
    departmentId: number;
} 

interface EmployeeAttendanceReport{
    attendanceId: number;
    empName: string;
    departmentName: string;
    logIn: string;
}

function EmployeeAttendanceRegister(){

    const [employee, setEmployee] = useState<Employee[]>([])
    const [department, setDepartment] = useState<Department[]>([])
    const [currentDateTime, setCurrentDateTime] = useState<string>("");
    const [formData, setFormData] = useState<AttendanceForm>({
        employeeId: 0,
        departmentId: 0,
    })
    const [employeeAttendanceReport, setEmployeeAttendanceReport] = useState<EmployeeAttendanceReport[]>([]);

    const fetchEmpAttnReport = async () => {
    const response = await fetch("https://localhost:44305/api/Employee/empAttnDetailsForOut")
    const data = await response.json();
    setEmployeeAttendanceReport(data);
    console.log(data);
    }
    // fetchEmpAttnReport();

    useEffect(() => {
        const fetchEmployee = async () => {
        const response = await fetch("https://localhost:44305/api/Employee/GetEmpFullName");
        const data = await response.json();
        setEmployee(data);
    }
    fetchEmployee();

    const fetchDepartment = async () => {
        const response = await fetch("https://localhost:44305/api/Department/departments");
        const data = await response.json();
        setDepartment(data);
    }
    fetchDepartment();

    fetchEmpAttnReport();

    },[]);

    const handleInputChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const {name, value} = e.target;

        setFormData(prev => ({
            ...prev, [name] :
            name === "employeeId" ||
            name === "departmentId"
            ?Number(value)
            :value
        }));
    }

    const formatDateTime = (dateString: string) => {
        if(!dateString) return "-";

        const date = new Date(dateString);

        return date.toLocaleString("en-IN", {
            day: "2-digit",
            month: "2-digit",
            year: "2-digit",
            hour: "2-digit",  
            minute: "2-digit"
        })

    }

    const now = new Date();
    const formatted =
    now.getFullYear() + "-" +
    String(now.getMonth() + 1).padStart(2, "0") + "-" +
    String(now.getDate()).padStart(2, "0") + "T" +
    String(now.getHours()).padStart(2, "0") + ":" +
    String(now.getMinutes()).padStart(2, "0") + ":" +
    String(now.getSeconds()).padStart(2, "0");

    const handleEmpRegisterSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        try {
            const response = await fetch("https://localhost:44305/api/Employee/InTimeSave",{
            method:"POST",
            headers:{
                "content-Type":"application/json"
            },
            body:JSON.stringify({...formData, logIn: formatted })
        });

        if(!response.ok){
            alert("Employee Attendance not registered");
        }

        await fetchEmpAttnReport();

        } catch (error) {
            console.error(error);
        }
    }

    const handleInTime = () => {
        const now = new Date();
        setCurrentDateTime(now.toISOString());
    }

    const handleOutTime = async (attendanceId: number) => {
        // e.preventDefault
        try {
            const response = await fetch("https://localhost:44305/api/Employee/OutTimeSave",{
                method:"POST",
                headers:{
                    "content-type":"application/json"
                },
                body:JSON.stringify({logOut: formatted, attendanceId: attendanceId})
            })

            if(response.ok){
                await fetchEmpAttnReport();
            }
            
        } catch (error) {
            console.error(error);
        }
    }

    return <>
    <div className="attendance-page">
        <div className="attendance-card">
            <h2 className="attendance-title">Employee Attendance Register</h2>
                <form onSubmit={handleEmpRegisterSubmit}>
                    <div className="form-group">
                        <label
                        style={{
                            fontWeight:"bold"
                        }}>Employee</label>
                        <select
                        style={{
                            
                        }}
                        name="employeeId"
                        value={formData.employeeId}
                        onChange={handleInputChange}
                        >
                            <option value={0}>--Select Employee--</option>
                            {employee.map((emp) => (
                                <option key={emp.employeeId} value={emp.employeeId}>{emp.employeeName}</option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group">
                        <label
                        style={{
                            fontWeight:"bold"
                        }}
                        >Department</label>
                        <select
                        name="departmentId"
                        value={formData.departmentId}
                        onChange={handleInputChange}
                        >
                        <option value={0}>--Select Department</option>
                        {department.map((dept) => (
                            <option key={dept.departmentId} value={dept.departmentId}>{dept.deptName}</option>
                        ))}
                        </select>
                        <br></br>
                        <button 
                        className="in-button"
                        type="submit"
                        name="logIn"
                        value={currentDateTime}
                        onClick={handleInTime}>In</button>
                    </div>
                </form>
        </div>
        <div className="table-card">

                <h2>Employee Attendance Table</h2>  
            <br></br>
            <div>
                <table className="attendance-table">
                    <thead>
                        <tr>
                            <th>Employee Name</th>
                            <th>Department</th>
                            <th>In Time</th>
                            <th>Out</th>
                        </tr>
                    </thead>
                    <tbody>
                        {employeeAttendanceReport.map((empAtnReport) => (
                            <tr key={empAtnReport.attendanceId}>
                                <td>{empAtnReport.empName}</td>
                                <td>{empAtnReport.departmentName}</td>
                                <td>{formatDateTime(empAtnReport.logIn)}</td>
                                <td><button className="out-button" onClick={() => handleOutTime(empAtnReport.attendanceId)}>Out</button></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    </div>
    </>
}

export default EmployeeAttendanceRegister;