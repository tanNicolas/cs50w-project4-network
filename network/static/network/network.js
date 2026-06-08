document.addEventListener("DOMContentLoaded", function () {
  // Add like and unlike event listeners
  const heartCharacter = document.querySelectorAll("a.liked, a.not-liked");
  heartCharacter.forEach((element) => {
    element.addEventListener("click", function (event) {
      event.preventDefault();

      const postId = element.dataset.postId;
      const post = document.querySelector(`div#post${postId}`);
      const likesCount = post.querySelector("span.likes-count");

      if (element.classList.value === "liked") {
        element.textContent = "♡";
        likesCount.textContent--;
      } else {
        element.textContent = "❤︎";
        likesCount.textContent++;
      }

      // These two toggles switch the classes
      element.classList.toggle("liked");
      element.classList.toggle("not-liked");

      dbUpdateLikes(postId);
    });
  });
  // Add follow and unfollow event listeners
  const followUnfollowButton = document.querySelector(
    "button#follow, button#unfollow",
  );
  if (followUnfollowButton) {
    followUnfollowButton.addEventListener("click", async function (event) {
      await follow(this.dataset.profileId);
      window.location.reload();
    });
  }
  // Add edit post event listeners
  const editLinks = document.querySelectorAll("a.edit-post");
  editLinks.forEach((element) => {
    element.addEventListener("click", function (event) {
      event.preventDefault();
      const post = document.querySelector(`div#post${this.dataset.postId}`);
      const paragraphPostContent = post.querySelector("p.post-content");

      const paragraphPostTextArea = document.createElement("p");
      const postTextArea = document.createElement("textarea");
      postTextArea.className = "edit-post";
      postTextArea.value = paragraphPostContent.textContent;
      paragraphPostTextArea.appendChild(postTextArea);

      const paragraphSaveEditButton = document.createElement("p");
      const saveEditButton = document.createElement("button");
      saveEditButton.textContent = "Save";
      saveEditButton.className = "btn btn-primary save-edit";
      saveEditButton.dataset.postId = this.dataset.postId;
      paragraphSaveEditButton.appendChild(saveEditButton);

      post.insertBefore(paragraphPostTextArea, paragraphPostContent);
      post.insertBefore(paragraphSaveEditButton, paragraphPostContent);

      element.style.display = "none";
      paragraphPostContent.style.display = "none";

      saveEditButton.addEventListener("click", function (event) {
        paragraphPostContent.textContent = postTextArea.value;
        element.style.display = "block";
        paragraphPostContent.style.display = "block";

        paragraphPostTextArea.remove();
        paragraphSaveEditButton.remove();

        editPost(this.dataset.postId, postTextArea.value);
      });
    });
  });
});

function dbUpdateLikes(postId) {
  fetch("/like", {
    method: "POST",
    body: JSON.stringify({
      post_id: postId,
    }),
  });
}

async function follow(profileId) {
  const request = await fetch("/follow-unfollow", {
    method: "POST",
    body: JSON.stringify({
      profile_id: profileId,
    }),
  });
  return await request.json();
}

function editPost(postId, newValue) {
  fetch("/edit-post", {
    method: "POST",
    body: JSON.stringify({
      post_id: postId,
      new_value: newValue,
    }),
  });
}
