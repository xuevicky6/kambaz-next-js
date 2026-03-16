"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useSelector, useDispatch } from "react-redux";
import { deleteAssignment } from "./reducer";
import { RootState } from "../../../store";
import Link from "next/link";
import { BsGripVertical } from "react-icons/bs";
import { FaTrash } from "react-icons/fa";
import { IoEllipsisVertical } from "react-icons/io5";
import { FaPlus } from "react-icons/fa6";
import Button from "react-bootstrap/Button";
import ListGroup from "react-bootstrap/ListGroup";
import ListGroupItem from "react-bootstrap/ListGroupItem";
import Modal from "react-bootstrap/Modal";

export default function Assignments() {
  const { cid } = useParams();
  const router = useRouter();
  const dispatch = useDispatch();
  const { assignments } = useSelector(
    (state: RootState) => state.assignmentsReducer,
  );
  const { currentUser } = useSelector(
    (state: RootState) => state.accountReducer,
  ) as { currentUser: any };

  const [showModal, setShowModal] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const isFaculty = currentUser?.role === "FACULTY";

  const confirmDelete = (id: string) => {
    setSelectedId(id);
    setShowModal(true);
  };

  const handleDelete = () => {
    if (selectedId) dispatch(deleteAssignment(selectedId));
    setShowModal(false);
    setSelectedId(null);
  };

  return (
    <div id="wd-assignments">
      {/* Delete Confirmation Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Confirm Delete</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Are you sure you want to delete this assignment?
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Cancel
          </Button>
          <Button variant="danger" onClick={handleDelete}>
            Delete
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Controls */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <input
          type="text"
          placeholder="Search for Assignment"
          className="form-control w-25"
        />
        <div>
          <Button variant="secondary" className="me-2">
            + Group
          </Button>
          {isFaculty && (
            <Button
              variant="danger"
              id="wd-add-assignment-click"
              onClick={() => router.push(`/courses/${cid}/assignments/new`)}
            >
              <FaPlus className="me-2" />
              Assignment
            </Button>
          )}
        </div>
      </div>

      {/* Assignment List */}
      <ListGroup className="rounded-0">
        <ListGroupItem className="p-0 mb-3">
          <div className="p-3 bg-secondary text-white d-flex justify-content-between align-items-center">
            <div className="d-flex align-items-center">
              <BsGripVertical className="me-2 fs-3" />
              ASSIGNMENTS
            </div>
            <div>
              <span className="badge border border-dark text-dark me-2">
                40% of Total
              </span>
              <FaPlus className="me-2" />
              <IoEllipsisVertical />
            </div>
          </div>

          <ListGroup className="rounded-0">
            {assignments
              .filter((a: any) => a.course === cid)
              .map((assignment: any) => (
                <ListGroupItem
                  key={assignment._id}
                  className="d-flex justify-content-between align-items-center"
                >
                  <div className="d-flex align-items-center">
                    <BsGripVertical className="me-2 fs-3" />
                    <div>
                      <Link
                        href={`/courses/${cid}/assignments/${assignment._id}`}
                        className="text-decoration-none text-dark fw-bold"
                      >
                        {assignment.title}
                      </Link>
                      <div className="text-muted small">
                        Multiple Modules | Due {assignment.dueDate} |{" "}
                        {assignment.points} pts
                      </div>
                    </div>
                  </div>

                  {isFaculty && (
                    <div className="d-flex align-items-center">
                      <FaTrash
                        className="text-danger me-3"
                        style={{ cursor: "pointer" }}
                        onClick={() => confirmDelete(assignment._id)}
                        id="wd-delete-assignment-click"
                      />
                      <IoEllipsisVertical />
                    </div>
                  )}
                </ListGroupItem>
              ))}
          </ListGroup>
        </ListGroupItem>
      </ListGroup>
    </div>
  );
}
