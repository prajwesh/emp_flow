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

    # Jobs (IT and Non-IT Mix)
    JOBS = [
        # IT Jobs
        {"title":"Frontend Developer", "company_name": "Google", "department":"Engineering", "openings":2, "deadline":date.today()+timedelta(days=30), "skills":"React, TypeScript", "job_type":"Full-time", "description":"Build modern, responsive UIs using React and TypeScript for international scale. Lead large teams."},
        {"title":"Backend Engineer", "company_name": "Amazon", "department":"Engineering", "openings":1, "deadline":date.today()+timedelta(days=45), "skills":"Django, Python", "job_type":"Full-time", "description":"Design and maintain scalable REST APIs using Django for cloud infrastructure."},
        {"title":"UI/UX Designer", "company_name": "Meta", "department":"Design", "openings":1, "deadline":date.today()+timedelta(days=60), "skills":"Figma, Adobe XD", "job_type":"Full-time", "description":"Create intuitive user experiences for the next generation of social media."},
        {"title":"Data Analyst Intern", "company_name": "Microsoft", "department":"Analytics", "openings":2, "deadline":date.today()+timedelta(days=20), "skills":"SQL, Python", "job_type":"Internship", "description":"Analyze business data and build dashboards for enterprise teams."},
        {"title":"Machine Learning Intern", "company_name": "NVIDIA", "department":"Engineering", "openings":3, "deadline":date.today()+timedelta(days=15), "skills":"PyTorch, CUDA", "job_type":"Internship", "description":"Researching new AI models for GPU acceleration."},
        {"title":"Full Stack Developer", "company_name": "Netflix", "department":"Engineering", "openings":2, "deadline":date.today()+timedelta(days=18), "skills":"Node.js, React", "job_type":"Full-time", "description":"End-to-end development of microservices and streaming UI."},
        {"title":"DevOps Engineer", "company_name": "Atlassian", "department":"Engineering", "openings":1, "deadline":date.today()+timedelta(days=40), "skills":"AWS, Docker, Kubernetes", "job_type":"Full-time", "description":"Maintain and scale cloud infrastructure to ensure 99.99% uptime."},
        {"title":"Cybersecurity Analyst", "company_name": "CrowdStrike", "department":"Security", "openings":2, "deadline":date.today()+timedelta(days=22), "skills":"Network Security, CEH", "job_type":"Full-time", "description":"Monitor networks for security breaches and investigate violations."},
        
        # Non-IT Jobs
        {"title":"HR Business Partner", "company_name": "Unilever", "department":"Human Resources", "openings":2, "deadline":date.today()+timedelta(days=25), "skills":"Employee Relations, Labor Laws", "job_type":"Full-time", "description":"Drive strategic HR initiatives across consumer divisions."},
        {"title":"Marketing Executive", "company_name": "Coca-Cola", "department":"Marketing", "openings":4, "deadline":date.today()+timedelta(days=12), "skills":"SEO, Content Strategy", "job_type":"Full-time", "description":"Design innovative digital campaigns for upcoming beverage launches."},
        {"title":"Financial Analyst", "company_name": "JPMorgan Chase", "department":"Finance", "openings":3, "deadline":date.today()+timedelta(days=28), "skills":"Excel, Financial Modeling", "job_type":"Full-time", "description":"Evaluate investment opportunities and forecast market trends."},
        {"title":"Sales Manager", "company_name": "Salesforce", "department":"Sales", "openings":1, "deadline":date.today()+timedelta(days=35), "skills":"B2B Sales, CRM", "job_type":"Full-time", "description":"Lead enterprise sales accounts across the APAC region."},
        {"title":"Operations Intern", "company_name": "FedEx", "department":"Operations", "openings":5, "deadline":date.today()+timedelta(days=10), "skills":"Logistics, Supply Chain", "job_type":"Internship", "description":"Assist regional managers in daily logistics and fleet operations."},
        {"title":"Customer Support Specialist", "company_name": "Zendesk", "department":"Support", "openings":10, "deadline":date.today()+timedelta(days=15), "skills":"Communication, Zendesk Suite", "job_type":"Full-time", "description":"Resolve global customer queries and ensure client satisfaction."},
        {"title":"Content Writer Intern", "company_name": "Medium", "department":"Editorial", "openings":3, "deadline":date.today()+timedelta(days=20), "skills":"Copywriting, SEO", "job_type":"Internship", "description":"Draft engaging articles and blog posts for tech and lifestyle readers."},
    ]
    Job.objects.all().delete()
    for j in JOBS:
        Job.objects.create(**j)

    Application.objects.all().delete()
    Candidate.objects.all().delete()
    
    jobs = list(Job.objects.all())
    if jobs:
        CANDS = [
            {"name":"Priya Sharma", "email":"priya@gmail.com", "phone":"9876543210", "password":"1234"},
        ]
        candidates = []
        for c in CANDS:
            candidates.append(Candidate.objects.create(**c))
        
        c1 = candidates[0]
        
        # Create Mock Applications covering multiple statuses
        
        # 1. Interview scheduled
        Application.objects.create(candidate=c1, job=jobs[0], status="Interview", assessment_done=True, assessment_score=85)
        # 2. Just applied
        Application.objects.create(candidate=c1, job=jobs[1], status="Applied")
        # 3. Shortlisted
        Application.objects.create(candidate=c1, job=jobs[8], status="Shortlisted", assessment_done=True, assessment_score=92)
        # 4. Selected / Onboarding
        Application.objects.create(candidate=c1, job=jobs[3], status="Selected", assessment_done=True, interview_done=True, assessment_score=95)
        # 5. Rejected
        Application.objects.create(candidate=c1, job=jobs[4], status="Rejected", assessment_done=True, assessment_score=40)
        # 6. Another Applied
        Application.objects.create(candidate=c1, job=jobs[9], status="Applied")
        # 7. Another Interview
        Application.objects.create(candidate=c1, job=jobs[10], status="Interview")

    Notification.objects.create(title="System online.", n_type="System")
    print("Seeding complete.")

if __name__ == "__main__":
    seed()
