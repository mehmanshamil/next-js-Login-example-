"use client";
import { getChechkLogin, getUser } from "@/redux/features/user/useSlice";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const Auth = ({ name }) => {
  const [email, setEmail] = useState("");
  const [personName, setpersonName] = useState("");
  const [surname, setSurname] = useState("");
  const [age, setAge] = useState(0);
  const [password, setPassword] = useState("");
  const { users } = useSelector((state) => state.auth);

  const dispatch = useDispatch();

  const getLogin = (e) => {
    e.preventDefault();
    let person = {
      email: email,
      password: password,
    };
    
    // dispatch(getChechkLogin(person))

    dispatch(getUser()).then(() => {
      dispatch(getChechkLogin(person));
    });

    setEmail("");
    setPassword("");
  };

  const getRegister = (e) => {
    e.preventDefault();

    let person = {
      email: email,
      password: password,
      age: age,
      name: name,
      surname: surname,
    };

    console.log(person);
    setEmail("");
    setPassword("");
    setSurname("");
    setpersonName("");
    setAge(0);
  };

  useEffect(() => {
    dispatch(getUser());
  }, []);

  return (
    <div className="m-5">
      <h1 className="text-center text-3xl font-bold">
        {name ? name + " Page" : "Login Page"}{" "}
      </h1>
      <form
        action="#"
        className="flex flex-col gap-4 w-[50%] m-auto bg-black p-[20px] rounded-2xl text-white"
      >
        {name ? (
          <>
            <label htmlFor="name">Name</label>
            <input
              required
              placeholder="please name enter"
              className="p-2 bg-white rounded-2xl border-none outline-none text-black"
              value={personName}
              onChange={(e) => setpersonName(e.target.value)}
              type="text"
            />
            <label htmlFor="surname">Surname</label>
            <input
              required
              placeholder="please surname enter"
              className="p-2 bg-white rounded-2xl border-none outline-none text-black"
              value={surname}
              onChange={(e) => setSurname(e.target.value)}
              type="text"
            />
            <label htmlFor="age">age</label>
            <input
              required
              placeholder="please age enter"
              className="p-2 bg-white rounded-2xl border-none outline-none text-black"
              value={age}
              onChange={(e) => setAge(e.target.value <= 0 ? 0 : e.target.value)}
              type="number"
            />
          </>
        ) : null}

        <label htmlFor="email">Email</label>
        <input
          required
          placeholder="please email enter"
          className="p-2 bg-white rounded-2xl border-none outline-none text-black"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          type="email"
        />
        <label htmlFor="password">Password</label>
        <input
          required
          placeholder="please password enter"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="p-2 bg-white rounded-2xl border-none outline-none text-black"
          type="password"
        />

        <button
          onClick={name ? getRegister : getLogin}
          className="cursor-pointer bg-yellow-400 w-[50%] m-[auto] hover:bg-red-600 p-3.5 rounded-4xl duration-300 ease-in"
        >
          Gonder
        </button>
      </form>
    </div>
  );
};

export default Auth;
