using EmployeeDetails.Models;
using EmployeeDetails.Repository;
using Microsoft.Data.SqlClient;

public class GenderRepo : IGenderRepo
{
    private readonly string connectionString;

    public GenderRepo(IConfiguration configuration)
    {
        connectionString = configuration.GetConnectionString("DefaultConnection");
    }

    public List<Gender> GetGenders()
    {
        List<Gender> genders = new List<Gender>();
        using (SqlConnection connection = new SqlConnection(connectionString))
        {
            string query = "SELECT * FROM Gender_table";
            SqlCommand command = new SqlCommand(query, connection);

            connection.Open();
            SqlDataReader reader = command.ExecuteReader();
            while (reader.Read())
            {
                genders.Add(new Gender
                {
                    id = Convert.ToInt32(reader["id"]),
                    name = reader["name"].ToString()
                });
            }
        }
        return genders;
    }
}