"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import * as db from "../../../database";

type Assignment = {
  _id: string;
  title: string;
  course: string;
  description?: string;
  points?: number;
  dueDate?: string;
  availableDate?: string;
};

export default function AssignmentEditor() {
  const { cid, aid } = useParams<{ cid: string; aid: string }>();
  const assignments = db.assignments as Assignment[];
  const assignment = assignments.find((a) => a._id === aid);

  return (
    <div id="wd-assignment-editor">
      <h3>{assignment?.title}</h3>

      <p>{assignment?.description ?? "(No description provided)"}</p>
      <p>Points: {assignment?.points ?? "N/A"}</p>
      <p>Due: {assignment?.dueDate ?? "N/A"}</p>
      <p>Available: {assignment?.availableDate ?? "N/A"}</p>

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
