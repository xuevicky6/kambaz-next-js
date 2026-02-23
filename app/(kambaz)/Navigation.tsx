"use client";

import Link from "next/link";
import ListGroup from "react-bootstrap/ListGroup";
import ListGroupItem from "react-bootstrap/ListGroupItem";
import { usePathname } from "next/navigation";

import { FaRegCircleUser } from "react-icons/fa6";
import { AiOutlineDashboard } from "react-icons/ai";
import { IoCalendarOutline } from "react-icons/io5";
import { LiaBookSolid, LiaCogSolid } from "react-icons/lia";
import { FaInbox } from "react-icons/fa";

export default function KambazNavigation() {
  const pathname = usePathname();

  const links = [
    { label: "Dashboard", path: "/dashboard", icon: AiOutlineDashboard },
    // intentionally goes to dashboard per instructions
    { label: "Courses", path: "/dashboard", icon: LiaBookSolid },
    { label: "Calendar", path: "/calendar", icon: IoCalendarOutline },
    { label: "Inbox", path: "/inbox", icon: FaInbox },
    { label: "Labs", path: "/labs", icon: LiaCogSolid },
  ];

  const isActive = (path: string) =>
    pathname === path || pathname.startsWith(path + "/");

  return (
    <ListGroup
      id="wd-kambaz-navigation"
      className="rounded-0 position-fixed bottom-0 top-0 d-none d-md-block bg-black z-2"
      style={{ width: 120 }}
    >
      {/* NEU logo link */}
      <ListGroupItem className="bg-black border-0 text-center" id="wd-neu-link">
        <a
          href="https://www.northeastern.edu/"
          target="_blank"
          rel="noreferrer"
        >
          <img src="/images/NEU.png" width="75" alt="Northeastern University" />
        </a>
      </ListGroupItem>

      {/* Account link */}
      <ListGroupItem
        as={Link}
        href="/account/signin"
        className={`border-0 text-center text-decoration-none
          ${isActive("/account") ? "bg-white text-danger" : "bg-black text-white"}`}
      >
        <FaRegCircleUser
          className={`fs-1 ${isActive("/account") ? "text-danger" : "text-white"}`}
        />
        <br />
        Account
      </ListGroupItem>

      {/* Dynamic nav links */}
      {links.map(({ label, path, icon: Icon }) => (
        <ListGroupItem
          key={label}
          as={Link}
          href={path}
          className={`border-0 text-center text-decoration-none
            ${isActive(path) ? "bg-white text-danger" : "bg-black text-white"}`}
        >
          <Icon
            className={`fs-1 ${isActive(path) ? "text-danger" : "text-white"}`}
          />
          <br />
          {label}
        </ListGroupItem>
      ))}
    </ListGroup>
  );
}
