"use client";

import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addNewCourse,
  deleteCourse,
  updateCourse,
  setCourses,
} from "../courses/reducer";
import * as coursesClient from "../courses/client";
import { enroll, unenroll } from "../enrollments/reducer";
import { RootState } from "../store";
import Link from "next/link";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import FormControl from "react-bootstrap/FormControl";

export default function Dashboard() {
  const { courses } = useSelector((state: RootState) => state.coursesReducer);
  const { currentUser } = useSelector(
    (state: RootState) => state.accountReducer,
  ) as { currentUser: any };
  const { enrollments } = useSelector(
    (state: RootState) => state.enrollmentsReducer,
  );
  const dispatch = useDispatch();
  const [showAllCourses, setShowAllCourses] = useState(false);

  const [course, setCourse] = useState<any>({
    _id: "0",
    name: "New Course",
    number: "New Number",
    startDate: "2023-09-10",
    endDate: "2023-12-15",
    image: "/images/reactjs.jpg",
    description: "New Description",
  });

  const fetchCourses = async () => {
    const allCourses = await coursesClient.fetchAllCourses();
    dispatch(setCourses(allCourses));
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  const addCourse = async () => {
    const newCourse = await coursesClient.createCourse(course);
    dispatch(addNewCourse(newCourse));
  };

  const removeCourse = async (courseId: string) => {
    await coursesClient.deleteCourse(courseId);
    dispatch(deleteCourse(courseId));
  };

  const editCourse = async () => {
    await coursesClient.updateCourse(course);
    dispatch(updateCourse(course));
  };

  const isEnrolled = (courseId: string) =>
    enrollments.some(
      (e: any) => e.user === currentUser?._id && e.course === courseId,
    );

  const isFaculty = currentUser?.role === "FACULTY";

  const displayedCourses =
    showAllCourses || !currentUser
      ? courses
      : courses.filter((c: any) => isEnrolled(c._id));

  return (
    <div className="p-4" id="wd-dashboard">
      <h1 id="wd-dashboard-title">
        Dashboard
        <Button
          variant="primary"
          className="float-end"
          onClick={() => setShowAllCourses(!showAllCourses)}
          id="wd-enrollments-click"
        >
          Enrollments
        </Button>
      </h1>
      <hr />

      {isFaculty && (
        <>
          <h5>
            New Course
            <Button
              className="float-end ms-2"
              variant="primary"
              id="wd-add-new-course-click"
              onClick={addCourse}
            >
              Add
            </Button>
            <Button
              className="float-end"
              variant="warning"
              id="wd-update-course-click"
              onClick={editCourse}
            >
              Update
            </Button>
          </h5>
          <br />
          <FormControl
            value={course.name}
            className="mb-2"
            onChange={(e) => setCourse({ ...course, name: e.target.value })}
          />
          <FormControl
            as="textarea"
            rows={3}
            value={course.description}
            onChange={(e) =>
              setCourse({ ...course, description: e.target.value })
            }
          />
          <hr />
        </>
      )}

      <h2 id="wd-dashboard-published">
        Published Courses ({displayedCourses.length})
      </h2>
      <hr />

      <div id="wd-dashboard-courses">
        <Row xs={1} md={3} className="g-4">
          {displayedCourses.map((c: any) => (
            <Col
              key={c._id}
              className="wd-dashboard-course"
              style={{ width: "300px" }}
            >
              <Card>
                <Link
                  href={
                    isEnrolled(c._id) ? `/courses/${c._id}/home` : "/dashboard"
                  }
                  className="wd-dashboard-course-link text-decoration-none text-dark"
                  onClick={(e) => {
                    if (!isEnrolled(c._id)) e.preventDefault();
                  }}
                >
                  <Card.Img
                    variant="top"
                    src={c.image || "/images/reactjs.jpg"}
                    width="100%"
                    height={160}
                  />
                  <Card.Body>
                    <Card.Title className="wd-dashboard-course-title text-nowrap overflow-hidden">
                      {c.name}
                    </Card.Title>
                    <Card.Text
                      className="wd-dashboard-course-description overflow-hidden"
                      style={{ height: "100px" }}
                    >
                      {c.description}
                    </Card.Text>

                    <Button variant="primary">Go</Button>

                    {currentUser &&
                      (isEnrolled(c._id) ? (
                        <Button
                          variant="danger"
                          className="float-end ms-2"
                          id="wd-unenroll-click"
                          onClick={(e) => {
                            e.preventDefault();
                            coursesClient.unenrollFromCourse(c._id).then(() =>
                              dispatch(unenroll({ userId: currentUser._id, courseId: c._id }))
                            );
                          }}
                        >
                          Unenroll
                        </Button>
                      ) : (
                        <Button
                          variant="success"
                          className="float-end ms-2"
                          id="wd-enroll-click"
                          onClick={(e) => {
                            e.preventDefault();
                            coursesClient.enrollInCourse(c._id).then(() =>
                              dispatch(enroll({ userId: currentUser._id, courseId: c._id }))
                            );
                          }}
                        >
                          Enroll
                        </Button>
                      ))}

                    {isFaculty && (
                      <>
                        <Button
                          variant="danger"
                          className="float-end"
                          id="wd-delete-course-click"
                          onClick={(e) => {
                            e.preventDefault();
                            removeCourse(c._id);
                          }}
                        >
                          Delete
                        </Button>
                        <Button
                          variant="warning"
                          className="float-end me-2"
                          id="wd-edit-course-click"
                          onClick={(e) => {
                            e.preventDefault();
                            setCourse(c);
                          }}
                        >
                          Edit
                        </Button>
                      </>
                    )}
                  </Card.Body>
                </Link>
              </Card>
            </Col>
          ))}
        </Row>
      </div>
    </div>
  );
}
