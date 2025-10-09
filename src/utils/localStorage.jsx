localStorage.clear();
const employees = [
  {
    id: 1,
    firstName: "Aarav",
    email: "employee1@example.com",
    password: "123",
    taskNumbers: { newTask: 1, active: 1, completed: 1, failed: 2 },
    tasks: [
      {
        taskId: 1,
        title: "Prepare Sales Report",
        description: "Compile and analyze sales data for Q3.",
        date: "2025-10-05",
        category: "Reports",
        newTask: false,
        active: false,
        completed: false,
        failed: true,
      },
      {
        taskId: 2,
        title: "Team Meeting",
        description: "Weekly sync-up with the marketing team.",
        date: "2025-10-06",
        category: "Meetings",
        newTask: false,
        active: false,
        completed: true,
        failed: true,
      },
        // {
        //   taskId: 3,
        //   title: "Update CRM Data",
        //   description: "Ensure customer records are up to date.",
        //   date: "2025-10-07",
        //   category: "Data Entry",
        //   newTask: true,
        //   active: true,
        //   completed: false,
        //   failed: true,
        // },
    ],
  },
  {
    id: 2,
    firstName: "Ishita",
    email: "employee2@example.com",
    password: "123",
    taskNumbers: { newTask: 1, active: 1, completed: 0, failed: 0 },
    tasks: [
      {
        taskId: 1,
        title: "Bug Fixing",
        description: "Resolve UI bugs reported by QA team.",
        date: "2025-10-04",
        category: "Development",
        newTask: false,
        active: true,
        completed: false,
        failed: false,
      },
      {
        taskId: 2,
        title: "Code Review",
        description: "Review code changes from peers in GitHub.",
        date: "2025-10-05",
        category: "Code",
        newTask: false,
        active: false,
        completed: true,
        failed: false,
      },
    ],
  },
  {
    id: 3,
    firstName: "Rohan",
    email: "employee3@example.com",
    password: "123",
    taskNumbers: { newTask: 1, active: 1, completed: 1, failed: 1 },
    tasks: [
      {
        taskId: 1,
        title: "Client Presentation",
        description: "Prepare slides for upcoming client demo.",
        date: "2025-10-08",
        category: "Presentation",
        newTask: true,
        active: true,
        completed: false,
        failed: false,
      },
      {
        taskId: 2,
        title: "Research Competitors",
        description: "Analyze competitors' products and pricing.",
        date: "2025-10-09",
        category: "Research",
        newTask: false,
        active: false,
        completed: true,
        failed: false,
      },
      {
        taskId: 3,
        title: "Write Documentation",
        description: "Update internal process documents.",
        date: "2025-10-10",
        category: "Documentation",
        newTask: false,
        active: false,
        completed: false,
        failed: true,
      },
    ],
  },
  {
    id: 4,
    firstName: "Sneha",
    email: "employee4@example.com",
    password: "123",
    taskNumbers: { newTask: 1, active: 1, completed: 1, failed: 0 },
    tasks: [
      {
        taskId: 1,
        title: "Database Backup",
        description: "Perform weekly backup of all databases.",
        date: "2025-10-03",
        category: "Database",
        newTask: false,
        active: false,
        completed: true,
        failed: false,
      },
      {
        taskId: 2,
        title: "Server Monitoring",
        description: "Check server health and uptime metrics.",
        date: "2025-10-05",
        category: "Maintenance",
        newTask: true,
        active: true,
        completed: false,
        failed: false,
      },
    ],
  },
  {
    id: 5,
    firstName: "Kavya",
    email: "employee5@example.com",
    password: "123",
    taskNumbers: { newTask: 1, active: 1, completed: 1, failed: 0 },
    tasks: [
      {
        taskId: 1,
        title: "Design Homepage",
        description: "Create mockups for the new homepage design.",
        date: "2025-10-06",
        category: "Design",
        newTask: true,
        active: false,
        completed: false,
        failed: false,
      },
      {
        taskId: 2,
        title: "Social Media Posts",
        description: "Plan and schedule posts for the week.",
        date: "2025-10-07",
        category: "Marketing",
        newTask: false,
        active: true,
        completed: false,
        failed: false,
      },
      {
        taskId: 3,
        title: "Campaign Analysis",
        description: "Analyze results of the latest ad campaign.",
        date: "2025-10-08",
        category: "Analytics",
        newTask: false,
        active: false,
        completed: true,
        failed: false,
      },
    ],
  },
];

const admin = [
  {
    id: 1,
    firstName: "Admin",
    email: "admin@example.com",
    password: "123",
  },
];

export const setLocalStorage = () => {
  localStorage.setItem("employees", JSON.stringify(employees));
  localStorage.setItem("admin", JSON.stringify(admin));
};

export const getLocalStorage = () => {
  const employees = JSON.parse(localStorage.getItem("employees"));
  const admin = JSON.parse(localStorage.getItem("admin"));

  return { employees, admin };
};
