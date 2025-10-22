from django.urls import path
from . import views

urlpatterns = [
    # User authentication
    path('users/register/', views.register_user, name='register_user'),
    path('users/login/', views.login_user, name='login_user'),
    
    # Projects
    path('projects/', views.ProjectListCreateView.as_view(), name='project_list_create'),
    path('projects/<int:pk>/', views.ProjectDetailView.as_view(), name='project_detail'),
    path('users/<int:user_id>/projects/', views.user_projects, name='user_projects'),
    
    # Files
    path('projects/<int:project_id>/files/', views.FileListCreateView.as_view(), name='file_list_create'),
    path('files/<int:pk>/', views.FileDetailView.as_view(), name='file_detail'),
    path('projects/<int:project_id>/files/', views.project_files, name='project_files'),
]
