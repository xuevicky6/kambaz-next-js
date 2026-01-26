import Link from "next/link";
import Image from "next/image";
export default function Dashboard() {
  return (
    <div id="wd-dashboard">
      <h1 id="wd-dashboard-title">Dashboard</h1> <hr />
      <h2 id="wd-dashboard-published">Published Courses (12)</h2> <hr />
      <div id="wd-dashboard-courses">
        <div className="wd-dashboard-course">
          <Link href="/courses/1234" className="wd-dashboard-course-link">
            <Image
              src="/images/course1.jpg"
              width={200}
              height={150}
              alt="reactjs"
            />
            <div>
              <h5> CS1234 React JS </h5>
              <p className="wd-dashboard-course-title">
                Full Stack software developer
              </p>
              <button> Go </button>
            </div>
          </Link>
        </div>
        <br />
        <div className="wd-dashboard-course">
          {" "}
          <Link href="/courses/3000" className="wd-dashboard-course-link">
            <Image
              src="/images/course2.jpg"
              width={200}
              height={150}
              alt="algo"
            />
            <div>
              <h5> CS3000 Algo </h5>
              <p className="wd-dashboard-course-title">Algorithms and Data</p>
              <button> Go </button>
            </div>
          </Link>{" "}
        </div>
        <br />
        <div className="wd-dashboard-course">
          {" "}
          <Link href="/courses/123" className="wd-dashboard-course-link">
            <Image
              src="/images/course3.jpg"
              width={200}
              height={150}
              alt="lab"
            />
            <div>
              <h5> CS123 Lab </h5>
              <p className="wd-dashboard-course-title">Lab for Programming</p>
              <button> Go </button>
            </div>
          </Link>{" "}
        </div>
        <br />
        <div className="wd-dashboard-course">
          {" "}
          <Link href="/courses/1900" className="wd-dashboard-course-link">
            <Image
              src="/images/course4.jpg"
              width={200}
              height={150}
              alt="reactjs"
            />
            <div>
              <h5> CS1900 COOP </h5>
              <p className="wd-dashboard-course-title">Coop Searching</p>
              <button> Go </button>
            </div>
          </Link>{" "}
        </div>
        <br />
        <div className="wd-dashboard-course">
          {" "}
          <Link href="/courses/1202" className="wd-dashboard-course-link">
            <Image
              src="/images/course5.jpg"
              width={200}
              height={150}
              alt="typ"
            />
            <div>
              <h5> AG1202 TYP</h5>
              <p className="wd-dashboard-course-title">Intro to Typography</p>
              <button> Go </button>
            </div>
          </Link>{" "}
        </div>
        <br />
        <div className="wd-dashboard-course">
          {" "}
          <Link href="/courses/2420" className="wd-dashboard-course-link">
            <Image
              src="/images/course6.jpg"
              width={200}
              height={150}
              alt="hci"
            />
            <div>
              <h5> CS2420 HCI </h5>
              <p className="wd-dashboard-course-title">
                Human Computer Interaction
              </p>
              <button> Go </button>
            </div>
          </Link>{" "}
        </div>
        <br />
        <div className="wd-dashboard-course">
          {" "}
          <Link href="/courses/1000" className="wd-dashboard-course-link">
            <Image
              src="/images/course7.jpg"
              width={200}
              height={150}
              alt="art"
            />
            <div>
              <h5> AG1000 ART</h5>
              <p className="wd-dashboard-course-title">Representational Art</p>
              <button> Go </button>
            </div>
          </Link>{" "}
        </div>
        <br />
      </div>
    </div>
  );
}
