import axios from "axios";

const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJlc3dhcmltaXJpeWFsYTE5OUBnbWFpbC5jb20iLCJleHAiOjE3ODA4MTYwMDIsImlhdCI6MTc4MDgxNTEwMiwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6ImU2YjczNTllLWZhNjAtNDJjMC04MGVlLTVmOWQ2ZjljOWQyMSIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6ImVzd2FyIiwic3ViIjoiZjYyYjVjYmItYjY3OC00MjZlLWE3ZWEtODUyY2RkMDU0MTRhIn0sImVtYWlsIjoiZXN3YXJpbWlyaXlhbGExOTlAZ21haWwuY29tIiwibmFtZSI6ImVzd2FyIiwicm9sbE5vIjoiMjAyMzAwMzE3OSIsImFjY2Vzc0NvZGUiOiJ3Z0t0Z1oiLCJjbGllbnRJRCI6ImY2MmI1Y2JiLWI2NzgtNDI2ZS1hN2VhLTg1MmNkZDA1NDE0YSIsImNsaWVudFNlY3JldCI6IlBEdWNDQlFla0ZVQlFzZEQifQ.Ido8xvpwbLuP_mE0_4Nc9G7QEX5TB0vlp2H88zU3KQQ";

export const getNotifications = async (
  page = 1,
  limit = 10
) => {
  const response = await axios.get(
    `http://4.224.186.213/evaluation-service/notifications?page=${page}&limit=${limit}`,
    {
      headers: {
        Authorization: `Bearer ${TOKEN}`,
      },
    }
  );

  console.log("API Response:", response.data);

  return response.data.notifications || [];
};