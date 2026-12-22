# Web System for Traffic Reports and Violations

A driver sees a dangerous pothole or an accident, calls, tries to describe the place, then never learns what happened. This system turns the report into **a file with a location, severity, responsible department and status that can be followed**.

It is an academic project and does not represent an official traffic service in any country.

## Project Facts

| Item | Details |
|---|---|
| Project type | Multi-role web system |
| Field | Road safety and digital services |
| Project status | Implemented academic system, not linked to an official traffic authority |
| Techno Enjaz role | Technical support and assistance to the students during project development |
| Core technologies | Laravel 12, Filament 3.3, MySQL, Leaflet, Chart.js, Gemini 3 Flash |
| Outputs | Reports, map, vehicles, violations, analytics, custom reports |

## The Problem

Reports are delayed when details are missing or they reach the wrong department. Keeping violations, vehicles and reports apart also hides the times and places where problems repeat.

## Techno Enjaz's Role

The project was carried out academically by the students, with **technical assistance and support from Techno Enjaz during development**. It is shown among the office's work as an example of its support for digital services that connect people with the responsible department.

## A Report's Path

1. The citizen describes the problem and pins the place on a map.
2. Gemini analyzes the text and suggests a type, severity and summary.
3. The system routes the report by type and location.
4. An officer reviews it and updates its status.
5. The citizen follows progress until it closes.

![AI analysis of a traffic report with a severity level](/images/projects/body/traffic-reports-violations-system-1.webp "The analysis summarizes the report and suggests a severity level to the officer — Source: project documentation")

## Three Interfaces

| User | Functions |
|---|---|
| Citizen | Vehicles, reports, violations and payment notices |
| Officer | Assigned reports, violations and analysis results |
| Administrator | Users, permissions, activity log and reports |

## Analytics

The administration panel shows average response time, resolution rate, violations by hour and trends. It also forecasts accident numbers from past data, which needs a sufficient and reliable record before informing decisions.

![Charts of violations by month and type](/images/projects/body/traffic-reports-violations-system-2.webp "The citizen dashboard summarizes violations and vehicles — Source: project documentation")

## Documented Results

The project implements reports, vehicles, violations and analytics in Arabic and English. The panels use sample data, and the report did not measure a real improvement in road response time.

## Limitations of the Current Version

- It is not connected to an official traffic database or emergency services.
- AI can misjudge severity, so the officer decides.
- Real use requires protecting location, plate and identity data.

## Possible Future Development

A mobile app, instant notifications and official integration could follow, then forecasts checked against real data.

## Planning a Similar System?

To build a reporting system or digital service for your organisation or academic project, contact the **Techno Enjaz office**. We discuss the need first and then propose clear stages, whether you are in Syria, Saudi Arabia or the Gulf.
