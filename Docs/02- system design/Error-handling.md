Scenario: User registers with an existing email

Problem: Email is already registered.

Status Code: 409 Conflict

Response:
{
  "success": false,
  "message": "Email already exists"
}



Scenario: User logs in with an incorrect password

Status Code: 401 Unauthorized

Response:
{
  "success": false,
  "message": "incorrect password"
}



Scenario: User creates a note without a title

Status Code: 400 Bad Request

Response:
{
  "success": false,
  "message": "title is missing"
}


Scenario: User tries to access another user's note

Status Code: 403 Forbidden

Response:
{
  "success": false,
  "message": "not permitted"
}



Scenario: MongoDB connection fails

Status Code: 500 Internal Server Error

Response:
{
  "success": false,
  "message": "database connection failed"
}