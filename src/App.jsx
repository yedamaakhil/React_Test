import { Route, Routes } from "react-router-dom";
import Index from "./Teast/Index";
import CreateAccount from "./Teast/CreateAccount";
import Login from "./Teast/Login";
import Dashboard from "./Teast/Dashboard";

export default function App() {
  return (
    <>
 
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/create-account" element={<CreateAccount/>} />
        <Route path="/login" element={<Login/>} />
        <Route path="/dashboard" element={<Dashboard/>} />
      </Routes>
    </>
  )
}
