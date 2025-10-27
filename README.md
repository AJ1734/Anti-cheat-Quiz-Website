# Quiz Website

A simple quiz management system built with HTML, CSS, and JavaScript.

## Features

### 🎮 Gamified Experience
- **Animated Dogs**: Three cute dogs watch you type during registration
- **Password Privacy**: Dogs turn away and close their eyes when you type your password
- **Avatar Selection**: Choose from 12 fun avatars (Cat, Dog, Panda, Fox, etc.)
- **Watching Entity**: A mysterious eye entity watches you during tests
- **Progress Bar**: Visual feedback on test completion
- **Animations**: Floating avatars, pulsing buttons, and smooth transitions

### 📝 Quiz Features
- **User Registration**: Users enter their name, email, registration number, and password
- **Test Selection**: Users can choose from available tests
- **Admin Panel**: Admins can create, edit, and delete tests
- **Multiple Choice Questions**: Support for single and multiple correct answers
- **Sections**: Tests can be organized into sections
- **Local Storage**: All data is stored in the browser's localStorage

### 🔒 Security & Monitoring
- **Fullscreen Mode**: Tests automatically enter fullscreen
- **Tab Switch Detection**: Detects when users switch tabs
- **Two-Strike System**: First warning, second violation = auto-submit and ban
- **User Banning**: Automatic ban after violations
- **Results Tracking**: Track normal vs. violation submissions

### 📊 Admin Features
- **View Results**: See all test results with filtering
- **Download CSV**: Export results with all user data
- **Manage Bans**: View and unban users
- **Test Management**: Create, edit, and delete tests
- **Timer Control**: Optional timer for tests (auto-submits when time expires)

## How to Use

### For Users

1. Open `index.html` in a web browser
2. Fill in your name, email, and registration number
3. Click "Continue" to see available tests
4. Select a test and answer the questions
5. Submit to see your score

### For Admins

1. Open `index.html` and click "Admin Login"
2. Default credentials:
   - Username: `admin`
   - Password: `admin123`
3. Create a new test or edit existing ones
4. **Optional**: Enable timer and set duration (in minutes)
5. Add sections and questions to your tests
6. Mark correct answers and save
7. View test results and download as CSV from "View Test Results"

## File Structure

```
quiz-website/
├── index.html              # User registration page (with animated dogs)
├── avatar-selection.html   # Avatar selection page
├── admin-login.html        # Admin login page
├── user-test-selection.html # Test selection page for users
├── admin-dashboard.html    # Admin dashboard for test management
├── admin-results.html      # View and download test results
├── test-page.html          # Test taking page (with watching entity)
├── app.js                  # Main JavaScript utilities
├── admin.js                # Admin dashboard logic
├── styles.css              # All CSS styles (with animations)
└── README.md               # This file
```

## Test Structure

Tests are stored in localStorage with the following structure:
- Each test has a name and creation date
- Tests contain sections
- Sections contain questions
- Questions have text, options, correct answers, and a flag for multiple answers

## Browser Compatibility

Works in all modern browsers (Chrome, Firefox, Safari, Edge)

## Notes

- Data is stored in browser localStorage - clearing browser data will delete all tests and results
- No server or database required
- For production use, consider implementing proper authentication and backend storage
