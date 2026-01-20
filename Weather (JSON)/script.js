function getWeather() {
  let city = document.getElementById("city").value;
  let apiKey = "9fb9790e9017434144c5728e5c84f4d2";   // put your API key here
  let url =`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
  fetch(url)
    .then(response => response.json())
    .then(data => {

      let output = `
        City: ${data.name} <br>
        Temperature: ${data.main.temp} °C <br>
        Weather: ${data.weather[0].main}
      `;

      document.getElementById("result").innerHTML = output;

    })
    .catch(error => {
      document.getElementById("result").innerHTML = "City not found!";
    });
}