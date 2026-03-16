function generatePassword(length = 16) {

    const chars =
        "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()";

    let password = "";

    for (let i = 0; i < length; i++) {
        password += chars.charAt(Math.floor(Math.random() * chars.length));
    }

    return password;
}

document.getElementById("generate").addEventListener("click", () => {

    const pass = generatePassword();

    document.getElementById("password").value = pass;

});

document.getElementById("save").addEventListener("click", () => {

    const site = document.getElementById("site").value;
    const password = document.getElementById("password").value;

    if (!site || !password) return;

    chrome.storage.local.get(["passwords"], (data) => {

        const passwords = data.passwords || {};

        passwords[site] = password;

        chrome.storage.local.set({ passwords }, loadPasswords);

    });

});

function loadPasswords() {

    chrome.storage.local.get(["passwords"], (data) => {

        const list = document.getElementById("list");

        list.innerHTML = "";

        const passwords = data.passwords || {};

        for (const site in passwords) {

            const li = document.createElement("li");

            li.textContent = `${site} : ${passwords[site]}`;

            list.appendChild(li);

        }

    });

}

document.addEventListener("DOMContentLoaded", loadPasswords);
