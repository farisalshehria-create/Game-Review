from django.db import models
from django.contrib.auth.models import User 
from django.core.validators import MinValueValidator ,MaxValueValidator
# Create your models here.
class Profile(models.Model):
    user=models.OneToOneField(User, on_delete=models.CASCADE, related_name='profile')

    #لكل يوزر بروفايل واحد


    #           فكرة النقاط                 #
    points = models.IntegerField(default=0)
    #           بعدين                       #

    def __str__(self):
        return f"{self.user.username}"
    

class Game(models.Model):
    name = models.CharField(max_length=50,unique=True)#عشان ماتتكرر اللعبة
    company= models.CharField(max_length=50,blank=True)
    genre =models.CharField(max_length=100, blank=True)
    #img = 
    #4
    release_year = models.PositiveSmallIntegerField(null=True, blank=True)
    release_date = models.DateField(null=True, blank=True)

    def __str__(self):
        return self.name
    

class Review (models.Model):
    game= models.ForeignKey(Game, on_delete=models.CASCADE, related_name='reviews')
    profile= models.ForeignKey(Profile, on_delete=models.CASCADE, related_name='reviews')
    #التقييمات
    rating_preformance= models.PositiveSmallIntegerField(default=0 ,validators=[MinValueValidator(0), MaxValueValidator(5)])
    rating_graphice =models.PositiveSmallIntegerField(default=0, validators=[MinValueValidator(0), MaxValueValidator(5)])
    rating_glitches =models.PositiveSmallIntegerField(default=0, validators=[MinValueValidator(0), MaxValueValidator(5)])
    rating_overall=models.PositiveSmallIntegerField(validators=[MinValueValidator(0), MaxValueValidator(5)])
    comment = models.TextField(blank=True)
    created = models.DateTimeField(auto_now_add=True)
    #like
    likes = models.PositiveIntegerField(default=0)

    class Meta:
        constraints =[ models.UniqueConstraint(fields=['profile', 'game'], name='unique_review_per_user_game')]
        ordering = ['-created']
    def __str__(self):
        return f"{self.profile} -> {self.game}"
    
class ReviewLike(models.Model):
    review = models.ForeignKey(Review, on_delete=models.CASCADE, related_name='like_set')
    profile = models.ForeignKey(Profile, on_delete=models.CASCADE, related_name='like_set')

    class Meta:
        constraints = [
            models.UniqueConstraint(fields=['review', 'profile'], name='unique_review_like')
        ]
