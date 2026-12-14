import { Toaster } from "react-hot-toast";
import { Navigate, Route, Routes } from "react-router";
import Login from "./pages/Login";
import Drive from "./pages/Drive";

const App = () => {
  return (
    <>
      <Toaster
        position="top-center"
        containerStyle={{ zIndex: 9999 }}
        toastOptions={{
          duration: 900,
          style: {
            background: "#1e293b",
            color: "#fff",
          },
        }}
      />
      <Routes>
        <Route path="/login" element={<Login mode="login" />} />
        <Route path="/register" element={<Login mode="register" />} />

        <Route path="/" element={<Drive />} />
        <Route path="*" element={<Navigate to={"/"} replace />} />
      </Routes>
    </>
  );
};

export default App;
