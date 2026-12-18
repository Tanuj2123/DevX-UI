import axios from "axios";
import { useState } from "react"
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router";
import { addUser } from "../store/user.slice";
import { BACKEND_URL } from "../utils/constants";


const Login = () => {

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [emailId,setEmailId] = useState("");
  const [password,setPassword] = useState("");
  const [errorMessage,setErrorMessage] = useState("");
  const [showPassword,setShowPassword] = useState(false);

  const user = useSelector(state=>state.user.user);

  if(user){
    return navigate("/");
  }

  const handleLogin = async (e)=>{
    e.preventDefault();

    try {
      const res = await axios.post(BACKEND_URL+"/auth/login",{
        email:emailId,password
      },{withCredentials:true})

      if(res.data?.success === true){
        dispatch(addUser(res.data?.user));
        navigate("/");
      }
    } catch (error) {
       console.error(error);
       setErrorMessage(error.response.data?.message);
    }

  }

   const handleShowPassword = (e)=>{
    if(e.target.checked){
      setShowPassword(true);
    }
    else if(!e.target.checked){
      setShowPassword(false);
    }
  }


  return (
    <div className="flex min-h-[calc(100vh-8.25rem)] items-center justify-center px-4 py-8">
      <form
        className="card w-full max-w-sm border border-base-300 bg-base-200 shadow-xl"
        onSubmit={handleLogin}
      >
        <div className="card-body gap-4 p-6">
          <div className="mb-1 text-center">
            <h1 className="text-3xl font-bold">DevX</h1>
            <p className="mt-1 text-sm text-base-content/60">Welcome back</p>
          </div>

          <label className="form-control w-full">
            <span className="label-text mb-1 font-medium">Email</span>
            <input
              className="input input-bordered w-full"
              type="email"
              placeholder="Email..."
              value={emailId}
              onChange={(e)=>setEmailId(e.target.value)}
              autoComplete="email"
              required
            />
          </label>

          <label className="form-control w-full">
            <span className="label-text mb-1 font-medium">Password</span>
            <input
              className="input input-bordered w-full"
              type={showPassword?"text":"password"}
              placeholder="Password..."
              value={password}
              onChange={(e)=>setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />
          </label>

          <label className="flex w-full cursor-pointer items-center gap-2">
            <input
              className="checkbox checkbox-sm"
              type="checkbox"
              onChange={handleShowPassword}
            />
            <span className="text-sm">Show Password</span>
          </label>

          {errorMessage && <p className="text-sm text-error" role="alert">{errorMessage}</p>}

          <p className="text-center text-sm">
            New? <Link to="/signup" className="link link-primary">Sign Up Now</Link>
          </p>
          <button className="btn btn-primary mt-1 w-full" type="submit">Log In</button>
        </div>
      </form>
    </div>
  )
}

export default Login