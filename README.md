# SDEV_255_Final_Project_Elder_Scrolls

Final Project: CourseHub, a website that allows teachers to add courses, and allows students to add courses to their schedule.

**Live site:** https://savagetacodile.github.io/SDEV_255_Final_Project_Elder_Scrolls/

## Team

- _Brandon:_ Project Manager, front-end, QA tester, integrates all team members' work into final project.
- _Hong:_ Backend, database. - Handled login/auth instead
- _John:_ Login and authorization

## What it does

- **Splash page** asks the user if they are a student or a teacher and pulls up login text boxes.
- **Course index page** lists every course as a card with a view, edit, and delete button.
- **Search** filters all of the course cards by course name or number as you type.
- **Teachers** can add, edit, and delete courses.
- **Students** can add course to their schedule or drop it.
- **My Schedule** (students only) lists the student's schedule.
- **Add course** will, at a future date, will have a drop down with all of the available courses. Selecting one will autofill the form.

## Front-end choices -Brandon

- Stuck with React, Vite, TypeScript, and Bootstrap to stay in line with what is being learned through the course's assignments. That way if there's an issue, the textbook may be able to help and we'll be set up to solve it.
- Initially started by using tables. It worked, but it didn't feel right. I couldn't get to to look as good as it could be.
- Back to the drawing board, I looked at everything bootstrap offered and came upon cards. It felt like a logical choice for classes. There's a lot of potential for customization and ease of use.
- The splash page, buttons, and cards all use the same colors.

## Back end

- Express and PostgreSQL. It was hosted using Render.
- API URL: `https://media-library-api-8g5a.onrender.com/api`
- The front-end talks to the API through `src/api.ts`.

| Method | API route             | What it does                                 |
| ------ | --------------------- | -------------------------------------------- |
| GET    | `/courses`            | List all courses                             |
| POST   | `/courses`            | Add a course                                 |
| GET    | `/courses/:id`        | Get one course                               |
| PATCH  | `/courses/:id`        | Edit a course                                |
| DELETE | `/courses/:id`        | Delete a course                              |
| GET    | `/schedule`           | List the current student's schedules courses |
| POST   | `/schedule`           | Add a course to schedule                     |
| DELETE | `/schedule/:courseId` | Drop a course from schedule                  |

## Pages and routes

| Route               | Page                                          | Who sees it                    |
| ------------------- | --------------------------------------------- | ------------------------------ |
| (splash)            | Choose student/teacher                        | Everyone, until role is chosen |
| `/`                 | Course index (all courses, Add Course button) | Everyone                       |
| `/courses/new`      | Add course form                               | Teachers                       |
| `/courses/:id`      | Course details                                | Everyone                       |
| `/courses/:id/edit` | Edit course form                              | Teachers                       |
| `/schedule`         | My Schedule                                   | Students                       |

## Login

- Users log in as a student or a teacher. New students can sign up on splash page.
- Teachers can only delete courses that they created.
- Demo accounts for testing:

| Role    | Username   | Password     |
| ------- | ---------- | ------------ |
| Teacher | `teacher1` | `teacher123` |
| Teacher | `teacher2` | `teacher123` |
| Student | `student1` | `student123` |
| Student | `student2` | `student123` |
| Student | `student3` | `student123` |

The first login may take a minute. The free hosting sleeps the server when idle.

## Current limitations

- Teacher account can't be created on sign up page. They can only be added by the database seed.
- Logins expire after 7 days. Or when the browser tab is closed.
- No catalog dropdown box yet. A teacher would need to know all course details to add a course.

## VS Code Extensions Used

- **Prettier - Code formatter** formats code automatically whenever the project is saved.
- **Live Server** allows for viewing pages "live" while developing.
- **Turbo Console Log** allows for inserting debug `console.log` lines very quickly while troubleshooting is being done.
- **Thunder Client** allows for sending test requests to the API and check responses without having to leave VS Code.
- **ES7+ React/Redux/React-Native snippets** shortcuts for typing common React code much quicker.
