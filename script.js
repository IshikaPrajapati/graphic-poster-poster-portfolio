(function() {
    let count = localStorage.getItem("visitCount");

    if (!count) {
        count = 1;
    } else {
        count = parseInt(count) + 1;
    }

    localStorage.setItem("visitCount", count);

    // Format like 0001
    document.getElementById("visitCount").innerText =
        count.toString().padStart(4, '0');
})();
