import React, { useEffect } from "react";
import Layout from "../layout/Layout";
import { useFormik } from "formik";
import { registerSchema } from "../schema";
import InputField from "../components/inputForm/InputField";
import { useNavigate } from "react-router-dom";
import { useAppStore } from "../../store/appStore";

const initialValues = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
};

const Register = () => {
  const { registerUser, user } = useAppStore();
  const navigate = useNavigate();
  const { handleBlur, handleChange, handleSubmit, values, errors, touched } =
    useFormik({
      initialValues,
      validationSchema: registerSchema,
      onSubmit: (values) => {
        registerUser(values, navigate);
      },
    });

  const formValues = [
    { name: "name", title: "Full Name", type: "text", value: values.name },
    { name: "email", title: "Email Address", type: "email", value: values.email },
    { name: "password", title: "Password", type: "password", value: values.password },
    { name: "confirmPassword", title: "Confirm Password", type: "password", value: values.confirmPassword },
  ];

  useEffect(() => {
    if (user) {
      navigate("/");
    }
  }, [user]);

  return (
    <Layout>
      <section className="w-full min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center py-8 px-4">
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-md bg-white shadow-2xl rounded-3xl px-8 py-10"
        >
          <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">
            Create Account
          </h2>

          <p className="text-center text-sm text-gray-600 mb-6">
            Already have an account?
            <span
              onClick={() => navigate("/login")}
              className="text-blue-600 underline ml-1 cursor-pointer"
            >
              Login
            </span>
          </p>

          <div className="space-y-5">
            {formValues.map((item, idx) => (
              <InputField
                key={idx}
                handleChange={handleChange}
                name={item.name}
                title={item.title}
                type={item.type}
                value={item.value}
                errors={errors}
                touched={touched}
                handleBlur={handleBlur}
              />
            ))}
          </div>

          <button
            type="submit"
            className="w-full mt-6 bg-black text-white py-3 rounded-xl hover:bg-gray-900 transition duration-300 font-semibold text-lg"
          >
            Sign Up
          </button>
        </form>
      </section>
    </Layout>
  );
};

export default Register;
