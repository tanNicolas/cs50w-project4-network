from django.contrib import admin
from network.models import User, Post, Comment

# Register your models here.
admin.site.register(User)

# https://docs.djangoproject.com/en/6.0/ref/contrib/admin/#django.contrib.admin.ModelAdmin.filter_horizontal
# To make easier to like/unlike in admin ui
@admin.register(Post)
class PostAdmin(admin.ModelAdmin):
    filter_horizontal = ["likes"]


@admin.register(Comment)
class CommentAdmin(admin.ModelAdmin):
    filter_horizontal = ["likes"]
