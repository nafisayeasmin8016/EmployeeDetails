using EmployeeDetails.Models;
using EmployeeDetails.Repository;
using Microsoft.AspNetCore.Mvc;

namespace EmployeeDetails.Controllers
{
    public class EmployeeController : Controller
    {
        private readonly IEmployeeRepo repo;
        public EmployeeController(IEmployeeRepo repo)
        {
            this.repo = repo;
        }

        public IActionResult Index()
        {
            return View();
        }

        public IActionResult GetAllEmployee()
        {
            List<Employee> employees = repo.GetAllEmployee();
            return Json(new {data=employees});
        }
        [HttpPost]
        public IActionResult Create([FromBody] Employee employee)
        {
            String newId = repo.AddEmployee(employee);
            if (newId!=null)
                return Json(new { success = true,empId=newId});
            else
                return Json(new { success = false, message = "Error while adding employee" });
        }

        [HttpPost]
        public IActionResult Edit([FromBody] Employee model)
        {
            var emp = repo.GetEmployeeByID(model.id);
            return Json(new { data = emp });
        }
        [HttpPost]
        public IActionResult Update([FromBody] Employee employee)
        {
            String newId = repo.UpdateEmployee(employee);
            if ( newId!=null)
                return Json(new { success = true, empId = newId });
            else
                return Json(new { success = false, message = "Error while updating employee" });
        }
        [HttpPost]
        public IActionResult Delete([FromBody] Employee model)
        {
            String newId = repo.DeleteEmployee(model.id);
            if (newId != null)
                return Json(new { success = true, empId = newId });
            else
                return Json(new { success = false, message = "Error while Deleting employee" });
        }

        [HttpPost]
        public IActionResult getPassword([FromBody] PasswordRequest req)
        {
            if (repo.getPassword(req.id, req.entPassword))
                return Json(new { success = true });
            else
                return Json(new { success = false, message = "Wrong password" });
        }
    }
}
