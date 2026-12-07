function caesarCipher(text, shift) {

    let result = "";

    for (let i = 0; i < text.length; i++) {

        let char = text[i];

        // Uppercase letters
        if (char >= 'A' && char <= 'Z') {

            let code =
                char.charCodeAt(0) - 65;

            let newCode =
                (code + shift + 26) % 26;

            result +=
                String.fromCharCode(newCode + 65);
        }

        // Lowercase letters
        else if (char >= 'a' && char <= 'z') {

            let code =
                char.charCodeAt(0) - 97;

            let newCode =
                (code + shift + 26) % 26;

            result +=
                String.fromCharCode(newCode + 97);
        }

        // Numbers, spaces and symbols
        else {

            result += char;
        }
    }

    return result;
}


/* Encrypt */

function encryptMessage() {

    let message =
        document.getElementById("message").value;

    let shift =
        parseInt(
            document.getElementById("shift").value
        );

    if (message.trim() === "") {

        alert("Please enter a message.");

        return;
    }

    if (isNaN(shift) || shift < 0 || shift > 25) {

        alert("Please enter a shift value between 0 and 25.");

        return;
    }

    let encrypted =
        caesarCipher(message, shift);

    document.getElementById("result").textContent =
        encrypted;

    document.getElementById("status").textContent =
        "Encrypted ✓";
}


/* Decrypt */

function decryptMessage() {

    let message =
        document.getElementById("message").value;

    let shift =
        parseInt(
            document.getElementById("shift").value
        );

    if (message.trim() === "") {

        alert("Please enter a message.");

        return;
    }

    if (isNaN(shift) || shift < 0 || shift > 25) {

        alert("Please enter a shift value between 0 and 25.");

        return;
    }

    let decrypted =
        caesarCipher(message, -shift);

    document.getElementById("result").textContent =
        decrypted;

    document.getElementById("status").textContent =
        "Decrypted ✓";
}


/* Reset */

function resetCipher() {

    document.getElementById("message").value = "";

    document.getElementById("shift").value = 3;

    document.getElementById("result").textContent =
        "Your encrypted or decrypted message will appear here.";

    document.getElementById("status").textContent =
        "Ready";
}