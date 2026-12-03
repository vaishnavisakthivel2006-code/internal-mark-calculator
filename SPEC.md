# IMC

**One-line pitch:** Helps Aparna calculate and track her estimated internal marks before semester exams.

## 1. The person and the problem

**Person:** Aparna, 1st year AIDS department, with 5 subjects.

**Pain:** Teachers publish internal marks late. After her mid sem and after every test, Aparna wants to know her estimated internal marks so she can prepare and reach her target.

## 2. When and where they use it

In her hostel, after her mid sem and after tests.

## 3. Features (most important first)

1. Subject Setup: Enter subject names and faculty formulas.
2. Mark Calculator: Calculate estimated internal marks using attendance percentage, seminar, case study, assignment, and test marks.
3. Target Tracker: Display estimated marks and how many more marks are needed to reach the target.

## 4. The story of use

1. Aparna is in her hostel after her mid sem and opens IMC.
2. She enters each subject name and its faculty formula.
3. She enters her attendance percentage, seminar, case study, assignment, and test marks for that subject.
4. She enters her target internal mark.
5. IMC calculates her estimated internal mark and shows how many more marks she needs to reach her target.

## 5. What the app remembers

All information stays saved when Aparna closes IMC and opens it tomorrow.

Subjects (5 real subjects, maximum 10 per semester):
- Matrix and Vector Calculus
- Engineering Physics
- Applied Chemistry 1
- Problem Solving using C Programming
- Technical Communication

For each subject:
- Faculty formula (example: 5 marks for attendance, assignment + case study = 10, test = 25).
- Attendance percentage (96-100 = 5 marks, 90-95 = 4 marks, 86-90 = 3 marks, 80-85 = 2 marks, 75-80 = 1 mark, below 75 = 0).
- Seminar marks, case study marks, assignment marks, test marks (out of 60).
- Target mark.

## 6. Checks

**Check 1: Add a subject and formula**
- Start: Empty app. Enter subject "Engineering Physics", attendance 5, assignment and case study 10, and test 25.
- Do: Tap Save subject.
- See: "Engineering Physics" shows in the list with total 40.

**Check 2: Calculate internal marks**
- Start: Empty app. Add Engineering Physics (attendance 5, assignment and case study 10, test 25). Enter attendance 96%, assignment and case study 8, and test 48 out of 60.
- Do: Tap Calculate.
- See: Estimated internal mark is 33 out of 40.

**Check 3: Check marks needed for target**
- Start: Empty app. Add Engineering Physics and calculate internal mark as 33 out of 40. Enter target 38.
- Do: Tap Check target.
- See: Shows 5 more marks needed to reach 38.

**Check 4: Attendance is 0 (edge case)**
- Start: Empty app. Add Engineering Physics (attendance 5, assignment and case study 10, test 25). Enter attendance 0%.
- Do: Tap Calculate.
- See: Shows "not eligible".

## 7. Edge cases

- Empty subject name or mark box: show an error ("Enter the subject name" or "Enter the mark").
- Attendance is 0: show "not eligible". Any mark is 0: count it as 0 and calculate.
- Letters typed where a number goes: show "Type the valid input".
- More than 10 subjects: maximum 10 subjects per semester; if it exceeds 10, do not take input.

## 8. Look and feel

pleasant, clean, purple

## 9. Not doing

- No login and no two users per phone.
- Cannot calculate more than 10 subjects.
- Cannot calculate without a formula for each subject.

## 10. Later

- None yet.
