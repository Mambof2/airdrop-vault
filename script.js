const tiers = [
  { name: "Micro", range: "$1–$50" },
  { name: "Small", range: "$50–$500" },
  { name: "Medium", range: "$500–$5,000" },
  { name: "Large", range: "$5,000–$50,000" },
  { name: "Whale", range: "$50,000–$200,000" }
];

const container = document.getElementById("tiers");

tiers.forEach(tier => {
  const div = document.createElement("div");
  div.className = "tier";

  div.innerHTML = `
    <h3>${tier.name}</h3>
    <h2>${tier.range}</h2>
    <button class="btn-primary">Check Eligibility</button>
  `;

  container.appendChild(div);
});