"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import * as db from "../../../../database";

export default function AssignmentEditor() {
  const { cid, aid } = useParams();

  const assignment = db.assignments.find((a: any) => a._id === aid);

  return (
    <div id="wd-assignment-editor">
      <h3>{assignment?.title}</h3>

      <p>{assignment?.description}</p>
      <p>Points: {assignment?.points}</p>
      <p>Due: {assignment?.dueDate}</p>
      <p>Available: {assignment?.availableDate}</p>

      <div className="d-flex gap-2">
        <Link
          className="btn btn-secondary"
          href={`/courses/${cid}/assignments`}
        >
          Cancel
        </Link>
        <Link className="btn btn-primary" href={`/courses/${cid}/assignments`}>
          Save
        </Link>
      </div>
    </div>
  );
}
