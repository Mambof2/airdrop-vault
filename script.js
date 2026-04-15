// Tier Data
const tiers = [
  { name: "Micro", min: 1, max: 50 },
  { name: "Small", min: 50, max: 500 },
  { name: "Medium", min: 500, max: 5000 },
  { name: "Large", min: 5000, max: 50000 },
  { name: "Whale", min: 50000, max: 200000 }
];

// Render tiers (only runs if section exists)
const container = document.getElementById("tiers");

if (container) {
  tiers.forEach(tier => {
    const div = document.createElement("div");
    div.className = "tier";

    div.innerHTML = `
      <h3>${tier.name}</h3>
      <p>$${tier.min} - $${tier.max}</p>
      <button class="btn-primary" onclick="selectTier('${tier.name}')">
        Check Eligibility
      </button>
    `;

    container.appendChild(div);
  });
}

// Smooth scroll
function scrollToTiers() {
  const section = document.getElementById("tiers");
  if (section) {
    section.scrollIntoView({ behavior: "smooth" });
  }
}

// Select tier (simple interaction)
function selectTier(name) {
  alert(`You selected the ${name} tier`);
}

// Calculator (Dashboard)
function calculateTier() {
  const value = parseFloat(document.getElementById("investment")?.value);
  const result = document.getElementById("result");

  if (!value || value <= 0) {
    result.innerText = "Please enter a valid amount";
    return;
  }

  const tier = tiers.find(t => value >= t.min && value <= t.max);

  if (tier) {
    result.innerText = `You qualify for: ${tier.name} tier`;
  } else {
    result.innerText = "No matching tier found";
  }
}

// Social post generator
function generatePost() {
  const textarea = document.getElementById("postText");

  const posts = [
    "🚀 Just discovered AirdropVault — insane opportunities!",
    "💰 Checking my airdrop eligibility with AirdropVault. This is huge.",
    "🔥 Web3 rewards are getting serious. Don’t sleep on this.",
    "📊 Found my tier using AirdropVault — highly recommend.",
    "⚡ Early access airdrops are where the real gains are."
  ];

  const randomPost = posts[Math.floor(Math.random() * posts.length)];

  if (textarea) {
    textarea.value = randomPost;
  }
}

// Toggle generator (if used)
function toggleGenerator() {
  const gen = document.getElementById("generator");
  if (gen) {
    gen.style.display = gen.style.display === "none" ? "block" : "none";
  }
}