// app/api/contact/route.js

import dbConn from "@/utils/dbConn";
import Contact from "@/model/contact";
import { NextResponse } from "next/server";

export async function POST(req,res) {
  try {
    const body = await req.json();
    await dbConn();
    await Contact.create(body);

    return NextResponse.json(
      { message: "Message sent successfully" },
      { status: 200 }
    );
  } catch (e) {
    console.error("Error saving contact:", e);
    return NextResponse.json(
      { message: "Server Error, please try again!" },
      { status: 500 }
    );
  }
}
