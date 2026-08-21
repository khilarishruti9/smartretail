import { Link } from "react-router-dom";
import "../Register.css";

function Register(){
  const handleRegister = (e) => {
    alert("Registration Successful");
  }

return(

<div className="register-container">

<div className="register-box">

<h2>Create Account</h2>

<input
type="text"
placeholder="Enter Name"
/>

<input
type="email"
placeholder="Enter Email"
/>

<input
type="password"
placeholder="Enter Password"
/>

<button onClick={handleRegister}>Register</button>

<p>
Already have an account?
<Link to="/login"> Login</Link>
</p>

</div>

</div>

);

}

export default Register;