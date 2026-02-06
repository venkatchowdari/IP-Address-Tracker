# IP Address Tracker

A simple web application that allows you to search for and track IP addresses and domains. Get detailed information about any IP address including location, timezone, ISP, and view the location on an interactive map.

## Features

- **IP Address Search** - Search for any IP address or domain name
- **Detailed Information** - View comprehensive details about the IP address:
  - IP Address
  - Location (Country, City, Region)
  - Timezone
  - ISP (Internet Service Provider)
  - And more
- **Interactive Map** - Visualize the IP address location on an OpenStreetMap powered by Leaflet
- **Responsive Design** - Works on desktop and mobile devices
- **Real-time Updates** - Get instant results as you search

## Technologies Used

- **HTML5** - Structure and markup
- **CSS3** - Styling and responsive layout
- **JavaScript (ES6+)** - Functionality and API integration
- **[Leaflet.js](https://leafletjs.com/)** - Interactive maps library
- **[ip-api.com](https://ip-api.com/)** - IP geolocation API
- **OpenStreetMap** - Map tiles

## Project Structure

```
IP Address Tracker/
├── index.html       # Main HTML file
├── style.css        # Stylesheet
├── script.js        # JavaScript functionality
└── README.md        # This file
```

## How to Use

1. Open `index.html` in your web browser
2. Enter an IP address or domain name in the search box
3. Click the search button or press Enter
4. View the results:
   - IP address details appear in the header section
   - The interactive map shows the location of the IP address

## File Descriptions

### index.html
Contains the HTML structure including:
- Search form for IP address input
- Display sections for IP details (Address, Location, Timezone, ISP)
- Map container for Leaflet integration

### style.css
Provides styling for:
- Responsive layout that works on all device sizes
- Header and search form styling
- Information display cards
- Map container styling
- Shadow effects and animations

### script.js
Implements the core functionality:
- `search_Ip_Address()` - Fetches IP information from the api-api.com API
- `create_map()` - Initializes and displays the interactive map using Leaflet
- `update_ui()` - Updates the display with IP information

## How It Works

1. User submits an IP address or domain in the search form
2. JavaScript makes an API request to ip-api.com with the search query
3. API returns detailed information about the IP address (country, city, timezone, ISP, coordinates, etc.)
4. The application updates the UI with this information
5. A Leaflet map is created/updated centered on the IP address location

## Requirements

- Modern web browser with JavaScript enabled
- Internet connection (to fetch API data and map tiles)

## API Used

**IP-API** (https://ip-api.com/)
- Free geolocation API for IP addresses
- Returns information including: country, city, timezone, ISP, coordinates, and more

## Notes

- The application uses the free tier of ip-api.com API
- Maps are powered by Leaflet and OpenStreetMap
- The map is removed and recreated when searching for a new IP address

## Future Enhancements

- Add error handling for invalid IP addresses
- Add loading indicators during API requests
- Cache search results
- Add history of searched IP addresses
- Add dark mode toggle

## License

This project is open source and available for personal and educational use.

## Resources 
https://www.freecodecamp.org/news/learn-rest-apis-javascript-project/#practical-example-how-to-build-a-web-application-with-a-public-rest-api