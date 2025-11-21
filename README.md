# Belize Tourism Arrivals Visualization Project

This project presents an interactive line chart built with **D3.js** that visualizes the annual number of international tourist arrivals to Belize.

## Dataset

The data comes from the **World Bank API** using the indicator `ST.INT.ARVL` (_International tourism, number of arrivals_). The data was queried for Belize using the country code `BLZ` to retrieve yearly arrival counts.

### World Bank API Details

The World Bank provides a free, public API for accessing development indicators. The data for this project was retrieved using:

- **API Base URL**: `https://api.worldbank.org/v2/`
- **Indicator Code**: `ST.INT.ARVL` (International tourism, number of arrivals)
- **Country Code**: `BLZ` (Belize)
- **API Endpoint Format**:
  ```
  https://api.worldbank.org/v2/country/BLZ/indicator/ST.INT.ARVL?format=json&date=1995:2020
  ```

The API returns JSON data with yearly values for the specified date range. The data was then processed and exported to CSV format for use in this visualization.

The processed data covers the years 1995–2020.

For more information about the World Bank API, visit: [https://datahelpdesk.worldbank.org/knowledgebase/articles/889392](https://datahelpdesk.worldbank.org/knowledgebase/articles/889392)

## Files

| File                          | Description                                                                                                                                                                           |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `index.html`                  | The main HTML file that loads D3.js from the official CDN and references external CSS and JavaScript files. Opening this file in a modern web browser will display the visualization. |
| `styles.css`                  | External stylesheet containing all CSS styles for the page, including chart container, tooltip, and line/dot styling.                                                                 |
| `script.js`                   | External JavaScript file containing all the D3.js code for creating and rendering the interactive line chart.                                                                         |
| `belize_tourism_arrivals.csv` | The cleaned dataset used by the chart. It contains two columns: `year` and `arrivals`.                                                                                                |
| `README.md`                   | This documentation file.                                                                                                                                                              |

## Running the project

1. **Download or clone** the project directory and ensure that `index.html`, `styles.css`, `script.js`, and `belize_tourism_arrivals.csv` remain in the same folder.
2. **Open `index.html`** in a web browser. The page will load D3.js from the CDN and read the CSV file locally.
3. **Explore the chart** by hovering over the data points to reveal tooltips that display the exact year and number of arrivals. The line animation draws the trend over time, and the axes adjust to the size of the container for a responsive experience.

## Data Source

**World Bank Open Data API**  
_International tourism, number of arrivals (ST.INT.ARVL)_ – Belize, 1995–2020

- **API Documentation**: [World Bank Data API](https://datahelpdesk.worldbank.org/knowledgebase/articles/889392)
- **Indicator**: `ST.INT.ARVL` (International tourism, number of arrivals)
- **Country**: Belize (`BLZ`)
- **Data Retrieved**: Via World Bank API v2
