using Microsoft.AspNetCore.Mvc;
using System.Collections.Generic;

namespace MyPortfolio.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class PortfolioController : ControllerBase
    {
        // Mock data model for Project
        public class Project
        {
            public int Id { get; set; }
            public string Title { get; set; }
            public string Description { get; set; }
            public List<string> TechStack { get; set; }
            public string ImageUrl { get; set; }
        }

        [HttpGet("projects")]
        public ActionResult<IEnumerable<Project>> GetProjects()
        {
            var projects = new List<Project>
            {
                new Project 
                { 
                    Id = 1, 
                    Title = "Enterprise Inventory System", 
                    Description = "Full-scale inventory management with ASP.NET Core and AngularJS.",
                    TechStack = new List<string> { "ASP.NET Core", "MSSQL", "AngularJS" },
                    ImageUrl = "https://images.unsplash.com/photo-1540350394557-8d14678e7f91"
                },
                new Project 
                { 
                    Id = 2, 
                    Title = "Healthcare Portal", 
                    Description = "Patient management utilizing jQuery AJAX.",
                    TechStack = new List<string> { "Web API", "jQuery", "AJAX" },
                    ImageUrl = "https://images.unsplash.com/photo-1576091160550-217359f4ecf8"
                }
            };

            return Ok(projects);
        }

        [HttpPost("contact")]
        public IActionResult SendMessage([FromBody] dynamic contactData)
        {
            // Logic to handle professional contact form submission
            // e.g., Send email via SendGrid or save to MSSQL database using EF Core
            
            if (contactData == null) return BadRequest("Invalid contact data.");
            
            return Ok(new { status = "success", message = "Message received successfully!" });
        }
    }
}
