const urlInput = document.getElementById("urlInput");
const shortenBtn = document.getElementById("shortenBtn");
const result = document.getElementById("result");

shortenBtn.addEventListener("click", async () => {
    const longUrl = urlInput.value.trim();

    if (longUrl === "") {
        result.innerHTML = `
            <div class="error">
                Please enter a URL.
            </div>
        `;
        return;
    }

    if (!longUrl.startsWith("http://") && !longUrl.startsWith("https://")) {
        result.innerHTML = `
            <div class="error">
                Please enter a valid URL starting with http:// or https://
            </div>
        `;
        return;
    }

    result.innerHTML = `
        <div class="loading">
            Shortening URL...
        </div>
    `;

    try {
        const response = await fetch(
            `https://tinyurl.com/api-create.php?url=${encodeURIComponent(longUrl)}`
        );

        if (!response.ok) {
            throw new Error("Failed to shorten URL");
        }

        const shortUrl = await response.text();

        result.innerHTML = `
            <div class="result-card">
                <p><strong>Your shortened URL:</strong></p>

                <a
                    href="${shortUrl}"
                    target="_blank"
                    rel="noopener noreferrer"
                    id="shortUrl"
                >
                    ${shortUrl}
                </a>

                <div class="buttons">
                    <button id="copyBtn">Copy URL</button>
                    <button id="clearBtn">Clear</button>
                </div>

                <p id="message"></p>
            </div>
        `;

        document.getElementById("copyBtn").addEventListener("click", () => {
            navigator.clipboard.writeText(shortUrl);

            document.getElementById("message").textContent =
                "✅ URL copied successfully!";
        });

        document.getElementById("clearBtn").addEventListener("click", () => {
            urlInput.value = "";
            result.innerHTML = "";
        });

    } catch (error) {
        result.innerHTML = `
            <div class="error">
                Something went wrong. Please try again.
            </div>
        `;

        console.error(error);
    }
});