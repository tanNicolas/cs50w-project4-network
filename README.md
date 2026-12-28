# CS50W Project 4 — Network

A social network built with Django and Bootstrap 4 as part of
[CS50's Web Programming with Python and JavaScript](https://cs50.harvard.edu/web/).
Users can register, log in, write short posts, follow other users, browse a
following feed, like/unlike posts, and edit their own posts.  
You can visit a hosted version on AWS Lightsail [here](https://django-network.xvj2pe3jhppsc.us-east-1.cs.amazonlightsail.com/).

> **Specification:** <https://cs50.harvard.edu/web/projects/4/network/>

## Demo

A video is **required** by the course

[![Project3](https://img.youtube.com/vi/mGDJ24aGXvA/0.jpg)](https://www.youtube.com/watch?v=mGDJ24aGXvA)

## Features

- **Auth** — register, log in, log out; Django sessions and password hashing.
- **All Posts** (`/`) — reverse chronological feed of every post, paginated
  10 posts per page. Authenticated users get a form to create new posts
  (max 140 characters); a confirmation message is shown after posting.
- **Profile Page** (`/profile/<username>`) — username, number of followers and
  following, and the user's posts in reverse chronological order. Logged-in
  users can follow/unfollow any other user.
- **Following Page** (`/following`) — reverse chronological feed of posts from
  users the current user follows (login required).
- **Pagination** — 10 posts per page with previous/next links on the all-posts,
  profile and following pages.
- **Edit Post** — authors can edit their own posts inline; the edit is saved
  through `fetch` and persisted to the database.
- **Like / Unlike** — logged-in users can toggle likes on posts; the heart icon
  and like count update immediately and the change is saved via `fetch`.
- **Comments** — placeholder UI only (not implemented).

## Routes

| URL                   | Method   | Purpose                                                |
| --------------------- | -------- | ------------------------------------------------------ |
| `/`                   | GET/POST | All posts (paginated) / create a new post              |
| `/login` · `/logout`  | GET/POST | Authentication                                         |
| `/register`           | GET/POST | Create an account                                      |
| `/profile/<username>` | GET      | User profile, follower counts and posts                |
| `/following`          | GET      | Posts from followed users (login required)             |
| `/update-likes`       | POST     | Toggle like on a post (JSON body, login required)      |
| `/follow-unfollow`    | POST     | Toggle follow on a profile (JSON body, login required) |
| `/edit-post`          | POST     | Edit an owned post (JSON body, login required)         |
| `/admin/`             | GET      | Django admin                                           |

## Files

| Path                                  | Purpose                                                                                      |
| ------------------------------------- | -------------------------------------------------------------------------------------------- |
| `project4/`                           | Project settings, root URLs, WSGI/ASGI                                                       |
| `network/models.py`                   | `User` (self-referential `following` M2M), `Post`, `Comment`                                 |
| `network/views.py`                    | Auth views, feeds, profiles, follow and post JSON endpoints                                  |
| `network/urls.py`                     | URL configuration of the `network` app                                                       |
| `network/templates/network/`          | `layout.html`, `index.html`, `profile.html`, `following.html`, `login.html`, `register.html` |
| `network/static/network/`             | `network.js`, `styles.css`, favicon and images                                               |
| `network/migrations/`                 | Database migrations                                                                          |
| `network/admin.py`                    | Admin registration                                                                           |
| `Dockerfile`                          | Production image: migrate + gunicorn on port 8000                                            |
| `requirements.txt` / `pyproject.toml` | Dependencies (Django, gunicorn, whitenoise, dotenv)                                          |
| `uv.lock`                             | Locked dependency versions for uv                                                            |
| `db.sqlite3`                          | SQLite database                                                                              |

## Usage

With [uv](https://docs.astral.sh/uv/):

```bash
uv sync
uv run python manage.py migrate
uv run python manage.py collectstatic --noinput
uv run python manage.py runserver
```

Or with pip:

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py collectstatic --noinput
python manage.py runserver
```

Or with Docker:

```bash
docker build -t django-network .
docker run --env-file .env -p 8000:8000 django-network
```

`DJANGO_SECRET_KEY` is read from `.env` (falls back to `placeholder`). Create an
admin account with `python manage.py createsuperuser`.

Then visit <http://localhost:8000>.

## Specification checklist

- [x] **New Post** — logged-in users can create text posts (max 140 chars)
      from the all-posts page.
- [x] **All Posts** — every post in reverse chronological order with author,
      content, timestamp and like count.
- [x] **Profile Page** — username, followers/following counts, follow/unfollow
      button and the user's posts.
- [x] **Follow / Unfollow** — toggle following another user via `fetch`; the
      following page shows only followed users' posts.
- [x] **Pagination** — 10 posts per page with previous/next navigation.
- [x] **Edit Post** — authors edit their own posts inline via `fetch`; edits
      persist in the database.
- [x] **Like / Unlike** — toggle likes via `fetch` with immediate UI feedback.
- [x] **Aesthetics** — Bootstrap 4 plus custom stylesheet, shared layout and
      responsive boxed post cards.
