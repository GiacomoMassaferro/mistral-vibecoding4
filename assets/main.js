const $one = document.querySelector.bind(document);
const $all = document.querySelectorAll.bind(document);

// DOM Elements
const apiKeyInput = $one('#apiKeyInput');
const saveApiKeyBtn = $one('#saveApiKeyBtn');
const apiKeyStatus = $one('#apiKeyStatus');
const inputText = $one('#inputText');
const outputText = $one('#outputText');
const generateBtn = $one('#generateBtn');
const generateBtnText = $one('#generateBtnText');
const generateBtnSpinner = $one('#generateBtnSpinner');
const copyBtn = $one('#copyBtn');
const errorAlert = $one('#errorAlert');

// Constants
const STORAGE_KEY = 'mistral_api_key';
const API_URL = 'https://api.mistral.ai/v1/chat/completions';

// Initialize the application
const init = () => {
    loadApiKey();
    setupEventListeners();
};

// Load API key from localStorage
const loadApiKey = () => {
    const savedKey = localStorage.getItem(STORAGE_KEY);
    if (savedKey) {
        apiKeyInput.value = savedKey;
        updateApiKeyStatus(true);
    } else {
        updateApiKeyStatus(false);
    }
};

// Update API key status display
const updateApiKeyStatus = (isSaved) => {
    if (isSaved) {
        apiKeyStatus.textContent = 'API key saved in localStorage';
        apiKeyStatus.className = 'text-success small';
    } else {
        apiKeyStatus.textContent = 'No API key saved. Enter and save your Mistral API key.';
        apiKeyStatus.className = 'text-muted small';
    }
};

// Setup event listeners
const setupEventListeners = () => {
    // Save API key
    saveApiKeyBtn.addEventListener('click', saveApiKey);
    
    // Generate checklist
    generateBtn.addEventListener('click', generateChecklist);
    
    // Copy to clipboard
    copyBtn.addEventListener('click', copyToClipboard);
};

// Save API key to localStorage
const saveApiKey = () => {
    const key = apiKeyInput.value.trim();
    if (key) {
        localStorage.setItem(STORAGE_KEY, key);
        updateApiKeyStatus(true);
        showAlert('API key saved successfully!', 'success');
    } else {
        showAlert('Please enter an API key first.', 'danger');
    }
};

// Show alert message
const showAlert = (message, type) => {
    errorAlert.textContent = message;
    errorAlert.className = `alert alert-${type} mt-3`;
    errorAlert.classList.remove('d-none');
    
    // Hide after 5 seconds if success
    if (type === 'success') {
        setTimeout(() => {
            errorAlert.classList.add('d-none');
        }, 5000);
    }
};

// Generate checklist from input text
const generateChecklist = async () => {
    const key = localStorage.getItem(STORAGE_KEY);
    if (!key) {
        showAlert('Please save your Mistral API key first.', 'danger');
        return;
    }
    
    const text = inputText.value.trim();
    if (!text) {
        showAlert('Please enter some text to process.', 'danger');
        return;
    }
    
    // Show loading state
    generateBtn.disabled = true;
    generateBtnText.textContent = 'Generating...';
    generateBtnSpinner.classList.remove('d-none');
    outputText.value = '';
    errorAlert.classList.add('d-none');
    
    try {
        const checklist = await callMistralAPI(text, key);
        outputText.value = checklist;
    } catch (error) {
        showAlert(`Error: ${error.message}`, 'danger');
        outputText.value = '';
    } finally {
        // Restore button state
        generateBtn.disabled = false;
        generateBtnText.textContent = 'Generate Checklist';
        generateBtnSpinner.classList.add('d-none');
    }
};

// Call Mistral API to extract checklist
const callMistralAPI = async (text, apiKey) => {
    const prompt = `Transform the following wall text into a concise checklist. Extract only actionable items and important points. Shorten phrases where possible. Format each item as a markdown checkbox: [ ] item text. Do not add any additional text, explanations, or formatting. Just return the checklist items, one per line.

Text to process:
${text}`;
    
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
            model: 'mistral-tiny',
            messages: [
                {
                    role: 'user',
                    content: prompt
                }
            ],
            temperature: 0.3,
            max_tokens: 1000
        })
    });
    
    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || `API returned status ${response.status}`);
    }
    
    const data = await response.json();
    return data.choices[0].message.content;
};

// Copy output to clipboard
const copyToClipboard = () => {
    const text = outputText.value;
    if (!text) {
        showAlert('Nothing to copy.', 'warning');
        return;
    }
    
    navigator.clipboard.writeText(text).then(() => {
        showAlert('Checklist copied to clipboard!', 'success');
    }).catch(() => {
        // Fallback for older browsers
        outputText.select();
        document.execCommand('copy');
        showAlert('Checklist copied to clipboard!', 'success');
    });
};

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', init);
