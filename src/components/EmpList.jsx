import { useEffect, useState } from "react";
import { getEmps } from "../services/EmpService";

function EmpList() {

    const [emps, setEmps] = useState([]);
    const [error, setError] = useState(null);

    const loadEmps = () => {
        getEmps()
            .then((res) => {
                setEmps(res.data);
            })
            .catch((err) => {
                console.error(err);
                setError("Failed to load employees");
            });
    };

    useEffect(() => {
        loadEmps();
    }, []);

    return (
        <div>
            <h2>Employees List</h2>

            {error && <p>{error}</p>}

            <table border="1">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Designation</th>
                        <th>Salary</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {emps.length > 0 ? (
                        emps.map((e) => (
                            <tr key={e.id}>
                                <td>{e.id}</td>
                                <td>{e.name}</td>
                                <td>{e.desg}</td>
                                <td>{e.salary}</td>
                                <td>
                                    <button>Edit</button>
                                    <button style={{ marginLeft: "5px" }}>
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="5">No Employees Found</td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}

export default EmpList;