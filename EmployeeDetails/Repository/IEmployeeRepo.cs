using EmployeeDetails.Models;

namespace EmployeeDetails.Repository
{
    public interface IEmployeeRepo
    {
        List<Employee> GetAllEmployee();
        Employee GetEmployeeByID(string id);
        String AddEmployee(Employee employee);
        String UpdateEmployee(Employee employee);
        String DeleteEmployee(string id);
        bool getPassword(String id,String entPassword);
    }
}
