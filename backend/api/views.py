from rest_framework import viewsets, status
from rest_framework.response import Response
from rest_framework.decorators import action
from .models import Employee, Job, Candidate, Application, LeaveRequest, Notification
from .serializers import *

class EmployeeViewSet(viewsets.ModelViewSet):
    queryset = Employee.objects.all()
    serializer_class = EmployeeSerializer

class JobViewSet(viewsets.ModelViewSet):
    queryset = Job.objects.all()
    serializer_class = JobSerializer

class CandidateViewSet(viewsets.ModelViewSet):
    queryset = Candidate.objects.all()
    serializer_class = CandidateSerializer

    @action(detail=False, methods=['post'], url_path='signup')
    def signup(self, request):
        name = request.data.get('name')
        email = request.data.get('email')
        passw = request.data.get('password')
        
        if Candidate.objects.filter(email=email).exists():
            return Response({'error': 'Email already exists'}, status=status.HTTP_400_BAD_REQUEST)
        
        candidate = Candidate.objects.create(name=name, email=email, password=passw)
        return Response(CandidateSerializer(candidate).data, status=status.HTTP_201_CREATED)

    @action(detail=False, methods=['post'], url_path='login')
    def login(self, request):
        email = request.data.get('email')
        passw = request.data.get('password')
        
        try:
            cand = Candidate.objects.get(email=email, password=passw)
            return Response(CandidateSerializer(cand).data)
        except Candidate.DoesNotExist:
            return Response({'error': 'Invalid credentials'}, status=status.HTTP_401_UNAUTHORIZED)

class ApplicationViewSet(viewsets.ModelViewSet):
    queryset = Application.objects.all()
    serializer_class = ApplicationSerializer

    @action(detail=False, methods=['get'])
    def track(self, request):
        candidate_id = request.query_params.get('candidate_id')
        if not candidate_id:
            return Response({'error': 'Candidate ID required'}, status=status.HTTP_400_BAD_REQUEST)
        
        apps = Application.objects.filter(candidate_id=candidate_id).order_by('-applied_at')
        return Response(ApplicationSerializer(apps, many=True).data)

    def create(self, request, *args, **kwargs):
        # We assume the frontend sends candidate_id and job_id
        candidate_id = request.data.get('candidate')
        job_id = request.data.get('job')
        
        if Application.objects.filter(candidate_id=candidate_id, job_id=job_id).exists():
            return Response({'error': 'Already applied for this job'}, status=status.HTTP_400_BAD_REQUEST)

        response = super().create(request, *args, **kwargs)
        if response.status_code == status.HTTP_201_CREATED:
            job_title = Job.objects.get(id=request.data['job']).title
            cand_name = Candidate.objects.get(id=request.data['candidate']).name
            Notification.objects.create(
                title=f"{cand_name} applied for {job_title}",
                n_type="New Application",
                metadata=request.data
            )
        return response

class LeaveRequestViewSet(viewsets.ModelViewSet):
    queryset = LeaveRequest.objects.all()
    serializer_class = LeaveRequestSerializer

class NotificationViewSet(viewsets.ModelViewSet):
    queryset = Notification.objects.all().order_by('-created_at')
    serializer_class = NotificationSerializer

    @action(detail=False, methods=['post'])
    def mark_all_read(self, request):
        Notification.objects.filter(is_read=False).update(is_read=True)
        return Response({'status': 'all read'})