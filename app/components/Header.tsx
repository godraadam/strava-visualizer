import { Link, NavLink } from "@remix-run/react";
import type { StravaUser } from "@/types/strava.types";
import AppNavLink from "@/components/AppNavLink";

const Header = ({ stravaUser }: { stravaUser: StravaUser }) => {
  return (
    <header className="flex h-20 container mx-auto px-10 items-center justify-between sticky top-0 z-50 backdrop-blur-md bg-white/50">
      <div className="flex gap-4 items-center">
        <NavLink to={`running`}>Running</NavLink>
        <NavLink to={`running`}>Cycling</NavLink>
        <NavLink to={`running`}>Swimming</NavLink>
      </div>
      <div className="flex gap-5 items-center justify-end">
        <AppNavLink to="/logs">Training Log</AppNavLink>
        <AppNavLink to="/stats">Stats</AppNavLink>
        <Link to="/profile">
          <img
            src={stravaUser.profile_medium}
            className="rounded-full size-10 drop-shadow-md"
            alt="User profile"
          />
        </Link>
      </div>
    </header>
  );
};

export default Header;
