document.getElementById("fetchBtn").addEventListener("click", async () => {
    const url = "https://jsonplaceholder.typicode.com/posts";
    const postsContainer = document.getElementById('postsContainer');
    postsContainer.innerHTML = "Loading...";

    const response = await fetch(url);
    if (response.ok) {
        const posts = await response.json();
        postsContainer.innerHTML = "";

        posts.forEach(post => {
            const card = document.createElement('div');
            card.className = 'post-card';

            const title = document.createElement('div');
            title.className = 'post-title';
            title.innerHTML = `${post.id}. ${post.title}`;

            const body = document.createElement('div');
            body.className = 'post-body';
            body.innerHTML = post.body;

            card.appendChild(title);
            card.appendChild(body);
            postsContainer.appendChild(card);
        });
    } else {
        console.log("Error fetching data");
        postsContainer.innerHTML = "Error fetching data";
    }
});

document.getElementById("viewPostBtn").addEventListener("click", async () => {
    const id = document.getElementById("postIdInput").value.trim();
    const postsContainer = document.getElementById('postsContainer');

    if (!id || isNaN(id)) {
        alert("Please enter a valid ID");
        return;
    }

    postsContainer.innerHTML = "Loading...";

    const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
    if (response.ok) {
        const post = await response.json();
        postsContainer.innerHTML = "";

        const card = document.createElement('div');
        card.className = 'post-card';

        const title = document.createElement('div');
        title.className = 'post-title';
        title.innerHTML = `${post.id}. ${post.title}`;

        const body = document.createElement('div');
        body.className = 'post-body';
        body.innerHTML = post.body;

        card.appendChild(title);
        card.appendChild(body);
        postsContainer.appendChild(card);
    } else {
        console.log("Post not found");
        postsContainer.innerHTML = "Post not found";
    }
});