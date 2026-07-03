import { useNavigate } from "react-router-dom";

import Layout from "../components/Layout";
import Button from "../components/Button";

export default function Home() {

const navigate=useNavigate();

return(

<Layout>

<div style={{marginTop:"420px"}}>

<h1>Welcome to PopX</h1>

<p>Lorem ipsum dolor sit amet,
consectetur adipiscing elit.</p>

<Button
primary
title="Create Account"
onClick={()=>navigate("/register")}
/>

<Button

title="Already Registered? Login"

onClick={()=>navigate("/login")}

/>

</div>

</Layout>

)

}