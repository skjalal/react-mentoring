import { useReducer, type FC, type JSX, type PropsWithChildren } from "react";
import { SessionsContext, sessionsReducer } from "./SessionsContext";
import type { Session, SessionContextValue } from "../types/data-types";

const SessionsContextProvider: FC<PropsWithChildren> = ({
  children,
}): JSX.Element => {
  const [sessionsState, dispatch] = useReducer(sessionsReducer, {
    upcomingSessions: [],
  });
  const bookSession = (session: Session) =>
    dispatch({ type: "BOOK_SESSION", session });
  const cancelSession = (sessionId: string) =>
    dispatch({ type: "CANCEL_SESSION", sessionId });
  const ctxValue: SessionContextValue = {
    upcomingSessions: sessionsState.upcomingSessions,
    bookSession,
    cancelSession,
  };
  return <SessionsContext value={ctxValue}>{children}</SessionsContext>;
};

export default SessionsContextProvider;
