import { useEffect, useState } from "react";
import "../CSS/departmentList.css";

interface Department{
    departmentId: number,
    deptName: string
}

function DepartmentList(){

    const [department, setDepartment] = useState<Department[]>([])

    useEffect(() => {
        const fetchDepts = async () => {
            const response = await fetch("https://localhost:44305/api/Department/departments")
            const data = await response.json();
            setDepartment(data);
        };
        fetchDepts();
    },[])

    return <>
            <div className="department-page">
                <div className="department-card">
                    <h2 className="department-title">Department List</h2>
                    {department.length === 0 ? (
                        <div className="empty-state">No Departments Found</div>
                    ) : (
                        <table className="department-table">
                            <thead>
                                <tr>
                                    <th>#</th>
                                    <th>DepartmentName</th>
                                </tr>
                            </thead>
                            <tbody>
                                    {department.map((department) => (
                                    <tr key={department.departmentId}>
                                        <td>{department.departmentId}</td>
                                        <td>{department.deptName}</td>
                                    </tr>
                                    ))}
                            </tbody>
                        </table>
                    )}

                </div>
            </div>

    
    </>
}

export default DepartmentList;