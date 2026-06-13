from django.contrib import admin
from api.models import RecipeModel,ReviewModel

# Register your models here.

admin.site.register(ReviewModel)
admin.site.register(RecipeModel)
