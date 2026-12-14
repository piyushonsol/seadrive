import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Input } from "../components/ui/Input";
import { Lock, MailIcon, User2Icon } from "lucide-react";
import { Button } from "../components/ui/Button";
import { useAppContext } from "../context/Appcontext";

const Login = ({ mode = "login" }) => {
  const isRegister = mode === "register";
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [isLoading, setIsLoading] = useState(false);
  const { isLoggedIn } = useAppContext();
  const { login, register } = isLoggedIn;
  const updatefield = (key, value) => {
    setForm((prev) => {
      return { ...prev, [key]: value };
    });
  };

  const handlesubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    const ok = isRegister
      ? await register(form.name, form.email, form.password)
      : await login(form.email, form.password);
    setIsLoading(false);
    if (ok) {
      navigate("/");
    }
  };
  return (
    <div className="text-zinc-900 min-h-screen flex flex-col md:flex-row">
      {/* Left Side brand intro*/}
      <div
        className="md:w-1/2 p-8 md:p-12 lg:p-16 bg-linear-to-br from-white via-sky-100 to-blue-300 text-blue-950 
      border-b md:border-b-0  md:border-r border-zinc-200 flex flex-col justify-between relative overflow-hidden"
      >
        <div className='absolute inset-0 bg-[url("/pattern.svg")]'></div>
        <div className="relative z-10 flex items-center gap-3">
          <img src="/final-logo.png" alt="Logo" className="w-12 h-12" />
          <span className="text-4xl font-medium uppercase text-zinc-900">
            Sea-drive
          </span>
        </div>
        <div className="relative z-10 my-12 space-y-6">
          <h2 className="text-3xl font-bold">
            Secure, Reliable and Fast
            <br />
            <span className="text-blue-500">Cloud Storage</span>
          </h2>
          <p className="text-lg text-zinc-800">
            Store, share and access your files from anywhere with Seadrive. Our
            secure and reliable cloud storage solution ensures your data is
            always safe and accessible. Sign up today and experience the
            convenience of cloud storage like never before!
          </p>
        </div>
      </div>

      {/* Right Side auth form */}
      <div className="md:w-1/2 p-8 md:p-12 lg:p-16 flex items-center justify-center bg-gradient-to-br from-blue-50 via-sky-100 to-blue-200">
        <div className="w-full max-w-md space-y-6 animate-fade-in">
          <div>
            <h3 className="text-2xl font-medium text-zinc-900">
              {isRegister ? "Create an account" : "Welcome back bro !!"}
            </h3>
            <p className="text-zinc-700 text-sm mt-1">
              {isRegister
                ? "Enter your details to get started with 1 GB free storage"
                : "Enter your details to login to your account"}
            </p>
          </div>
          <form onSubmit={handlesubmit} className="space-y-4">
            {isRegister && (
              <Input
                label="Full Name"
                icon={User2Icon}
                placeholder="john cena"
                value={form.name}
                onChange={(e) => updatefield("name", e.target.value)}
                required
              />
            )}
            <Input
              label="Email Address"
              type="email"
              icon={MailIcon}
              placeholder="johncena@gmail.com"
              value={form.email}
              onChange={(e) => updatefield("email", e.target.value)}
              required
            />
            <Input
              label="Password"
              type="password"
              icon={Lock}
              placeholder="......."
              value={form.password}
              onChange={(e) => updatefield("password", e.target.value)}
              required
            />
            <Button
              type="submit"
              variant="primary"
              className="w-full py-3"
              isloading={isLoading}
            >
              <span className="text-base font-medium">
                {isRegister ? "Sign Up" : "Login"}
              </span>
            </Button>
          </form>
          <div className="text-center pt-2">
            {isRegister ? (
              <p className="text-sm text-red-700">
                Already have an account?{" "}
                <Link classname="" to="/login">
                  Sign in here
                </Link>
              </p>
            ) : (
              <p className="text-sm text-red-700">
                Don't have an account?{" "}
                <Link classname="" to="/register">
                  Register here
                </Link>
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
