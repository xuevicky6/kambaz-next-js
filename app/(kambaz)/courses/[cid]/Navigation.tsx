"use client";

import Link from "next/link";
import { useParams, usePathname } from "next/navigation";
import ListGroup from "react-bootstrap/ListGroup";
import ListGroupItem from "react-bootstrap/ListGroupItem";

export default function CourseNavigation() {
  const { cid } = useParams();
  const pathname = usePathname();

  const links = [
    "Home",
    "Modules",
    "Piazza",
    "Zoom",
    "Assignments",
    "Quizzes",
    "Grades",
    "People",
  ];

  const normalize = (label: string) => label.toLowerCase(); // "Home" -> "home"
  return (
    <ListGroup className="rounded-0">
      {links.map((label) => {
        const slug = normalize(label);
        const href = `/courses/${cid}/${slug}`;

        const active = pathname === href || pathname.startsWith(href + "/");

        return (
          <ListGroupItem
            key={label}
            as={Link}
            href={href}
            className={`border-0 ${active ? "active" : ""}`}
            action
          >
            {label}
          </ListGroupItem>
        );
      })}
    </ListGroup>
  );
}
