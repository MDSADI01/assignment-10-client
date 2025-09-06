import React, { use } from "react";
import JoinUsLottie from "../../assets/Login.json";
import Lottie from "lottie-react";
import { useForm } from "react-hook-form";
import { AuthContext } from "../../Components/AuthContext/AuthContext";
import { useLocation, useNavigate } from "react-router";
import toast from "react-hot-toast";

const Login = () => {
     const {
        register,
        handleSubmit,
        formState: { errors },
      } = useForm();


      const {logIn} = use(AuthContext);
      const navigate = useNavigate();
      const location = useLocation();

      const from = location.state?.from?.pathname || "/";
    
      const onSubmit = (data) =>{
        const { email, password} = data;

        logIn(email,password)
        .then((result)=>{
       
          navigate(from, { replace: true });
        })
        .catch((error) => {
          console.error(error);
          toast.error("Invalid email or password ❌");
         
        });
        
    ;  }
    return (
        <div>
        <div className="hero bg-base-200 py-16">
          <div className="lg:hero-content  mx-auto">
            <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
              <div className="card-body">
                <h1 className="text-center font-bold text-2xl">Login Now!</h1>
                <form onSubmit={handleSubmit(onSubmit)}>
                  <fieldset className="fieldset">
                   
                    <label className="label">Email</label>
                    <input
                      type="email"
                      className="input"
                      placeholder="Email"
                      {...register("email", { required: "Name is required" })}
                    />
                    {errors.email && (
                      <p className="text-red-500 text-sm">
                        {errors.email.message}
                      </p>
                    )}
  
                    <label className="label">Password</label>
                    <input
                      type="password"
                      className="input"
                      placeholder="Password"
                      {...register("password", {
                        required: "Password is required",
                      })}
                    />
                    {errors.password && (
                      <p className="text-red-500 text-sm">
                        {errors.password.message}
                      </p>
                    )}
  
                  
                    <div>
                     
                    </div>
                    <button className="btn btn-neutral mt-4">Login</button>
                  </fieldset>
                </form>
              </div>
            </div>
            <div className="hidden md:block w-full md:w-1/3">
              <Lottie animationData={JoinUsLottie} loop={true}></Lottie>
            </div>
          </div>
        </div>
      </div>
    );
};

export default Login;