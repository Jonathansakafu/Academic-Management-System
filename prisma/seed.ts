import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const db = new PrismaClient();

async function main() {
  const password = await bcrypt.hash("password123", 10);
  const year = "2026";

  // ---- Admin ----
  await db.user.upsert({
    where: { email: "admin@shule.ac.tz" },
    update: {},
    create: {
      name: "Admin Mkuu",
      email: "admin@shule.ac.tz",
      passwordHash: password,
      role: "ADMIN",
    },
  });

  // ---- Classes ----
  const form1A = await db.class.upsert({
    where: { name_academicYear: { name: "Form 1A", academicYear: year } },
    update: {},
    create: { name: "Form 1A", academicYear: year },
  });
  const form2B = await db.class.upsert({
    where: { name_academicYear: { name: "Form 2B", academicYear: year } },
    update: {},
    create: { name: "Form 2B", stream: "B", academicYear: year },
  });

  // ---- Subjects ----
  const subjectData = [
    { name: "Mathematics", code: "MATH101" },
    { name: "English", code: "ENG101" },
    { name: "Physics", code: "PHY101" },
    { name: "Kiswahili", code: "KIS101" },
  ];
  const subjects = [];
  for (const s of subjectData) {
    subjects.push(
      await db.subject.upsert({ where: { code: s.code }, update: {}, create: s })
    );
  }
  const [math, english, physics, kiswahili] = subjects;

  // ---- Teachers ----
  const teacherJumaUser = await db.user.upsert({
    where: { email: "teacher@shule.ac.tz" },
    update: {},
    create: {
      name: "Mwalimu Juma",
      email: "teacher@shule.ac.tz",
      passwordHash: password,
      role: "TEACHER",
      phone: "0712345001",
    },
  });
  const teacherJuma = await db.teacher.upsert({
    where: { userId: teacherJumaUser.id },
    update: {},
    create: { userId: teacherJumaUser.id, staffNo: "T-001" },
  });

  const teacherRehemaUser = await db.user.upsert({
    where: { email: "rehema.teacher@shule.ac.tz" },
    update: {},
    create: {
      name: "Mwalimu Rehema",
      email: "rehema.teacher@shule.ac.tz",
      passwordHash: password,
      role: "TEACHER",
      phone: "0712345002",
    },
  });
  const teacherRehema = await db.teacher.upsert({
    where: { userId: teacherRehemaUser.id },
    update: {},
    create: { userId: teacherRehemaUser.id, staffNo: "T-002" },
  });

  // ---- Class-Subject-Teacher assignments ----
  const assignments = [
    { classId: form1A.id, subjectId: math.id, teacherId: teacherJuma.id },
    { classId: form1A.id, subjectId: english.id, teacherId: teacherRehema.id },
    { classId: form1A.id, subjectId: kiswahili.id, teacherId: teacherRehema.id },
    { classId: form2B.id, subjectId: math.id, teacherId: teacherJuma.id },
    { classId: form2B.id, subjectId: physics.id, teacherId: teacherJuma.id },
  ];
  const classSubjectTeachers = [];
  for (const a of assignments) {
    classSubjectTeachers.push(
      await db.classSubjectTeacher.upsert({
        where: {
          classId_subjectId: { classId: a.classId, subjectId: a.subjectId },
        },
        update: { teacherId: a.teacherId },
        create: a,
      })
    );
  }

  // ---- Timetable ----
  const timetableSlots = [
    { classId: form1A.id, subjectId: math.id, teacherId: teacherJuma.id, dayOfWeek: 1, startTime: "08:00", endTime: "08:40", room: "Room 1" },
    { classId: form1A.id, subjectId: english.id, teacherId: teacherRehema.id, dayOfWeek: 1, startTime: "08:40", endTime: "09:20", room: "Room 1" },
    { classId: form1A.id, subjectId: kiswahili.id, teacherId: teacherRehema.id, dayOfWeek: 2, startTime: "08:00", endTime: "08:40", room: "Room 1" },
    { classId: form2B.id, subjectId: math.id, teacherId: teacherJuma.id, dayOfWeek: 1, startTime: "09:20", endTime: "10:00", room: "Room 2" },
    { classId: form2B.id, subjectId: physics.id, teacherId: teacherJuma.id, dayOfWeek: 3, startTime: "08:00", endTime: "08:40", room: "Lab 1" },
  ];
  for (const slot of timetableSlots) {
    const existing = await db.timetable.findFirst({
      where: {
        classId: slot.classId,
        dayOfWeek: slot.dayOfWeek,
        startTime: slot.startTime,
      },
    });
    if (!existing) await db.timetable.create({ data: slot });
  }

  // ---- Students ----
  const studentDefs = [
    { email: "student@shule.ac.tz", name: "Amina Hassan", admissionNo: "ADM-2026-001", classId: form1A.id },
    { email: "brian.mushi@shule.ac.tz", name: "Brian Mushi", admissionNo: "ADM-2026-002", classId: form1A.id },
    { email: "catherine.paul@shule.ac.tz", name: "Catherine Paul", admissionNo: "ADM-2026-003", classId: form2B.id },
  ];
  const students = [];
  for (const s of studentDefs) {
    const user = await db.user.upsert({
      where: { email: s.email },
      update: {},
      create: { name: s.name, email: s.email, passwordHash: password, role: "STUDENT" },
    });
    const student = await db.student.upsert({
      where: { userId: user.id },
      update: {},
      create: { userId: user.id, admissionNo: s.admissionNo, classId: s.classId },
    });
    students.push({ ...student, name: s.name, classId: s.classId });
  }
  const [amina, brian, catherine] = students;

  // ---- Parent linked to Amina & Brian ----
  const parentUser = await db.user.upsert({
    where: { email: "parent@shule.ac.tz" },
    update: {},
    create: {
      name: "Hassan Mzazi",
      email: "parent@shule.ac.tz",
      passwordHash: password,
      role: "PARENT",
      phone: "0712345999",
    },
  });
  const parent = await db.parent.upsert({
    where: { userId: parentUser.id },
    update: {},
    create: { userId: parentUser.id },
  });
  for (const child of [amina, brian]) {
    await db.parentStudent.upsert({
      where: { parentId_studentId: { parentId: parent.id, studentId: child.id } },
      update: {},
      create: { parentId: parent.id, studentId: child.id },
    });
  }

  // ---- Attendance (last 5 days for Form 1A) ----
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const statuses: Array<"PRESENT" | "ABSENT" | "LATE" | "EXCUSED"> = [
    "PRESENT",
    "PRESENT",
    "PRESENT",
    "LATE",
    "ABSENT",
  ];
  for (const student of [amina, brian]) {
    for (let i = 0; i < 5; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      await db.attendance.upsert({
        where: { studentId_date: { studentId: student.id, date } },
        update: {},
        create: {
          studentId: student.id,
          classId: form1A.id,
          date,
          status: statuses[(i + (student === brian ? 1 : 0)) % statuses.length],
          markedById: teacherJuma.id,
        },
      });
    }
  }

  // ---- Exams & Results ----
  const cat1 = await db.exam.upsert({
    where: { id: "seed-cat1" },
    update: {},
    create: { id: "seed-cat1", name: "CAT 1", term: "Term 1", academicYear: year },
  });
  const resultDefs = [
    { studentId: amina.id, subjectId: math.id, marks: 78, grade: "B+" },
    { studentId: amina.id, subjectId: english.id, marks: 85, grade: "A" },
    { studentId: brian.id, subjectId: math.id, marks: 62, grade: "C+" },
    { studentId: brian.id, subjectId: english.id, marks: 70, grade: "B" },
  ];
  for (const r of resultDefs) {
    await db.examResult.upsert({
      where: {
        examId_studentId_subjectId: {
          examId: cat1.id,
          studentId: r.studentId,
          subjectId: r.subjectId,
        },
      },
      update: {},
      create: { examId: cat1.id, ...r },
    });
  }

  // ---- Assignment & Note ----
  const dueDate = new Date(today);
  dueDate.setDate(dueDate.getDate() + 7);
  const assignment = await db.assignment.upsert({
    where: { id: "seed-assignment-1" },
    update: {},
    create: {
      id: "seed-assignment-1",
      title: "Algebra worksheet",
      description: "Complete exercises 1-10 on linear equations.",
      subjectId: math.id,
      classId: form1A.id,
      teacherId: teacherJuma.id,
      dueDate,
    },
  });
  await db.note.upsert({
    where: { id: "seed-note-1" },
    update: {},
    create: {
      id: "seed-note-1",
      title: "Introduction to Algebra",
      subjectId: math.id,
      classId: form1A.id,
      teacherId: teacherJuma.id,
      fileUrl: "https://example.com/notes/intro-to-algebra.pdf",
    },
  });
  await db.assignmentSubmission.upsert({
    where: {
      assignmentId_studentId: { assignmentId: assignment.id, studentId: amina.id },
    },
    update: {},
    create: {
      assignmentId: assignment.id,
      studentId: amina.id,
      fileUrl: "https://example.com/submissions/amina-algebra.pdf",
    },
  });

  // ---- Fees ----
  const feeDefs = [
    { studentId: amina.id, amountDue: 500000, amountPaid: 500000, status: "PAID" as const },
    { studentId: brian.id, amountDue: 500000, amountPaid: 200000, status: "PARTIAL" as const },
    { studentId: catherine.id, amountDue: 500000, amountPaid: 0, status: "UNPAID" as const },
  ];
  const termDueDate = new Date(year + "-04-30");
  for (const f of feeDefs) {
    const fee = await db.fee.upsert({
      where: {
        studentId_term_academicYear: {
          studentId: f.studentId,
          term: "Term 1",
          academicYear: year,
        },
      },
      update: {},
      create: {
        studentId: f.studentId,
        term: "Term 1",
        academicYear: year,
        amountDue: f.amountDue,
        amountPaid: f.amountPaid,
        status: f.status,
        dueDate: termDueDate,
      },
    });
    if (f.amountPaid > 0) {
      const existingPayment = await db.feePayment.findFirst({ where: { feeId: fee.id } });
      if (!existingPayment) {
        await db.feePayment.create({
          data: {
            feeId: fee.id,
            amount: f.amountPaid,
            method: "mpesa",
            referenceNo: "SEED-PAYMENT",
          },
        });
      }
    }
  }

  // ---- Announcement ----
  const admin = await db.user.findUniqueOrThrow({ where: { email: "admin@shule.ac.tz" } });
  await db.announcement.upsert({
    where: { id: "seed-announcement-1" },
    update: {},
    create: {
      id: "seed-announcement-1",
      title: "Welcome to Term 1, 2026",
      body: "School reopens on Monday. Please ensure all fees for Term 1 are settled by the due date.",
      targetRole: null,
      postedById: admin.id,
    },
  });

  console.log("Seed imekamilika. Akaunti za majaribio (password: password123):");
  console.log("  Admin:   admin@shule.ac.tz");
  console.log("  Teacher: teacher@shule.ac.tz / rehema.teacher@shule.ac.tz");
  console.log("  Student: student@shule.ac.tz / brian.mushi@shule.ac.tz / catherine.paul@shule.ac.tz");
  console.log("  Parent:  parent@shule.ac.tz");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });
