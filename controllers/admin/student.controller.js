export const loadStudent = (req, res) => {

    //dummy data
    const students = [
  {
    _id: "1",
    name: "Rahul Sharma",
    email: "rahul.sharma@college.edu",
    rollNo: "CSE22001",
    roomNo: "A-101",
    mealPlan: "Standard Veg",
    status: "Active",
    paymentStatus: "Paid"
  },
  {
    _id: "2",
    name: "Aman Verma",
    email: "aman.verma@college.edu",
    rollNo: "CSE22002",
    roomNo: "A-102",
    mealPlan: "Non-Veg Standard",
    status: "Active",
    paymentStatus: "Unpaid"
  },
  {
    _id: "3",
    name: "Priya Singh",
    email: "priya.singh@college.edu",
    rollNo: "ECE22015",
    roomNo: "B-201",
    mealPlan: "Standard Veg",
    status: "Suspended",
    paymentStatus: "Paid"
  },
  {
    _id: "4",
    name: "Neha Gupta",
    email: "neha.gupta@college.edu",
    rollNo: "IT22007",
    roomNo: "C-305",
    mealPlan: "Jain",
    status: "Active",
    paymentStatus: "Paid"
  },
  {
    _id: "5",
    name: "Arjun Yadav",
    email: "arjun.yadav@college.edu",
    rollNo: "ME22012",
    roomNo: "D-110",
    mealPlan: "High Protein",
    status: "Active",
    paymentStatus: "Unpaid"
  },
  {
    _id: "6",
    name: "Sneha Mishra",
    email: "sneha.mishra@college.edu",
    rollNo: "CSE22020",
    roomNo: "B-104",
    mealPlan: "Standard Veg",
    status: "Active",
    paymentStatus: "Paid"
  },
  {
    _id: "7",
    name: "Vikas Kumar",
    email: "vikas.kumar@college.edu",
    rollNo: "EEE22009",
    roomNo: "A-210",
    mealPlan: "Non-Veg Standard",
    status: "Suspended",
    paymentStatus: "Unpaid"
  },
  {
    _id: "8",
    name: "Anjali Patel",
    email: "anjali.patel@college.edu",
    rollNo: "CSE22028",
    roomNo: "C-115",
    mealPlan: "Standard Veg",
    status: "Active",
    paymentStatus: "Paid"
  },
  {
    _id: "9",
    name: "Rohit Tiwari",
    email: "rohit.tiwari@college.edu",
    rollNo: "CE22018",
    roomNo: "D-208",
    mealPlan: "Non-Veg Premium",
    status: "Active",
    paymentStatus: "Unpaid"
  },
  {
    _id: "10",
    name: "Karan Joshi",
    email: "karan.joshi@college.edu",
    rollNo: "IT22031",
    roomNo: "A-309",
    mealPlan: "Standard Veg",
    status: "Active",
    paymentStatus: "Paid"
  }
];

res.render("admin/student/list", { students });

    
}

export const loadAddStudent = (req, res) => {
    res.render("admin/student/addStudent");
}; 