import { useEffect, useState } from "react";
import "../CSS/employeeAttendanceReport.css";

interface EmployeeAttendanceReport{
attendanceId: number;
empName: string;
departmentName: string;
logIn: string;
logOut: string;
workHours: string;
} 

function EmployeeAttendanceReport(){

    const [empAttndReport, setEmpAttndReport] = useState<EmployeeAttendanceReport[]>([]);

    useEffect(() => {
        const fetchEmpAttnReport = async () => {
            const response = await fetch("https://localhost:44305/api/Employee/empAttendanceDetails")
            const data = await response.json();
            setEmpAttndReport(data);
            console.log(data);
        }
        fetchEmpAttnReport();
    },[])

    const formatDateTime = (dateString: string) => {
        if(!dateString) return "-";

        const date = new Date(dateString);

        return date.toLocaleString("en-IN", {
            day: "2-digit",
            month: "2-digit",
            year: "2-digit",
            hour: "2-digit",  
            minute: "2-digit",
        })
    }

    return <>
    <div className="report-page">
        <div className="report-card">
            <h2 className="report-title">Employee Attendance Report</h2>
        </div>
        {empAttndReport.length === 0 ? (
            <div className="empty-state">No Attendance Records Found</div>):
            (
                <table className="report-table">
                <thead>
                    <tr>
                        <th>Employee</th>
                        <th>Department</th>
                        <th>In time</th>
                        <th>Out time</th>
                        <th>Work Hours</th>
                    </tr>
                </thead>
                <tbody>
                    {empAttndReport.map((empAtnReport) => (
                        <tr key={empAtnReport.attendanceId}>
                            <td>{empAtnReport.empName}</td>
                            <td>{empAtnReport.departmentName}</td>
                            <td>{formatDateTime(empAtnReport.logIn)}</td>
                            <td>{formatDateTime(empAtnReport.logOut)}</td>
                            <td className="work-hours">{empAtnReport.workHours}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        )}
        </div>
    </>
}

export default EmployeeAttendanceReport;