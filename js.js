  const noBtn = document.getElementById("noBtn");
  const yesBtn = document.getElementById("yesBtn");
  const message = document.getElementById("message");

  let x = noBtn.offsetLeft;
  let y = noBtn.offsetTop;

  noBtn.addEventListener("mouseover", () => {
    let really=document.getElementById("really");
    const moveAmount = 50; 
    const directionX = Math.random() < 0.5 ? -1 : 1;
    const directionY = Math.random() < 0.5 ? -1 : 1;
    really.style.visibility="visible";
    
    x += directionX * moveAmount;
    y += directionY * moveAmount;

    
    x = Math.max(0, Math.min(window.innerWidth - noBtn.offsetWidth, x));
    y = Math.max(0, Math.min(window.innerHeight - noBtn.offsetHeight, y));

    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
  });
  noBtn.addEventListener("click", () => {
    noBtn.innerHTML = "shutup";
    setTimeout(function() {
      noBtn.innerHTML = "No";
    }, 1000)

  });
  yesBtn.addEventListener("click", () => {
    message.innerHTML = "YAYAYYA I LOVE UUU";
    yesBtn.style.display = "none";
    noBtn.style.display = "none";
    let video = document.getElementById("hug");
    video.src="hug.mp4";
    video.style.display = "block";
    video.load();
    video.play();
    video.muted=true;
    video.loop=true;
  });
console.log("works")