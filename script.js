let currentUser = "";
let data = JSON.parse(localStorage.getItem("data")) || {};

/* LOGIN */
function login(){
  let user = document.getElementById("user").value;
  if(!user) return;

  currentUser = user;

  if(!data[currentUser]){
    data[currentUser] = {
      posts: [],
      following: []
    };
  }

  save();
  render();
  renderProfile();
}

/* SAVE */
function save(){
  localStorage.setItem("data", JSON.stringify(data));
}

/* ADD POST */
function addPost(){
  if(!currentUser) return alert("سجل الدخول أولاً");

  let img = document.getElementById("img").value;
  let text = document.getElementById("text").value;

  data[currentUser].posts.push({
    img,
    text,
    likes:0,
    comments:[],
    saved:false
  });

  save();
  render();
  renderProfile();
}

/* LIKE */
function like(i){
  data[currentUser].posts[i].likes++;
  save();
  render();
}

/* DELETE */
function deletePost(i){
  data[currentUser].posts.splice(i,1);
  save();
  render();
}

/* EDIT */
function editPost(i){
  let newText = prompt("تعديل النص:");
  if(newText){
    data[currentUser].posts[i].text = newText;
    save();
    render();
  }
}

/* COMMENT */
function comment(i){
  let c = prompt("اكتب تعليق:");
  if(!c) return;

  data[currentUser].posts[i].comments.push(c);
  save();
  render();
}

/* SAVE POST */
function savePost(i){
  data[currentUser].posts[i].saved = !data[currentUser].posts[i].saved;
  save();
  render();
}

/* FOLLOW */
function follow(){
  if(!data[currentUser].following.includes("global")){
    data[currentUser].following.push("global");
  } else {
    data[currentUser].following = [];
  }
  save();
  renderProfile();
}

/* PROFILE */
function renderProfile(){
  let profile = document.getElementById("profile");

  profile.innerHTML = `
    <h3>👤 ${currentUser}</h3>
    <p>📦 Posts: ${data[currentUser].posts.length}</p>
    <p>👥 Following: ${data[currentUser].following.length}</p>
    <button onclick="follow()">Follow / Unfollow</button>
  `;
}

/* RENDER */
function render(){
  let feed = document.getElementById("feed");
  feed.innerHTML = "";

  if(!currentUser) return;

  data[currentUser].posts.slice().reverse().forEach((p,i)=>{

    let div = document.createElement("div");
    div.className = "post";

    div.innerHTML = `
      <img src="${p.img}">
      <div class="post-body">
        <b>@${currentUser}</b>
        <p>${p.text}</p>
        <small>💬 ${p.comments.length}</small>
      </div>

      <div class="actions">
        <button onclick="like(${i})">💙 ${p.likes}</button>
        <button onclick="comment(${i})">💬</button>
        <button onclick="savePost(${i})">${p.saved ? "💾 Saved" : "💾 Save"}</button>
      </div>

      <div class="actions">
        <button onclick="editPost(${i})">✏️</button>
        <button onclick="deletePost(${i})">🗑️</button>
      </div>
    `;

    feed.appendChild(div);
  });
}
