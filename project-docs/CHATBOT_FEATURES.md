# AI Chatbot Features

## Overview
The application now includes a fully functional AI chatbot assistant to help students with their learning.

## Features Implemented

### 1. Floating Chatbot Button
- **Icon**: Changed from 💬 to 🤖 (robot emoji)
- **Location**: Bottom-right corner of all pages
- **Animation**: Pulsing effect to draw attention
- **Styling**: Gradient pink-purple theme with glassmorphism

### 2. AI Chat Functionality
- **Real-time responses**: The chatbot provides intelligent responses based on user questions
- **Context-aware**: Understands learning-related queries about:
  - Physics, Chemistry, Mathematics, Programming, English, Tamil
  - Lesson explanations and examples
  - Practice exercises and quizzes
  - Study help and motivation
- **Loading states**: Shows "..." while processing responses
- **Error handling**: Graceful fallback if API fails

### 3. Lesson Page Integration
- **Video Player**: Left side shows YouTube educational videos (16:9 aspect ratio)
- **AI Assistant**: Right side panel with chat interface
- **Scrollable Content**: Additional learning resources below the video
- **No Quiz Mode**: Replaced quiz interface with video learning + AI chat

### 4. Chat Interface Design
- **Glassmorphism**: Frosted glass effect with blur
- **Message Bubbles**: 
  - Bot messages: White background with robot icon 🤖
  - User messages: Pink-purple gradient with user icon 👤
- **Input Field**: Clean white input with send button
- **Responsive**: Works on desktop and mobile devices

## API Endpoint
- **Route**: `/api/chat`
- **Method**: POST
- **Request**: `{ message: string }`
- **Response**: `{ response: string }`

## How It Works
1. User types a question in the chat input
2. Message is sent to `/api/chat` endpoint
3. AI analyzes the message and generates a contextual response
4. Response appears in the chat with bot styling
5. Conversation history is maintained during the session

## Usage Tips
- Ask specific questions about lesson content
- Request explanations of difficult concepts
- Get practice problems and examples
- Seek motivation and study guidance
