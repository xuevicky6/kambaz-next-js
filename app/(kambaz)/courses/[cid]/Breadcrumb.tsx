"use client";

import { usePathname } from "next/navigation";
import { courses } from "../../database";
export default function Breadcrumb({ course }: { course: { name: string } | undefined }) {
  const pathname = usePathname();
  const last = pathname.split("/").pop();
  return (
    <span>
      Course {course?.name} &gt; {last}
    </span>
  );
}