let cities = [
    {
        name: "London",
        timezone: "Europe/London"
    },
    {
        name: "New York",
        timezone: "America/New_York"
    },
    {
        name: "Dubai",
        timezone: "Asia/Dubai"
    },
    {
        name: "Tokyo",
        timezone: "Asia/Tokyo"
    }
];

let clockContainer = document.getElementById("clockContainer");

let citySelect = document.getElementById("citySelect");

let selectedCity = document.getElementById("selectedCity");


// Create city cards
cities.forEach((city, index) => {

    clockContainer.innerHTML += `
        <div class="city">
            <h2>${city.name}</h2>

            <div class="time" id="time${index}"></div>

            <div class="zone" id="zone${index}"></div>

            <div class="difference" id="diff${index}"></div>
        </div>
    `;

});


// Get time in a particular timezone
function getCityTime(timezone) {

    let now = new Date();

    return new Intl.DateTimeFormat("en-GB", {
        timeZone: timezone,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false
    }).format(now);

}


// Get timezone abbreviation
function getZone(timezone) {

    let now = new Date();

    return new Intl.DateTimeFormat("en-US", {
        timeZone: timezone,
        timeZoneName: "short"
    }).formatToParts(now)
    .find(part => part.type === "timeZoneName").value;

}


// Get time difference from India
function getDifference(timezone) {

    let now = new Date();

    let indiaTime = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
    }).formatToParts(now);

    let cityTime = new Intl.DateTimeFormat("en-GB", {
        timeZone: timezone,
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
    }).formatToParts(now);

    let indiaHours = Number(indiaTime.find(p => p.type === "hour").value);
    let indiaMinutes = Number(indiaTime.find(p => p.type === "minute").value);

    let cityHours = Number(cityTime.find(p => p.type === "hour").value);
    let cityMinutes = Number(cityTime.find(p => p.type === "minute").value);

    let indiaTotal = indiaHours * 60 + indiaMinutes;
    let cityTotal = cityHours * 60 + cityMinutes;

    let difference = cityTotal - indiaTotal;

    if (difference > 720) {
        difference -= 1440;
    }

    if (difference < -720) {
        difference += 1440;
    }

    let sign = difference >= 0 ? "+" : "-";

    difference = Math.abs(difference);

    let hours = Math.floor(difference / 60);
    let minutes = difference % 60;

    return sign +
        (hours < 10 ? "0" : "") + hours + ":" +
        (minutes < 10 ? "0" : "") + minutes + " hrs";
}


// Update all clocks
function updateClocks() {

    cities.forEach((city, index) => {

        document.getElementById("time" + index).innerHTML =
            getCityTime(city.timezone);

        document.getElementById("zone" + index).innerHTML =
            getZone(city.timezone);

        document.getElementById("diff" + index).innerHTML =
            "India difference: " + getDifference(city.timezone);

    });

}


// Dropdown functionality
citySelect.addEventListener("change", function () {

    let timezone = this.value;

    if (timezone === "") {
        selectedCity.innerHTML = "Select a city to see its time";
        return;
    }

    let cityName = this.options[this.selectedIndex].text;

    let time = getCityTime(timezone);
    let zone = getZone(timezone);
    let difference = getDifference(timezone);

    selectedCity.innerHTML = `
        ${cityName}<br>
        ${time}<br>
        ${zone}<br>
        India difference: ${difference}
    `;

});


// Update every second
updateClocks();

setInterval(() => {

    updateClocks();

    if (citySelect.value !== "") {
        citySelect.dispatchEvent(new Event("change"));
    }

}, 1000);