Feature: Register User
HTTP Method: POST
Endpoint:/api/auth/register
Authentication Required: no

Data sent by client: email,mobileno,password

Expected successful response: registered successfully 201 ok

Possible errors:
1. email is already used
2. password length should 8 digit 
3.Required field missing


Feature: Login User
HTTP Method: POST
Endpoint:/api/auth/login
Authentication Required: no

Data sent by client: email,password

Expected successful response: logged in successfully 200 ok

Possible errors:
1. email not match
2. password not correct'
3. missing email or password


Feature: create notes
HTTP Method: POST
Endpoint:/api/notes
Authentication Required: yes

Data sent by client: title, desc

Expected successful response: task note created successfully 200 ok

Possible errors:
1. title is already used
2. title not added
3. desc not added



Feature: get all notes 
HTTP Method: GET
Endpoint:/api/notes
Authentication Required: yes

Data sent by client: nothing

Expected successful response: retreived all notes successfully 200 ok

Possible errors:
1. not retrieved
 


 Get one note	GET	/api/notes/:id
Update note	PATCH	/api/notes/:id
Delete note	DELETE	/api/notes/:id