import { useForm } from "react-hook-form";
import "./App.css";

function App() {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm();

  const delay = (d) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve();
      }, d * 2000);
    });
  };

  const onSubmit = async (data) => {
    await delay(2);
    if (data.username === 'tayyab'){
      setError('blocked', {message: 'this user is blocked'})
    }
    if (data.username !== 'server'){
      setError("UserNameNotFound", { message: "This User name is Taken try another" });
    }
    console.log(data);
  };

  return (
    <>
      {isSubmitting && <div>Submitting...</div>}
      <form className="signup-form" onSubmit={handleSubmit(onSubmit)}>
        <div className="container">
          <div className="input-group">
            <input
              placeholder="Username"
              {...register("username", {
                required: { value: true, message: "This field is required" },
                minLength: { value: 3, message: "Minimum 3 letters in name" },
                maxLength: {
                  value: 15,
                  message: "No more than 15 letters in name",
                },
              })}
            />
            <p>{errors.username?.message}</p>
            {errors.blocked && <div>{errors.blocked.message}</div>}
            {errors.UserNameNotFound && (
              <div>{errors.UserNameNotFound.message}</div>
            )}
          </div>
          <div className="input-group">


            <input
              type="password"
              placeholder="Password"
              {...register("password", {
                required: { value: true, message: "This field is required" },
                minLength: {
                  value: 8,
                  message: "Minimum 8 characters in password",
                },
                maxLength: {
                  value: 15,
                  message: "No more than 15 characters in password",
                },
              })}
            />
            <p>{errors.password?.message}</p>
          </div>
          <button
            className="btn-submit"
            disabled={isSubmitting}
            type="submit"
            onClick={onSubmit}
          >
            Submit
          </button>
        </div>
      </form>
    </>
  );
}

export default App;
