# Wall Text to Checklist Converter

A web application that transforms wall text into an optimized checklist using Mistral's AI API.

## Features

- **Text Input**: Paste any wall of text (emails, notes, meeting minutes, etc.)
- **API Key Management**: Enter and save your Mistral API key in local storage
- **Intelligent Extraction**: Uses Mistral's AI to extract action items and shorten phrases
- **Checkbox Format**: Outputs a clean markdown-style checklist with `[ ]` checkboxes
- **Optimization**: Removes unnecessary words and focuses on actionable items

## Requirements

- Mistral API key (user-provided)
- Modern web browser with JavaScript enabled
- Internet connection to call Mistral API

## How to Use

1. Enter your Mistral API key in the provided field and save it
2. Paste your wall text into the input area
3. Click "Generate Checklist"
4. Copy the optimized checklist from the output area

## Technical Details

- Uses Mistral's API for text processing
- API key is stored in browser's localStorage
- Responsive design with Bootstrap 5
- Pure vanilla JavaScript (no frameworks)
