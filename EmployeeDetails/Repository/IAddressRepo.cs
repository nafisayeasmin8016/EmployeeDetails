using EmployeeDetails.Models;

namespace EmployeeDetails.Repository
{
    public interface IAddressRepo
    {
        public List<Country> countries();
        public List<State> statesByCountryId(int country_id);
         public List<Cities> citiesByStateCountryId(int state_id,int country_id);
    }
}
