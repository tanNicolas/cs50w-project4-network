from django.urls import path

from . import views

urlpatterns = [
    path("", views.index, name="index"),
    path("login", views.login_view, name="login"),
    path("logout", views.logout_view, name="logout"),
    path("register", views.register, name="register"),
    path("profile/<str:username>", views.profile, name="profile"),
    path("update-likes", views.update_likes, name="update_likes"),
    path("follow-unfollow", views.follow_unfollow, name="follow_unfollow"),
    path("following", views.following, name="following"),
    path("edit-post", views.edit_post, name="edit_post"),
]
