"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { setCurrentUser } from "../reducer";
import { useDispatch } from "react-redux";
import { useState } from "react";
import { FormControl, Button } from "react-bootstrap";
import * as client from "../client";

export default function Signup() {
  const [user, setUser] = useState<{
    username?: string;
    password?: string;
    passwordVerify?: string;
  }>({});
  const dispatch = useDispatch();
  const router = useRouter();

  const signup = async () => {
    const newUser = await client.signup(user);
    dispatch(setCurrentUser(newUser));
    router.push("/account/profile");
  };

  return (
    <div id="wd-signup-screen">
      <h1>Sign up</h1>
      <FormControl
        placeholder="username"
        id="wd-username"
        className="mb-2"
        onChange={(e) => setUser({ ...user, username: e.target.value })}
      />
      <FormControl
        placeholder="password"
        type="password"
        id="wd-password"
        className="mb-2"
        onChange={(e) => setUser({ ...user, password: e.target.value })}
      />
      <FormControl
        placeholder="verify password"
        type="password"
        id="wd-password-verify"
        className="mb-2"
        onChange={(e) => setUser({ ...user, passwordVerify: e.target.value })}
      />
      <Button onClick={signup} id="wd-signup-btn" className="w-100 mb-2">
        Sign up
      </Button>
      <Link id="wd-signin-link" href="/account/signin">
        Sign in
      </Link>
    </div>
  );
}
