from django.shortcuts import render , get_object_or_404
from rest_framework import generics, permissions
from .models import Game, Review , Profile , ReviewLike
from rest_framework.filters import SearchFilter
from rest_framework.views import APIView
from rest_framework.response import Response
from django.contrib.auth.models import User
from .serializers import GameSerializer, ReviewSerializer, UserSerializer , ProfileSerializer, MeSerializer
from django.db.models import F


# Create your views here.
#####################################game
class GameListCreateView(generics.ListCreateAPIView):
    queryset =Game.objects.all()
    serializer_class =GameSerializer
    permission_classes= [permissions.IsAuthenticatedOrReadOnly]


    #################################det
class GameDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset =Game.objects.all()
    serializer_class =GameSerializer
    permission_classes= [permissions.IsAuthenticatedOrReadOnly]
##############################reviews
class ReviewListCreateView(generics.ListCreateAPIView):
    queryset =Review.objects.all()
    serializer_class =ReviewSerializer
    permission_classes= [permissions.IsAuthenticatedOrReadOnly]

    def get_queryset(self):
        qs = super().get_queryset()
        game_id = self.request.query_params.get("game")
        if game_id:
            qs =qs.filter(game_id=game_id)
        user_id = self.request.query_params.get("user")
        if user_id:
            qs =qs.filter(profile__user_id=user_id)
        return qs 

    def perform_create(self, serializer):
        profile, _ = Profile.objects.get_or_create(user=self.request.user)
        serializer.save(profile=profile)
    ######################det
class ReviewDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset =Review.objects.all()
    serializer_class =ReviewSerializer
    permission_classes= [permissions.IsAuthenticatedOrReadOnly]

    #################sign
class SignUpView(generics.CreateAPIView):
    queryset =User.objects.all()
    serializer_class =UserSerializer
    permission_classes= [permissions.AllowAny]


    ################profile
class ProfileDetailView(generics.RetrieveAPIView):
    queryset =Profile.objects.all()
    serializer_class =ProfileSerializer
    permission_classes= [permissions.AllowAny]    
    lookup_field = 'pk'

    ################userSEarch
class ProfileListView(generics.ListAPIView):
    queryset = Profile.objects.select_related('user').all()
    serializer_class = ProfileSerializer
    permission_classes = [permissions.AllowAny]
    filter_backends = [SearchFilter]
    search_fields =['user__username','id']
    
class MeView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        s = MeSerializer(request.user)
        return Response(s.data)

    def patch(self, request):
        s = MeSerializer(request.user, data=request.data, partial=True)
        s.is_valid(raise_exception=True)
        s.save()
        return Response(s.data)
    
class ReviewLikeView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request, pk):
        rv = get_object_or_404(Review, pk=pk)
        profile, _ = Profile.objects.get_or_create(user=request.user)

        like, created = ReviewLike.objects.get_or_create(review=rv, profile=profile)
        if created:
            liked= True
        else:
            like.delete()
            liked = False 
        return Response({
            "id": rv.id,
            "liked": liked,
            "likes": rv.like_set.count()
        })
         
    