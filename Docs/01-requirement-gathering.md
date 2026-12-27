1. Project Overview
This project is Notes-App which allow user to create,view , modify and delete notes.

list the tasks and check it's progress.


2. Target Users
This app is used by students,professions,etc.

3. Functional Requirements
- FR-01: Users can create notes.
- FR-02: Users can view all notes.
- FR-03: Users can select single note and edit it
-FR-04: Users can delete notes-single
FR-05	Users can register using their details.
FR-06	Users can log in using their credentials.
FR-07	Users can access only their own notes.
FR-08	Users cannot create notes without authentication.
FR-09	Users cannot access another user's notes.


4. Non-Functional Requirements
- Performance- 1,000 users using the application simultaneously.
- Security- 
- Store hashed passwords, never plain-text passwords.
- Require authentication for private note operations.
- Prevent users from accessing other users' notes.
- Protect sensitive configuration using environment variables.

- Reliability- the notes should be visible on laptop mobile same 
- Data integrity
- Notes should not be accidentally lost.
- Required fields should be validated.
- Notes should belong to the correct user.
- Invalid data should not be stored.

- Maintainability - maintain all notes

5. Scope of the Project
features included: 
user register
user login
user create notes
user view notes
user delete notes
user modify notes

features not included:
user can signup using single email id


6. Assumptions and Questions
- Can users create notes without registering?
no
- Can a note have an empty title?
no
- Should deleted notes be permanently deleted?
yes






Requirement analysis:
- Only authenticated users can create notes.
- Every note must have a title.
- Title cannot be empty.
- Description can contain the note content.
- Each note must belong to its creator.
- The system must save the creation date.
- The API must return the created note after successful creation.