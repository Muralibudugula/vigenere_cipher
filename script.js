function vigenereEncrypt(plainText, key) {
    let result = "";
    plainText = plainText.toUpperCase();
    key = key.toUpperCase();

    let keyIndex = 0;
    for (let i = 0; i < plainText.length; i++) {
        let ptChar = plainText.charCodeAt(i);
        if (ptChar >= 65 && ptChar <= 90) {
            let keyChar = key.charCodeAt(keyIndex % key.length);
            let cipherChar = ((ptChar - 65) + (keyChar - 65)) % 26 + 65;
            result += String.fromCharCode(cipherChar);
            keyIndex++;
        } else {
            // Non-alphabetic characters are added unchanged
            result += plainText.charAt(i);
        }
    }

    return result;
}

function vigenereDecrypt(cipherText, key) {
    let result = "";
    cipherText = cipherText.toUpperCase();
    key = key.toUpperCase();

    let keyIndex = 0;
    for (let i = 0; i < cipherText.length; i++) {
        let ctChar = cipherText.charCodeAt(i);
        if (ctChar >= 65 && ctChar <= 90) {
            let keyChar = key.charCodeAt(keyIndex % key.length);
            let plainChar = ((ctChar - 65) - (keyChar - 65) + 26) % 26 + 65;
            result += String.fromCharCode(plainChar);
            keyIndex++;
        } else {
            // Non-alphabetic characters are added unchanged
            result += cipherText.charAt(i);
        }
    }

    return result;
}

function resetFields() {
    document.getElementById("plaintext").value = "";
    document.getElementById("key").value = "";
    document.getElementById("output").value = "";
    document.getElementById("fileInput").value = "";
}

function parseFileContent(content) {
    // Expected format: PLAIN TEXT: ... \n KEY: ...
    let plainTextMatch = content.match(/PLAIN TEXT:\s*(.*)/i);
    let keyMatch = content.match(/KEY:\s*(.*)/i);

    if (plainTextMatch && keyMatch) {
        return {
            plainText: plainTextMatch[1].trim(),
            key: keyMatch[1].trim()
        };
    } else {
        return null;
    }
}

document.getElementById("encryptBtn").addEventListener("click", () => {
    let plainText = document.getElementById("plaintext").value;
    let key = document.getElementById("key").value;
    if (!plainText || !key) {
        alert("Please enter both plain text and key.");
        return;
    }
    let cipherText = vigenereEncrypt(plainText, key);
    document.getElementById("output").value = cipherText;
});

document.getElementById("decryptBtn").addEventListener("click", () => {
    let cipherText = document.getElementById("plaintext").value;
    let key = document.getElementById("key").value;
    if (!cipherText || !key) {
        alert("Please enter both cipher text and key.");
        return;
    }
    let plainText = vigenereDecrypt(cipherText, key);
    document.getElementById("output").value = plainText;
});

document.getElementById("resetBtn").addEventListener("click", () => {
    resetFields();
});

document.getElementById("fileInput").addEventListener("change", (e) => {
    let file = e.target.files[0];
    if (!file) return;

    let reader = new FileReader();
    reader.onload = function(event) {
        let content = event.target.result;
        let parsed = parseFileContent(content);
        if (parsed) {
            document.getElementById("plaintext").value = parsed.plainText;
            document.getElementById("key").value = parsed.key;
            document.getElementById("output").value = "";
        } else {
            alert("File format incorrect. Please include lines:\nPLAIN TEXT: ...\nKEY: ...");
        }
    };
    reader.readAsText(file);
});
