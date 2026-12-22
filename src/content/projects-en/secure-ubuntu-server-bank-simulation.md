# Securing an Ubuntu Server for a Demo Banking Site

Many server break-ins start with something simple: a weak password or a port left open for no reason. This project applies the steps of **securing an Ubuntu server** to a virtual server hosting a demo banking site, combining access control, monitoring and automatic blocking.

The bank is fictional and was created for training. The site is not connected to real accounts or money.

## Project Facts

| Item | Details |
|---|---|
| Project type | Training environment for server hardening |
| Field | Information security and Linux administration |
| Project status | Working simulation on a virtual server, not a real bank's system |
| Techno Enjaz role | Technical support and assistance to the students during project development |
| Core technologies | Ubuntu Server, SSH, firewall, Fail2Ban, log analysis |
| Outputs | Hardened server, demo banking site, SSH control panel |

## The Problem

Administrators need remote access to a server, and attackers target that same door with constant guessing. If nobody reviews the logs, attempts can go on for days unnoticed.

## Techno Enjaz's Role

The project was carried out academically by the students, with **technical assistance and support from Techno Enjaz during development**. It is shown among the office's work as an example of its support for server setup, protection and monitoring.

## Why SSH Instead of Telnet?

| Comparison | Telnet | SSH |
|---|---|---|
| Data in transit | Plain text | Encrypted |
| Password | Can be captured on the network | Protected in transit |
| Server verification | None | Host key fingerprint |
| Suitable use | Isolated labs | Remote administration |

## Layers of Protection

1. **SSH** manages the server over an encrypted connection.
2. A **firewall** allows only the services required.
3. **Fail2Ban** reads the logs and blocks addresses that repeatedly fail to log in.
4. **Log monitoring** shows who tried to connect and when.
5. An **SSH control panel** makes connections easier to follow.

![Home page of the demo bank site](/images/projects/body/secure-ubuntu-server-bank-simulation-1.webp "The demo banking site hosted on the secured server — Source: project documentation")

## The Demo Site

The site has a home page and sample banking services, including a loan calculator. It matters to the experiment because protection decisions are tied to a service that must stay available, not to an empty server.

## The Role of AI Tools

The team compared several command-line assistants, including OpenCode with GLM-5.1, Gemini CLI, Claude Code, Codex CLI and Kilo Code. GLM-5.1 suited the project best **by the team's criteria at the time**. This is a finding for one project, not a general ranking.

## Documented Results

The server rejected incorrect login attempts, the demo site ran from the secured environment, and the panel showed SSH status. The report does not include an independent penetration test.

## Limitations of the Current Version

- It is a training environment and does not meet banking regulatory requirements.
- Fail2Ban limits repeated guessing but does not stop every kind of attack.
- There are no instant alerts for the administrator.

## Possible Future Development

The project proposes instant notifications and analyzing the application's own logs alongside system logs.

## Planning a Similar System?

If you are planning a secured server or monitoring system in Saudi Arabia, the Gulf or Syria, the **Techno Enjaz office** can help you define the requirements and build a prototype you can test. Send us your idea and we will discuss scope and next steps.
