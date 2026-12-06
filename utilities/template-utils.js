/**
 * Template Variable Replacer
 * Replace template variables with actual values
 */

function replaceTemplateVariables(template, variables) {
    let html = template;
    
    for (const [key, value] of Object.entries(variables)) {
        const regex = new RegExp(`{{${key}}}`, 'g');
        html = html.replace(regex, value || '');
    }
    
    return html;
}

/**
 * Escape HTML special characters
 */
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

/**
 * Sanitize user input
 */
function sanitizeInput(input) {
    return escapeHtml(input).trim();
}

/**
 * Format currency
 */
function formatCurrency(amount, currency = 'USD') {
    const formatter = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: currency,
    });
    return formatter.format(amount);
}

/**
 * Format date
 */
function formatDate(date, locale = 'en-US') {
    const options = {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    };
    return new Date(date).toLocaleDateString(locale, options);
}

/**
 * Generate order summary HTML
 */
function generateOrderSummary(order) {
    const items = order.items.map(item => `
        <tr>
            <td>${escapeHtml(item.name)}</td>
            <td style="text-align: center;">${item.quantity}</td>
            <td class="price">${formatCurrency(item.price)}</td>
        </tr>
    `).join('');
    
    return `
        <table class="order-table">
            <thead>
                <tr>
                    <th>Product</th>
                    <th style="text-align: center;">Qty</th>
                    <th class="price">Price</th>
                </tr>
            </thead>
            <tbody>
                ${items}
            </tbody>
        </table>
        <div class="summary">
            <div class="summary-row">
                <span>Subtotal</span>
                <span>${formatCurrency(order.subtotal)}</span>
            </div>
            <div class="summary-row">
                <span>Shipping</span>
                <span>${formatCurrency(order.shipping)}</span>
            </div>
            <div class="summary-row">
                <span>Tax</span>
                <span>${formatCurrency(order.tax)}</span>
            </div>
            <div class="summary-row">
                <span>Total</span>
                <span>${formatCurrency(order.total)}</span>
            </div>
        </div>
    `;
}

/**
 * Generate address block HTML
 */
function generateAddressBlock(label, address) {
    return `
        <div class="address-box">
            <h4>${label}</h4>
            <p>${escapeHtml(address.name)}</p>
            <p>${escapeHtml(address.street)}</p>
            <p>${escapeHtml(address.city)}, ${escapeHtml(address.state)} ${escapeHtml(address.zip)}</p>
        </div>
    `;
}

/**
 * Generate features list
 */
function generateFeaturesList(features) {
    const list = features.map(feature => `
        <li>${escapeHtml(feature)}</li>
    `).join('');
    
    return `
        <div class="feature-list">
            <ul>
                ${list}
            </ul>
        </div>
    `;
}

/**
 * Generate button HTML
 */
function generateButton(text, url, style = 'primary') {
    return `<a href="${escapeHtml(url)}" class="button button-${style}">${escapeHtml(text)}</a>`;
}

/**
 * Validate email
 */
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

/**
 * Export functions for module usage
 */
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        replaceTemplateVariables,
        escapeHtml,
        sanitizeInput,
        formatCurrency,
        formatDate,
        generateOrderSummary,
        generateAddressBlock,
        generateFeaturesList,
        generateButton,
        validateEmail
    };
}
