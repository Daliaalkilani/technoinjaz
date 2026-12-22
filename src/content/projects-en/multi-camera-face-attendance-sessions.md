# University Face Attendance System with Four Cameras

In a large university it is not enough to know a student's name. The system must know **whether they are enrolled in this subject, hall and session**. This application organizes those links, then uses up to four cameras at once to record attendance.

That sets it apart from a one-camera attendance app. Session and hall management is the center, and face recognition is one part of the cycle.

## Project Facts

| Item | Details |
|---|---|
| Project type | Desktop attendance management application |
| Field | University administration and computer vision |
| Project status | Implemented app with management, attendance and report modules |
| Techno Enjaz role | Technical support and assistance to the students during project development |
| Core technologies | Python, CustomTkinter, OpenCV, YOLOv8, DeepFace, MediaPipe, SQLite |
| Outputs | Four cameras, sessions, spoof detection, Excel reports |

## The Problem

Calling names uses lecture time, and signature sheets let students sign for someone absent. In large halls, one camera cannot see every entrance or row.

## Techno Enjaz's Role

The project was carried out academically by the students, with **technical assistance and support from Techno Enjaz during development**. It is shown among the office's work as an example of its support for systems that link face recognition to hall and subject management.

## Setting Up the University

1. Add majors, years and subjects.
2. Define halls.
3. Add students and their photos.
4. Assign students to subjects.
5. Create a session linking subject and hall.

![Setting up a session by hall and subject](/images/projects/body/multi-camera-face-attendance-sessions-1.webp "Each session links a hall, subject and student list — Source: project documentation")

## During the Lecture

1. OpenCV receives the camera streams.
2. The system analyzes one frame out of several to reduce load.
3. YOLOv8 detects faces.
4. DeepFace compares each face embedding with enrolled students.
5. MediaPipe checks for signs of life to limit the use of photos.
6. The student is recorded once in the session.

Cameras and analysis use separate threads and processes so the interface does not freeze.

## One Camera or Four?

| Situation | Suitable choice |
|---|---|
| Small hall with one entrance | One camera at the door |
| Two entrances | One camera for each |
| Wide hall | Two or more angles after a coverage test |
| Several halls | A processing computer sized for all streams |

## Reports

The app shows past sessions and daily attendance, and exports an **Excel** file for review or records.

![Past session reports with export](/images/projects/body/multi-camera-face-attendance-sessions-2.webp "Completed sessions can be reviewed and exported to Excel — Source: project documentation")

## Documented Results

The project implements data management, sessions, live recognition and reports. It publishes no numerical accuracy or test of four cameras in a crowded hall.

## Limitations of the Current Version

- Lighting, angle and covered faces affect results.
- Liveness checks reduce spoofing but cannot prevent it completely.
- Face data is sensitive and needs consent, protection and an alternative way to attend.

## Possible Future Development

The system could connect to university records, add teacher permissions and measure accuracy with varied groups of students.

To go deeper, read [the face recognition attendance guide](/en/articles/face-recognition-attendance-system).

## Planning a Similar System?

Do you need a face recognition attendance system? The **Techno Enjaz office** works from Syria with clients and students in Saudi Arabia and the Gulf, and can review your idea and suggest a realistic scope. Get in touch to discuss the requirements.
