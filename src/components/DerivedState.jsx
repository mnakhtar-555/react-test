// const users = [
//     { name: "Amin", age: 24},
//     { name: "Hasan", age: 25 },
//     { name: "Maruf", age: 33 }
// ];
import {useState} from "react";
export const DerivedState = () => {
    const [users, setUsers] = useState([
    { name: "Amin", age: 24},
    { name: "Hasan", age: 25 },
    { name: "Maruf", age: 33 }
]); 
    return (
        <div className="main-div">
            <h1>Users List</h1>
            <ul>
                {users.map( (curElm, index) => {
                        return(
                            <li key={index}>
                                {curElm.name} - {curElm.age} years old.
                            </li>
                        );
                    })
                }
            </ul>
        </div>
    );
}