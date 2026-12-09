import express from "express";

const router = express.Router();

//CRUD (No hay delete jeje)
router.get("/:ip", async (req, res, next) => {
  try {
    const { ip } = req.params;
    const returnResponse = {  
      continent: "Unknown Region",
      country_name: "Unknown Country",
      region: "Unknown City",
      city: "Unknown City",
    }
    return res.status(200).json({status: 200, response: returnResponse})

    

    // CODIGO VIEJO, ACTUALMENTE NO SE USA GRACIAS A DIOS (trajo muchos problemas y errores)
    /*
    const fetchRequest = await fetch(`https://ipapi.co/${ip}/json`, {
      headers: {
        "Content-Type": "application/json",
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/138.0.0.0 Safari/537.36"
      }
    });
    const json = await fetchRequest.json()
    const response = {
      country_name: json.country_name,
      region: json.region,
      city: json.city
    }
    console.log(json)
    return res.status(200).json({status: 200, response})*/

  } catch (err) {
    console.log(err);
    const statusCode = err.statusCode || 500;
    return res.status(statusCode).json(
      err.details || {
        success: false,
        status: statusCode,
      }
    );
  }
});

export default router;
