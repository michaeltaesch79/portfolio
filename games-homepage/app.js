const grid = document.getElementById("game-grid");
const games = Array.isArray(window.TAESCH_GAMES) ? window.TAESCH_GAMES : [];
const validGames = games.filter(game => {
  if (!game || typeof game.name !== "string" || typeof game.url !== "string") return false;
  try { return ["http:", "https:"].includes(new URL(game.url).protocol); }
  catch { return false; }
});

document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("game-count").textContent = `${String(validGames.length).padStart(2, "0")} ${validGames.length === 1 ? "GAME" : "GAMES"}`;

for (const [index, game] of validGames.entries()) {
  const card = document.createElement("article");
  card.className = "game-card";

  const visual = document.createElement("div");
  visual.className = "game-visual";
  if (game.image && /^[a-zA-Z0-9._-]+$/.test(game.image)) {
    const img = document.createElement("img");
    img.src = game.image;
    img.alt = `${game.name} game artwork`;
    img.loading = "lazy";
    visual.append(img);
  }
  const number = document.createElement("span");
  number.className = "visual-number";
  number.textContent = String(index + 1).padStart(2, "0");
  visual.append(number);

  const info = document.createElement("div");
  info.className = "game-info";
  const category = document.createElement("span");
  category.className = "game-category";
  category.textContent = game.category || "Game";
  const title = document.createElement("h3");
  title.textContent = game.name;
  const description = document.createElement("p");
  description.className = "game-description";
  description.textContent = game.description || "Ready to play?";
  const detail = document.createElement("p");
  detail.className = "game-detail";
  detail.textContent = game.detail || "";
  const link = document.createElement("a");
  link.className = "play-link";
  link.href = game.url;
  link.setAttribute("aria-label", `Play ${game.name}`);
  link.innerHTML = '<span>Play game</span><span aria-hidden="true">↗</span>';
  info.append(category, title, description, detail, link);
  card.append(visual, info);
  grid.append(card);
}

if (!validGames.length) {
  const empty = document.createElement("p");
  empty.className = "empty-state";
  empty.textContent = "No games on the shelf yet. Check back soon.";
  grid.append(empty);
}
