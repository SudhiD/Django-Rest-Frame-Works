from django.shortcuts import render
from rest_framework import viewsets
from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated 
from api.serializers import RecipeSerializer,ReviewSerializer
from api.models import RecipeModel,ReviewModel
from django.db.models import Q
from rest_framework.response import Response
from rest_framework import status

# Create your views here.

class RecipeViews(viewsets.ModelViewSet):
    permission_classes = [IsAuthenticated]
    queryset = RecipeModel.objects.all()
    serializer_class = RecipeSerializer

class ReviewViews(viewsets.ModelViewSet):
    permission_classes = [IsAuthenticated]
    queryset = ReviewModel.objects.all()
    serializer_class = ReviewSerializer
    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

class ReadReviewViews(APIView):
    permission_classes = [IsAuthenticated]
    def get(self,request,id):
        try:
            recipes = RecipeModel.objects.get(id=id)
        except RecipeModel.DoesNotExist:
            return Response({"error": "Recipe not found."}, status=status.HTTP_404_NOT_FOUND)
        
        reviews = ReviewModel.objects.filter(recipe=recipes)
        serializer = ReviewSerializer(reviews, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)        

class SearchRecipeViews(APIView):
    permission_classes = [IsAuthenticated]
    def get(self,request):
        query = request.GET.get('q')
        if query:
            recipes = RecipeModel.objects.filter(Q(name__icontains=query) |
                                                 Q(meal_type__icontains=query))
            serializer = RecipeSerializer(recipes, many=True)
            return Response(serializer.data, status=status.HTTP_200_OK)
        return Response({"msg": "No search query provided."}, status=status.HTTP_400_BAD_REQUEST)
     