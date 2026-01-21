### Lightweight Human Resouces management
It's a light human resources management app. It has following features:
1. Employee management
    * Addition of new employee
    * View list of all the employees
    * Delete an employee.

2. Attendence management.
    * Mark the attendence for an employee
    * See the history of the employee's attendence.


## Tech stack used
NextJS is used for front end, and NextJS's api routes are used for api development. MOngoDB is used as persistent database, and prisma orm is used as a datbase orm.

## How to run locally?
1. Clone the following repo: 
    `git@github.com:thakurhimself/hrms-lite.git`
2. cd into the directory.
3. run the following command: `npm run dev`

Note - It will required DATABASE_URL environment variable which is a connection string for the mongodb database. Simply change it with the new string and it will work.