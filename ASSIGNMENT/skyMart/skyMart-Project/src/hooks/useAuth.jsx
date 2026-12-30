import React, { useContext } from "react";
import { useForm } from "react-hook-form";

import { useNavigate } from "react-router";
import { DataStore } from "../context/MyContext";
import { toast } from "react-toastify";
import { nanoid } from "nanoid";

const useAuth = () => {
  let navigate = useNavigate();
  const { RegisteredUserData, setRegisteredUser, isLogged, setIsLogged } =
    useContext(DataStore);
  const {
    getValues,
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const loginFormSubmit = (data) => {
    let result = RegisteredUserData.find((ele) => {
      return ele.email === data.email && ele.password === data.password;
    });

    if (!result) {
      toast.error("Email and Password is wrong");
      reset();
      return;
    }

    setIsLogged(data);
    reset();
    toast.success("login successFull !");
    navigate("/main");
  };

  const registerFormHandle = (data) => {
    let newData = [...RegisteredUserData, { ...data, id: nanoid() }];
    setRegisteredUser(newData);

    localStorage.setItem("SkyMartLoggedUser", JSON.stringify(newData));
    toast.success("Account created successfully!");
    setIsLogged(data);
    reset();
    navigate("/main");
  };

  return {
    handleSubmit,
    navigate,
    getValues,
    register,
    registerFormHandle,
    reset,
    errors,
    loginFormSubmit,
  };
};

export default useAuth;
