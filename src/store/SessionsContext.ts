import { createContext, useContext } from "react";
import type {
  SessionContextValue,
  SessionState,
  SessionsAction,
} from "../types/data-types";

export const SessionsContext = createContext<SessionContextValue | null>(null);

export const useSessionsContext = () => {
  const context = useContext(SessionsContext);
  if (!context) {
    throw new Error(
      "useSessionsContext must be used within a SessionsContextProvider",
    );
  }
  return context;
};

export const sessionsReducer = (
  state: SessionState,
  action: SessionsAction,
): SessionState => {
  if (action.type === "BOOK_SESSION") {
    if (
      state.upcomingSessions.some((session) => session.id === action.session.id)
    ) {
      return state;
    }
    return {
      upcomingSessions: state.upcomingSessions.concat(action.session),
    };
  }

  if (action.type === "CANCEL_SESSION") {
    return {
      upcomingSessions: state.upcomingSessions.filter(
        (session) => session.id !== action.sessionId,
      ),
    };
  }

  return state;
};
