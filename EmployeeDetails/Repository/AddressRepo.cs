using EmployeeDetails.Models;
using Microsoft.Data.SqlClient;
using System.Data;

namespace EmployeeDetails.Repository
{
    public class AddressRepo : IAddressRepo
    {
        private readonly String connectionString;
        public AddressRepo(IConfiguration configuration)
        {
            connectionString = configuration.GetConnectionString("DefaultConnection"); ;
        }
        public List<Cities> citiesByStateCountryId(int state_id, int country_id)
        {
            List<Cities> cityList = new List<Cities>();
            using (SqlConnection conn = new SqlConnection(connectionString))
            {
                SqlCommand cmd = new SqlCommand("SP_GET_ADDRESS", conn);
                cmd.CommandType = CommandType.StoredProcedure;
                cmd.Parameters.AddWithValue("@REC_TYPE", "GET_CITY");
                cmd.Parameters.AddWithValue("@STATE_ID", state_id);
                cmd.Parameters.AddWithValue("@COUNTRY_ID", country_id);
                conn.Open();
                SqlDataReader reader = cmd.ExecuteReader();
                while (reader.Read())
                {
                    Cities city = new Cities
                    {
                        cityId = Convert.ToInt32(reader["city_id"]),
                        cityName = reader["city_name"].ToString()
                    };
                    cityList.Add(city);
                }
            }
            return cityList;
        }

        public List<Country> countries()
        {
            List<Country> countryList = new List<Country>();
            using (SqlConnection conn = new SqlConnection(connectionString))
            {
                SqlCommand cmd = new SqlCommand("SP_GET_ADDRESS", conn);
                cmd.CommandType = CommandType.StoredProcedure;

                cmd.Parameters.AddWithValue("@REC_TYPE", "GET_COUNTRY");
                conn.Open();
                SqlDataReader reader = cmd.ExecuteReader();
                while (reader.Read())
                {
                    Country country = new Country
                    {
                        countryId = Convert.ToInt32(reader["country_id"]),
                        countryName = reader["country_name"].ToString()
                    };
                    countryList.Add(country);
                }
            }
            return countryList;
        }

        public List<State> statesByCountryId(int country_id)
        {
            List<State> stateList = new List<State>();
            using (SqlConnection conn = new SqlConnection(connectionString))
            {
                SqlCommand cmd = new SqlCommand("SP_GET_ADDRESS", conn);
                cmd.CommandType = CommandType.StoredProcedure;
                cmd.Parameters.AddWithValue("@REC_TYPE", "GET_STATE");
                cmd.Parameters.AddWithValue("@COUNTRY_ID", country_id);
                conn.Open();
                SqlDataReader reader = cmd.ExecuteReader();
                while (reader.Read())
                {
                    State state = new State
                    {
                        stateId = Convert.ToInt32(reader["state_id"]),
                        stateName = reader["state_name"].ToString()
                    };
                    stateList.Add(state);
                }
            }
            return stateList;
        }
    }
}
