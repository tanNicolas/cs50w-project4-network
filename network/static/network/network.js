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
      // Reload to refresh the followers count
      window.location.reload();
    });
  }
  // Add edit post event listeners
  const editLinks = document.querySelectorAll("a.edit-post");
  editLinks.forEach((element) => {
    element.addEventListener("click", function (event) {
      event.preventDefault();
      const post = document.querySelector(`div#post${element.dataset.postId}`);
      const postId = element.dataset.postId;
      const paragraphPostContent = post.querySelector("p.post-content");

      // Create a paragraph for the textarea element and fill it with the post content
      const paragraphPostTextArea = document.createElement("p");
      const postTextArea = document.createElement("textarea");
      postTextArea.className = "edit-post";
      postTextArea.value = paragraphPostContent.textContent;
      paragraphPostTextArea.appendChild(postTextArea);

      // Create a p for the save button
      const paragraphSaveEditButton = document.createElement("p");
      const saveEditButton = document.createElement("button");
      saveEditButton.textContent = "Save";
      saveEditButton.className = "btn btn-primary save-edit";
      saveEditButton.dataset.postId = postId;
      paragraphSaveEditButton.appendChild(saveEditButton);

      // Order the created ps
      post.insertBefore(paragraphPostTextArea, paragraphPostContent);
      post.insertBefore(paragraphSaveEditButton, paragraphPostContent);

      // Hide the edit link and the p with the previous post content
      element.style.display = "none";
      paragraphPostContent.style.display = "none";

      saveEditButton.addEventListener("click", function (event) {
        // When clicking on save update the DOM with the edit text
        paragraphPostContent.textContent = postTextArea.value;
        // Unhide that of line 67 and 68
        element.style.display = "block";
        paragraphPostContent.style.display = "block";

        // Remove from the DOM these
        paragraphPostTextArea.remove();
        paragraphSaveEditButton.remove();

        // Save the edit in db
        editPost(postId, postTextArea.value);
      });
    });
  });
});

function dbUpdateLikes(postId) {
  fetch("/update-likes", {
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
