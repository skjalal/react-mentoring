import { type FC, type JSX, useState } from "react";
import { NavLink } from "react-router";
import UpcomingSessions from "../Sessions/UpcomingSessions";
import Button from "../UI/Button";

const MainHeader: FC = (): JSX.Element => {
  const [upcomingSessionsVisible, setUpcomingSessionsVisible] =
    useState<boolean>(false);
  const showUpcomingSessions = (): void => setUpcomingSessionsVisible(true);
  const hideUpcomingSessions = (): void => setUpcomingSessionsVisible(false);
  return (
    <>
      {upcomingSessionsVisible && (
        <UpcomingSessions onClose={hideUpcomingSessions} />
      )}
      <header id="main-header">
        <h1>ReactMentoring</h1>
        <nav>
          <ul>
            <li>
              <NavLink
                to=""
                className={({ isActive }) => (isActive ? "active" : "")}
                end
              >
                Our Mission
              </NavLink>
            </li>
            <li>
              <NavLink
                to="sessions"
                className={({ isActive }) => (isActive ? "active" : "")}
              >
                Browse Sessions
              </NavLink>
            </li>
            <li>
              <Button onClick={showUpcomingSessions}>Upcoming Sessions</Button>
            </li>
          </ul>
        </nav>
      </header>
    </>
  );
};

export default MainHeader;
