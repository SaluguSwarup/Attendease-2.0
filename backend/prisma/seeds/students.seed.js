const departments = [
    "Computer Science",
    "Electronics",
    "Mechanical"
];

const names = [
    "Aarav Sharma",
    "Vivaan Gupta",
    "Aditya Verma",
    "Krishna Reddy",
    "Arjun Singh",
    "Sai Kumar",
    "Rahul Yadav",
    "Rohan Mehta",
    "Ankit Mishra",
    "Karthik Rao",
    "Harsh Patel",
    "Yash Agarwal",
    "Nikhil Jain",
    "Siddharth Das",
    "Akash Roy",
    "Abhinav Sinha",
    "Varun Nair",
    "Pranav Kulkarni",
    "Ayush Pandey",
    "Ritesh Kumar",
    "Sneha Sharma",
    "Ananya Gupta",
    "Priya Reddy",
    "Ishita Singh",
    "Diya Patel",
    "Megha Jain",
    "Aditi Verma",
    "Kavya Rao",
    "Riya Mishra",
    "Pooja Das",
    "Neha Roy",
    "Shreya Nair",
    "Tanvi Kulkarni",
    "Nandini Pandey",
    "Simran Kaur",
    "Aishwarya Kumar",
    "Muskan Gupta",
    "Khushi Sharma",
    "Vaishnavi Patel",
    "Sanjana Verma"
];

export const students = [];

let nameIndex = 0;

for (const department of departments) {

    for (let i = 1; i <= 40; i++) {

        const roll = `${department.substring(0, 3)}24${String(i).padStart(3, "0")}`;

        const name = names[nameIndex % names.length];

        students.push({

            rollNumber: roll,

            name,

            email: `${roll.toLowerCase()}@iitbhu.ac.in`,

            department,

            year: 2

        });

        nameIndex++;

    }

}