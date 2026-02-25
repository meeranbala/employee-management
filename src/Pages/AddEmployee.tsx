import { useEffect, useState } from "react";
import '../CSS/AddEmployee.css'
// import { useParams } from "react-router-dom";

interface EmployeeForm{
    firstName: string;
    lastName: string;
    dateOfBirth: string;
    gender: string;
    email: string;
    phone: string;
    cityCode: number;
    stateCode: number;
    countryCode: number;
    departmentId: number;
    isActive: string
}

interface City{
    cityCode: number;
    cityName: string;
}

interface State{
    stateCode: number;
    stateName: string;
}

interface Country{
    countryCode: number;
    countryName: string;
}

interface Department{
    departmentId: number;
    deptName: string;
}

interface Props{
    employeeId?: number | null;
}

function AddEmployee({employeeId}:Props){


    const [city, setCity] = useState<City[]>([]);
    const [state, setState] = useState<State[]>([]);
    const [country, setCountry] = useState<Country[]>([]);
    const [department, setDepartment] = useState<Department[]>([])
    const [loading, setLoading] = useState<boolean>(false);

    const [formData, setFormData] = useState<EmployeeForm>({
    firstName: "",
    lastName: "",
    dateOfBirth: "",
    gender: "",
    email: "",
    phone: "",
    cityCode: 0,
    stateCode: 0,
    countryCode: 0,
    departmentId: 0,
    isActive: ""
    });

        useEffect(() => {
        if(employeeId){
            setLoading(true);
            const fetchEmployee = async () => {
                const response = await fetch(`https://localhost:44305/api/Employee/empDetailsById/${employeeId}`)
                const data = await response.json();
                setFormData({
                    ...data,
                    dateOfBirth: data.dateOfBirth
                    ? data.dateOfBirth.split("T")[0]
                    :""
                });
                setLoading(false);
                console.log(data);
            };

            fetchEmployee();
        }
    },[employeeId])

    const handleChange = (e:React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const {name, value} = e.target;

        setFormData(prev => ({
            ...prev,
            [name]:
            name === "cityCode" ||
            name === "stateCode" ||
            name === "countryCode" ||
            name === "departmentId"
            ?Number(value)
            :value
        }))
    }

    useEffect(() => {
        const fetchCity = async () => {
            const response = await fetch("https://localhost:44305/api/Employee/city")
            const data = await response.json();
            setCity(data);
        };
        fetchCity();

        const fetchState = async () => {
            const response = await fetch("https://localhost:44305/api/Employee/state")
            const data = await response.json();
            setState(data);
        }
        fetchState();

        const fetchCountry = async () => {
            const response = await fetch("https://localhost:44305/api/Employee/country")
            const data = await response.json();
            setCountry(data);
        }
        fetchCountry();

        const fetchDepartments = async () => {
            const response = await fetch("https://localhost:44305/api/Employee/department")
            const data = await response.json();
            setDepartment(data);
        }
        fetchDepartments();

    },[])


    const handleEmpSubmit = async (e:React.FormEvent) => {
        e.preventDefault();
        try {
            if (employeeId) {

                //Update Employee

                const response = await fetch(`https://localhost:44305/api/Employee/updateEmp`,{
                method:"PUT",
                headers:{
                    "Content-type": "application/json"
                },
                body:JSON.stringify(formData)
            });

            const result = await response.json();
            console.log(result);

            alert("Employee details added successfully");
                
            } 
            else 
                {

                //Create Employee

                const response = await fetch("https://localhost:44305/api/Employee/empDetails",{
                method:"POST",
                headers:{
                    "Content-type": "application/json"
                },
                body:JSON.stringify(formData)
            });

            const result = await response.json();
            console.log(result);

            alert("Employee details added successfully");
                
            }



            setFormData({
                            firstName: "",
                            lastName: "",
                            dateOfBirth: "",
                            gender: "",
                            email: "",
                            phone: "",
                            cityCode: 0,
                            stateCode: 0,
                            countryCode: 0,
                            departmentId: 0,
                            isActive: ""
                        });
        } catch (error) {
            console.error(error);
        }
    }

    if(loading){
        return <h2>Loading...</h2>
    }

    return <>
    <div className="add-employee-container">
        <div className="form-card">
            <h2>Add Employee</h2>

            <form className="employee-form" onSubmit={handleEmpSubmit}>

                <div className="form-group">
                    <label>First Name</label>
                    <input 
                    name="firstName"
                    type="text" 
                    placeholder="First Name" 
                    value={formData.firstName} 
                    onChange={handleChange}
                    required
                    />
                </div>

                <div className="form-group">
                    <label>Last Name</label>
                    <input 
                    name="lastName"
                    type="text" 
                    placeholder="Last Name"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                    />
                </div>

                <div className="form-group">
                    <label>DateOfBirth</label>
                    <input
                    name="dateOfBirth"
                    type="date" 
                    placeholder="DateOfBirth"
                    value={formData.dateOfBirth}
                    onChange={handleChange}
                    required
                    />
                </div>

                <div className="form-group">
                    <label>Gender</label>
                    <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleChange}
                    required
                    >
                        <option value="">--Select Gender--</option>
                        <option value="Female">Female</option>
                        <option value="Male">Male</option>
                    </select>
                </div>

                <div className="form-group">
                    <label>Email</label>
                    <input 
                    name="email"
                    type="email" 
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    />
                </div>

                <div className="form-group">
                    <label>Phone</label>
                    <input 
                    name="phone"
                    type="tel" 
                    placeholder="Phone" 
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    />
                </div>

                <div className="form-group">
                    <label>City</label>
                    <select
                    name="cityCode"
                    value={formData.cityCode}
                    onChange={handleChange}
                    required
                    >
                        <option value={0}>--Select City--</option>
                        {city.map((city) => (
                            <option key={city.cityCode} value={city.cityCode}>{city.cityName}</option>
                        ))}
                    </select>
                </div>

                <div className="form-group">
                    <label>State</label>
                    <select
                    name="stateCode"
                    value={formData.stateCode}
                    onChange={handleChange}
                    required
                    >
                        <option value={0}>--Select State--</option>
                        {state.map((state) => (
                            <option key={state.stateCode} value={state.stateCode}>{state.stateName}</option>
                        ))}
                    </select>
                </div>

                <div className="form-group">
                    <label>Country</label>
                    <select
                    name="countryCode"
                    value={formData.countryCode}
                    onChange={handleChange}
                    required
                    >
                        <option value={0}>--Select Country--</option>
                        {country.map((country) => (
                            <option key={country.countryCode} value={country.countryCode}>{country.countryName}</option>
                        ))}
                    </select>
                </div>

                {/* <div className="form-group">
                    <label>Department</label>
                    <select
                    name="departmentId"
                    value={formData.departmentId}
                    onChange={handleChange}
                    required
                    >
                        <option value={0}>--Select Department--</option>
                        {department.map((department) => (
                            <option key={department.departmentId} value={department.departmentId}>{department.deptName}</option>
                        ))}
                    </select>
                </div> */}

                <div className="form-group">
                    <label>Department</label>
                    <select
                    name="departmentId"
                    value={formData.departmentId}
                    onChange={handleChange}
                    required
                    >
                        <option value={0}>--Select Department--</option>
                        {department.map((dept) => (
                            <option key={dept.departmentId} value={dept.departmentId}>{dept.deptName}</option>
                        ))}
                    </select>

                </div>

                <div className="form-group">
                    <label>IsActive</label>
                    <select
                    name="isActive"
                    value={formData.isActive}
                    onChange={handleChange}
                    required
                    >
                        <option value="">--Select Status--</option>
                        <option value="Yes">Yes</option>
                        <option value="No">No</option>
                    </select>
                </div>

                <div className="form-group">
                    <button type="submit" className="submit-btn">
                        Submit
                    </button>
                </div>

            </form>
        </div>
    </div>
    </>
}

export default AddEmployee;