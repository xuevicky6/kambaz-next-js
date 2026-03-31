"use client";

import Link from "next/link";
import Nav from "react-bootstrap/Nav";
import { usePathname } from "next/navigation";

export default function TOC() {
  const pathname = usePathname();

  const isActive = (path: string) =>
    pathname === path || pathname.startsWith(path + "/");

  return (
    <Nav variant="pills" className="flex-row flex-wrap gap-2">
      <Nav.Item>
        <Nav.Link as={Link} href="/labs" active={isActive("/labs")}>
          Labs
        </Nav.Link>
      </Nav.Item>

      <Nav.Item>
        <Nav.Link as={Link} href="/labs/lab1" active={isActive("/labs/lab1")}>
          Lab 1
        </Nav.Link>
      </Nav.Item>

      <Nav.Item>
        <Nav.Link as={Link} href="/labs/lab2" active={isActive("/labs/lab2")}>
          Lab 2
        </Nav.Link>
      </Nav.Item>

      <Nav.Item>
        <Nav.Link as={Link} href="/labs/lab3" active={isActive("/labs/lab3")}>
          Lab 3
        </Nav.Link>
      </Nav.Item>

      <Nav.Item>
        <Nav.Link as={Link} href="/labs/lab4" active={isActive("/labs/lab4")}>
          Lab 4
        </Nav.Link>
      </Nav.Item>

      <Nav.Item>
        <Nav.Link as={Link} href="/labs/lab5" active={isActive("/labs/lab5")}>
          Lab 5
        </Nav.Link>
      </Nav.Item>

      <Nav.Item>
        <Nav.Link
          as={Link}
          href="/account/signin"
          active={isActive("/account")}
        >
          Kambaz
        </Nav.Link>
      </Nav.Item>

      <Nav.Item>
        <Nav.Link
          href="https://github.com/xuevicky6/kambaz-next-js"
          target="_blank"
          rel="noreferrer"
          id="wd-github"
        >
          My GitHub
        </Nav.Link>
      </Nav.Item>
    </Nav>
  );
}
