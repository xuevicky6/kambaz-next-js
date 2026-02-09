"use client";
import Link from "next/link";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";

export default function Dashboard() {
  return (
    <div id="wd-dashboard">
      <h1 id="wd-dashboard-title">Dashboard</h1> <hr />
      <h2 id="wd-dashboard-published">Published Courses (12)</h2> <hr />
      <div id="wd-dashboard-courses">
        <Row xs={1} md={2} lg={3} className="g-4">
          {[
            {
              id: "1234",
              title: "CS1234 React JS",
              description: "Full Stack software developer",
              image: "/images/course1.jpg",
            },
            {
              id: "3000",
              title: "CS3000 Algo",
              description: "Algorithms and Data",
              image: "/images/course2.jpg",
            },
            {
              id: "123",
              title: "CS123 Lab",
              description: "Lab for Programming",
              image: "/images/course3.jpg",
            },
            {
              id: "1900",
              title: "CS1900 COOP",
              description: "Coop Searching",
              image: "/images/course4.jpg",
            },
            {
              id: "1202",
              title: "AG1202 TYP",
              description: "Intro to Typography",
              image: "/images/course5.jpg",
            },
            {
              id: "2420",
              title: "CS2420 HCI",
              description: "Human Computer Interaction",
              image: "/images/course6.jpg",
            },
            {
              id: "1000",
              title: "AG1000 ART",
              description: "Representational Art",
              image: "/images/course7.jpg",
            },
          ].map((course) => (
            <Col key={course.id} className="wd-dashboard-course">
              <Card>
                <Link
                  href={`/courses/${course.id}/home`}
                  className="wd-dashboard-course-link text-decoration-none text-dark"
                >
                  <Card.Img
                    variant="top"
                    src={course.image}
                    width="100%"
                    height={160}
                  />

                  <Card.Body>
                    <Card.Title className="wd-dashboard-course-title text-nowrap overflow-hidden">
                      {course.title}
                    </Card.Title>

                    <Card.Text
                      className="wd-dashboard-course-description overflow-hidden"
                      style={{ height: "100px" }}
                    >
                      {course.description}
                    </Card.Text>

                    <Button variant="primary">Go</Button>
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
