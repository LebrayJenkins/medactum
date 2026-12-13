# MedCommands RP

MedCommands RP is a web-based command library designed for
medical roleplay in FiveM.

The application provides quick access to reusable roleplay
commands, allowing users to focus on their roleplay instead
of repeatedly typing commands during active scenarios.

## Project Status

Currently in active development.

The core functionality has been implemented and manually tested.
Further improvements to content, design and user experience
are planned before the first official release.

## Features

- Categorized command library
- Real-time search
- Category filtering
- One-click clipboard copying
- Favorite commands
- Custom command creation
- Command editing and deletion
- Deletion confirmation
- Form validation
- Persistent local storage
- JSON backup export and import
- Backup data validation
- Automatic feedback messages
- Responsive dark-themed interface
- Keyboard navigation and accessibility features

## Technologies

- React
- TypeScript
- Vite
- HTML
- CSS
- ESLint
- Web Storage API
- Clipboard API
- File API
- Git and GitHub

## Project Structure

```text
src/
├── components/
│   ├── BackupManager.tsx
│   ├── CommandCard.tsx
│   ├── CommandForm.tsx
│   ├── CommandList.tsx
│   ├── Header.tsx
│   └── Sidebar.tsx
├── data/
│   ├── categories.ts
│   └── commands.ts
├── types/
│   ├── backup.ts
│   └── command.ts
├── utils/
│   ├── backup.ts
│   ├── clipboard.ts
│   └── storage.ts
├── App.tsx
├── App.css
├── index.css
└── main.tsx
```

## Getting Started

Clone the repository:

```bash
git clone https://github.com/LebrayJenkins/medcommands-rp.git
```

Navigate to the project directory:

```bash
cd medcommands-rp
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the application at:

http://localhost:3000

## Code Quality

Run ESLint:

```bash
npm run lint
```

Create a production build:

```bash
npm run build
```

## Data Storage and Backups

Commands and favorites are automatically stored locally
in the user's browser.

Users can export their entire command library as a
versioned JSON backup file and restore it when needed.

Imported backups are validated before replacing
existing data.

Clearing browser site data may remove locally stored
information. Regular backup exports are recommended.

No user account or backend server is currently required.

## Roadmap

### Phase 1 - Project Foundation

- [x] React and TypeScript setup
- [x] Git and GitHub setup
- [x] Component-based architecture
- [x] Initial interface and theme

### Phase 2 - Core Functionality

- [x] Dynamic command library
- [x] Category filtering
- [x] Real-time search
- [x] Clipboard functionality
- [x] Favorite commands
- [x] Custom command creation
- [x] Command editing and deletion
- [x] Local storage
- [x] JSON backup export and import
- [x] Backup validation
- [x] Manual functional testing

### Phase 3 - Content and User Experience

- [ ] Optional command titles
- [ ] Automatic /me prefix
- [ ] Dedicated roleplay mode
- [ ] Evaluate icon-based management buttons
- [ ] Evaluate compact command cards
- [ ] Review command categories
- [ ] Expand the default command library
- [ ] Maintain backward compatibility with existing backups
- [ ] Handle updates to locally stored command data
- [ ] Improve accessibility and responsiveness

### Phase 4 - Release

- [ ] Final quality assurance
- [ ] Production deployment
- [ ] Release v1.0.0

## Purpose

This project is developed as a personal tool and frontend
development portfolio project.

It focuses on component-based development, state management,
TypeScript, usability, accessibility and client-side
data persistence.

## Disclaimer

MedCommands RP is intended exclusively for fictional
medical roleplay.

The application does not provide medical advice and
must not be used as guidance in real medical situations.

This is an independent project and is not affiliated
with FiveM or Rockstar Games.
