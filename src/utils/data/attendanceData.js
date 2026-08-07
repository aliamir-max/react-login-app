const attendanceColumns = [
  { field: "name", label: "Employee" },
  { field: "checkIn", label: "Check In" },
  { field: "checkOut", label: "Check Out" },
  { field: "workingHours", label: "Working Hrs" },
  { field: "breakTime", label: "Break Time" },
  { field: "extraHours", label: "Extra Hrs" },
  { field: "status", label: "Status" },
];

const attendanceData = [
  {
    name: "Syed Mahmudul Hasan",
    role: "Flutter Developer",
    checkIn: "09:36",
    checkOut: "18:55",
    workingHours: "09h 02min",
    breakTime: "45min",
    extraHours: "+1h 30min",
    status: "Late",
  },
  {
    name: "Kamrul Hasan",
    role: "Backend Developer",
    checkIn: "09:00",
    checkOut: "18:30",
    workingHours: "09h 30min",
    breakTime: "1hr 05min",
    extraHours: "---",
    status: "In time",
  },
  {
    name: "Arfan Roky",
    role: "Front End Developer",
    checkIn: "09:36",
    checkOut: "18:55",
    workingHours: "09h 02min",
    breakTime: "30min",
    extraHours: "---",
    status: "In time",
  },
  {
    name: "Afsan Rahmatullah",
    role: "Full Stack Developer",
    checkIn: "09:10",
    checkOut: "16:55",
    workingHours: "09h 02min",
    breakTime: "45min",
    extraHours: "---",
    status: "In time",
  },
  {
    name: "Wasif Zaman Omee",
    role: "Full Stack Developer",
    checkIn: "09:36",
    checkOut: "18:55",
    workingHours: "09h 02min",
    breakTime: "45min",
    extraHours: "+1h 45min",
    status: "In time",
  },
];

export { attendanceColumns };
export default attendanceData;