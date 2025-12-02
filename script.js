function updateClock() {
    const now=new Date();

    let hours=now.getHours();
    let minutes=now.getMinutes();
    let seconds=now.getSeconds();

    hours=formatTime(hours);
    minutes=formatTime(minutes);
    seconds=formatTime(seconds);
    const currentTime=`${hours}:${minutes}:${seconds}`;
    document.getElementById('clock').innerText=currentTime;
}

function formatTime(value) {
    return value <10 ? '0' +value:value;
}

setInterval(updateClock, 1000)
updateClock();
