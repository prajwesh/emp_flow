from django.db import models

class Employee(models.Model):
    emp_id = models.CharField(max_length=20, unique=True, default="EMP001")
    name = models.CharField(max_length=100)
    department = models.CharField(max_length=100)
    role = models.CharField(max_length=100)
    ctc = models.CharField(max_length=50)
    leaves_total = models.IntegerField(default=12)
    leaves_used = models.IntegerField(default=0)
    documents = models.JSONField(default=list, blank=True)
    status = models.CharField(max_length=50, default="Active")
    
    def __str__(self):
        return f"{self.emp_id} - {self.name}"

class Job(models.Model):
    title = models.CharField(max_length=100)
    company_name = models.CharField(max_length=100, default="TalentPortal Corp")
    company_details = models.TextField(blank=True, null=True)
    department = models.CharField(max_length=100)
    openings = models.IntegerField(default=1)
    deadline = models.DateField()
    skills = models.CharField(max_length=200)
    job_type = models.CharField(max_length=50, choices=[('Full-time', 'Full-time'), ('Internship', 'Internship')])
    description = models.TextField()

    def __str__(self):
        return self.title

class Candidate(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField(unique=True)
    password = models.CharField(max_length=128, default="1234")
    phone = models.CharField(max_length=20, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name

class Application(models.Model):
    candidate = models.ForeignKey(Candidate, on_delete=models.CASCADE, related_name='applications')
    job = models.ForeignKey(Job, on_delete=models.CASCADE, related_name='applications')
    status = models.CharField(max_length=50, default="Applied")
    
    # Detailed Recruitment Tracking
    assessment_score = models.IntegerField(default=0)
    assessment_done = models.BooleanField(default=False)
    interview_done = models.BooleanField(default=False)
    docs_done = models.BooleanField(default=False)
    assignments = models.TextField(blank=True, null=True)
    
    applied_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.candidate.name} - {self.job.title}"

class LeaveRequest(models.Model):
    employee = models.ForeignKey(Employee, on_delete=models.CASCADE, related_name='leaves')
    from_date = models.DateField()
    to_date = models.DateField()
    reason = models.CharField(max_length=200)
    status = models.CharField(max_length=20, default="Pending")

    def __str__(self):
        return f"{self.employee.name} - {self.status}"

class Notification(models.Model):
    title = models.CharField(max_length=200)
    n_type = models.CharField(max_length=50) # e.g. "New Application"
    metadata = models.JSONField(null=True, blank=True)
    is_read = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title