from api.models import RecipeModel,ReviewModel
from rest_framework import serializers

class RecipeSerializer(serializers.ModelSerializer):
    class Meta:
        model = RecipeModel
        fields = '__all__'

class ReviewSerializer(serializers.ModelSerializer):
    user = serializers.StringRelatedField(read_only=True)
    class Meta:
        model = ReviewModel
        fields = ['recipe','rating','comment','user']