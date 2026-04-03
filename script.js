const imgBox     = document.getElementById('imgBox');
const qrImage    = document.getElementById('qrimage');
const qrText     = document.getElementById('qrtext');
const generateBtn = document.getElementById('generateBtn');

// Enter-Taste auslösen
qrText.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
        generateQRCode();
    }
});

function generateQRCode() {
    const text = qrText.value.trim();

    if (text.length === 0) {
        // Fehlerzustand: Shake-Animation + roten Rand
        qrText.classList.add('error');
        setTimeout(() => {
            qrText.classList.remove('error');
        }, 1000);
        return;
    }

    // Altes Bild zurücksetzen (verhindert Flackern beim Neugenerieren)
    imgBox.classList.remove('show-image');

    // Kurze Verzögerung für saubere Transition
    setTimeout(() => {
        const apiUrl =
            'https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=' +
            encodeURIComponent(text);

        qrImage.src = apiUrl;

        qrImage.onload = function () {
            imgBox.classList.add('show-image');
        };
    }, 150);
}

function downloadQRCode() {
    const src = qrImage.src;
    if (!src) return;

    const link = document.createElement('a');
    link.href = src;
    link.download = 'qrcode.png';
    link.target = '_blank';
    link.click();
}
