import { useEffect, useState } from "react";
import "../CSS/employeeList.css";

interface Employee{
    employeeId: number;
    firstName: string;
    lastName: string;
    dateOfBirth: string;
    gender: string;
    email: string;
    phone: string;
    cityName: string;
    stateName:string;
    countryName:string;
    deptName:string;
    isActive:string;
}

interface Props{
    onEdit: (id:number) => void;
}


function EmployeeList({onEdit}:Props){

    const [employee, SetEmployee] = useState<Employee[]>([]);

    useEffect(() => {
        const fetchEmpDetails = async () => {
            try {
                    const response = await fetch("https://localhost:44305/api/Employee/details")
                    const data = await response.json();
                    SetEmployee(data);
            } catch (error) {
                    console.error(error);
            }
        };
        fetchEmpDetails();
    },[])

    const handleDelete = async (id:number) => {
        try {
            const confirmDelete = window.confirm("Are you sure you want to delete this employee?");
            if (confirmDelete){
                const response = await fetch(`https://localhost:44305/api/Employee/EmpDelete/${id}`,{
                    method:"DELETE"
                })

                if(response.ok){
                    alert("Employee deleted successfully");
                    SetEmployee(employee.filter(emp => emp.employeeId !== id));
                } else {
                    alert("Failed to delete employee");
                }
            }
        } catch (error) {
           console.error(error); 
        }
    }



    return <>
    <div className="employee-list-page">
            <h2 className="employee-list-title">All Employees Details</h2>
        <table className="employee-table">
            <thead>
                <tr>
                    <th>#</th>
                    <th>FirstName</th>
                    <th>LastName</th>
                    <th>DateOfBirth</th>
                    <th>Gender</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>City</th>
                    <th>State</th>
                    <th>Country</th>
                    <th>Department</th>
                    <th>IsActive</th>
                    <th></th>
                </tr>
            </thead>
            <tbody>
                {employee.map((employee) => (
                    <tr key={employee.employeeId}>
                        <td>{employee.employeeId}</td>
                        <td>{employee.firstName}</td>
                        <td>{employee.lastName}</td>
                        <td>{employee.dateOfBirth}</td>
                        <td>{employee.gender}</td>
                        <td>{employee.email}</td>
                        <td>{employee.phone}</td>
                        <td>{employee.cityName}</td>
                        <td>{employee.stateName}</td>
                        <td>{employee.countryName}</td>
                        <td>{employee.deptName}</td>
                        <td>{employee.isActive}</td>
                        <td>
                            <button className="edit-btn"
                            onClick={() => onEdit(employee.employeeId)}
                            >Edit</button>
                            <button className="delete-btn" onClick={() =>handleDelete(employee.employeeId)}>Delete</button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
    </>
}

export default EmployeeList;