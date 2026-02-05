import { type FC, type JSX } from "react";
import { Outlet } from "react-router";
import SessionsContextProvider from "../store/SessionsContextProvider";
import MainHeader from "../components/Navigation/MainHeader";

const Root: FC = (): JSX.Element => {
  return (
    <SessionsContextProvider>
      <MainHeader />
      <Outlet />
    </SessionsContextProvider>
  );
};

export default Root;
