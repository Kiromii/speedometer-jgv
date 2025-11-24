// Referensi ke elemen-elemen HTML
const speedValue = document.getElementById('speed-value');
const gearDisplay = document.getElementById('gear-display');
const rpmFill = document.getElementById('rpm-fill');
const fuelFill = document.getElementById('fuel-fill');
const healthFill = document.getElementById('health-fill');
const hudContainer = document.getElementById('hud-container');

// Konstanta untuk animasi RPM
const RPM_MAX_OFFSET = 314; // Sesuai stroke-dasharray di CSS

// Fungsi untuk memperbarui HUD
window.updateHUD = (data) => {
    if (!data) return;

    // Update Speed
    if (data.speed !== undefined) {
        speedValue.innerText = Math.round(data.speed);
    }

    // Update Gear
    if (data.gear !== undefined) {
        gearDisplay.innerText = data.gear;
    }

    // Update RPM
    if (data.rpm !== undefined) {
        const rpmPercentage = data.rpm;
        const offset = RPM_MAX_OFFSET - (RPM_MAX_OFFSET * rpmPercentage);
        rpmFill.style.strokeDashoffset = offset;
    }

    // Update Fuel
    if (data.fuel !== undefined) {
        updateBar(fuelFill, data.fuel);
    }

    // Update Health
    if (data.health !== undefined) {
        updateBar(healthFill, data.health);
    }
};

// Fungsi untuk mengupdate bar dan warnanya
function updateBar(element, value) {
    element.style.height = `${value}%`;
    element.classList.remove('warning', 'critical');

    if (value < 25) {
        element.classList.add('critical');
    } else if (value < 50) {
        element.classList.add('warning');
    }
}

// Fungsi untuk menampilkan/menyembunyikan HUD
window.showHUD = () => {
    hudContainer.classList.add('active');
};

window.hideHUD = () => {
    hudContainer.classList.remove('active');
};