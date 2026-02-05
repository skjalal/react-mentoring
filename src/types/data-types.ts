import type { ButtonHTMLAttributes, InputHTMLAttributes, Ref } from "react";
import type { LinkProps } from "react-router";

type Session = {
  id: string;
  title: string;
  summary: string;
  description: string;
  duration: number;
  date: string;
  image: string;
};

type SessionState = {
  upcomingSessions: Session[];
};

type SessionContextValue = SessionState & {
  bookSession: (session: Session) => void;
  cancelSession: (sessionId: string) => void;
};

type BaseProps = {
  textOnly?: boolean;
};

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  BaseProps & { to?: never };

type ButtonLinkProps = LinkProps & BaseProps & { to: string };

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  id: string;
};

type RouteParam = { id: string };

type ModalHandle = {
  open: () => void;
};

type ModalProps = {
  ref: Ref<ModalHandle>;
  onClose: () => void;
};

type SessionItemProps = {
  id: string;
  title: string;
  summary: string;
  image: string;
};

type SessionsListProps = {
  sessions: SessionItemProps[];
};

type UpcomingSessionProps = {
  session: SessionItemProps & { date: string };
  onCancel: () => void;
};

type UpcomingSessionsProps = {
  onClose: () => void;
};

type BookSessionAction = {
  type: "BOOK_SESSION";
  session: Session;
};

type CancelSessionAction = {
  type: "CANCEL_SESSION";
  sessionId: string;
};

type SessionsAction = BookSessionAction | CancelSessionAction;

type BookSessionProps = {
  session: Session;
  onDone: () => void;
};

export type {
  Session,
  SessionState,
  SessionContextValue,
  RouteParam,
  ButtonProps,
  ButtonLinkProps,
  InputProps,
  ModalHandle,
  ModalProps,
  SessionItemProps,
  SessionsListProps,
  UpcomingSessionProps,
  UpcomingSessionsProps,
  BookSessionAction,
  CancelSessionAction,
  SessionsAction,
  BookSessionProps,
};
