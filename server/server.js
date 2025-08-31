import express from "express";
import { db, updateDatabase } from "./db.js";

const app = express();

const port = process.env.PORT || 4000;

app.use(express.json());

app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  next();
});

app.get("/api/students", (req, res) => {
  res.json(db.students);
});

app.post("/api/students", (req, res) => {
  const student = req.body;
  student.id = Date.now();
  db.students.push(student);
  updateDatabase();
  res.status(201).json(student);
});

app.post("/api/students/:studentId/courses", (req, res) => {
  const studentId = +req.params.studentId;
  const student = db.students.find((s) => s.id === studentId);
  if (!student)
    return res.status(404).json({ error: "No found searched student" });

  const { courseId } = req.body;
  const courseExists = db.courses.some((c) => c.id === courseId);
  if (!courseExists)
    return res.status(404).json({ error: "Not able to enroll course" });

  if (!student.enrolledCourseIds.includes(courseId)) {
    student.enrolledCourseIds.push(courseId);
    updateDatabase();
  }

  res.json(student);
});

app.get("/courses/:id/students", (req, res) => {
  const courseId = +req.params.id;
  const enrolledStudents = db.students.filter(
    (s) => s.enrolledCourseIds && s.enrolledCourseIds.includes(courseId)
  );

  res.json(enrolledStudents);
});

app.get("/api/courses", (req, res) => {
  let courses = db.courses;
  const descriptionQuery = req.query.description;
  if (descriptionQuery) {
    courses = courses.filter((c) =>
      c.description.toLowerCase().includes(descriptionQuery.toLowerCase())
    );
  }

  res.json(courses);
});

app.get("/api/courses/:id", (req, res) => {
  const course = db.courses.find((c) => c.id === +req.params.id);
  if (!course)
    return res
      .status(404)
      .json({ error: "Not found the searched course, try search for another" });
  res.json(course);
});

app.post("/api/courses", (req, res) => {
  const {
    id = Date.now(),
    title,
    description,
    price,
    date = new Date(),
    image,
    soldOut = false,
  } = req.body;
  const createdCourse = {
    id,
    title,
    description,
    price,
    date,
    image,
    soldOut,
  };
  db.courses.push(createdCourse);
  updateDatabase();
  res.status(201).json(createdCourse);
});

app.listen(port, () => console.log(`[started] server: port - ${port}`));
