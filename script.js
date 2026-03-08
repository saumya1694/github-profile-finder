async function getProfile(){

let username = document.getElementById("username").value;

let profileDiv = document.getElementById("profile");
let reposDiv = document.getElementById("repos");

if(username === "") return;

profileDiv.innerHTML = "Loading...";
reposDiv.innerHTML = "";

let userURL = `https://api.github.com/users/${username}`;

let response = await fetch(userURL);

let data = await response.json();

if(data.message === "Not Found"){
profileDiv.innerHTML = "User not found ❌";
return;
}

profileDiv.innerHTML = `
<div class="profile-card">

<img src="${data.avatar_url}">

<h2>${data.name || data.login}</h2>

<p>${data.bio || "No bio available"}</p>

<p>📍 ${data.location || "Location not available"}</p>

<div class="stats">
<span>Followers: ${data.followers}</span>
<span>Repos: ${data.public_repos}</span>
<span>Following: ${data.following}</span>
</div>

<a href="${data.html_url}" target="_blank">View Profile</a>

</div>
`;

getRepos(username);

}

async function getRepos(username){

let reposURL = `https://api.github.com/users/${username}/repos?sort=updated`;

let response = await fetch(reposURL);

let repos = await response.json();

let reposDiv = document.getElementById("repos");

repos.slice(0,6).forEach(repo => {

let repoCard = document.createElement("div");

repoCard.classList.add("repo");

repoCard.innerHTML = `
<a href="${repo.html_url}" target="_blank">${repo.name}</a>
`;

reposDiv.appendChild(repoCard);

});

}

function toggleDark(){
document.body.classList.toggle("dark");
}