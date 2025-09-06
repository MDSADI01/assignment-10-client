import React, { use } from "react";
import LoginLottie from "../../assets/You're in!.json";
import Lottie from "lottie-react";
import { useForm } from "react-hook-form";
import { AuthContext } from "../../Components/AuthContext/AuthContext";
import axios from "axios";
import { useNavigate } from "react-router";

const JoinUs = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const { signUp, setUserProfile } = use(AuthContext);
  const navigate = useNavigate();

  const onSubmit = (data) => {
    const { name, email, password, photoURL } = data;

    signUp(email, password)
      .then((result) => {
      
        setUserProfile(name, photoURL);
        axios.post("https://final-project-server-two-zeta.vercel.app/users", {
          name,
          email,
          photoURL,
          badge: "bronze",
          role: "user",
        });

        reset();
        navigate("/");
      })

      .catch((error) => {
        console.error(error);
      });
  };
  return (
    <div>
      <div className="hero bg-base-200 py-16">
        <div className="lg:hero-content  mx-auto">
          <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
            <div className="card-body">
              <h1 className="text-center font-bold text-2xl">Join Us Now!</h1>
              <form onSubmit={handleSubmit(onSubmit)}>
                <fieldset className="fieldset">
                  <label className="label">User Name</label>
                  <input
                    type="text"
                    className="input"
                    placeholder="Name"
                    {...register("name", { required: "Name is required" })}
                  />
                  {errors.name && (
                    <p className="text-red-500 text-sm">
                      {errors.name.message}
                    </p>
                  )}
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

                  <label className="label">Photo URL</label>
                  <input
                    type="url"
                    className="input"
                    placeholder="Photo"
                    {...register("photoURL", {
                      required: "Photo URL is required",
                    })}
                  />
                  {errors.photoURL && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.photoURL.message}
                    </p>
                  )}
                  <div></div>
                  <button className="btn btn-neutral mt-4">Join</button>
                </fieldset>
              </form>
            </div>
          </div>
          <div className="hidden md:block w-full md:w-1/3">
            <Lottie animationData={LoginLottie} loop={true}></Lottie>
          </div>
        </div>
      </div>
      <div>Already have an account </div>
    </div>
  );
};

export default JoinUs;
