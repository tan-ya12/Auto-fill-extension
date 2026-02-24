// Floating button
const btn = document.createElement("button");
btn.innerText = "Auto-Fill";
btn.style.position = "fixed";
btn.style.bottom = "20px";
btn.style.right = "20px";
btn.style.padding = "12px 18px";
btn.style.background = "#4CAF50";
btn.style.color = "white";
btn.style.border = "none";
btn.style.borderRadius = "8px";
btn.style.zIndex = "999999";
btn.style.cursor = "pointer";
document.body.appendChild(btn);

// Helper function
function fill(selector, value) {
    const el = document.querySelector(selector);
    if (el && value) {
        el.focus();
        el.value = value;
        el.dispatchEvent(new Event("input", { bubbles: true }));
        el.dispatchEvent(new Event("change", { bubbles: true }));
    }
}

btn.onclick = () => {
    chrome.storage.sync.get(null, (res) => {

        const profile = prompt("Which profile? (student / hostel / exam / parent)", "student");
        const d = res[profile];
        if (!d) return alert("No data saved!");

        // Generic autofill
        Object.keys(d).forEach(key => {
            fill(`input[name="${key}"]`, d[key]);
            fill(`textarea[name="${key}"]`, d[key]);
        });

        // Google Forms support
        autofillGoogleForms(d);

        alert("Form filled!");

        // Auto submit
        const submitBtn = document.querySelector('button[type="submit"], input[type="submit"]');
        submitBtn?.click();
    });
};

function autofillGoogleForms(data) {
    const questions = document.querySelectorAll('div[role="listitem"]');

    questions.forEach(q => {
        const label = q.innerText.toLowerCase();

        Object.keys(data).forEach(key => {
            if (label.includes(key.toLowerCase())) {
                const input = q.querySelector('input.whsOnd');
                if (input) {
                    input.value = data[key];
                    input.dispatchEvent(new Event("input", { bubbles: true }));
                }
                const textarea = q.querySelector('textarea');
                if (textarea) {
                    textarea.value = data[key];
                    textarea.dispatchEvent(new Event("input", { bubbles: true }));
                }
            }
        });
    });
}
function smartFill(data) {

    Object.keys(data).forEach(key => {

        const value = data[key];
        if (!value) return;

        const selectors = [
            `input[name="${key}"]`,
            `input[id="${key}"]`,
            `textarea[name="${key}"]`,
            `input[placeholder*="${key}"]`,
            `input[aria-label*="${key}"]`
        ];

        for (let sel of selectors) {
            const el = document.querySelector(sel);
            if (el) {
                el.focus();
                el.value = value;
                el.dispatchEvent(new Event("input", { bubbles: true }));
                el.dispatchEvent(new Event("change", { bubbles: true }));
                break;
            }
        }
    });

    console.log("Smart autofill completed");
}