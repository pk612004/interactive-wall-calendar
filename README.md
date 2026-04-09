# Interactive Wall Calendar Component

## Overview

This project is a responsive and interactive **Wall Calendar component** built using **Next.js (React)** and **Tailwind CSS**. The goal of the project was to take inspiration from a traditional wall calendar and translate it into a modern, user-friendly web interface with smooth interactions and clean visual design.

The component focuses purely on **frontend engineering**, including UI design, state management, accessibility, and responsiveness. All data persistence is handled on the client side using `localStorage`, as required by the challenge guidelines.

The design emphasizes simplicity, usability, and a polished user experience across both desktop and mobile devices.

---

## Key Features

### 1. Wall Calendar Aesthetic

* Dedicated hero image panel that acts as the visual anchor
* Clean monthly calendar grid layout
* Balanced spacing and typography for readability
* Premium card-style UI with subtle shadows and borders

### 2. Day Range Selection

Users can select a range of dates directly from the calendar.

* Click to select the start date
* Drag across days to select the end date
* Clear visual highlighting for:

  * Start date
  * End date
  * Dates in between

### 3. Notes for Each Date

Each date supports multiple notes.

* Add notes using the input field
* Press **Enter** to save
* Notes remain saved after refreshing the page
* Data stored using `localStorage`

### 4. Holiday Markers (Indian Holidays)

Selected Indian holidays are highlighted directly on the calendar.

Examples included:

* Republic Day
* Independence Day
* Gandhi Jayanti
* Diwali

### 5. Dark / Light Mode

Users can toggle between themes.

* Smooth visual transition
* Theme preference stored locally
* Consistent color contrast for readability

### 6. Responsive Design

The layout adapts smoothly to different screen sizes.

Desktop layout:

Image panel and calendar displayed side-by-side.

Mobile layout:

Image panel, calendar, and notes stack vertically for touch-friendly interaction.

### 7. Animated Interactions

* Hover effects on calendar cells
* Smooth transitions when selecting dates
* Calendar flip-style animation when navigating months

### 8. Keyboard Accessibility

Users can navigate the calendar using arrow keys.

* Arrow keys move between days
* Focus states are clearly visible
* Improves usability and accessibility

### 9. Accessibility Support (ARIA)

The component includes accessibility improvements such as:

* ARIA roles for calendar grid
* Screen-reader friendly labels
* Keyboard navigation support

---

## Technologies Used

* Next.js
* React
* TypeScript
* Tailwind CSS
* Framer Motion
* LocalStorage (client-side persistence)

---

## Project Structure

```
calendar-project

app/
  globals.css
  layout.tsx
  page.tsx

components/
  InteractiveWallCalendar.tsx

public/

package.json
next.config.ts
tsconfig.json
```

---

## How to Run the Project Locally

1. Clone the repository

```
git clone https://github.com/your-username/interactive-wall-calendar.git
```

2. Navigate into the project directory

```
cd interactive-wall-calendar
```

3. Install dependencies

```
npm install
```

4. Start the development server

```
npm run dev
```

5. Open the application in your browser

```
http://localhost:3000
```

---

## Design Decisions

Some choices made during development:

* Used Tailwind CSS for faster styling and consistent spacing
* Used localStorage instead of a backend, as required by the challenge
* Focused on smooth interactions and clear visual feedback
* Kept the UI minimal to match the feel of a physical wall calendar
* Ensured the component works reliably on smaller screens

---

## Possible Future Improvements

If this project were extended further, the following features could be added:

* Drag-and-drop event management
* Multiple calendar views (weekly / yearly)
* Export notes to file
* Cloud synchronization
* Custom holiday configuration

---

## Author

Prakash Kumar

B.Tech Student — Thapar University,Patiala  (Electronics and Communication Engineering)

Interested in frontend development, UI design, and building practical web applications.

---

## Live Demo

 **Live Application:**  
[Interactive Wall Calendar](https://interactive-wall-calendar-xurt.vercel.app/)

---

## Video Demonstration

A short walkthrough video demonstrating the following:

* Selecting a date range
* Adding notes
* Switching themes
* Responsive layout behavior
