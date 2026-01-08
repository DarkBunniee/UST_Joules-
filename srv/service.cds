using { ust.employee as db } from '../db/schema';

service EmployeeService @(path:'/odata') {
  // Enable draft support for Employee to allow save-in-progress and safer edits
  entity Employees @(draft) as projection on db.Employee;

  // Departments are simple masters with no draft requirement
  entity Departments as projection on db.Department;

  // action placeholder (also accessible via OData) - useful for future LLM proxied calls
  action respond(msg: String) returns String;
}
