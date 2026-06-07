import { Card, CardContent, Typography } from "@mui/material";

function NotificationCard({ notification }) {
  const type =
    notification?.Type ??
    notification?.type ??
    "Unknown";

  const message =
    notification?.Message ??
    notification?.message ??
    "No message";

  const timestamp =
    notification?.Timestamp ??
    notification?.timestamp ??
    "";

  return (
    <Card sx={{ marginBottom: 2 }}>
      <CardContent>
        <Typography variant="h6">
          {type}
        </Typography>

        <Typography>
          {message}
        </Typography>

        <Typography variant="caption">
          {timestamp}
        </Typography>
      </CardContent>
    </Card>
  );
}

export default NotificationCard;