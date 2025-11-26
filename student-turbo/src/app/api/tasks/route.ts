import { NextResponse } from "next/server";
import { Task } from "@/types/task";

let tasks: Task[] = [
  {
    id: "1",
    title: "Welcome to TurboStudent",
    description: "This is a sample task.",
    priority: "High",
    status: "To Do",
    dueDate: new Date().toISOString().split("T")[0],
    dueTime: "23:59",
    linkedNotes: [], 
    createdAt: new Date().toISOString(),
  },
];

export async function GET() {
  return NextResponse.json(tasks);
}

export async function POST(request: Request) {
  const body = await request.json();
  
  const newTask: Task = {
    id: Math.random().toString(36).substr(2, 9),
    title: body.title,
    description: body.description || "",
    priority: body.priority,
    status: "To Do",
    dueDate: body.dueDate,
    dueTime: body.dueTime || "23:59",
    linkedNotes: body.linkedNotes || [], // Store array
    createdAt: new Date().toISOString(),
  };

  tasks.push(newTask);
  return NextResponse.json(newTask);
}

export async function PUT(request: Request) {
  const body = await request.json();
  const { id, status, priority } = body;

  const taskIndex = tasks.findIndex((t) => t.id === id);
  if (taskIndex > -1) {
    if (status) tasks[taskIndex].status = status;
    if (priority) tasks[taskIndex].priority = priority;
    return NextResponse.json(tasks[taskIndex]);
  }
  
  return NextResponse.json({ error: "Task not found" }, { status: 404 });
}

export async function DELETE(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");

  if (id) {
    tasks = tasks.filter((t) => t.id !== id);
    return NextResponse.json({ success: true });
  }
  return NextResponse.json({ error: "ID required" }, { status: 400 });
}