// src/app.js
import express from "express";
import cors from "cors";
import cron from "node-cron";

import studentRoutes from "./routes/studentRoutes.js";
import hostelRoutes from "./routes/hostelRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import { fetchRequestedStudentsId } from "./models/adminModel.js";
import {
  batchAssignRoomsToStudents,
  assignRoomToStudentByChoices,
  processRoomAssignments,
} from "./services/adminAssignmentService.js";
import { assignRoomToStudentsBatchController } from "./controllers/adminController.js";

// import authRoutes from './routes/authRoutes.js';
// Import other route files as needed

const app = express();

app.get("/", (req, res) => {
  res.send("AFY project");
});

// CORS config
app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:3000"], // Allow only your frontend origin
    credentials: true, // Allow credentials like cookies and headers
  })
);

cron.schedule("* * * * *", async () => {
  console.log("Running cron job to assign rooms...");
  // try {
  //   const response = await fetchRequestedStudentsId();

  //   if (!response || !Array.isArray(response.data)) {
  //     console.log("No valid students data returned:", response);
  //     return;
  //   }

  //   const requestedStudents = response.data;
  //   console.log("Fetched students:", requestedStudents);

  //   const idsArray = requestedStudents.map(student => student.id);
  //   console.log("ids array:", idsArray);

  //   if (idsArray.length > 0) {
  //     console.log("Assigning room to students sequentially...");

  //     // Sequential loop: process one student at a time
  //     for (const studentId of idsArray) {
  //       try {
  //         console.log(`[CRON_ASSIGN] Processing student ${studentId}...`);
  //         const result = await assignRoomToStudentByChoices(studentId);
  //         console.log(`[CRON_ASSIGN] SUCCESS:`, result);
  //       } catch (error) {
  //         console.error(`[CRON_ASSIGN] FAIL for student ${studentId}:`, error.message);
  //       }
  //     }

  //     console.log("Sequential assignment run completed.");
  //   } else {
  //     console.log("No students to assign.");
  //   }
  // } catch (error) {
  //   console.error("Error running cron job:", error);
  // }
  await processRoomAssignments();
  console.log("Cron job completed.");
});

app.use(express.json());
app.use("/api/student", studentRoutes);
app.use(express.json());
app.use("/api/hostels", hostelRoutes);
app.use(express.json());
app.use("/api/admin", adminRoutes);

// Register routes
// app.use('/api/auth', authRoutes);
// app.use('/api/students', studentRoutes);
// Register other routes as needed

export default app;
