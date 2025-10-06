function updateClock() {
    let options = {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false
    };
    
    let now = new Date().toLocaleString("en-us",options)
    document.getElementById("clock").textContent = now;
  }
  
  setInterval(updateClock, 1000);
  updateClock();
  



