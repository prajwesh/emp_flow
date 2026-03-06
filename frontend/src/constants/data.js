export const STAGES = ["Applied", "HR Review", "Assessment", "Interview", "Selected", "Onboarding"];

export const INIT_CANDS = [
    { id: 1, name: "Priya Sharma", role: "Frontend Developer", status: "Interview", score: 87 },
    { id: 2, name: "Rahul Mehta", role: "Backend Engineer", status: "Assessment", score: 72 },
    { id: 3, name: "Anika Patel", role: "UI/UX Designer", status: "HR Review", score: 91 },
    { id: 4, name: "Karan Singh", role: "DevOps Engineer", status: "Selected", score: 84 },
    { id: 5, name: "Sneha Rao", role: "Data Analyst", status: "Applied", score: 68 },
];

export const INIT_EMPS = [
    { id: "EMP001", name: "Arjun Kumar", dept: "Engineering", role: "Senior Developer", ctc: "18 LPA", leaves: 12, used: 4, docs: ["Offer Letter", "ID Proof"] },
    { id: "EMP002", name: "Divya Nair", dept: "Design", role: "Lead Designer", ctc: "15 LPA", leaves: 12, used: 7, docs: ["Offer Letter", "PAN Card"] },
    { id: "EMP003", name: "Vikram Joshi", dept: "HR", role: "HR Manager", ctc: "14 LPA", leaves: 12, used: 2, docs: ["Offer Letter", "Aadhar"] },
];

export const JOBS = [
    { id: 1, title: "Frontend Developer", dept: "Engineering", openings: 2, deadline: "2026-04-15", skills: "React, TypeScript", type: "Full-time", desc: "Build modern, responsive UIs using React and TypeScript. Collaborate with designers to ship pixel-perfect experiences." },
    { id: 2, title: "Backend Engineer", dept: "Engineering", openings: 1, deadline: "2026-04-20", skills: "Django, Python", type: "Full-time", desc: "Design and maintain scalable REST APIs using Django. Work with MySQL databases and cloud infrastructure." },
    { id: 3, title: "UI/UX Designer", dept: "Design", openings: 1, deadline: "2026-05-01", skills: "Figma, Adobe XD", type: "Full-time", desc: "Create intuitive user experiences from wireframes to final designs. Run user research and usability tests." },
    { id: 4, title: "Data Analyst Intern", dept: "Analytics", openings: 2, deadline: "2026-05-10", skills: "SQL, Python, Excel", type: "Internship", desc: "Analyze business data and build dashboards. Great for students looking for real-world analytics experience." },
    { id: 5, title: "DevOps Engineer", dept: "Engineering", openings: 1, deadline: "2026-05-20", skills: "Docker, AWS, CI/CD", type: "Full-time", desc: "Manage cloud infrastructure, CI/CD pipelines, and ensure 99.9% uptime across services." },
    { id: 6, title: "Product Intern", dept: "Product", openings: 2, deadline: "2026-05-25", skills: "Notion, Figma", type: "Internship", desc: "Support the product team with research, roadmap planning, and user interviews. Perfect for aspiring PMs." },
];
