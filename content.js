document.addEventListener("keydown", (e) => {
  // Ignore if user is typing in an input
  const tag = document.activeElement.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA") return;

  const audio = document.querySelector("audio");

  if (e.key === " ") e.preventDefault();

  switch (e.key) {
    case " ":
      document.querySelector(".playbutton")?.click();
      break;
    case "ArrowRight":
      document.querySelector(".nextbutton")?.click();
      break;
    case "ArrowLeft":
      document.querySelector(".prevbutton")?.click();
      break;
    case "l":
      if (audio) audio.currentTime += 15;
      break;
    case "k":
      if (audio) audio.currentTime -= 15;
      break;
  }
});
