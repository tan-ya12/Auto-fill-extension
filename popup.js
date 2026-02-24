const profiles = {
    student: ["name","gender","dob","usn","branch","sem","section","college","email","phone","altPhone","address","fatherName","motherName","parentPhone"],
    hostel: ["name", "room", "block", "guardian", "guardianPhone", "address"],
    exam: ["name", "enroll", "subject", "center", "branch", "sem"],
    parent: ["parentName", "parentPhone", "relation", "address"]
};

// Generate input fields for selected profile
function loadFields(profile) {
    profiles[profile].forEach(f => {

    let field;

    // 👇 Gender Dropdown
    if (f === "gender") {
        field = document.createElement("select");
        field.innerHTML = `
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
        `;
    }

    // 👇 Blood Group Dropdown
    else if (f === "bloodGroup") {
        field = document.createElement("select");
        field.innerHTML = `
            <option value="">Select Blood Group</option>
            <option>A+</option><option>A-</option>
            <option>B+</option><option>B-</option>
            <option>O+</option><option>O-</option>
            <option>AB+</option><option>AB-</option>
        `;
    }

    // 👇 Semester Dropdown
    else if (f === "sem") {
        field = document.createElement("select");
        field.innerHTML = `
            <option value="">Select Semester</option>
            <option>1</option><option>2</option>
            <option>3</option><option>4</option>
            <option>5</option><option>6</option>
            <option>7</option><option>8</option>
        `;
    }

    // 👇 Default Text Input
    else {
        field = document.createElement("input");
        field.placeholder = f.replace(/([A-Z])/g, ' $1').toUpperCase();
    }

    field.id = f;
    document.getElementById("fields").appendChild(field);
});
    

    // Load existing saved values
    chrome.storage.sync.get(profile, (res) => {
        if (res[profile]) {
            Object.keys(res[profile]).forEach(key => {
                const field = document.getElementById(key);
                if (field) field.value = res[profile][key];
            });
        }
    });
}

document.getElementById("profile").addEventListener("change", (e) => {
    loadFields(e.target.value);
});

// Default load student
loadFields("student");

const saveBtn = document.getElementById("saveBtn");

saveBtn.addEventListener("click", () => {

    const profile = document.getElementById("profile").value;
    const data = {};

    profiles[profile].forEach(f => {
        data[f] = document.getElementById(f)?.value || "";
    });

    chrome.storage.sync.set({ [profile]: data }, () => {

        saveBtn.innerText = "✓ Saved!";
        saveBtn.style.background = "#16a34a";

        setTimeout(() => {
            window.close();
        }, 700);

    });
});

 