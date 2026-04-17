function updateTime() {
  const timeEl = document.getElementById('current-time');
  if (timeEl) {
    timeEl.textContent = Date.now();
  }
}


setInterval(updateTime, 500);
updateTime();