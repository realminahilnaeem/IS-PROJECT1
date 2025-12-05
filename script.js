function forceUpper(input) {
    input.value = input.value.toUpperCase().replace(/[^A-Z]/g, "");
}

/* CORRECT keyword ordering */
function getKeywordOrder(keyword) {
    return keyword
        .split("")
        .map((ch, i) => ({ ch, i }))
        .sort((a, b) => a.ch.localeCompare(b.ch) || a.i - b.i)
        .map((obj, idx) => ({ idx: obj.i, order: idx + 1 }))
        .sort((a, b) => a.idx - b.idx)
        .map(obj => obj.order);
}

/* ENCRYPTION */
function encryptMessage() {
    let text = document.getElementById("message").value.replace(/\s+/g, "");
    let keyword = document.getElementById("keyword").value;

    if (!text || !keyword) return alert("Enter message and keyword!");

    let order = getKeywordOrder(keyword);
    let cols = keyword.length;
    let rows = Math.ceil(text.length / cols);

    let grid = [];
    let index = 0;

    for (let r = 0; r < rows; r++) {
        let row = [];
        for (let c = 0; c < cols; c++) {
            row.push(text[index] || "X");
            index++;
        }
        grid.push(row);
    }

    let encrypted = "";
    for (let n = 1; n <= cols; n++) {
        let col = order.indexOf(n);
        for (let r = 0; r < rows; r++) encrypted += grid[r][col];
    }

    document.getElementById("output").value = encrypted;
    document.getElementById("visual").innerHTML = "";
    displayKeywordTable(keyword);
}

/* DECRYPTION */
function decryptMessage() {
    let cipher = document.getElementById("message").value.replace(/\s+/g, "");
    let keyword = document.getElementById("keyword").value;

    if (!cipher || !keyword) return alert("Enter cipher & keyword!");

    let order = getKeywordOrder(keyword);
    let cols = keyword.length;
    let rows = Math.ceil(cipher.length / cols);

    let grid = Array.from({ length: rows }, () => Array(cols).fill(""));
    let index = 0;

    for (let n = 1; n <= cols; n++) {
        let colIndex = order.indexOf(n);
        for (let r = 0; r < rows; r++) grid[r][colIndex] = cipher[index++] || "X";
    }

    let decrypted = grid.map(r => r.join("")).join("");

    document.getElementById("output").value = decrypted;

    let vis = "STEP 1: Fill columns:\n\n";
    grid.forEach(row => vis += row.join("  ") + "\n");

    vis += "\nSTEP 2: Read row-wise:\n" + decrypted;

    document.getElementById("visual").innerHTML = vis;
    displayKeywordTable(keyword);
}

/* SHOW STEPS WITH COLUMN HIGHLIGHT */
function showSteps() {
    let text = document.getElementById("message").value.replace(/\s+/g, "");
    let keyword = document.getElementById("keyword").value;

    if (!text || !keyword) return alert("Enter message and keyword!");

    let order = getKeywordOrder(keyword);
    let cols = keyword.length;
    let rows = Math.ceil(text.length / cols);

    let vis = "STEP 1: Fill row-wise:\n\n";

    let grid = [];
    let index = 0;

    for (let r = 0; r < rows; r++) {
        let row = [];
        for (let c = 0; c < cols; c++) row.push(text[index++] || "X");
        grid.push(row);
        vis += row.join("  ") + "\n";
    }

    vis += "\nSTEP 2: Read columns in order:\n";
    vis += "Order: " + order.join(", ") + "\n\n";

    let encrypted = "";
    for (let n = 1; n <= cols; n++) {
        let col = order.indexOf(n);
        vis += `Column ${n} → `;

        for (let r = 0; r < rows; r++) {
            encrypted += grid[r][col];
            vis += grid[r][col] + " ";
        }

        vis += "\n";
    }

    vis += "\nEncrypted Text: " + encrypted;

    document.getElementById("visual").innerHTML = vis;
    displayKeywordTable(keyword);
}

/* Keyword Table */
function displayKeywordTable(keyword) {
    let order = getKeywordOrder(keyword);

    let html = `<table class="keyword-table">
        <tr><th>Letter</th><th>Index</th><th>Order</th></tr>`;

    keyword.split("").forEach((ch, i) => {
        html += `<tr>
            <td>${ch}</td>
            <td>${i + 1}</td>
            <td>${order[i]}</td>
        </tr>`;
    });

    html += "</table>";

    document.getElementById("keywordTable").innerHTML = html;
}
