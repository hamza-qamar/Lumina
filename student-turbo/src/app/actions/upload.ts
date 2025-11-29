"use server";

import { writeFile, mkdir } from "fs/promises";
import { join } from "path";
import { prisma } from "@/lib/prisma"; // We will create this helper next
import { revalidatePath } from "next/cache";

export async function uploadFile(formData: FormData) {
  const file = formData.get("file") as File;

  if (!file) {
    return { success: false, error: "No file found" };
  }

  // 1. Prepare file metadata
  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);

  // 2. Create a unique filename to prevent overwriting
  const uniqueName = `${Date.now()}-${file.name}`;
  
  // 3. Define upload path (public/uploads folder)
  // We use public so you can view the PDF in the browser later if you want
  const uploadDir = join(process.cwd(), "public", "uploads");
  const filePath = join(uploadDir, uniqueName);

  try {
    // Ensure directory exists
    await mkdir(uploadDir, { recursive: true });

    // 4. Write file to disk
    await writeFile(filePath, buffer);

    // 5. Save metadata to Database
    await prisma.note.create({
      data: {
        title: file.name,
        type: "PDF", // We can make this dynamic later based on file.type
        filePath: `/uploads/${uniqueName}`,
        content: "Pending AI Analysis...", // Placeholder for now
      },
    });

    // 6. Refresh the UI
    revalidatePath("/notes");
    
    return { success: true };
  } catch (error) {
    console.error("Upload error:", error);
    return { success: false, error: "Upload failed" };
  }
}