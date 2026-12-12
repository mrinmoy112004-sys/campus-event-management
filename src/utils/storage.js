
const EVENTS = "campus_events";
const REGISTRATIONS = "campus_registrations";
const USER = "campus_user";

// Get all events
export function getEvents() {
  return JSON.parse(localStorage.getItem(EVENTS)) || [
    {
      id: "1",
      title: "Annual Tech Fest",
      category: "Technology",
      date: "2027-01-18",
      time: "10:00 AM",
      venue: "Main Auditorium",
      description: "Join us for an exciting technology festival with coding competitions, project exhibitions and technical presentations.",
      organizer: "Computer Applications Department"
    },
    {
      id: "2",
      title: "Cultural Night",
      category: "Cultural",
      date: "2027-01-22",
      time: "5:00 PM",
      venue: "Open Air Theatre",
      description: "Enjoy music, dance, drama and amazing performances by students.",
      organizer: "Cultural Committee"
    },
    {
      id: "3",
      title: "Football Tournament",
      category: "Sports",
      date: "2027-02-03",
      time: "9:00 AM",
      venue: "College Ground",
      description: "Participate in or support the teams competing in our annual football tournament.",
      organizer: "Sports Committee"
    },
    {
      id: "4",
      title: "Web Development Workshop",
      category: "Workshop",
      date: "2027-02-10",
      time: "11:00 AM",
      venue: "Seminar Hall",
      description: "Learn the fundamentals of modern web development through practical activities.",
      organizer: "Innovation Cell"
    }
  ];
}

// Save events
export function saveEvents(events) {
  localStorage.setItem(EVENTS, JSON.stringify(events));
}

// Get registrations
export function getRegistrations() {
  return JSON.parse(localStorage.getItem(REGISTRATIONS)) || [];
}

// Save registrations
export function saveRegistrations(data) {
  localStorage.setItem(REGISTRATIONS, JSON.stringify(data));
}

// Get logged-in user
export function getUser() {
  return JSON.parse(localStorage.getItem(USER));
}

// Save user
export function saveUser(user) {
  localStorage.setItem(USER, JSON.stringify(user));
}
