import React, { useState } from "react";
import "../CSS/addDepartment.css";



function AddDepartment(){

    const [department, setDepartment] = useState<string>("");

    const handleDeptSubmit = async (e:React.SubmitEvent) => {
        e.preventDefault();
        if(department == null){
            alert("Enter Department Name")
            return;
        }

        try {
            const response = await fetch("https://localhost:44305/api/Department/AddDept",{
                method:"POST",
                headers:{
                    "Content-type":"application/json"
                },
                body:JSON.stringify({
                    DeptName:department
                })
            })

            if(!response.ok){
                alert("Department not added");
            }
            else{
                alert("Department Added Successfully")
            }
            setDepartment("");
        } catch (error) {
            console.error(error);   
        }

    }
    return <>
    <div className="add-dept-page">
        <div className="add-dept-card">
                <h2 className="add-dept-title">Add Department</h2>
                <form onSubmit={handleDeptSubmit}>
                    <label style={{fontWeight:"bold"}}>Department Name</label>
                    <input 
                    style={{
                        width:"350px",
                        backgroundColor:'transparent',
                        padding:"10px",
                        marginTop:"10px",
                        marginBottom:"10px",
                        borderRadius:"5px",
                        color:"#10002b"
                    }}
                    name="DeptName"  
                    type="text"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)} />
                    <button className="add-dept-btn"
                    type="submit">Add</button>
            </form>
        </div>
    </div>
    </>
}

export default AddDepartment;