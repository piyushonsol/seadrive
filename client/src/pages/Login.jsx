import React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
const Login = ({ mode = "login" }) => {
  const isRegister = mode === "register";
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [isLoading, setIsLoading] = useState(false);

  const updatefield = (key, value) => {
    setForm((prev) => {
      return { ...prev, [key]: value };
    });
  };
  return (
    <div className="text-zinc-900 min-h-screen flex flex-col md:flex-row">
      {/* Left Side brand intro*/}
      <div
        className="md:w-1/2 p-8 md:p-12 lg:p-16 bg-linear-to-br from-orange-200 via-red-500 to-violet-800
      border-b md:border-b-0  md:border-r border-zinc-200 flex flex-col justify-between relative overflow-hidden"
      >
        <div className='absolute inset-0 bg-[url("/pattern.svg")]'></div>
        <div className="relative z-10 flex items-center gap-3">
          <img src="/final-logo.png" alt="Logo" className="w-12 h-12" />
          <span className="text-4xl font-medium uppercase text-zinc-900">
            Seadrive
          </span>
        </div>
      </div>

      {/* Right Side auth form */}
    </div>
  );
};

export default Login;
