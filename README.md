# Simple Hospital Department Information Application

| | |
|---|---|
| **Name** | Abhinav Gogoi |
| **Registration Number** | 24BHI10060 |
| **Persona Number** | 10 |
| **Course** | Healthcare App Development (Practical / Lab Work) |

## Aim

Develop a simple mobile application that displays a list of hospital departments (Cardiology, Neurology, Orthopaedics and Dermatology) and shows the basic information of a department when it is selected.

## Screenshots

| Department list | Department details |
|:---:|:---:|
| <img src="screenshots/department-list.jpg" width="260" alt="List of hospital departments"> | <img src="screenshots/department-details.jpg" width="260" alt="Cardiology department details"> |

## Features

- A home screen that lists four hospital departments, each with its own icon and colour.
- Tapping a department opens a details screen with:
  - a short description of the department
  - Head of Department, location, OPD timings and contact extension
  - services offered
- A **Back** button that returns to the department list.
- The student's name, registration number and persona number are shown at the top of every screen.

## Tech Stack

- [React Native](https://reactnative.dev/) 0.88
- [Expo](https://expo.dev/) SDK 58
- JavaScript

The app is built with core React Native components only (`FlatList`, `ScrollView`, `TouchableOpacity`, `StyleSheet`), and uses `useState` to switch between the list and details screens.

## Project Structure

```
.
├── App.js            # The whole application: department data, list screen, details screen, styles
├── index.js          # Expo entry point (registers App)
├── app.json          # Expo app configuration (name, icons, orientation)
├── package.json      # Dependencies and npm scripts
├── assets/           # App icons and splash image
├── screenshots/      # Screenshots used in this README
└── start-app.ps1     # Helper script to start the app on Windows with Node 22
```

## How to Run

### Requirements

- [Node.js](https://nodejs.org/) **22.13 or newer**
- The **Expo Go** app on an Android or iOS phone (from the Play Store or App Store)

### Steps

1. Clone the repository and install dependencies:

   ```bash
   git clone https://github.com/Insanesocks/Simple-Hospital-Department-Information-Application.git
   cd Simple-Hospital-Department-Information-Application
   npm install
   ```

2. Start the development server:

   ```bash
   npx expo start
   ```

3. Scan the QR code shown in the terminal:
   - **Android:** open Expo Go and tap *Scan QR code*.
   - **iOS:** scan it with the Camera app.

   The phone and the computer must be on the same Wi-Fi network.
   To open the app in a web browser instead, press `w` in the terminal.

> **Windows with an older Node.js:** if Node.js is older than 22.13, run
> `powershell -ExecutionPolicy Bypass -File .\start-app.ps1`.
> It starts Expo with a temporary Node 22, so you don't need to upgrade Node.

## Departments Included

| Department | Covers |
|---|---|
| Cardiology | Heart and blood vessels |
| Neurology | Brain, spinal cord and nerves |
| Orthopaedics | Bones, joints, ligaments and muscles |
| Dermatology | Skin, hair and nails |

> The doctor names, locations, timings and extensions are sample data for demonstration only.
