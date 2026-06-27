using EmployeeDetails.Models;
using EmployeeDetails.Repository;
using Microsoft.Data.SqlClient;

public class DesignationRepo : IDesignationRepo
{
    private readonly string connectionString;

    public DesignationRepo(IConfiguration configuration)
    {
        connectionString = configuration.GetConnectionString("DefaultConnection");
    }

    public List<Designation> GetDesignations()
    {
        List<Designation> designations = new List<Designation>();
        using (SqlConnection connection = new SqlConnection(connectionString))
        {
            string query = "SELECT * FROM Designation_table";
            SqlCommand command = new SqlCommand(query, connection);

            connection.Open();
            SqlDataReader reader = command.ExecuteReader();
            while (reader.Read())
            {
                designations.Add(new Designation
                {
                    id = Convert.ToInt32(reader["id"]),
                    name = reader["name"].ToString()
                });
            }
        }
        return designations;
    }

    public List<Designation> GetDesignationByName(string name)
    {
        List<Designation> designations = new List<Designation>();
        using (SqlConnection connection = new SqlConnection(connectionString))
        {
            string query = "SELECT * FROM Designation_table WHERE name LIKE @name";
            SqlCommand command = new SqlCommand(query, connection);
            command.Parameters.AddWithValue("@name", name);

            connection.Open();
            SqlDataReader reader = command.ExecuteReader();
            while (reader.Read())
            {
                designations.Add(new Designation
                {
                    id = Convert.ToInt32(reader["id"]),
                    name = reader["name"].ToString()
                });
            }
        }
        return designations;
    }
}