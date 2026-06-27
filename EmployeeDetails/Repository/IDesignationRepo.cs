using EmployeeDetails.Models;

namespace EmployeeDetails.Repository
{
    public interface IDesignationRepo
    {
        public List<Designation> GetDesignations();
        public List<Designation> GetDesignationByName(String name);
    }
}
