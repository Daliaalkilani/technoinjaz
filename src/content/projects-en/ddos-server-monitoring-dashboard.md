# Server Monitoring Dashboard for DDoS with AI Analysis

When a site slows suddenly, the cause may be ordinary visitor growth or a flood of malicious requests. This dashboard gathers **resource use, connections, blocked addresses and approximate locations** so an administrator sees the whole picture quickly.

The team tested it on its own server and a car showroom site built for the experiment, without targeting any real service.

## Project Facts

| Item | Details |
|---|---|
| Project type | Security monitoring dashboard |
| Field | Cybersecurity and server administration |
| Project status | Implemented on a test server and demo site |
| Techno Enjaz role | Technical support and assistance to the students during project development |
| Core technologies | Ubuntu Server, Python, Flask, SQLite, Tailwind CSS, Nginx, Fail2Ban, UFW/iptables, Kilo CLI |
| Outputs | Live metrics, map, block log, protection suggestions |

## The Problem

Metrics are scattered across log files and commands. Administrators lose time collecting them while requests climb or SSH login attempts repeat.

## Techno Enjaz's Role

The project was carried out academically by the students, with **technical assistance and support from Techno Enjaz during development**. It is shown among the office's work as an example of its support for dashboards that combine system data and speed up decisions.

## What Is a DDoS Attack?

In a **distributed denial-of-service attack**, many devices send requests or data to one service until its network or resources run out. Ordinary users cannot reach it, even if no data is stolen.

## What the Dashboard Shows

- CPU, memory, storage and network use.
- Active connections and number of attempts.
- Blocked addresses and block duration.
- A map of approximate locations.
- Dark and light modes with colors for server status.

![First version of the server dashboard with resource metrics](/images/projects/body/ddos-server-monitoring-dashboard-2.webp "The first version began with CPU, memory, storage and system status — Source: project documentation")

## Layers of Defense

| Layer | Role |
|---|---|
| UFW / iptables | Allows required ports and limits connections |
| Nginx | Sets request rates and timeouts |
| Fail2Ban | Blocks repeated attempts using logs |
| Dashboard | Gathers metrics and highlights what needs review |

![World map of attack attempts on the test server](/images/projects/body/ddos-server-monitoring-dashboard-1.webp "The map shows approximate locations of suspicious addresses — Source: project documentation")

## What the AI Assistant Does

The model analyzes server data and logs and suggests steps, but does not block anything itself. In the team's trial **GLM 5.1** was the fastest model tested, while Gemini 3.1 Pro gave more detailed explanations. This comes from a limited trial, not a benchmark.

## Documented Results

The dashboard showed attempts, blocks and resource use during a trial attack in the test environment. The report does not state the maximum traffic the server can withstand.

## Limitations of the Current Version

- One server cannot stop an attack that fills its internet link; that needs a protection provider in front of it.
- Location can mislead because of VPNs or compromised devices.
- Sensitive data must be removed from logs before sending them to a cloud model.

## Possible Future Development

Instant alerts, cloud protection services and anomaly detection could follow. The [Ubuntu server security project](/en/projects/secure-ubuntu-server-bank-simulation) covers the basic protection steps.

## Planning a Similar System?

To build a monitoring dashboard or server protection system for your organisation or academic project, contact the **Techno Enjaz office**. We discuss the need first and then propose clear stages, whether you are in Syria, Saudi Arabia or the Gulf.
