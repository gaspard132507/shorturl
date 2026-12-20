const form = document.querySelector("#urlForm");
const urlInput = document.querySelector("#urlInput");
const aliasInput = document.querySelector("#aliasInput");
const message = document.querySelector("#message");
const result = document.querySelector("#result");
const submitButton = form.querySelector('button[type="submit"]');

form.addEventListener("submit", async (event) => {
    event.preventDefault();
    message.textContent = "Creating short URL...";
    result.replaceChildren();
    submitButton.disabled = true;

    try {
        const response = await fetch("/api/shorten", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                url: urlInput.value.trim(),
                alias: aliasInput.value.trim(),
            }),
        });
        const data = await response.json();
        if (!response.ok) {
            throw new Error(data.error || "Could not shorten this URL.");
        }

        const shortUrl = new URL(data.code, `${window.location.origin}/`).toString();
        const link = document.createElement("a");
        link.href = shortUrl;
        link.textContent = shortUrl;

        const copyButton = document.createElement("button");
        copyButton.type = "button";
        copyButton.textContent = "Copy";
        copyButton.addEventListener("click", async () => {
            try {
                await navigator.clipboard.writeText(shortUrl);
                message.textContent = "Short URL copied.";
            } catch {
                message.textContent = "Could not copy the short URL.";
            }
        });

        result.append(link, document.createTextNode(" "), copyButton);
        message.textContent = "Your short URL is ready.";
    } catch (error) {
        message.textContent = error.message;
    } finally {
        submitButton.disabled = false;
    }
});