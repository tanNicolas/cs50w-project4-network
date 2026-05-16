document.addEventListener('DOMContentLoaded', function () {
    const likes = document.querySelectorAll("a.liked, a.not-liked");
    likes.forEach(element => {
        element.addEventListener("click", function (event) {
            event.preventDefault();

            const postId = this.dataset.postId;
            const post = document.querySelector(`div#post${postId}`);

            if (this.classList.value === "liked") {
                this.textContent = "♡";
                post.querySelector("span.likes-number").textContent--;
                like(postId);
            } else {
                this.textContent = "❤︎";
                post.querySelector("span.likes-number").textContent++;
                like(postId);
            }

            this.classList.toggle("liked");
            this.classList.toggle("not-liked");
        });
    });
    const followUnfollowButton = document.querySelector("button#follow, button#unfollow");
    followUnfollowButton.addEventListener("click", function (event) {
        console.log(this.dataset);
        follow(this.dataset.profileId);
        if (this.id === "unfollow") {
            this.id = "follow";
            this.textContent = "Follow";
        }
        else {
            this.id = "unfollow";
            this.textContent = "Unfollow";
        }
    })
});

function like(postId) {
    fetch(`/like`, {
        method: 'POST',
        body: JSON.stringify({
            post_id: postId,
        })
    })
}

function follow(profileId) {
    fetch(`/follow`, {
        method: 'POST',
        body: JSON.stringify({
            profile_id: profileId
        })
    })
}