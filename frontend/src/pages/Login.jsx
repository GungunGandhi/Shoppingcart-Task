import React, { useEffect } from "react";
import Layout from "../layout/Layout";
import { useFormik } from "formik";
import { loginSchema } from "../schema";
import InputField from "../components/inputForm/InputField";
import { useNavigate } from "react-router-dom";
import { useAppStore } from "../../store/appStore";

const initialValues = {
  email: "",
  password: "",
};

const Login = () => {
  const { loginUser, user } = useAppStore();
  const navigate = useNavigate();
  const { handleBlur, handleChange, handleSubmit, values, errors, touched } =
    useFormik({
      initialValues,
      validationSchema: loginSchema,
      onSubmit: (values) => {
        loginUser(values, navigate);
      },
    });

  useEffect(() => {
    if (user) {
      navigate("/");
    }
  }, [user]);

  return (
    <Layout>
      <section className="w-full min-h-screen flex items-center justify-center bg-gradient-to-r from-gray-100 to-gray-200">
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-md bg-white shadow-xl rounded-3xl px-8 py-10"
        >
          <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">
            Welcome Back 👋
          </h2>

          <p className="text-center text-sm text-gray-500 mb-6">
            Don't have an account?
            <span
              className="text-blue-600 underline ml-1 cursor-pointer"
              onClick={() => navigate("/register")}
            >
              Sign Up
            </span>
          </p>

          <div className="space-y-5">
            <InputField
              handleChange={handleChange}
              name={"email"}
              title={"Email"}
              type={"email"}
              value={values.email}
              errors={errors}
              touched={touched}
              handleBlur={handleBlur}
            />
            <InputField
              handleChange={handleChange}
              name={"password"}
              title={"Password"}
              type={"password"}
              value={values.password}
              errors={errors}
              touched={touched}
              handleBlur={handleBlur}
            />
          </div>

          <button
            type="submit"
            className="w-full mt-6 bg-black text-white py-3 rounded-xl hover:bg-gray-900 transition duration-300 font-semibold text-lg"
          >
            Login
          </button>
        </form>
      </section>
    </Layout>
  );
};

export default Login;

