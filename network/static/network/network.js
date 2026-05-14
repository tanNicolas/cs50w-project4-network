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
});

function like(postId) {
    fetch(`/like`, {
        method: 'POST',
        body: JSON.stringify({
            post_id: postId,
        })
    })
}