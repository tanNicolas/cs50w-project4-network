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
    if (followUnfollowButton != null) {
        followUnfollowButton.addEventListener("click", async function (event) {
            await follow(this.dataset.profileId);
            window.location.reload();
        })
    }
});

function like(postId) {
    fetch(`/like`, {
        method: 'POST',
        body: JSON.stringify({
            post_id: postId,
        })
    })
}

async function follow(profileId) {
    const request = await fetch(`/follow`, {
        method: 'POST',
        body: JSON.stringify({
            profile_id: profileId
        })
    })
    return await request.json();
}