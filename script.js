function updateClock() {
  const now = new Date();
  // Format time
  let hours = now.getHours();
  const meridiem = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12;
  hours = hours.toString().padStart(2, "0");
  const minutes = now.getMinutes().toString().padStart(2, "0");
  const seconds = now.getSeconds().toString().padStart(2, "0");
  const timeString = `${hours}:${minutes}:${seconds} ${meridiem}`;

  // Format date
  const options = { year: "numeric", month: "long", day: "numeric" };
  const dateString = now.toLocaleDateString(undefined, options);

  // Update HTML content
  document.getElementById("clock").textContent = timeString;
  document.getElementById("date").textContent = dateString;
}

updateClock();
setInterval(updateClock, 1000);
