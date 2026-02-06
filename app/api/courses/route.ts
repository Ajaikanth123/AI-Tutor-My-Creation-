import { type NextRequest, NextResponse } from "next/server";

import { getAllCourses, createCourse } from "@/lib/firebase-db";
import { getIsAdmin } from "@/lib/admin";

export const GET = async () => {
  const isAdmin = await getIsAdmin();
  if (!isAdmin) return new NextResponse("Unauthorized.", { status: 401 });

  const data = await getAllCourses();

  return NextResponse.json(data);
};

export const POST = async (req: NextRequest) => {
  const isAdmin = await getIsAdmin();
  if (!isAdmin) return new NextResponse("Unauthorized.", { status: 401 });

  const body = await req.json();

  const data = await createCourse({
    title: body.title,
    imageSrc: body.imageSrc,
  });

  return NextResponse.json(data);
};
