using EmployeeDetails.Models;
using EmployeeDetails.Repository;
using Microsoft.AspNetCore.Mvc;

namespace EmployeeDetails.Controllers
{
    public class DesignationController : Controller
    {
        private readonly IDesignationRepo repo;
        public DesignationController(IDesignationRepo repo)
        {
            this.repo = repo;
        }
        public IActionResult Index()
        {
            return View();
        }
        public IActionResult GetDesignations()
        {
            List<Designation> designations = repo.GetDesignations();
            return Json(new { data = designations });
        }
        public IActionResult GetDesignationByName(string name)
        {
            name += "%";
            List<Designation> designations = repo.GetDesignationByName(name);
            return Json(new { data = designations });
        }
    }
}
