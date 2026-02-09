"use client";

import Link from "next/link";
import Nav from "react-bootstrap/Nav";

export default function TOC() {
  return (
    <Nav variant="pills" className="flex-row flex-wrap gap-2">
      <Nav.Item>
        <Nav.Link as={Link} href="/labs">
          Labs
        </Nav.Link>
      </Nav.Item>
      <Nav.Item>
        <Nav.Link as={Link} href="/labs/lab1">
          Lab 1
        </Nav.Link>
      </Nav.Item>
      <Nav.Item>
        <Nav.Link as={Link} href="/labs/lab2">
          Lab 2
        </Nav.Link>
      </Nav.Item>
      <Nav.Item>
        <Nav.Link as={Link} href="/labs/lab3">
          Lab 3
        </Nav.Link>
      </Nav.Item>
      <Nav.Item>
        <Nav.Link as={Link} href="/account/signin">
          Kambaz
        </Nav.Link>
      </Nav.Item>

      <Nav.Item>
        <Nav.Link
          href="https://github.com/xuevicky6/kambaz-next-js"
          target="_blank"
          rel="noreferrer"
        >
          My GitHub
        </Nav.Link>
      </Nav.Item>
    </Nav>
  );
}
