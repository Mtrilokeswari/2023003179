import { useEffect, useState } from "react";
import { getNotifications } from "../api/notificationApi";
import { getPriorityNotifications }
from "../utils/priorityCalculator";

import NotificationCard
from "../components/NotificationCard";

function PriorityNotifications() {

  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    getNotifications().then((data) => {
        console.log("Priority Source Data:", data);
        
      setNotifications(
        getPriorityNotifications(data)
      );
    });
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Priority Notifications</h2>

      {notifications.map((n) => (
        <NotificationCard
          key={n.ID || n.id}
          notification={n}
        />
      ))}
    </div>
  );
}

export default PriorityNotifications;