

function Login(){
    return(
        <div className="container mt-5">

            <div className="row justify-content-center">
                <div className="col-md-6 text-center p-3 bg-info">
                    <h4>login</h4>
                    <form action="">
                        <input type="email" placeholder="Enter your Email" className="form-control" /><br />
                        <input type="password" placeholder="Enter your Password" className="form-control" /><br />

                        <input type="submit" className="btn btn-outline-danger" value="Login" /><br />
                        <br />
                        <a href="#" className="text-decoration-none text-dark">Forgot Password</a><br />

                        <a href="#" className="text-decoration-none text-dark">I Don't have an account</a>
                        
                    </form>
                </div>
            </div>
        </div>

    )
}
export default Login