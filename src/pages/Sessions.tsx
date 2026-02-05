import { type FC, type JSX } from "react";
import { SESSIONS } from "../dummy-sessions.ts";

const SessionsPage: FC = (): JSX.Element => {
  return (
    <main id="sessions-page">
      <header>
        <h2>Available mentoring sessions</h2>
        <p>
          From an one-on-one introduction to React's basics all the way up to a
          deep dive into state mechanics - we got just the right session for
          you!
        </p>
      </header>
      {/* Todo: Output list of sessions */}
    </main>
  );
};

export default SessionsPage;
