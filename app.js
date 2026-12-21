const form = document.querySelector("#urlForm");
const urlInput = document.querySelector("#urlInput");
const aliasInput = document.querySelector("#aliasInput");
const message = document.querySelector("#message");
const result = document.querySelector("#result");
const submitButton = form.querySelector('button[type="submit"]');
const alarmButton = document.querySelector("#alarmButton");
const alarmCover = document.querySelector("#alarmCover");
const alarmDialog = document.querySelector("#alarmDialog");
const alarmConfirmation = document.querySelector("#alarmConfirmation");
const alarmStatus = document.querySelector("#alarmStatus");
const modeDialog = document.querySelector("#modeDialog");
const modeStatus = document.querySelector("#modeStatus");
const chooseClassic = document.querySelector("#chooseClassic");
const chooseChaotic = document.querySelector("#chooseChaotic");
const repairScreen = document.querySelector("#repairScreen");
const repairWrench = document.querySelector("#repairWrench");
const repairDialog = document.querySelector("#repairDialog");
const repairGameMenu = document.querySelector("#repairGameMenu");
const repairGameArea = document.querySelector("#repairGameArea");
const repairGameTitle = document.querySelector("#repairGameTitle");
const repairGameInstructions = document.querySelector("#repairGameInstructions");
const repairGameControls = document.querySelector("#repairGameControls");
const repairFeedback = document.querySelector("#repairFeedback");
const backToRepairGames = document.querySelector("#backToRepairGames");
const closeRepairDialog = document.querySelector("#closeRepairDialog");
const repairGameButtons = repairGameMenu.querySelectorAll("[data-repair-game]");
const mapGrid = document.querySelector("#mapGrid");
const mapContinents = document.querySelector("#mapContinents");
const mapMarkers = document.querySelector("#mapMarkers");
const mapStatus = document.querySelector("#mapStatus");
const mapCountrySummary = document.querySelector("#mapCountrySummary");
const mapUnmapped = document.querySelector("#mapUnmapped");
const randomExampleUrls = [
    "https://example.com",
    "https://example.org",
    "https://example.net",
];
const brokenStateKey = "shorturl-site-exploded";
const svgNamespace = "http://www.w3.org/2000/svg";
const countryTldLocations = {
    ai: { code: "ai", name: "Anguilla", latitude: 18.2, longitude: -63.1 },
    ar: { code: "ar", name: "Argentina", latitude: -38.4, longitude: -63.6 },
    au: { code: "au", name: "Australia", latitude: -25.3, longitude: 133.8 },
    at: { code: "at", name: "Austria", latitude: 47.5, longitude: 14.5 },
    be: { code: "be", name: "Belgium", latitude: 50.5, longitude: 4.5 },
    br: { code: "br", name: "Brazil", latitude: -10.8, longitude: -52.9 },
    ca: { code: "ca", name: "Canada", latitude: 56.1, longitude: -106.3 },
    ch: { code: "ch", name: "Switzerland", latitude: 46.8, longitude: 8.2 },
    cl: { code: "cl", name: "Chile", latitude: -35.7, longitude: -71.5 },
    cn: { code: "cn", name: "China", latitude: 35.9, longitude: 104.2 },
    co: { code: "co", name: "Colombia", latitude: 4.6, longitude: -74.1 },
    cz: { code: "cz", name: "Czechia", latitude: 49.8, longitude: 15.5 },
    de: { code: "de", name: "Germany", latitude: 51.2, longitude: 10.5 },
    dk: { code: "dk", name: "Denmark", latitude: 56.3, longitude: 9.5 },
    eg: { code: "eg", name: "Egypt", latitude: 26.8, longitude: 30.8 },
    es: { code: "es", name: "Spain", latitude: 40.2, longitude: -3.7 },
    fi: { code: "fi", name: "Finland", latitude: 64.0, longitude: 26.0 },
    fr: { code: "fr", name: "France", latitude: 46.2, longitude: 2.2 },
    gb: { code: "gb", name: "United Kingdom", latitude: 54.0, longitude: -2.0 },
    uk: { code: "gb", name: "United Kingdom", latitude: 54.0, longitude: -2.0 },
    gr: { code: "gr", name: "Greece", latitude: 39.1, longitude: 21.8 },
    hk: { code: "hk", name: "Hong Kong", latitude: 22.3, longitude: 114.2 },
    hu: { code: "hu", name: "Hungary", latitude: 47.2, longitude: 19.5 },
    id: { code: "id", name: "Indonesia", latitude: -2.5, longitude: 118.0 },
    ie: { code: "ie", name: "Ireland", latitude: 53.1, longitude: -8.0 },
    il: { code: "il", name: "Israel", latitude: 31.0, longitude: 34.9 },
    in: { code: "in", name: "India", latitude: 22.0, longitude: 79.0 },
    is: { code: "is", name: "Iceland", latitude: 65.0, longitude: -18.6 },
    it: { code: "it", name: "Italy", latitude: 41.9, longitude: 12.6 },
    jp: { code: "jp", name: "Japan", latitude: 36.2, longitude: 138.3 },
    kr: { code: "kr", name: "South Korea", latitude: 36.5, longitude: 127.9 },
    mx: { code: "mx", name: "Mexico", latitude: 23.6, longitude: -102.5 },
    my: { code: "my", name: "Malaysia", latitude: 4.2, longitude: 102.0 },
    ng: { code: "ng", name: "Nigeria", latitude: 9.1, longitude: 8.7 },
    nl: { code: "nl", name: "Netherlands", latitude: 52.1, longitude: 5.3 },
    no: { code: "no", name: "Norway", latitude: 60.5, longitude: 8.5 },
    nz: { code: "nz", name: "New Zealand", latitude: -41.0, longitude: 174.0 },
    pe: { code: "pe", name: "Peru", latitude: -9.2, longitude: -75.0 },
    ph: { code: "ph", name: "Philippines", latitude: 12.9, longitude: 121.8 },
    pk: { code: "pk", name: "Pakistan", latitude: 30.4, longitude: 69.3 },
    pl: { code: "pl", name: "Poland", latitude: 52.0, longitude: 19.1 },
    pt: { code: "pt", name: "Portugal", latitude: 39.4, longitude: -8.2 },
    ro: { code: "ro", name: "Romania", latitude: 45.9, longitude: 24.9 },
    ru: { code: "ru", name: "Russia", latitude: 61.5, longitude: 105.3 },
    sa: { code: "sa", name: "Saudi Arabia", latitude: 23.9, longitude: 45.1 },
    se: { code: "se", name: "Sweden", latitude: 60.1, longitude: 18.6 },
    sg: { code: "sg", name: "Singapore", latitude: 1.4, longitude: 103.8 },
    th: { code: "th", name: "Thailand", latitude: 15.9, longitude: 100.9 },
    tr: { code: "tr", name: "Turkey", latitude: 38.9, longitude: 35.2 },
    tw: { code: "tw", name: "Taiwan", latitude: 23.7, longitude: 121.0 },
    ua: { code: "ua", name: "Ukraine", latitude: 48.4, longitude: 31.2 },
    us: { code: "us", name: "United States", latitude: 39.8, longitude: -98.6 },
    vn: { code: "vn", name: "Vietnam", latitude: 14.1, longitude: 108.3 },
    za: { code: "za", name: "South Africa", latitude: -30.6, longitude: 22.9 },
};
const continentOutlines = [
    [[72, -168], [70, -150], [67, -135], [55, -130], [49, -123], [42, -125], [32, -117], [23, -108], [18, -99], [18, -90], [10, -84], [9, -78], [18, -75], [25, -81], [32, -80], [40, -74], [45, -67], [53, -60], [60, -56], [68, -67], [73, -100], [72, -130]],
    [[83, -52], [80, -28], [72, -18], [60, -42], [62, -53], [72, -60]],
    [[12, -81], [10, -72], [5, -61], [-2, -50], [-8, -35], [-20, -40], [-29, -48], [-43, -53], [-56, -67], [-45, -74], [-30, -72], [-10, -78]],
    [[36, -10], [43, -10], [50, -5], [55, 5], [60, 15], [65, 30], [60, 45], [55, 55], [55, 70], [60, 80], [60, 105], [55, 125], [50, 145], [60, 160], [55, 179], [45, 170], [40, 150], [35, 140], [30, 130], [25, 120], [15, 115], [10, 105], [5, 110], [0, 122], [-5, 133], [-10, 145], [-18, 150], [-25, 142], [-20, 132], [-10, 122], [-5, 115], [0, 105], [10, 100], [20, 95], [20, 85], [8, 78], [8, 73], [20, 70], [25, 62], [28, 52], [35, 45], [40, 38], [40, 28], [35, 20], [36, 10]],
    [[35, -17], [37, -5], [36, 10], [32, 25], [30, 32], [12, 40], [10, 50], [-10, 44], [-20, 38], [-30, 32], [-35, 20], [-28, 15], [-15, 10], [-5, 8], [5, 0], [15, -10], [25, -17]],
    [[-11, 112], [-10, 130], [-12, 137], [-16, 145], [-25, 153], [-39, 145], [-35, 130], [-34, 115], [-25, 113]],
    [[-12, 47], [-25, 50], [-26, 46], [-17, 43]],
    [[46, 130], [45, 135], [42, 141], [38, 145], [34, 140], [36, 134]],
    [[-34, 166], [-41, 174], [-46, 170], [-44, 168]],
];
let creationMode;
let siteIsBroken = false;
let repairPending = false;

function selectMode(mode) {
    creationMode = mode;
    modeStatus.textContent = `${mode === "classic" ? "Classic" : "Chaotic"} mode selected. Reload the page to change modes.`;
    modeDialog.close();
}

chooseClassic.addEventListener("click", () => selectMode("classic"));
chooseChaotic.addEventListener("click", () => selectMode("chaotic"));
modeDialog.addEventListener("cancel", (event) => event.preventDefault());
try {
    siteIsBroken = window.localStorage.getItem(brokenStateKey) === "true";
} catch (error) {
    message.textContent = "Browser storage is unavailable; the site explosion cannot persist.";
}
if (siteIsBroken) {
    showBrokenSite();
} else {
    modeDialog.showModal();
}

function createSvgElement(tagName, attributes = {}) {
    const element = document.createElementNS(svgNamespace, tagName);
    for (const [name, value] of Object.entries(attributes)) {
        element.setAttribute(name, value);
    }
    return element;
}

function projectMapPoint(latitude, longitude) {
    return {
        x: ((longitude + 180) / 360) * 1000,
        y: ((90 - latitude) / 180) * 500,
    };
}

function drawWorldMap() {
    for (const longitude of [-120, -60, 0, 60, 120]) {
        const { x } = projectMapPoint(0, longitude);
        mapGrid.append(createSvgElement("line", {
            class: "map-gridline",
            x1: x,
            y1: 0,
            x2: x,
            y2: 500,
        }));
    }
    for (const latitude of [-60, -30, 0, 30, 60]) {
        const { y } = projectMapPoint(latitude, 0);
        mapGrid.append(createSvgElement("line", {
            class: "map-gridline",
            x1: 0,
            y1: y,
            x2: 1000,
            y2: y,
        }));
    }

    for (const outline of continentOutlines) {
        const points = outline.map(([latitude, longitude]) => {
            const point = projectMapPoint(latitude, longitude);
            return `${point.x.toFixed(1)},${point.y.toFixed(1)}`;
        });
        mapContinents.append(createSvgElement("polygon", {
            class: "map-continent",
            points: points.join(" "),
        }));
    }
}

async function loadDestinationMap() {
    try {
        const response = await fetch("/api/domains");
        if (!response.ok) {
            const restartHint = response.status === 404
                ? " Restart the app server to load the updated backend."
                : "";
            throw new Error(`Could not load domain data (HTTP ${response.status}).${restartHint}`);
        }
        if (!response.headers.get("content-type")?.includes("application/json")) {
            throw new Error("The domain API returned an unexpected response.");
        }

        const data = await response.json();
        if (!Array.isArray(data.domains) || !data.domains.every((item) =>
            typeof item.domain === "string" && Number.isInteger(item.count) && item.count > 0
        )) {
            throw new Error("The server returned invalid domain data.");
        }

        const countries = new Map();
        const unmappedDomains = [];
        for (const item of data.domains) {
            const tld = item.domain.toLowerCase().split(".").at(-1);
            const location = Object.hasOwn(countryTldLocations, tld)
                ? countryTldLocations[tld]
                : null;
            if (!location) {
                unmappedDomains.push(item);
                continue;
            }

            const country = countries.get(location.code) || {
                ...location,
                count: 0,
                domains: [],
            };
            country.count += item.count;
            country.domains.push(item.domain);
            countries.set(location.code, country);
        }

        const sortedCountries = [...countries.values()].sort(
            (left, right) => right.count - left.count || left.name.localeCompare(right.name)
        );
        const maxCount = Math.max(...sortedCountries.map((country) => country.count), 1);
        mapMarkers.replaceChildren();
        const markers = sortedCountries.map((country) => {
            const { x, y } = projectMapPoint(country.latitude, country.longitude);
            const intensity = country.count / maxCount;
            const color = `hsl(${Math.round(220 * (1 - intensity))} 85% 58%)`;
            const radius = 4 + 5 * Math.sqrt(intensity);
            const marker = createSvgElement("g", {
                class: "map-marker",
                transform: `translate(${x.toFixed(1)} ${y.toFixed(1)})`,
                "aria-label": `${country.name}: ${country.count} shortened ${country.count === 1 ? "link" : "links"}`,
            });
            const title = createSvgElement("title");
            title.textContent = `${country.name} (.${country.code}): ${country.count} links`;
            marker.append(title);
            marker.append(createSvgElement("circle", {
                class: "map-marker-glow",
                r: (radius * 2.5).toFixed(1),
                fill: color,
                opacity: "0.24",
            }));
            marker.append(createSvgElement("circle", {
                class: "map-marker-dot",
                r: radius.toFixed(1),
                fill: color,
            }));
            mapMarkers.append(marker);

            const summary = document.createElement("li");
            summary.textContent = `${country.name} (.${country.code}): ${country.count} shortened ${country.count === 1 ? "link" : "links"}`;
            return summary;
        });
        mapCountrySummary.replaceChildren(...markers);

        mapUnmapped.textContent = unmappedDomains.length
            ? `Not mapped (generic or unsupported extensions): ${unmappedDomains
                .map(({ domain, count }) => `${domain} (${count})`)
                .join(", ")}`
            : "";
        mapStatus.textContent = data.domains.length === 0
            ? "No shortened links yet."
            : sortedCountries.length
                ? `Showing ${sortedCountries.length} countries. Locations are approximate, based on country-code domain extensions.`
                : "No supported country-code domains to place on the map yet.";
    } catch (error) {
        mapMarkers.replaceChildren();
        mapCountrySummary.replaceChildren();
        mapUnmapped.textContent = "";
        mapStatus.textContent = error.message || "Could not load map data.";
    }
}

drawWorldMap();
if (!siteIsBroken) {
    loadDestinationMap();
}

alarmCover.addEventListener("click", () => {
    if (alarmCover.classList.contains("is-breaking") || alarmCover.classList.contains("is-broken")) {
        return;
    }

    alarmCover.classList.add("is-breaking");
    alarmCover.textContent = "GLASS BROKEN";
    window.setTimeout(() => {
        alarmCover.classList.remove("is-breaking");
        alarmCover.classList.add("is-broken");
    }, 350);
});

function showBrokenSite() {
    siteIsBroken = true;
    repairScreen.hidden = false;
    document.body.classList.add("site-exploded");
}

function explodeSite() {
    try {
        window.localStorage.setItem(brokenStateKey, "true");
    } catch (error) {
        alarmStatus.textContent = `Could not save the broken state in this browser: ${error.message}`;
        return;
    }

    alarmStatus.textContent = "";
    alarmDialog.close();
    showBrokenSite();
}

function restoreSite() {
    try {
        window.localStorage.removeItem(brokenStateKey);
    } catch (error) {
        repairFeedback.textContent = `Could not save the repair in this browser: ${error.message}`;
        repairPending = false;
        return;
    }

    siteIsBroken = false;
    repairPending = false;
    document.body.classList.remove("site-exploded");
    repairScreen.hidden = true;
    repairDialog.close();
    alarmCover.classList.remove("is-breaking", "is-broken");
    alarmCover.textContent = "BREAK GLASS";
    message.textContent = "Site repaired!";
    if (!creationMode) {
        modeDialog.showModal();
    }
    loadDestinationMap();
}

function completeRepairGame() {
    if (repairPending) {
        return;
    }
    repairPending = true;
    repairFeedback.textContent = "Repair complete! Restoring the site...";
    window.setTimeout(restoreSite, 700);
}

function startRepairGame(game) {
    repairPending = false;
    repairGameMenu.hidden = true;
    repairGameArea.hidden = false;
    repairGameControls.replaceChildren();
    repairFeedback.textContent = "";

    if (game === "bolts") {
        repairGameTitle.textContent = "Tighten the bolts";
        repairGameInstructions.textContent = "Tighten all four loose bolts to stabilize the server.";
        let tightened = 0;
        for (let index = 1; index <= 4; index += 1) {
            const bolt = document.createElement("button");
            bolt.type = "button";
            bolt.className = "bolt-button";
            bolt.textContent = `Bolt ${index}`;
            bolt.addEventListener("click", () => {
                bolt.disabled = true;
                tightened += 1;
                repairFeedback.textContent = `${tightened} of 4 bolts tightened.`;
                if (tightened === 4) {
                    completeRepairGame();
                }
            });
            repairGameControls.append(bolt);
        }
        return;
    }

    if (game === "wires") {
        repairGameTitle.textContent = "Reconnect the wires";
        const colors = ["red", "blue", "green", "yellow"];
        const sequence = [...colors];
        for (let index = sequence.length - 1; index > 0; index -= 1) {
            const swapIndex = Math.floor(Math.random() * (index + 1));
            [sequence[index], sequence[swapIndex]] = [sequence[swapIndex], sequence[index]];
        }
        repairGameInstructions.textContent = `Connect the wires in this order: ${sequence.join(" -> ")}.`;
        let connected = 0;
        for (const color of colors) {
            const wire = document.createElement("button");
            wire.type = "button";
            wire.className = `wire-${color}`;
            wire.textContent = color[0].toUpperCase() + color.slice(1);
            wire.addEventListener("click", () => {
                if (color !== sequence[connected]) {
                    connected = 0;
                    repairFeedback.textContent = "Wrong wire. Start again from the first color.";
                    return;
                }
                connected += 1;
                repairFeedback.textContent = `${connected} of ${sequence.length} wires connected.`;
                if (connected === sequence.length) {
                    completeRepairGame();
                }
            });
            repairGameControls.append(wire);
        }
        return;
    }

    repairGameTitle.textContent = "Solve the repair code";
    const firstNumber = Math.floor(Math.random() * 9) + 2;
    const secondNumber = Math.floor(Math.random() * 9) + 2;
    repairGameInstructions.textContent = `Enter the missing value: ${firstNumber} + ${secondNumber} = ?`;
    const answer = document.createElement("input");
    answer.type = "number";
    answer.min = "4";
    answer.max = "20";
    answer.setAttribute("aria-label", "Answer to the repair code");
    const checkAnswer = document.createElement("button");
    checkAnswer.type = "button";
    checkAnswer.textContent = "Check code";
    checkAnswer.addEventListener("click", () => {
        if (Number(answer.value) === firstNumber + secondNumber && answer.value !== "") {
            completeRepairGame();
        } else {
            repairFeedback.textContent = "That code is incorrect. Try again.";
        }
    });
    repairGameControls.append(answer, checkAnswer);
}

alarmButton.addEventListener("click", () => {
    alarmStatus.textContent = "";
    alarmDialog.showModal();
});

alarmConfirmation.addEventListener("submit", (event) => {
    if (event.submitter?.value !== "confirm") {
        return;
    }
    event.preventDefault();
    explodeSite();
});

repairWrench.addEventListener("click", () => {
    repairGameMenu.hidden = false;
    repairGameArea.hidden = true;
    repairDialog.showModal();
});

repairGameButtons.forEach((button) => {
    button.addEventListener("click", () => startRepairGame(button.dataset.repairGame));
});

backToRepairGames.addEventListener("click", () => {
    repairGameArea.hidden = true;
    repairGameMenu.hidden = false;
    repairGameControls.replaceChildren();
    repairFeedback.textContent = "";
    repairPending = false;
});

closeRepairDialog.addEventListener("click", () => repairDialog.close());

form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const submittedMode = creationMode;
    const randomizeUrl = submittedMode === "chaotic" && Math.random() < 0.5;
    const url = randomizeUrl
        ? randomExampleUrls[Math.floor(Math.random() * randomExampleUrls.length)]
        : urlInput.value.trim();
    const alias = submittedMode === "chaotic" && !randomizeUrl
        ? ""
        : aliasInput.value.trim();

    const inputsAreValid = submittedMode === "classic"
        ? urlInput.checkValidity() && aliasInput.checkValidity()
        : (randomizeUrl ? aliasInput : urlInput).checkValidity();
    if (!inputsAreValid) {
        return;
    }

    message.textContent = "Creating short URL...";
    if (submittedMode === "chaotic") {
        message.textContent = randomizeUrl
            ? "Creating a short URL for a random example website..."
            : "Creating a short URL with a randomly generated alias...";
    }
    result.replaceChildren();
    submitButton.disabled = true;

    try {
        const sendRequest = (requestAlias) => fetch("/api/shorten", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                url,
                alias: requestAlias,
            }),
        });
        let response = await sendRequest(alias);
        let data = await response.json();
        if (response.status === 409 && submittedMode === "chaotic" && alias) {
            response = await sendRequest("");
            data = await response.json();
        }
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
        await loadDestinationMap();
    } catch (error) {
        message.textContent = error.message;
    } finally {
        submitButton.disabled = false;
    }
});