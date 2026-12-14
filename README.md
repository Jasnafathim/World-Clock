# World Clock – Real-Time World Clock Web Application

A simple and responsive World Clock web application built using **HTML, CSS, and JavaScript**. It displays real-time clocks for multiple cities around the world and allows users to select a city to view its current time and time difference from India.

## Overview

The World Clock application helps users check the current time in different countries from a single page.

It displays clocks for London, New York, Dubai, and Tokyo. Users can also select India, London, New York, Dubai, Tokyo, or Singapore from a dropdown menu.

The application automatically updates every second using JavaScript.

## Features

- Real-time clocks for multiple cities.
- Automatic updates every second.
- Support for different time zones.
- City selection using a dropdown menu.
- Displays timezone abbreviations.
- Shows time difference compared to India.
- Responsive design for mobile and desktop.
- Modern UI with gradient background and clock cards.

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Structure of the application |
| CSS3 | Styling and responsive design |
| JavaScript | Application functionality |
| Intl.DateTimeFormat | Timezone formatting |
| JavaScript Date Object | Current date and time |
| DOM Manipulation | Dynamic clock generation and updates |

## Supported Cities

### Default Clock Display

- London – Europe/London
- New York – America/New_York
- Dubai – Asia/Dubai
- Tokyo – Asia/Tokyo

### Dropdown City Selection

- India – Asia/Kolkata
- London – Europe/London
- New York – America/New_York
- Dubai – Asia/Dubai
- Tokyo – Asia/Tokyo
- Singapore – Asia/Singapore

## How It Works

### 1. City Data

JavaScript stores city names and timezone identifiers in an array of objects.

### 2. Dynamic Clock Creation

The `forEach()` method dynamically generates clock cards for each city.

### 3. Timezone Formatting

The `Intl.DateTimeFormat()` API retrieves and formats the current time according to each city's timezone.

### 4. Time Difference Calculation

The application compares each city's displayed local time with India's local time.

### 5. Real-Time Updates

The `setInterval()` method refreshes the clock information every 1000 milliseconds (1 second).

## Screenshot

![World clock](Worldclock.png)

## Learning Outcomes

This project helped me practice:

- HTML page structure.
- CSS Grid and responsive design.
- JavaScript Date and time handling.
- Intl.DateTimeFormat API.
- DOM manipulation.
- JavaScript event listeners.
- setInterval() for real-time updates.
- Working with international time zones.

## Conclusion

Building this World Clock application was a great way to practice HTML, CSS, and JavaScript through a practical project.
It helped me understand how to work with multiple time zones, format dates and times, manipulate the DOM, and update information dynamically.
Although this is a simple project, it demonstrates how basic web technologies can be combined to create a useful real-world application.
I hope this project helps beginners understand JavaScript date and time functionality and inspires them to build more interactive web applications.

## Connect with Me
- [![LinkedIn](https://img.shields.io/badge/LinkedIn-blue?style=flat&logo=linkedin)](https://www.linkedin.com/in/jasnafathim/)
- [![Medium](https://img.shields.io/badge/Medium-black?style=flat&logo=medium)](https://medium.com/@jasnafathim/)
- [![GitHub](https://img.shields.io/badge/GitHub-black?style=flat&logo=github)](https://github.com/Jasnafathim/)
