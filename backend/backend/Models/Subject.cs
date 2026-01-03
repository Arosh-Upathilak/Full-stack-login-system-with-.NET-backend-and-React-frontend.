using System.ComponentModel.DataAnnotations;

namespace backend.Models
{
    public class Subject
    {
        public int Id { get; set; }
        
        [Required]
        public string Name { get; set; } = string.Empty;
        
        [Required]
        public string Code { get; set; } = string.Empty;
        
        public string Description { get; set; } = string.Empty;
        
        public string CreatedById { get; set; } = string.Empty;
        
        public User? CreatedBy { get; set; }
        
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        
        public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
    }
}