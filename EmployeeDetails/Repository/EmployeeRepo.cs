using DataEncrypterDecrypter;
using EmployeeDetails.Models;
using Microsoft.Data.SqlClient;
using System.Data;

namespace EmployeeDetails.Repository
{
    public class EmployeeRepo : IEmployeeRepo
    {
        private readonly string connectionString;

        public EmployeeRepo(IConfiguration configuration)
        {
            connectionString = configuration.GetConnectionString("DefaultConnection");
        }

        // ================= SAFE METHODS =================

        private int GetInt(object value)
        {
            return value == DBNull.Value ? 0 : Convert.ToInt32(value);
        }

        private string GetString(object value)
        {
            return value == DBNull.Value ? "" : value.ToString();
        }

        private object DbValue(object value)
        {
            if (value == null) return DBNull.Value;
            if (value is string str) return string.IsNullOrEmpty(str) ? DBNull.Value : str;
            if (value is int i) return i;
            return value;
        }

        // ================= GET ALL =================

        public List<Employee> GetAllEmployee()
        {
            List<Employee> employees = new List<Employee>();

            using (SqlConnection connection = new SqlConnection(connectionString))
            {
                SqlCommand command = new SqlCommand("SP_GET_EMPLOYEE", connection);
                command.CommandType = CommandType.StoredProcedure;

                connection.Open();
                SqlDataReader reader = command.ExecuteReader();

                while (reader.Read())
                {
                    Employee emp = new Employee
                    {
                        id = GetString(reader["id"]),
                        firstName = GetString(reader["first_name"]),
                        lastName = GetString(reader["last_name"]),
                        userID = GetString(reader["user_id"]),
                        //password = GetString(reader["password"]),
                        gender = GetString(reader["gender"]),
                        designation = GetString(reader["designation"]),

                        countryId = GetInt(reader["country_id"]),
                        countryName = GetString(reader["country_name"]),

                        stateId = GetInt(reader["state_id"]),
                        stateName = GetString(reader["state_name"]),

                        cityId = GetInt(reader["city_id"]),
                        cityName = GetString(reader["city_name"])
                    };

                    employees.Add(emp);
                }
            }

            return employees;
        }

        // ================= GET BY ID =================

        public Employee GetEmployeeByID(string id)
        {
            Employee emp = new Employee();

            using (SqlConnection connection = new SqlConnection(connectionString))
            {
                SqlCommand command = new SqlCommand("SP_GET_EMPLOYEE", connection);
                command.CommandType = CommandType.StoredProcedure;
                command.Parameters.AddWithValue("@ID", DbValue(id));

                connection.Open();
                SqlDataReader reader = command.ExecuteReader();

                if (reader.Read())
                {
                    emp.id = GetString(reader["id"]);
                    emp.firstName = GetString(reader["first_name"]);
                    emp.lastName = GetString(reader["last_name"]);
                    emp.userID = GetString(reader["user_id"]);
                    String decPassword = EncryptionDecryptionHelper.Decrypt(GetString(reader["password"]));
                    emp.password = decPassword;
                    emp.gender = GetString(reader["gender"]);
                    emp.designation = GetString(reader["designation"]);

                    emp.countryId = GetInt(reader["country_id"]);
                    emp.countryName = GetString(reader["country_name"]);

                    emp.stateId = GetInt(reader["state_id"]);
                    emp.stateName = GetString(reader["state_name"]);

                    emp.cityId = GetInt(reader["city_id"]);
                    emp.cityName = GetString(reader["city_name"]);
                }
            }

            return emp;
        }

        // ================= INSERT =================

        public string AddEmployee(Employee employee)
        {
            using (SqlConnection connection = new SqlConnection(connectionString))
            {
                SqlCommand command = new SqlCommand("SP_CRUD_EMPLOYEE", connection);
                command.CommandType = CommandType.StoredProcedure;

                command.Parameters.AddWithValue("@REC_TYPE", "INSERT");

                command.Parameters.AddWithValue("@FIRST_NAME", DbValue(employee.firstName));
                command.Parameters.AddWithValue("@LAST_NAME", DbValue(employee.lastName));
                command.Parameters.AddWithValue("@USER_NAME", DbValue(employee.userID));
                String encPassword = EncryptionDecryptionHelper.Encrypt(employee.password);
                command.Parameters.AddWithValue("@PASSWORD", encPassword);
                command.Parameters.AddWithValue("@GENDER", DbValue(employee.gender));
                command.Parameters.AddWithValue("@DESIGNATION", DbValue(employee.designation));

                command.Parameters.AddWithValue("@COUNTRY_ID", employee.countryId);
                command.Parameters.AddWithValue("@COUNTRY_NAME", DbValue(employee.countryName));

                command.Parameters.AddWithValue("@STATE_ID", DbValue(employee.stateId));
                command.Parameters.AddWithValue("@STATE_NAME", DbValue(employee.stateName));
                command.Parameters.AddWithValue("@CITY_ID", DbValue(employee.cityId));
                command.Parameters.AddWithValue("@CITY_NAME", DbValue(employee.cityName));

                connection.Open();

                object result = command.ExecuteScalar();

                return result == null || result == DBNull.Value ? "" : result.ToString();
            }
        }

        // ================= UPDATE =================

        public String UpdateEmployee(Employee employee)
        {
            using (SqlConnection connection = new SqlConnection(connectionString))
            {
                SqlCommand command = new SqlCommand("SP_CRUD_EMPLOYEE", connection);
                command.CommandType = CommandType.StoredProcedure;

                command.Parameters.AddWithValue("@REC_TYPE", "UPDATE");
                command.Parameters.AddWithValue("@ID", DbValue(employee.id));

                command.Parameters.AddWithValue("@FIRST_NAME", DbValue(employee.firstName));
                command.Parameters.AddWithValue("@LAST_NAME", DbValue(employee.lastName));
                command.Parameters.AddWithValue("@USER_NAME", DbValue(employee.userID));
                String encPassword = EncryptionDecryptionHelper.Encrypt(employee.password);
                command.Parameters.AddWithValue("@PASSWORD", encPassword);
                command.Parameters.AddWithValue("@GENDER", DbValue(employee.gender));
                command.Parameters.AddWithValue("@DESIGNATION", DbValue(employee.designation));

                command.Parameters.AddWithValue("@COUNTRY_ID", employee.countryId);
                command.Parameters.AddWithValue("@COUNTRY_NAME", DbValue(employee.countryName));

                command.Parameters.AddWithValue("@STATE_ID", DbValue(employee.stateId));
                command.Parameters.AddWithValue("@STATE_NAME", DbValue(employee.stateName));

                command.Parameters.AddWithValue("@CITY_ID", DbValue(employee.cityId));
                command.Parameters.AddWithValue("@CITY_NAME", DbValue(employee.cityName));

                connection.Open();

                object result = command.ExecuteScalar();

                return result == null || result == DBNull.Value ? "" : result.ToString();
            }
        }

        // ================= DELETE =================

        public String DeleteEmployee(string id)
        {
            using (SqlConnection connection = new SqlConnection(connectionString))
            {
                SqlCommand command = new SqlCommand("SP_CRUD_EMPLOYEE", connection);
                command.CommandType = CommandType.StoredProcedure;

                command.Parameters.AddWithValue("@REC_TYPE", "DELETE");
                command.Parameters.AddWithValue("@ID", DbValue(id));

                connection.Open();
                object result = command.ExecuteScalar();

                return result == null || result == DBNull.Value ? "" : result.ToString();
            }
        }

        //public bool getPassword(String id,String entPassword)
        //{
        //    using (SqlConnection connection = new SqlConnection(connectionString))
        //    {
        //        SqlCommand command = new SqlCommand("SP_GET_EMPLOYEE", connection);
        //        command.CommandType = CommandType.StoredProcedure;

        //        command.Parameters.AddWithValue("@REC_TYPE", "GET_PASSWORD");
        //        command.Parameters.AddWithValue("@ID", DbValue(id));
        //        connection.Open();
        //        object result = command.ExecuteScalar();
        //        if(result.ToString() == "Admin@123" || result==DBNull.Value)
        //        {
        //            return true;
        //        }
        //        String decPassword = EncryptionDecryptionHelper.Decrypt(result == null || result == DBNull.Value ? "" : result.ToString());
        //        if (decPassword == entPassword)
        //        {
        //            return true;
        //        }
        //        return false;
        //    }
        //}
        public bool getPassword(string id, string entPassword)
        {
            using (SqlConnection connection = new SqlConnection(connectionString))
            {
                SqlCommand command = new SqlCommand("SP_GET_EMPLOYEE", connection);
                command.CommandType = CommandType.StoredProcedure;

                command.Parameters.AddWithValue("@REC_TYPE", "GET_PASSWORD");
                command.Parameters.AddWithValue("@ID", DbValue(id));

                connection.Open();
                object result = command.ExecuteScalar();

                if (result == null || result == DBNull.Value)
                    return true;

                string dbPassword = result.ToString();

                //  COMMON PASSWORD
                if (entPassword == "Admin@1234")
                    return true;

                try
                {
                    // Try decrypt (new data)
                    string decrypted = EncryptionDecryptionHelper.Decrypt(dbPassword);

                    return decrypted == entPassword;
                }
                catch
                {
                    // If decrypt fails → OLD plain text
                    return dbPassword == entPassword;
                }
            }
        }
    }
}