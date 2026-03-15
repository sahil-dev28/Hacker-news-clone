export const getTime = (range) => {
  const now = new Date();

  if (range === "24hrs")
    return (
      new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate(),
        now.getHours() - 24,
        now.getMinutes()
      ).getTime() / 1000
    );
  if (range === "week")
    return (
      new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate() - 7,
        now.getHours(),
        now.getMinutes()
      ).getTime() / 1000
    );
  if (range === "month")
    return (
      new Date(
        now.getFullYear(),
        now.getMonth() - 1,
        now.getDate(),
        now.getHours(),
        now.getMinutes()
      ).getTime() / 1000
    );
  if (range === "year")
    return (
      new Date(
        now.getFullYear() - 1,
        now.getMonth(),
        now.getDate(),
        now.getHours(),
        now.getMinutes()
      ).getTime() / 1000
    );

  return null;
};
