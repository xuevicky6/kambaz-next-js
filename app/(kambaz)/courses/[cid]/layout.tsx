import { ReactNode } from "react";
import CourseNavigation from "./Navigation";
import { FaAlignJustify } from "react-icons/fa6";
import Breadcrumb from "./Breadcrumb";
import * as db from "../../database";
type Props = {
  children: ReactNode;
  params: Promise<{ cid: string }>;
};

export default async function CoursesLayout({ children, params }: Props) {
  const { cid } = await params;
  const course = db.courses.find((course: { _id: string; }) => {
    return course._id === cid;
  });

  return (
    <div id="wd-courses">
      <h2 className="text-danger">
        <FaAlignJustify className="me-4 fs-4 mb-1" />
        {course?.name}
      </h2>

      <Breadcrumb course={course} />
      <hr />

      <div className="d-flex">
        <div className="d-none d-md-block">
          <CourseNavigation />
        </div>
        <div className="flex-fill">{children}</div>
      </div>
    </div>
  );
}
