// In-memory simulated hospital dataset (no database in this phase).
const hospitals = [
  {
    id: 1,
    name: "City Care Hospital",
    location: { latitude: 12.9716, longitude: 77.5946 },
    departments: [
      { name: "Emergency", queueLength: 8, doctors: 3, avgTime: 15 },
      { name: "OPD", queueLength: 12, doctors: 4, avgTime: 10 },
      { name: "Pediatrics", queueLength: 5, doctors: 2, avgTime: 12 }
    ],
    history: [
      {
        timestamp: "2026-03-26T08:00:00.000Z",
        departmentName: "Emergency",
        queueLength: 6,
        doctors: 3,
        avgTime: 15
      },
      {
        timestamp: "2026-03-26T09:00:00.000Z",
        departmentName: "OPD",
        queueLength: 10,
        doctors: 4,
        avgTime: 10
      }
    ]
  },
  {
    id: 2,
    name: "Green Valley Medical Center",
    location: { latitude: 12.2958, longitude: 76.6394 },
    departments: [
      { name: "Emergency", queueLength: 4, doctors: 2, avgTime: 18 },
      { name: "OPD", queueLength: 7, doctors: 3, avgTime: 11 },
      { name: "Cardiology", queueLength: 10, doctors: 2, avgTime: 20 }
    ],
    history: [
      {
        timestamp: "2026-03-26T08:30:00.000Z",
        departmentName: "Emergency",
        queueLength: 3,
        doctors: 2,
        avgTime: 18
      },
      {
        timestamp: "2026-03-26T09:30:00.000Z",
        departmentName: "Cardiology",
        queueLength: 9,
        doctors: 2,
        avgTime: 20
      }
    ]
  },
  {
    id: 3,
    name: "Sunrise Multi-Speciality Hospital",
    location: { latitude: 13.0827, longitude: 80.2707 },
    departments: [
      { name: "Emergency", queueLength: 16, doctors: 4, avgTime: 14 },
      { name: "OPD", queueLength: 9, doctors: 3, avgTime: 9 },
      { name: "Orthopedics", queueLength: 6, doctors: 2, avgTime: 16 }
    ],
    history: [
      {
        timestamp: "2026-03-26T08:45:00.000Z",
        departmentName: "Emergency",
        queueLength: 14,
        doctors: 4,
        avgTime: 14
      },
      {
        timestamp: "2026-03-26T09:45:00.000Z",
        departmentName: "OPD",
        queueLength: 8,
        doctors: 3,
        avgTime: 9
      }
    ]
  }
];

module.exports = hospitals;
