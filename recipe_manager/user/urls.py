from django.urls import path,include
from user.views import RegisterView,LogOutView
from rest_framework.routers import DefaultRouter
# from rest_framework.authtoken.views  import obtain_auth_token
from rest_framework_simplejwt import views as jwt_views

router = DefaultRouter()
router.register('register', RegisterView)

urlpatterns = [
    path('',include(router.urls)),
    # path('login/', obtain_auth_token),
    path('login/',
         jwt_views.TokenObtainPairView.as_view()),
    path('token/refresh/',
         jwt_views.TokenRefreshView.as_view()),     
    path('logout/',LogOutView.as_view()),
]
