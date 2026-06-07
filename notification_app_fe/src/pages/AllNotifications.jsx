import { useEffect, useState } from "react";
import { getNotifications } from "../api/notificationApi";
import NotificationCard from "../components/NotificationCard";

function AllNotifications() {
  const [notifications, setNotifications] = useState([]);
  const [page, setPage] = useState(1);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    getNotifications(page, 10)
      .then((data) => {
       setNotifications(data);
    })
      .catch((error) => {
        console.error(error);
      });
  }, [page]);

  const filteredNotifications =
    filter === "All"
      ? notifications
      : notifications.filter(
          (notification) =>
            (notification.Type || notification.type) === filter
        );

  return (
    <div style={{ padding: "20px" }}>
      <h2>All Notifications</h2>

      {/* Filter Buttons */}
      <div style={{ marginBottom: "20px" }}>
        <button onClick={() => setFilter("All")}>
          All
        </button>

        <button
          onClick={() => setFilter("Placement")}
          style={{ marginLeft: "10px" }}
        >
          Placement
        </button>

        <button
          onClick={() => setFilter("Result")}
          style={{ marginLeft: "10px" }}
        >
          Result
        </button>

        <button
          onClick={() => setFilter("Event")}
          style={{ marginLeft: "10px" }}
        >
          Event
        </button>
      </div>

      {/* Notifications */}
      {filteredNotifications.map((notification) => (
        <NotificationCard
          key={notification.ID || notification.id}
          notification={notification}
        />
      ))}

      {/* Pagination */}
      <div
        style={{
          marginTop: "20px",
          display: "flex",
          gap: "10px",
        }}
      >
        <button
          onClick={() =>
            page > 1 && setPage(page - 1)
          }
        >
          Previous
        </button>

        <span>Page {page}</span>

        <button
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default AllNotifications;