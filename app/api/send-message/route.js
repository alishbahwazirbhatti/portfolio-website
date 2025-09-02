import { connectDB } from "@/lib/db";
import mongoose from "mongoose";
import nodemailer from "nodemailer";

const MessageSchema =
  mongoose.models.Message ||
  mongoose.model(
    "Message",
    new mongoose.Schema(
      {
        name: { type: String, required: true, trim: true },
        email: { type: String, required: true, lowercase: true, trim: true },
        message: { type: String, required: true, trim: true },
      },
      { timestamps: true }
    )
  );

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_PASS,
  },
});

export async function POST(req) {
  try {
    const body = await req.json();
    const { name, email, message } = body;

    if (!name || !email || !message) {
      return Response.json(
        { success: false, error: "All fields are required." },
        { status: 400 }
      );
    }

    await connectDB();

    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.GMAIL_USER}>`,
      to: process.env.GMAIL_USER,
      subject: "New Contact Form Submission",
      text: `Name: ${name}\nEmail: ${email}\nMessage: ${message}`,
      html: `<h3>New Message Received</h3>
             <p><b>Name:</b> ${name}</p>
             <p><b>Email:</b> ${email}</p>
             <p><b>Message:</b><br/>${message}</p>`,
    });

    const newMessage = await MessageSchema.create({ name, email, message });

    return Response.json(
      {
        success: true,
        message: "Message sent and saved successfully.",
        data: {
          id: newMessage._id,
          name: newMessage.name,
          email: newMessage.email,
          message: newMessage.message,
          createdAt: newMessage.createdAt,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("API Error:", error);
    return Response.json(
      { success: false, error: "Failed to send message." },
      { status: 500 }
    );
  }
}
