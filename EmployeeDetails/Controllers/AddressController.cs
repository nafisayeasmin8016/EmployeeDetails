using EmployeeDetails.Repository;
using Microsoft.AspNetCore.Mvc;

namespace EmployeeDetails.Controllers
{
    public class AddressController : Controller
    {
        private readonly IAddressRepo repo;
        public AddressController(IAddressRepo repo)
        {
            this.repo = repo;
        }
        public IActionResult Index()
        {
            return View();
        }
        public IActionResult GetCountries()
        {
            var countries = repo.countries();
            return Json(new { data = countries });
        }
        public IActionResult GetCities(int state_id, int country_id)
        {
            var cities = repo.citiesByStateCountryId(state_id, country_id);
            return Json(new { data = cities });
        }
        public IActionResult GetStates(int country_id)
        {
            var states = repo.statesByCountryId(country_id);
            return Json(new { data = states });
        }
    }
}
