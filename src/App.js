import React, {useState} from "react";
import validator from 'validator'
import './index.css';

const App = () => {
    const [errorMessage, setErrorMessage] = useState('')

    const validate = (value) => {
        const errors = []

        if (!validator.isLength(value, {min: 8})) {
            errors.push("At least 8 characters")
        }
        if (!/[a-z]/.test(value)) {
            errors.push("One lowercase letter")
        }
        if (!/[A-Z]/.test(value)) {
            errors.push("One uppercase letter")
        }
        if (!/[0-9]/.test(value)) {
            errors.push("One number")
        }
        if (!/[^A-Za-z0-9]/.test(value)) {
            errors.push("One symbol")
        }

        if (errors.length === 0) {
            setErrorMessage("This is a strong password ✅")
        } else {
            setErrorMessage(
                "This is NOT a strong password.\nIt should have at least:\n\n" +
                errors.join("\n")
            )
        }
    }

    return (
        <div className="box">
        <pre className="box2">
            <h2 className="titulo" >Checking Password Strength in ReactJS</h2>
            <span className="entrada" >Enter Password: </span>
            <input className="cajita" type="password" onChange={(e) => validate(e.target.value)}/> <br/>
            {errorMessage === '' ? null :
                <span style={{fontWeight: 'bold', color: 'red', whiteSpace: 'pre-line'}}>
                {errorMessage}
            </span>}
        </pre>
        </div>
    )
}

export default App
