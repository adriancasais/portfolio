const fs = require('fs');
const path = require('path');

const cssPath = path.join(__dirname, 'css', 'style.css');
const jsPath = path.join(__dirname, 'Javascript', 'script.js');

const contactCss = `

/* ========================================================= */
/* ====== CONTACT PAGE RECONSTRUCTION ====== */
/* ========================================================= */

.contact-container {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 20px;
    margin-bottom: 30px;
}
.contact-card {
    background: rgba(255, 255, 255, 0.05);
    padding: 25px;
    border-radius: 15px;
    border: 1px solid rgba(255, 255, 255, 0.1);
    cursor: pointer;
    transition: all 0.3s ease;
    text-align: center;
}
.contact-card:hover {
    border-color: var(--accent-gold);
    transform: translateY(-5px);
    box-shadow: 0 10px 20px rgba(0,0,0,0.2), inset 0 0 15px rgba(255,204,0,0.05);
}
.light-mode .contact-card {
    background: rgba(255, 255, 255, 0.8);
    border: 1px solid rgba(0, 0, 0, 0.1);
}
.light-mode .contact-card:hover {
    border-color: var(--primary-blue);
    box-shadow: 0 10px 20px rgba(0,0,0,0.05), 0 0 15px rgba(0,112,255,0.1);
}
.icon-box {
    font-size: 2.5rem;
    color: var(--accent-gold);
    margin-bottom: 15px;
}
.light-mode .icon-box { color: var(--primary-blue); }

#quick-access {
    margin-bottom: 40px;
    text-align: center;
}
.access-content {
    display: none;
    background: rgba(0, 0, 0, 0.3);
    padding: 30px;
    border-radius: 15px;
    border: 1px solid rgba(255, 204, 0, 0.2);
    animation: fadeInUp 0.4s ease;
}
.light-mode .access-content {
    background: rgba(255, 255, 255, 0.9);
    border: 1px solid var(--primary-blue);
}
.access-content h3 {
    font-size: 1.8rem;
    margin: 10px 0 20px 0;
    color: var(--text-white);
}
.access-content img {
    width: 100px;
    height: 100px;
    border-radius: 50%;
    margin-bottom: 15px;
    border: 3px solid var(--accent-gold);
}
.light-mode .access-content img { border-color: var(--primary-blue); }

.btn-action {
    padding: 12px 25px;
    background: var(--accent-gold);
    color: #000;
    border-radius: 25px;
    text-decoration: none;
    font-weight: bold;
    display: inline-block;
    cursor: pointer;
    border: none;
    font-size: 1rem;
    transition: 0.3s;
}
.light-mode .btn-action {
    background: var(--primary-blue);
    color: white;
}
.btn-action:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(255,204,0,0.3);
}
.light-mode .btn-action:hover { box-shadow: 0 5px 15px rgba(0,112,255,0.3); background: #005bb5; }

.form-container {
    background: rgba(255, 255, 255, 0.03);
    border-radius: 20px;
    padding: 40px;
    border: 1px solid rgba(255, 255, 255, 0.1);
    max-width: 600px;
    margin: 0 auto;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
}
.light-mode .form-container {
    background: rgba(255, 255, 255, 0.85);
    border: 1px solid rgba(0, 0, 0, 0.1);
}
.form-container h3 { text-align: center; margin-bottom: 25px; color: var(--accent-gold); }
.light-mode .form-container h3 { color: var(--primary-blue); }

.form-group {
    margin-bottom: 20px;
    text-align: left;
}
.form-group label {
    display: block;
    margin-bottom: 8px;
    font-weight: 500;
    color: var(--text-gray);
}
.form-control {
    width: 100%;
    padding: 15px;
    background: rgba(0, 0, 0, 0.4);
    border: 1px solid rgba(255, 255, 255, 0.1);
    color: var(--text-white);
    border-radius: 8px;
    font-family: inherit;
    font-size: 1rem;
    transition: border-color 0.3s;
}
.light-mode .form-control {
    background: white;
    border: 1px solid rgba(0,0,0,0.2);
}
.form-control:focus {
    border-color: var(--accent-gold);
    outline: none;
}
.light-mode .form-control:focus { border-color: var(--primary-blue); box-shadow: 0 0 10px rgba(0,112,255,0.1); }

.btn-send {
    width: 100%;
    padding: 15px;
    background: transparent;
    border: 2px solid var(--accent-gold);
    color: var(--accent-gold);
    font-weight: bold;
    border-radius: 8px;
    font-size: 1.1rem;
    cursor: pointer;
    transition: 0.3s;
}
.light-mode .btn-send {
    border-color: var(--primary-blue);
    color: var(--primary-blue);
}
.btn-send:hover {
    background: var(--accent-gold);
    color: #000;
}
.light-mode .btn-send:hover {
    background: var(--primary-blue);
    color: white;
}
`;

let currentCss = fs.readFileSync(cssPath, 'utf8');
if (!currentCss.includes('====== CONTACT PAGE RECONSTRUCTION ======')) {
    fs.writeFileSync(cssPath, currentCss + '\n' + contactCss, 'utf8');
}


const contactJs = `
/* ========================================================= */
/* ====== CONTACT PAGE JS ====== */
/* ========================================================= */

// These must be on the window object because they are called via inline HTML 'onclick'
window.showAccess = function(id) {
    document.querySelectorAll('.access-content').forEach(el => el.style.display = 'none');
    const placeholder = document.getElementById('placeholder-text');
    if (placeholder) placeholder.style.display = 'none';
    const tgt = document.getElementById(id + '-content');
    if(tgt) tgt.style.display = 'block';
};

window.copyPhone = function() {
    const p = document.getElementById('phone-num');
    if (p) {
        navigator.clipboard.writeText(p.innerText).then(() => {
            alert("Phone number copied to clipboard!");
        });
    }
};

document.addEventListener('DOMContentLoaded', () => {
    const f = document.getElementById('contact-form');
    if (f) {
        f.addEventListener('submit', (e) => {
            e.preventDefault(); // For demo purposes, we intercept the submit
            const status = document.getElementById('form-status');
            if(status) status.style.display = 'block';
            f.reset();
            setTimeout(() => {
                if(status) status.style.display = 'none';
            }, 5000);
        });
    }
});
`;

let currentJs = fs.readFileSync(jsPath, 'utf8');
if (!currentJs.includes('====== CONTACT PAGE JS ======')) {
    fs.writeFileSync(jsPath, currentJs + '\n' + contactJs, 'utf8');
}

console.log("Contact page CSS/JS reconstructed.");
