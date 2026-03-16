"use client";

import { useParams, useRouter } from "next/navigation";
import { useSelector, useDispatch } from "react-redux";
import { useState, useEffect } from "react";
import { addAssignment, updateAssignment } from "../reducer";
import { RootState } from "../../../../store";
import { v4 as uuidv4 } from "uuid";
import FormControl from "react-bootstrap/FormControl";
import Button from "react-bootstrap/Button";

export default function AssignmentEditor() {
  const { cid, aid } = useParams();
  const router = useRouter();
  const dispatch = useDispatch();
  const { assignments } = useSelector(
    (state: RootState) => state.assignmentsReducer,
  );

  const existingAssignment = assignments.find((a: any) => a._id === aid);

  const [assignment, setAssignment] = useState<any>({
    _id: uuidv4(),
    title: "New Assignment",
    description: "New Assignment Description",
    points: 100,
    dueDate: "",
    availableFrom: "",
    availableUntil: "",
    course: cid,
  });

  useEffect(() => {
    if (existingAssignment) {
      setAssignment(existingAssignment);
    }
  }, [aid]);

  const handleSave = () => {
    if (existingAssignment) {
      dispatch(updateAssignment(assignment));
    } else {
      dispatch(addAssignment(assignment));
    }
    router.push(`/courses/${cid}/assignments`);
  };

  const handleCancel = () => {
    router.push(`/courses/${cid}/assignments`);
  };

  return (
    <div id="wd-assignments-editor" className="p-4">
      <h4>Assignment Name</h4>
      <FormControl
        id="wd-name"
        className="mb-3"
        value={assignment.title}
        onChange={(e) =>
          setAssignment({ ...assignment, title: e.target.value })
        }
      />

      <FormControl
        as="textarea"
        id="wd-description"
        rows={5}
        className="mb-3"
        value={assignment.description}
        onChange={(e) =>
          setAssignment({ ...assignment, description: e.target.value })
        }
      />

      <div className="mb-3">
        <label htmlFor="wd-points">Points</label>
        <FormControl
          id="wd-points"
          type="number"
          value={assignment.points}
          onChange={(e) =>
            setAssignment({
              ...assignment,
              points: parseInt(e.target.value),
            })
          }
        />
      </div>

      <div className="mb-3">
        <label htmlFor="wd-due-date">Due Date</label>
        <FormControl
          id="wd-due-date"
          type="date"
          value={assignment.dueDate}
          onChange={(e) =>
            setAssignment({ ...assignment, dueDate: e.target.value })
          }
        />
      </div>

      <div className="mb-3">
        <label htmlFor="wd-available-from">Available From</label>
        <FormControl
          id="wd-available-from"
          type="date"
          value={assignment.availableFrom}
          onChange={(e) =>
            setAssignment({ ...assignment, availableFrom: e.target.value })
          }
        />
      </div>

      <div className="mb-3">
        <label htmlFor="wd-available-until">Until</label>
        <FormControl
          id="wd-available-until"
          type="date"
          value={assignment.availableUntil}
          onChange={(e) =>
            setAssignment({ ...assignment, availableUntil: e.target.value })
          }
        />
      </div>

      <hr />
      <div className="d-flex justify-content-end">
        <Button
          variant="secondary"
          className="me-2"
          onClick={handleCancel}
          id="wd-cancel-assignment-click"
        >
          Cancel
        </Button>
        <Button
          variant="danger"
          onClick={handleSave}
          id="wd-save-assignment-click"
        >
          Save
        </Button>
      </div>
    </div>
  );
}
