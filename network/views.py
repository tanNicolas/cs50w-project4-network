import json

from django import forms
from django.contrib import messages
from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.decorators import login_required
from django.core.paginator import Paginator
from django.db import IntegrityError
from django.http import HttpRequest, HttpResponseRedirect, JsonResponse
from django.shortcuts import render
from django.urls import reverse
from django.views.decorators.csrf import csrf_exempt

from .models import Post, User

POSTS_PER_PAGE = 10


class NewPostForm(forms.ModelForm):
    class Meta:
        model = Post
        fields = ["content"]
        labels = {"content": ""}


def index(request: HttpRequest):
    if request.method == "POST":
        new_post_form = NewPostForm(request.POST)
        if not new_post_form.is_valid():
            return render(request, "network/index.html", {"form": new_post_form})
        new_post = Post.objects.create(user=request.user, **new_post_form.cleaned_data)
        new_post.save()
        messages.add_message(request, messages.SUCCESS, "Post successfully created")
        posts = Post.objects.all().order_by("-created_at")
        paginator = Paginator(posts, POSTS_PER_PAGE)
        page_number = request.GET.get("page")
        page_obj = paginator.get_page(page_number)
        return render(
            request,
            "network/index.html",
            {"form": NewPostForm(), "page_obj": page_obj},
        )
    else:
        posts = Post.objects.all().order_by("-created_at")
        paginator = Paginator(posts, POSTS_PER_PAGE)
        page_number = request.GET.get("page")
        page_obj = paginator.get_page(page_number)
        return render(
            request,
            "network/index.html",
            {"form": NewPostForm(), "page_obj": page_obj},
        )


def login_view(request: HttpRequest):
    if request.method == "POST":

        # Attempt to sign user in
        username = request.POST["username"]
        password = request.POST["password"]
        user = authenticate(request, username=username, password=password)

        # Check if authentication successful
        if user is not None:
            login(request, user)
            return HttpResponseRedirect(reverse("index"))
        else:
            return render(
                request,
                "network/login.html",
                {"message": "Invalid username and/or password."},
            )
    else:
        return render(request, "network/login.html")


def logout_view(request: HttpRequest):
    logout(request)
    return HttpResponseRedirect(reverse("index"))


def register(request: HttpRequest):
    if request.method == "POST":
        username = request.POST["username"]
        email = request.POST["email"]

        # Ensure password matches confirmation
        password = request.POST["password"]
        confirmation = request.POST["confirmation"]
        if password != confirmation:
            return render(
                request,
                "network/register.html",
                {"message": "Passwords must match."},
            )

        # Attempt to create new user
        try:
            user = User.objects.create_user(username, email, password)
            user.save()
        except IntegrityError:
            return render(
                request,
                "network/register.html",
                {"message": "Username already taken."},
            )
        login(request, user)
        return HttpResponseRedirect(reverse("index"))
    else:
        return render(request, "network/register.html")


def profile(request: HttpRequest, username: str):
    profile_user = User.objects.get(username=username)
    posts = Post.objects.filter(user=profile_user).order_by("-created_at")
    paginator = Paginator(posts, POSTS_PER_PAGE)
    page_number = request.GET.get("page")
    page_obj = paginator.get_page(page_number)
    return render(
        request,
        "network/profile.html",
        {"page_obj": page_obj, "profile_user": profile_user},
    )


@csrf_exempt
@login_required
def update_likes(request: HttpRequest):
    user = User.objects.get(pk=request.user.pk)
    data = json.loads(request.body)
    post_id = data["post_id"]
    post = Post.objects.get(pk=post_id)
    if request.user in post.likes.all():
        post.likes.remove(user)
        action = "unlike"
    else:
        post.likes.add(user)
        action = "like"
    return JsonResponse(
        {
            "message": "success",
            "action": action,
        },
        status=200,
    )


@csrf_exempt
@login_required
def follow_unfollow(request: HttpRequest):
    user = User.objects.get(pk=request.user.pk)
    data = json.loads(request.body)
    profile_id = int(data["profile_id"])
    _profile = User.objects.get(pk=profile_id)
    if _profile in user.following.all():
        user.following.remove(_profile)
        action = "unfollow"
    else:
        user.following.add(_profile)
        action = "follow"
    return JsonResponse(
        {
            "message": "success",
            "action": action,
        },
        status=200,
    )


@login_required
def following(request: HttpRequest):
    user = User.objects.get(pk=request.user.pk)
    following = user.following.all()
    posts = Post.objects.filter(user__in=following).order_by("-created_at")
    paginator = Paginator(posts, POSTS_PER_PAGE)
    page_number = request.GET.get("page")
    page_obj = paginator.get_page(page_number)
    return render(
        request,
        "network/following.html",
        {"page_obj": page_obj},
    )


@login_required
@csrf_exempt
def edit_post(request: HttpRequest):
    data = json.loads(request.body)
    edited_post_id = int(data["post_id"])
    new_value = data["new_value"]
    post = Post.objects.get(pk=edited_post_id)
    user = User.objects.get(pk=request.user.pk)
    if post.user != user:
        return JsonResponse(
            {
                "post_id": edited_post_id,
                "new_value": new_value,
                "message": "failed",
                "action": "edit-post",
            },
            status=403,
        )
    post.content = new_value
    post.save()
    return JsonResponse(
        {
            "post_id": edited_post_id,
            "new_value": new_value,
            "message": "success",
            "action": "edit-post",
        },
        status=200,
    )
