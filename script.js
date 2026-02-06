// async function getData(){
//     let endpoint = 'https://jsonplaceholder.typicode.com/users';
//     const request = await fetch(endpoint);
//     const response = await request.json();
//     console.log(response[2]);
// }


// getData();

// fetch('https://jsonplaceholder.typicode.com/users')
// .then((response) => response.json())
// .then((json) => console.log(json[1].address.geo));



//---------------Specifing the GET method in the fetch method------------------------

// async function getData(){
//     let endpoint = "https://jsonplaceholder.typicode.com/users";
//     const request = await fetch(endpoint, {method : 'GET'});
//     const response = await request.json();
//     console.log(response[0]);
// }

// getData();



//--------------Specifing the POST method in the fetch method-----------------------

// async function addData(){
//     let endpoint = 'https://jsonplaceholder.typicode.com/users';
//     const request = await fetch(endpoint, {
//         method : "POST",
//         body : JSON.stringify(data),
//     });

//     const response = await request.json();
//     console.log(response);
// }

// const data = {username : "John Snow", age : 22};

// addData();


//----------------Specifing the PUT method in the fetch method----------------------

// async function UpdateData() {
//   let endpoint = 'https://jsonplaceholder.typicode.com/users/1';
//   const request = await fetch(endpoint, {
//     method: 'PUT',
//     body: JSON.stringify(data),
//   });

//   const response = await request.json();
//   console.log(response);
// }

// const data = { age: 42 }; // update the age

// UpdateData(); // call the function

//-----------------Specifing the DELETE method in the fetch methond-----------------

// async function UpdataData(){
//     let endpoint = 'https://jsonplaceholder.typicode.com/users/2';
//     const request = await fetch(endpoint, {method : "DELETE"});

//     const response = await request.json();
//     console.log(response);
// }

// UpdataData();


//-----------------Headers in REST API --------------------------------------------

// async function AddData(){
//     let endpoint = 'https://jsonplaceholder.typicode.com/users';
//     const request = await fetch(endpoint, {
//         method: 'POST',
//         body : JSON.stringify(data),
//         headers : {'Content-Type' : 'application/json'},
//     });

//     const response = await request.json();
//     console.log(response);
// }

// const data = {username : 'John Snow', age: 22}

// AddData();


//-----------------Testing the status code 200 -----------------------------------

// async function GetData() {
//   let endpoint = 'https://jsonplaceholder.typicode.com/users';
//   const request = await fetch(endpoint, { method: 'GET' },);
//   const response = await request.json();

//   console.log(request.status, response[2]);
// }

// GetData(); // call the function


//---------------Request.ok will return true if the status code is 200------------

// async function getResponse(){
//   let endpoint = 'https://jsonplaceholder.typicode.com/users';
//   const request = await fetch(endpoint, {method : "GET"});
//   const response = await request.json();

//   if(request.ok){
//     console.log(request.status);
//     console.log(response[1]);
//   }

// }

// getResponse();


//--------------Intentionally creating the error for the 404 -----------------------

// async function getResponse(){
//   let endpoint = 'https://jsonplaceholder.typicode.com/nonexisting';
//   const request = await fetch(endpoint, 
//     {
//       method : "POST",
//       body : data,
//     }
//   );

//   const response = await request.json();

//   if(request.ok){
//     console.log(request);
//   }
//   else{
//     console.log(`An error with status code ${response.status} occured`);
//   }
// }


// const data = {name : "Jhon Snow", age : 22};
// getResponse();


//---------------Handling the JSON response body by parsing-----------------------

// async function getData(){
//   let endpoint = 'https://jsonplaceholder.typicode.com/users';
//   const request = await fetch(endpoint);
//   const response = await request.json();

//   console.log(response);
// }

// getData();


//--------------Getting the headers before ahead in the request ------------------
// async function getData(){

//   let endpoint = 'https://jsonplaceholder.typicode.com/users';
//   const request = await fetch(endpoint);

//   const dataType = request.headers.get('content-type');

//   if(dataType.includes('application/json')){
//     const response = await request.json();
//     console.log(response);
//   }else{
//     console.log('We expected the data to be in json format');
//   }
// }

// getData();





//---------------------------------------------------------------------------------------------------------------

const search_form = document.querySelector('.header_form');

search_form.addEventListener('submit', (event) =>{
    event.preventDefault();

    const value = document.querySelector('#search').value;
    
    search_Ip_Address(value);
});


async function search_Ip_Address(ip_address){

    const request = await fetch(
        `http://ip-api.com/json/${ip_address}?fields=status,message,continent,continentCode,country,countryCode,region,regionName,city,district,zip,lat,lon,timezone,isp,org,as,query`
    );

    const response = await request.json();

    const {country, query, isp, timezone, city, lat, lon, region} = response;

    update_ui(query, city, timezone, isp);

    if(map !== undefined && map !== null){
        map.remove();
    }
    create_map(lat, lon, country, region)
}

function update_ui(ip_address, location, timezone, isp){
    const address = document.querySelector('.address');
    const city = document.querySelector('.location');
    const utc = document.querySelector('.utc');
    const isprovider = document.querySelector('.isp');

    address.textContent = ip_address;
    city.textContent = location;
    utc.textContent = 'UTC' + timezone;
    isprovider.textContent = isp;
}

let map;

function create_map(lat, lng, country, region){
    map = L.map('map').setView([lat, lng], 14);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 20,
        attribution:
        '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(map);

    L.marker([lat, lng])
    .addTo(map)
    .bindPopup(`${region}, ${country}`)
    .openPopup();
}