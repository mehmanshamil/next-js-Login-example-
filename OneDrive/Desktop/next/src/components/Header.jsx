"use client";
import Link from "next/link";

import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";

const Header = () => {
  // const router = useRouter();
  const [person, setPerson] = useState("");

  const controlUser = () => {
    let user = JSON.parse(localStorage.getItem("user")) || [];

    if (user.length == 0) {
      // router.push("/login");
      // window.location.href="/login"
    } else {
      setPerson(user);
      console.log(user);
    }
  };

  useEffect(() => {
    controlUser();
  }, []);

  const exitPerson = () => {
    localStorage.removeItem("user");
    setPerson("")
  };

  return (
    <header className="bg-black">
      <div className="container flex p-3 w-[80%] m-auto items-center justify-between">
        <div className="logo flex items-center gap-5">
          <img
            className="object-cover w-[5rem] h-[5rem]"
            src="https://www.svgrepo.com/show/303106/mcdonald-s-15-logo.svg"
            alt=""
          />
          {person ? (
            <h3 className="text-yellow-400 text-2xl">
              {person.name} {person.surname}
            </h3>
          ) : null}
        </div>

        <nav>
          <ul className="flex  w-[30rem] justify-evenly ">
            <li>
              <Link className="text-white hover:text-amber-300" href={"/"}>
                Home
              </Link>
            </li>
            <li>
              <Link
                className="text-white hover:text-amber-300"
                href={"/register"}
              >
                Register
              </Link>
            </li>
            <li>
              <Link className="text-white hover:text-amber-300" href={"/login"}>
                Login
              </Link>
            </li>
            <li>
              <Link className="text-white hover:text-amber-300" href={"/"}>
                Item
              </Link>
            </li>
            <li>
              <Link className="text-white hover:text-amber-300" href={"/"}>
                Item
              </Link>
            </li>
            {person ? (
              <li>
                <button
                  onClick={exitPerson}
                  className="text-red-800 font-bold cursor-pointer bg-white px-2.5 rounded-2xl cursor-pointe hover:bg-red-800 hover:text-amber-300"
                >
                  Exit
                </button>
              </li>
            ) : null}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
