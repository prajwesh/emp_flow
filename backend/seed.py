import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'project.settings')
django.setup()

from api.models import Employee, Job, Candidate, Application, Notification
from datetime import date, timedelta

def seed():
    # Employees
    INIT_EMPS = [
        {"emp_id":"EMP001","name":"Arjun Kumar", "department":"Engineering","role":"Senior Developer","ctc":"18 LPA","leaves_total":12,"leaves_used":4, "documents": ["Aadhar Card", "Offer Letter"]},
        {"emp_id":"EMP002","name":"Divya Nair",  "department":"Design",     "role":"Lead Designer",   "ctc":"15 LPA","leaves_total":12,"leaves_used":7, "documents": ["Offer Letter"]},
        {"emp_id":"EMP003","name":"Vikram Joshi","department":"HR",         "role":"HR Manager",      "ctc":"14 LPA","leaves_total":12,"leaves_used":2, "documents": ["ID Proof"]},
    ]
    for e in INIT_EMPS:
        Employee.objects.get_or_create(emp_id=e['emp_id'], defaults=e)

    # Jobs
    JOBS = [
        {"title":"Frontend Developer", "company_name": "Google", "department":"Engineering","openings":2,"deadline":date.today()+timedelta(days=30),"skills":"React, TypeScript", "job_type":"Full-time", "description":"Build modern, responsive UIs using React and TypeScript for international scale."},
        {"title":"Backend Engineer", "company_name": "Amazon", "department":"Engineering","openings":1,"deadline":date.today()+timedelta(days=45),"skills":"Django, Python",    "job_type":"Full-time", "description":"Design and maintain scalable REST APIs using Django for cloud infrastructure."},
        {"title":"UI/UX Designer", "company_name": "Meta", "department":"Design",     "openings":1,"deadline":date.today()+timedelta(days=60),"skills":"Figma, Adobe XD",  "job_type":"Full-time", "description":"Create intuitive user experiences for the next generation of social media."},
        {"title":"Data Analyst Intern", "company_name": "Microsoft", "department":"Analytics",  "openings":2,"deadline":date.today()+timedelta(days=20),"skills":"SQL, Python",      "job_type":"Internship","description":"Analyze business data and build dashboards for enterprise teams."},
        {"title":"Machine Learning Intern", "company_name": "NVIDIA", "department":"Engineering","openings":3,"deadline":date.today()+timedelta(days=15),"skills":"PyTorch, CUDA", "job_type":"Internship", "description":"Researching new AI models for GPU acceleration."},
        {"title":"Product Intern", "company_name": "Apple", "department":"Product", "openings":1,"deadline":date.today()+timedelta(days=25),"skills":"Management, Agile", "job_type":"Internship", "description":"Help shape the future of consumer hardware and software."},
    ]
    Job.objects.all().delete()
    for j in JOBS:
        Job.objects.create(**j)

    Application.objects.all().delete()
    Candidate.objects.all().delete()
    
    jobs = Job.objects.all()
    if jobs.exists():
        CANDS = [
            {"name":"Priya Sharma", "email":"priya@gmail.com", "phone":"9876543210", "password":"1234"},
        ]
        candidates = []
        for c in CANDS:
            candidates.append(Candidate.objects.create(**c))
        
        # Create Applications
        Application.objects.create(candidate=candidates[0], job=jobs[0], status="Interview", assessment_done=True, assessment_score=85)
        Application.objects.create(candidate=candidates[0], job=jobs[3], status="Applied")

    Notification.objects.create(title="System online.", n_type="System")
    print("Seeding complete.")

if __name__ == "__main__":
    seed()
