const axios = require("axios");

const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJncmFuZGhpbW9oYW5hdmVua2F0YXNhaXN1cnlhLjIzLmNzbUBhbml0cy5lZHUuaW4iLCJleHAiOjE3ODIyMDAyNzAsImlhdCI6MTc4MjE5OTM3MCwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6IjNmMDBjZDZjLTRjMzMtNDk1ZS1hNzEyLTJiN2ZiMjRmZTI4ZSIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6ImdyYW5kaGkgbW9oYW5hIHZlbmthdGEgc2FpIHN1cnlhIiwic3ViIjoiNDliY2UxMTAtNGU0Yy00ZjhhLTgwY2UtNTQ0MzI5MTAyNGNkIn0sImVtYWlsIjoiZ3JhbmRoaW1vaGFuYXZlbmthdGFzYWlzdXJ5YS4yMy5jc21AYW5pdHMuZWR1LmluIiwibmFtZSI6ImdyYW5kaGkgbW9oYW5hIHZlbmthdGEgc2FpIHN1cnlhIiwicm9sbE5vIjoiYTIzMTI2NTUyMTQ4IiwiYWNjZXNzQ29kZSI6Ik1UcXhhciIsImNsaWVudElEIjoiNDliY2UxMTAtNGU0Yy00ZjhhLTgwY2UtNTQ0MzI5MTAyNGNkIiwiY2xpZW50U2VjcmV0IjoiU0poZXNoTkdLWFpDWlRKZSJ9.aKsSY1VFyD8MnPsH7DRD4yJ65rqdD1Ty8gOpzmXSvYo";

console.log("Vehicle Scheduler Service Started");

async function getVehicleSchedule() {
  try {
    const headers = {
      Authorization: `Bearer ${TOKEN}`,
      "Content-Type": "application/json"
    };

    const depots = await axios.get(
      "http://4.224.186.213/evaluation-service/depots",
      { headers }
    );

    console.log("Depots:");
    console.log(depots.data);

    const vehicles = await axios.get(
        "http://4.224.186.213/evaluation-service/vehicles",
        { headers }
    );

console.log("Vehicles:");
console.log(vehicles.data);

  } catch (error) {
    console.log(error.response?.data || error.message);
  }
}

getVehicleSchedule();