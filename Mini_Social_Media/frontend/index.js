// Mock data - In a real app, this would come from your Express.js backend
let currentUser = {
    id: 1,
    name: "Jenny",
    bio: "Digital creator",
    avatar: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/1839e668-595b-4eb5-97f4-d40485ef272c.png",
    postsCount: 24,
    followers: 12000,
    following: 85
};

let posts = [{
    id: 1,
    userId: 2,
    userName: "",
    userAvatar: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/9488cb5b-03e4-4675-bdee-6a923fa62b77.png",
    timeAgo: "2 hours ago",
    content: "Just visited the most amazing place! The sunset was breathtaking. #travel #adventure",
    image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/32fd76f6-a895-482f-844c-8ddb2a8914ba.png",
    likes: 42,
    comments: [
        {
            id: 1,
            userId: 3,
            userName: "Prince",
            userAvatar: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/151a3edc-d479-4d62-aa0e-af069d72aafc.png",
            content: "Looks amazing! Where is this?",
            timeAgo: "1 hour ago"
        },
        {
            id: 2,
            userId: 2,
            userName: "Lisa",
            userAvatar: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/6715b80a-42a9-4ff5-be0b-e5d7a82b44b0.png",
            content: "It's in Banff National Park!",
            timeAgo: "45 mins ago"
        }
    ]
}];

let suggestedUsers = [
    {
        id: 3,
        name: "Alex Morgan",
        avatar: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/b940e685-0479-44c6-8ad1-7ddda95bb59e.png"
    },
    {
        id: 4,
        name: "Sarah Lee",
        avatar: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/44d716eb-a0ca-4f15-99b6-8dd3642deab3.png"
    }
];

// DOM Elements
const postInput = document.getElementById('post-input');
const postSubmitBtn = document.getElementById('post-submit-btn');
const postsContainer = document.getElementById('posts-container');
const profileBtn = document.getElementById('profile-btn');
const profileDropdown = document.getElementById('profile-dropdown');
const logoutBtn = document.getElementById('logout-btn');
const homeBtn = document.getElementById('home-btn');
const exploreBtn = document.getElementById('explore-btn');
const notificationsBtn = document.getElementById('notifications-btn');
const notificationBadge = document.getElementById('notification-badge');

// Initialize the app
function init() {
    updateSidebarProfile();
    renderPosts();
    renderSuggestedUsers();
    
    // Setup event listeners
    setupEventListeners();
}

// Update sidebar profile info
function updateSidebarProfile() {
    document.getElementById('sidebar-username').textContent = currentUser.name;
    document.getElementById('sidebar-userbio').textContent = currentUser.bio;
    document.getElementById('sidebar-postcount').textContent = currentUser.postsCount;
    document.getElementById('sidebar-followers').textContent = currentUser.followers;
    document.getElementById('sidebar-following').textContent = currentUser.following;
    document.getElementById('current-user-img').src = currentUser.avatar;
}

// Render posts to the feed
function renderPosts() {
    postsContainer.innerHTML = '';
    
    posts.forEach(post => {
        const postElement = createPostElement(post);
        postsContainer.appendChild(postElement);
    });
}

// Create a post DOM element
function createPostElement(post) {
    const postElement = document.createElement('div');
    postElement.className = 'post-card bg-white rounded-lg shadow p-4 mb-4 fade-in';
    postElement.dataset.postId = post.id;
    
    // Post header
    postElement.innerHTML = `
        <div class="flex items-center justify-between mb-3">
            <div class="flex items-center space-x-2">
                <img src="${post.userAvatar}" alt="Profile picture of ${post.userName}" class="rounded-full w-10 h-10">
                <div>
                    <h3 class="font-semibold">${post.userName}</h3>
                    <p class="text-gray-500 text-xs">${post.timeAgo}</p>
                </div>
            </div>
            <button class="text-gray-400 hover:text-gray-600">
                <i class="fas fa-ellipsis-h"></i>
            </button>
        </div>
        <p class="mb-3">${post.content}</p>
        ${post.image ? `<img src="${post.image}" alt="User post image" class="w-full rounded-lg mb-3">` : ''}
        <div class="flex justify-between text-gray-500 border-t border-b py-2 mb-2">
            <button class="flex items-center space-x-1 like-btn ${isPostLiked(post.id) ? 'liked' : ''}">
                <i class="${isPostLiked(post.id) ? 'fas' : 'far'} fa-heart"></i>
                <span>${post.likes}</span>
            </button>
            <button class="flex items-center space-x-1 comment-toggle-btn">
                <i class="far fa-comment"></i>
                <span>${post.comments.length}</span>
            </button>
            <button class="flex items-center space-x-1">
                <i class="far fa-share-square"></i>
                <span>Share</span>
            </button>
        </div>
        <div class="comment-section ${isPostExpanded(post.id) ? 'expanded' : ''}">
            <!-- Comments will be inserted here -->
        </div>
        <div class="flex items-center space-x-2 mt-3">
            <img src="${currentUser.avatar}" alt="Your profile picture" class="rounded-full w-8 h-8">
            <input type="text" placeholder="Write a comment..." class="flex-grow bg-gray-100 rounded-full py-1 px-3 focus:outline-none focus:ring-2 focus:ring-blue-200 add-comment-input">
            <button class="text-blue-600 hover:text-blue-800 text-sm font-medium add-comment-btn">Post</button>
        </div>
    `;
    
    // Add comments to the comment section
    const commentSection = postElement.querySelector('.comment-section');
    post.comments.forEach(comment => {
        commentSection.insertBefore(createCommentElement(comment), commentSection.querySelector('.flex.items-center'));
    });
    
    return postElement;
}

// Create comment element
function createCommentElement(comment) {
    const commentElement = document.createElement('div');
    commentElement.className = 'mb-3';
    commentElement.innerHTML = `
        <div class="flex items-start space-x-2 mb-2">
            <img src="${comment.userAvatar}" alt="Profile picture of ${comment.userName}" class="rounded-full w-8 h-8 mt-1">
            <div>
                <div class="bg-gray-100 rounded-lg p-2">
                    <span class="font-semibold text-sm">${comment.userName}</span>
                    <p class="text-sm">${comment.content}</p>
                </div>
                <div class="text-xs text-gray-500 mt-1 ml-2">
                    <span>${comment.timeAgo}</span>
                    <button class="ml-2 hover:text-blue-600">Reply</button>
                </div>
            </div>
        </div>
    `;
    return commentElement;
}

// Render suggested users
function renderSuggestedUsers() {
    const suggestedUsersContainer = document.getElementById('suggested-users');
    suggestedUsersContainer.innerHTML = '';
    
    suggestedUsers.forEach(user => {
        const userElement = document.createElement('div');
        userElement.className = 'flex items-center justify-between mb-3';
        userElement.innerHTML = `
            <div class="flex items-center space-x-2">
                <img src="${user.avatar}" alt="Profile picture of ${user.name}" class="rounded-full w-8 h-8">
                <span class="text-sm font-medium">${user.name}</span>
            </div>
            <button class="text-blue-600 hover:text-blue-800 text-xs font-medium follow-btn" data-user-id="${user.id}">
                ${isFollowing(user.id) ? 'Following' : 'Follow'}
            </button>
        `;
        suggestedUsersContainer.appendChild(userElement);
    });
}

// Check if current user is following a user
function isFollowing(userId) {
    // In a real app, this would check your backend
    return false;
}

// Check if current user liked a post
function isPostLiked(postId) {
    // In a real app, this would check your backend
    return false;
}

// Check if comments are expanded for a post
function isPostExpanded(postId) {
    // In a real app, this would check local state
    return true;
}

// Setup event listeners
function setupEventListeners() {
    // Post submission
    postSubmitBtn.addEventListener('click', createPost);
    postInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && postInput.value.trim()) {
            createPost();
        }
    });
    
    // Profile dropdown toggle
    profileBtn.addEventListener('click', () => {
        profileDropdown.classList.toggle('hidden');
    });
    
    // Logout
    logoutBtn.addEventListener('click', () => {
        alert('Logged out successfully!');
        // In a real app, you would redirect to login page
    });
    
    // Navigation buttons
    homeBtn.addEventListener('click', () => {
        alert('Home feed loaded');
    });
    
    exploreBtn.addEventListener('click', () => {
        alert('Explore page loaded');
    });
    
    notificationsBtn.addEventListener('click', () => {
        alert('Notifications loaded');
        notificationBadge.classList.add('hidden');
    });
    
    // Click outside profile dropdown to close it
    document.addEventListener('click', (e) => {
        if (!e.target.closest('#profile-btn') && !e.target.closest('#profile-dropdown')) {
            profileDropdown.classList.add('hidden');
        }
    });
    
    // Delegate events for dynamically created elements
    postsContainer.addEventListener('click', (e) => {
        // Like button click
        if (e.target.closest('.like-btn')) {
            const likeBtn = e.target.closest('.like-btn');
            const postId = likeBtn.closest('.post-card').dataset.postId;
            toggleLike(postId, likeBtn);
        }
        
        // Comment toggle button click
        if (e.target.closest('.comment-toggle-btn')) {
            const commentSection = e.target.closest('.post-card').querySelector('.comment-section');
            commentSection.classList.toggle('expanded');
        }
        
        // Add comment button click
        if (e.target.classList.contains('add-comment-btn')) {
            const postCard = e.target.closest('.post-card');
            const postId = postCard.dataset.postId;
            const commentInput = postCard.querySelector('.add-comment-input');
            addComment(postId, commentInput.value);
            commentInput.value = '';
        }
    });
    
    // Suggested users follow buttons
    document.getElementById('suggested-users').addEventListener('click', (e) => {
        if (e.target.classList.contains('follow-btn')) {
            const userId = e.target.dataset.userId;
            toggleFollow(userId, e.target);
        }
    });
}

// Create a new post
function createPost() {
    const content = postInput.value.trim();
    if (!content) return;
    
    const newPost = {
        id: Date.now(),
        userId: currentUser.id,
        userName: currentUser.name,
        userAvatar: currentUser.avatar,
        timeAgo: 'Just now',
        content: content,
        image: '', // You would handle image uploads in a real app
        likes: 0,
        comments: []
    };
    
    // Add to beginning of posts array
    posts.unshift(newPost);
    
    // Render new post
    const postElement = createPostElement(newPost);
    postsContainer.insertBefore(postElement, postsContainer.firstChild);
    
    // Clear input
    postInput.value = '';
    
    // Update post count
    currentUser.postsCount++;
    updateSidebarProfile();
    
    // In a real app, you would send this to your backend
    console.log('POST request to /api/posts with:', newPost);
}

// Toggle like on a post
function toggleLike(postId, likeBtn) {
    const post = posts.find(p => p.id == postId);
    if (!post) return;
    
    const isLiked = likeBtn.classList.contains('liked');
    const likeIcon = likeBtn.querySelector('i');
    const likeCount = likeBtn.querySelector('span');
    
    if (isLiked) {
        likeBtn.classList.remove('liked');
        likeIcon.classList.replace('fas', 'far');
        post.likes--;
    } else {
        likeBtn.classList.add('liked');
        likeIcon.classList.replace('far', 'fas');
        post.likes++;
    }
    
    likeCount.textContent = post.likes;
    
    // In a real app, you would send this to your backend
    console.log(`${isLiked ? 'DELETE' : 'POST'} request to /api/posts/${postId}/like`);
}

// Add comment to a post
function addComment(postId, content) {
    if (!content.trim()) return;
    
    const post = posts.find(p => p.id == postId);
    if (!post) return;
    
    const newComment = {
        id: Date.now(),
        userId: currentUser.id,
        userName: currentUser.name,
        userAvatar: currentUser.avatar,
        content: content.trim(),
        timeAgo: 'Just now'
    };
    
    post.comments.unshift(newComment);
    
    // Update the post in the DOM
    const postElement = document.querySelector(`.post-card[data-post-id="${postId}"]`);
    const commentSection = postElement.querySelector('.comment-section');
    const commentInput = postElement.querySelector('.add-comment-input');
    
    // Insert new comment at the top of comments section
    const commentElement = createCommentElement(newComment);
    commentSection.insertBefore(commentElement, commentSection.children[0]);
    
    // In a real app, you would send this to your backend
    console.log('POST request to /api/posts/${postId}/comments with:', newComment);
}

// Toggle follow on a user
function toggleFollow(userId, followBtn) {
    const isFollowing = followBtn.textContent.trim() === 'Following';
    
    if (isFollowing) {
        followBtn.textContent = 'Follow';
    } else {
        followBtn.textContent = 'Following';
        // Update follower count
        currentUser.following++;
        updateSidebarProfile();
    }
    
    // In a real app, you would send this to your backend
    console.log(`${isFollowing ? 'DELETE' : 'POST'} request to /api/users/${userId}/follow`);
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', init);