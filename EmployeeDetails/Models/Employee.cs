namespace EmployeeDetails.Models
{
    public class Employee
    {
        public String id { get; set; }
        public String firstName { get; set; }
        public String lastName { get; set; }
        public String userID { get; set; }
        public String password { get; set; }
        public String gender { get; set; }
        public String designation { get; set; }
        public int countryId { get; set; }
        public String countryName { get; set; }
        public int? stateId { get; set; }
        public string? stateName { get; set; }

        public int? cityId { get; set; }
        public string? cityName { get; set; }
    }
    public class PasswordRequest
    {
        public string id { get; set; }
        public string entPassword { get; set; }
    }
}
