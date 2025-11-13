from rest_framework import serializers
from .models import Game, Review, Profile
from django.contrib.auth.models import User

class GameSerializer(serializers.ModelSerializer):
    class Meta:
        model = Game

        fields = '__all__' 
#my rev
class ReviewMiniSerializer(serializers.ModelSerializer):
    game_name = serializers.CharField(source="game.name", read_only=True)
    class Meta:
        model =Review
        fields =['id','game_name',"rating_overall", 'rating_graphice', 'rating_preformance','comment', 'created']



class ProfileSerializer(serializers.ModelSerializer):
    user = serializers.StringRelatedField(read_only=True)

    reviews_count =serializers.SerializerMethodField()
    reviews= ReviewMiniSerializer(many=True, read_only=True)

    username = serializers.CharField(source='user.username', read_only=True)
    class Meta:
        model = Profile

        fields = ['id','username', 'user', 'reviews_count', 'reviews']

    def get_reviews_count(self,obj):
        return obj.reviews.count() 

        #############rev

class ReviewSerializer(serializers.ModelSerializer):
    author =serializers.CharField(source='profile.user.username', read_only=True)
    author_id =serializers.IntegerField(source='profile.id', read_only=True)
    likes = serializers.SerializerMethodField(read_only=True)
    class Meta:
        model = Review
        fields = '__all__'  

        read_only_fields = ['created', 'profile']
    def get_likes(self, obj):
        return obj.like_set.count()

        # <0<5
    def validate(self, attrs):

        for k in ['rating_overall', 'rating_graphice', 'rating_preformance', 'rating_glitches']:
            v = attrs.get(k, 0)
            if v < 0 or v > 5:
                raise serializers.ValidationError({k: 'must be between 0 to 5'})
        return attrs


        #sign
        
class UserSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, min_length=8)

    class Meta:
        model = User
        fields = ["id", "username", "email", "password"]

    def create(self,validated_data):
        return User.objects.create_user(
            username=validated_data["username"],
            email=validated_data.get('email', ""),
            password=validated_data["password"],
        )  

class MeSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, required=False, min_length=8)

    class Meta:
        model = User
        fields = ["id", "username", "email", "password"]

    def update(self, instance, validated_data):
        password = validated_data.pop('password', None)
        for key, value in validated_data.items():
            setattr(instance, key, value)
        if password:
            instance.set_password(password)
        instance.save()
        return instance