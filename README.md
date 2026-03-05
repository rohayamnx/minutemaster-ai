<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# MinuteMaster AI

## Brief About This Project

MinuteMaster AI is a modern web application designed to automate the process of creating meeting minutes. It allows users to upload audio files or record audio directly within the browser. The application then leverages Google's Gemini AI to accurately transcribe the audio and automatically generate professional, structured meeting minutes. Users can even provide custom prompts to tailor the format and focus of the generated minutes to their specific needs.

Built with React, Vite, and Tailwind CSS, it offers a seamless and aesthetically pleasing user interface, while using the `@google/genai` SDK for powerful AI audio processing capabilities.

## Features
- 🎙️ **Audio Recording & Upload:** Record audio directly from your browser or upload existing audio files.
- 📝 **Automated Transcription:** Quickly get accurate text transcripts of your meetings.
- 🤖 **AI-Powered Minutes Generation:** Automatically turn transcripts into structured meeting minutes.
- ⚙️ **Custom Instructions:** Provide custom prompts to format the minutes exactly how you need them (e.g., focus on action items, specific formal structures).
- 🎨 **Modern UI:** A clean, responsive design built with Tailwind CSS.

## How to Replicate and Run Locally

Follow these steps to set up and run the MinuteMaster AI project on your local machine.

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [npm](https://www.npmjs.com/) (comes with Node.js)
- A **Google Gemini API Key**. You can get one from [Google AI Studio](https://aistudio.google.com/).

### Installation Steps

1. **Clone the repository** (or navigate to the project directory):
   ```bash
   cd minutemaster-ai
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables**:
   Create a `.env` file in the root directory (you can copy `.env.example` if it exists):
   ```bash
   cp .env.example .env
   ```
   Open the `.env` file and replace the placeholder with your actual Gemini API Key:
   ```env
   GEMINI_API_KEY="your_actual_api_key_here"
   ```

4. **Run the development server**:
   ```bash
   npm run dev
   ```

5. **Open the application**:
   Open your browser and navigate to the local server URL provided in the terminal (e.g., `http://localhost:3000`).

### Building for Production
To create a production-ready build, run:
```bash
npm run build
```
You can then preview the build using:
```bash
npm run preview
```
