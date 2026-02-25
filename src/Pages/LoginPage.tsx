import React, { useEffect, useState } from "react";
import "../CSS/loginPage.css";


interface user{
    operatorId:number;
    operatorName:string;
    password:string;
    employeeId:number;
    isActive:string;
}


function LoginPage({onLogin}:{onLogin:() => void}){

    const [user, setUser] = useState<user []>([]);
    const [password, setPassword] = useState("");
    const [selectedUserId, setSelectedUserId] = useState("");

    useEffect(() => {
        const fetchUsers = async () => {
            try{
                const response = await fetch("https://localhost:44305/api/Employee/operators");
                const data = await response.json();
                console.log(data);
                setUser(data);
            }
            catch(err){
                console.error(err);
            }
        };
        fetchUsers();
    },[])


    const handleLogin = async (e:React.SubmitEvent) => {
        e.preventDefault();

        if(!selectedUserId || !password){
            alert("Please select user and enter password");
            return;
        }

        try{
            const response = await fetch("https://localhost:44305/api/Auth/Login", {
                method:"POST",
                headers: {
                    "Content-Type" : "application/json"
                },
                body:JSON.stringify({
                    OperatorId:selectedUserId,
                    password:password
                })
            });

            if(!response.ok){
                throw new Error("Login Failed");
            }

            const data = await response.json();
            console.log("Login Successful", data);

            alert("Login Successful")
        }
        catch(error){
            console.error(error);
            alert("Invalid Credentials");
        }
        onLogin();
    }

    return <>
    <div className="login-page">
        <div className="login-card">
            <h1 className="login-title">Employee Management Panel</h1>
        </div>
        <br></br>
            <form onSubmit={handleLogin} className="login-form">
                <div className="input-group">

                    <label>UserName</label>
                    <select
                    value={selectedUserId}
                    onChange={(e) => setSelectedUserId(e.target.value)}>
                        <option value="">Select User</option>
                        {user.map((user) => (
                            <option key={user.operatorId} value={user.operatorId}>{user.operatorName}</option>
                        ))}
                    </select>
                </div>
                <div className="input-group">
                <label>Password</label>
                <input 
                name="password" 
                type="password" 
                placeholder="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}/>
                </div>
                <button className="login-button"
                name="btn_login_submit" 
                type="submit"
                >Submit</button>
            </form>
    </div>
    </>
}

export default LoginPage;