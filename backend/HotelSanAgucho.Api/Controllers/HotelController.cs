using Microsoft.AspNetCore.Mvc;

namespace HotelSanAgucho.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class HotelController : ControllerBase
{
    [HttpGet("info")]
    public IActionResult GetInfo()
    {
        return Ok(new
        {
            name = "Hotel San Agucho Village",
            subtitle = "Confort, descanso y naturaleza"
        });
    }

    [HttpGet("habitaciones")]
    public IActionResult GetHabitaciones()
    {
        var habitaciones = new[]
        {
            new
            {
                id = 1,
                title = "Habitación Deluxe",
                description = "Amplia, luminosa y con silla colgante para el descanso."
            },
            new
            {
                id = 2,
                title = "Cabaña Loft Familiar",
                description = "Dos niveles con mezzanine, comedor privado y cocina equipada."
            }
        };

        return Ok(habitaciones);
    }
}
