from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import EmployeeViewSet, JobViewSet, CandidateViewSet, ApplicationViewSet, LeaveRequestViewSet, NotificationViewSet

router = DefaultRouter()
router.register(r'employees', EmployeeViewSet)
router.register(r'jobs', JobViewSet)
router.register(r'candidates', CandidateViewSet)
router.register(r'applications', ApplicationViewSet)
router.register(r'leaves', LeaveRequestViewSet)
router.register(r'notifications', NotificationViewSet)

urlpatterns = [
    path('', include(router.urls)),
]
