import { NavLink, type NavLinkProps } from "@remix-run/react";

const AppNavLink = ({
  to,
  children,
}: Omit<NavLinkProps, "children"> & { children: React.ReactNode }) => {
  return (
    <NavLink
      to={to}
      className={({ isActive, isPending }) =>
        isActive
          ? "text-gray-900/80 hover:text-gray-900 relative transition-colors before:rounded-full before:size-1 before:bg-green-500 before:block before:absolute before:-left-2.5 before:top-1/2 before:-translate-y-1/2"
          : isPending
          ? "text-gray-900/80 hover:text-gray-900 relative transition-colors before:rounded-full before:size-1 before:bg-orange-500 before:animate-pulse before:block before:absolute before:-left-2.5 before:top-1/2 before:-translate-y-1/2"
          : "text-gray-900/50 hover:text-gray-900 transition-colors"
      }
    >
      {children}
    </NavLink>
  );
};

export default AppNavLink;
