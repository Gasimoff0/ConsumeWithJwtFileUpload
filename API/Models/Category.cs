namespace API.Models
{
    public class Category
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;

        // Navigation Property - One to Many
        public ICollection<Product> Products { get; set; } = new List<Product>();
    }
}
