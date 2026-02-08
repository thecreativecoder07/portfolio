// Navbar scroll
const nav = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  nav.classList.toggle("scrolled", window.scrollY > 50);
});

// Animate skill bars
document.querySelectorAll(".bar-fill").forEach((bar) => {
  setTimeout(() => {
    bar.style.width = bar.dataset.level + "%";
  }, 500);
});
/* PROJECT DATA */
const PROJECTS = [
  {
    title: "Freelance Marketplace",
    img: "https://images.unsplash.com/photo-1553877522-43269d4ea984",
    desc: "Web3-powered services platform.",
    tech: ["React", "Next", "Web3"],
    rank: "S",
  },
  {
    title: "Portfolio OS",
    img: "https://images.unsplash.com/photo-1526378722484-cc5c5106e461",
    desc: "Ninja-themed portfolio system.",
    tech: ["HTML", "CSS", "JS"],
    rank: "A",
  },
];

/* SENSEI CHAT */
const btn = document.getElementById("senseiBtn");
const chat = document.getElementById("chatBox");
const input = document.getElementById("chatInput");
const msgs = document.getElementById("messages");

btn.onclick = () => (chat.hidden = !chat.hidden);

input.onkeydown = (e) => {
  if (e.key === "Enter" && input.value) {
    msgs.innerHTML += `<div class="msg user">${input.value}</div>`;
    setTimeout(() => {
      msgs.innerHTML += `<div class="msg ai">Master fundamentals before chasing power.</div>`;
      msgs.scrollTop = msgs.scrollHeight;
    }, 600);
    input.value = "";
  }
};
emailjs.init("svNKtqi7eJ9QVu1um");

    function handleSubmit(e) {
      e.preventDefault();

      // Inputs
      const name = document.getElementById("name");
      const email = document.getElementById("email");
      const message = document.getElementById("message");

      // Errors
      const nameError = document.getElementById("nameError");
      const emailError = document.getElementById("emailError");
      const messageError = document.getElementById("messageError");

      // Reset errors
      nameError.textContent = "";
      emailError.textContent = "";
      messageError.textContent = "";

      let valid = true;

      if (!name.value.trim()) {
        nameError.textContent = "Codename is required";
        valid = false;
      }

      if (!email.value.trim()) {
        emailError.textContent = "Email is required";
        valid = false;
      } else if (!/^\S+@\S+\.\S+$/.test(email.value)) {
        emailError.textContent = "Enter a valid email";
        valid = false;
      }

      if (!message.value.trim()) {
        messageError.textContent = "Mission objective is required";
        valid = false;
      }

      if (!valid) return;

      // Show summoning modal
      document.getElementById("summonModal").classList.add("active");

      emailjs.send("service_t085r01", "template_pom4y1i", {
        name: name.value,
        email: email.value,
        message: message.value
      }).then(() => {
        setTimeout(() => {
          document.getElementById("summonModal").classList.remove("active");
          alert("Ninja Summoned Successfully 🥷🔥");
          e.target.reset();
        }, 1800);
      }).catch(() => {
        document.getElementById("summonModal").classList.remove("active");
        alert("Summoning Failed ❌");
      });
    }