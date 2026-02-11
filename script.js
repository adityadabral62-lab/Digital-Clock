function updateClock() {
    const now = new Date();

    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    const formattedTime =
        String(hours).padStart(2, "0") + ":" +
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");

    const formattedDate = now.toDateString();

    document.getElementById("time").textContent = formattedTime;
    document.getElementById("date").textContent = formattedDate;
}

setInterval(updateClock, 1000);
updateClock();
