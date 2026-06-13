from django.urls import path,include
from api.views import ReadReviewViews, RecipeViews,ReviewViews,SearchRecipeViews
from rest_framework.routers import DefaultRouter

router = DefaultRouter()
router.register('recipe', RecipeViews)
router.register('review', ReviewViews)

urlpatterns = [
    path('',include(router.urls)),
    path('search/', SearchRecipeViews.as_view()),
    path('readreviews/<int:id>/', ReadReviewViews.as_view()),
]
