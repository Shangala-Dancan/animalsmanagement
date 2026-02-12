import { useState } from "react"


function Register(){
    const [username, setUsername]=useState("")
    const [email,setEmail]=useState("")
    const [password,setPassword]=useState("")


    const [error, setError]=useState("")
    const [success,setSucess]=useState("")
    const [loading,setLoading]=useState("")

    const handlsubmite=async(e)=>{
        
    }

    
    return(
        
        <div className="container">
            <div className="row justify-content-center mt-5  p-3 ">
                <div className="col-md-6 bg-info p-4 rounded text-center">
                    <h4>Register</h4>
                    <h2 className="text-success">{success}</h2>
                    <h2 className="text-warning">{loading}</h2>
                    <h2 className="text-danger">{error}</h2>
                    <form action="" onSubmit={handlsubmite}>
                        <input type="text" className="form-control" placeholder="Enter your name" onChange={(e)=>setUsername(e.target.value)}/><br />
                        <input type="email" className="form-control" placeholder="Enter your email" onChange={(e)=>setEmail(e.target.value)}/><br />
                        <input type="password" className="form-control" placeholder="Enter your password" onChange={(e)=>setPassword(e.target.value)}/>
                       <br />
                       <input type="password" className="form-control" placeholder="Confirm your password"/> <br />

                       <input type="submit" className="btn btn-outline-danger" />
                    </form>
                </div>
            </div>
        </div>

    )
}

export default Register 