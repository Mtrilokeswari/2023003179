const weights = {
  Placement: 3,
  Result: 2,
  Event: 1,
};

export const getPriorityNotifications = (
  notifications,
  limit = 10
) => {
  return [...notifications]
    .sort((a, b) => {
      const typeA = a.Type || a.type;
      const typeB = b.Type || b.type;

      const wa = weights[typeA] || 0;
      const wb = weights[typeB] || 0;

      if (wa !== wb) {
        return wb - wa;
      }

      const timeA = new Date(
        a.Timestamp || a.timestamp
      );

      const timeB = new Date(
        b.Timestamp || b.timestamp
      );

      return timeB - timeA;
    })
    .slice(0, limit);
};