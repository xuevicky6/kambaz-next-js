"use client";

import { useParams } from "next/navigation";
import * as db from "../../../database";
import ListGroup from "react-bootstrap/ListGroup";
import ListGroupItem from "react-bootstrap/ListGroupItem";

export default function Modules() {
  const { cid } = useParams();
  const modules = db.modules;

  return (
    <div id="wd-modules">
      <h3>Modules</h3>
      <ListGroup className="rounded-0">
        {modules
          .filter((m: any) => m.course === cid)
          .map((m: any) => (
            <ListGroupItem key={m._id} className="p-0 mb-3">
              <div className="p-3 bg-secondary text-white">{m.name}</div>

              {m.lessons && (
                <ListGroup className="rounded-0">
                  {m.lessons.map((lesson: any, idx: number) => (
                    <ListGroupItem key={idx}>{lesson.name}</ListGroupItem>
                  ))}
                </ListGroup>
              )}
            </ListGroupItem>
          ))}
      </ListGroup>
    </div>
  );
}
