using EmployeeDetails.Models;
using EmployeeDetails.Repository;
using Microsoft.AspNetCore.Mvc;

namespace EmployeeDetails.Controllers
{
    public class GenderController : Controller
    {
        private readonly IGenderRepo repo;
        public GenderController(IGenderRepo repo)
        {
            this.repo = repo;
        }
        public IActionResult Index()
        {
            return View();
        }
        public IActionResult GetGenders()
        {
            List<Gender> genders = repo.GetGenders();
            return Json(new { data = genders });
        }
    }
}
