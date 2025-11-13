from django.urls import path
from . import views
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

urlpatterns=[
#aauth
    path('signup/', views.SignUpView.as_view(), name='signup'),
    path('login/', TokenObtainPairView.as_view(), name='login'),
    path("token/refresh/", TokenRefreshView.as_view(), name='token-refresh'),
#games
    path('games/', views.GameListCreateView.as_view(), name='game-list'),
    path('games/<int:pk>/', views.GameDetailView.as_view(), name='game-detail'),


#views
    path('reviews/', views.ReviewListCreateView.as_view(), name='review-list'),
    path('reviews/<int:pk>/', views.ReviewDetailView.as_view(), name='review-detail'),

#profile
    path('profiles/<int:pk>/', views.ProfileDetailView.as_view(), name='profile-detail'),

    path('profiles/', views.ProfileListView.as_view(), name='profile-list'),
    path('me/', views.MeView.as_view(), name='me'),

    path("reviews/<int:pk>/like/", views.ReviewLikeView.as_view(), name="review-like"),
]