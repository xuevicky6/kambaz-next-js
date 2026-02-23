"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import * as db from "../../../database";

export default function Assignments() {
  const { cid } = useParams();
  const assignments = db.assignments;

  return (
    <div id="wd-assignments">
      <h3>Assignments</h3>
      <ul>
        {assignments
          .filter((a: any) => a.course === cid)
          .map((a: any) => (
            <li key={a._id}>
              <Link href={`/courses/${cid}/assignments/${a._id}`}>
                {a.title}
              </Link>
            </li>
          ))}
      </ul>
    </div>
  );
}
