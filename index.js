const social = document.getElementById("social");
const arrow = document.getElementById("arrow");
const content = document.getElementById("content");
const Facebook = document.getElementById("Facebook");
const YouTube = document.getElementById("YouTube");
const Twitter = document.getElementById("Twitter");
const Linkedin = document.getElementById('Linkedin');
const socialMedia = document.getElementById('socialMedia');

social.addEventListener("click",()=>{
    content.classList.toggle("hide");
    arrow.classList.toggle("rotate");
});
Facebook.addEventListener("click",()=>{
    socialMedia.innerHTMLn = 'facebook';
    content.classList.add("hide");
});
YouTube.addEventListener("click",()=>{
    socialMedia.innerHTMLn = 'youtube';
    content.classList.add("hide");
});
Twitter.addEventListener("click",()=>{
    socialMedia.innerHTMLn = 'twitter';
    content.classList.add("hide");
});
Linkedin.addEventListener("click",()=>{
    socialMedia.innerHTMLn = 'linkedin';
    content.classList.add("hide");
});