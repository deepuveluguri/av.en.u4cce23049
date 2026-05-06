const axios = require("axios");

const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJhdi5lbi51NGNjZTIzMDQ5QGF2LnN0dWRlbnRzLmFtcml0YS5lZHUiLCJleHAiOjE3NzgwNTk0NjAsImlhdCI6MTc3ODA1ODU2MCwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6ImNkODRjMDI0LTMzMWYtNDA2ZC1iOThkLTk3NjI2OTFiZGQ3NCIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6InZlbHVndXJpIGRlZXBhayB2ZW5rYXRhIG5hZ2EgcGF2YW4iLCJzdWIiOiI2OTA5ZDcwMy04ZjJiLTRkODMtOWMyYS0yYTdjMjY5MDYwZDMifSwiZW1haWwiOiJhdi5lbi51NGNjZTIzMDQ5QGF2LnN0dWRlbnRzLmFtcml0YS5lZHUiLCJuYW1lIjoidmVsdWd1cmkgZGVlcGFrIHZlbmthdGEgbmFnYSBwYXZhbiIsInJvbGxObyI6ImF2LmVuLnU0Y2NlMjMwNDkiLCJhY2Nlc3NDb2RlIjoiUFRCTW1RIiwiY2xpZW50SUQiOiI2OTA5ZDcwMy04ZjJiLTRkODMtOWMyYS0yYTdjMjY5MDYwZDMiLCJjbGllbnRTZWNyZXQiOiJiQ1NzWWRHRXdicFFRYm1zIn0.d9-tPTU_Yn--CSUBOK9z0TJ5N5TJtHLA3x8o-O59Oio";

async function Log(stack, level, packageName, message) {
    try {
        const response = await axios.post(
            "http://20.207.122.201/evaluation-service/logs",
            {
                stack: stack,
                level: level,
                package: packageName,
                message: message
            },
            {
                headers: {
                    Authorization: `Bearer ${TOKEN}`,
                    "Content-Type": "application/json"
                }
            }
        );

        console.log("Log created:", response.data);
    } catch (error) {
        console.log("Logging failed");
    }
}

module.exports = Log;