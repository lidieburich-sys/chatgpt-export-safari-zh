(() => {
  const main = document.querySelector("main");
  if (!main) {
    alert("没有找到对话内容。");
    return;
  }

  const title = (document.title || "chat")
    .replace(/[\\/:*?"<>|]/g, "-")
    .slice(0, 80);

  const messages = [...main.querySelectorAll("div[data-message-author-role]")];

  const content = messages
    .map((el) => {
      const role = el.getAttribute("data-message-author-role");
      const text = el.innerText.trim();
      return `**${role === "user" ? "用户" : "助手"}：**\n${text}`;
    })
    .join("\n\n");

  const now = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  const filename = `ChatGPT_${title}_${now.getFullYear()}-${pad(
    now.getMonth() + 1
  )}-${pad(now.getDate())}.md`;

  const md = `# ${title}\n\n${content}`;

  const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();

  setTimeout(() => URL.revokeObjectURL(url), 2000);
})();
