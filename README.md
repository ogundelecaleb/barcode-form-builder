# Google Forms Clone

A production-ready Google Forms clone built with Next.js 14, TypeScript, TailwindCSS, and Redux Toolkit.

## Features

- ✅ **Form Creation**: Create forms with editable titles and descriptions
- ✅ **Multiple Question Types**: Short answer, paragraph, multiple choice, checkboxes, dropdown, linear scale, date, time
- ✅ **Sections**: Multi-section forms with drag-and-drop reordering
- ✅ **Drag & Drop**: Reorder questions and sections with @dnd-kit
- ✅ **Duplication & Copy/Paste**: Duplicate questions/sections with preserved settings
- ✅ **Validation**: Required field validation and form submission
- ✅ **Preview Mode**: Real-time form preview
- ✅ **State Management**: Redux Toolkit with localStorage persistence
- ✅ **Responsive Design**: Mobile-friendly with TailwindCSS
- ✅ **TypeScript**: Full type safety throughout the application

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **State Management**: Redux Toolkit
- **Drag & Drop**: @dnd-kit
- **Icons**: Unicode emojis for simplicity

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run the development server**:
   ```bash
   npm run dev
   ```

3. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
├── app/                    # Next.js App Router
│   ├── form/[id]/
│   │   ├── edit/          # Form editing page
│   │   └── preview/       # Form preview page
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── FormBuilder.tsx    # Main form builder
│   ├── SectionCard.tsx    # Section component
│   ├── QuestionCard.tsx   # Question component
│   └── PreviewPage.tsx    # Form preview
├── hooks/                 # Custom hooks
│   ├── useFormBuilder.ts  # Form building logic
│   └── useQuestionHandler.ts # Question operations
├── store/                 # Redux store
│   ├── formsSlice.ts      # Forms state
│   ├── questionsSlice.ts  # Questions state
│   ├── responsesSlice.ts  # Responses state
│   └── index.ts           # Store configuration
└── lib/
    └── types.ts           # TypeScript types
```

## Usage

### Creating a Form
1. Click "Create New Form" on the home page
2. Edit the form title and description
3. Add sections and questions using the interface
4. Use drag handles to reorder items
5. Configure question types and options

### Question Types
- **Short Answer**: Single-line text input
- **Paragraph**: Multi-line text area
- **Multiple Choice**: Radio button selection
- **Checkboxes**: Multi-select checkboxes
- **Dropdown**: Select dropdown menu
- **Linear Scale**: 1-5 rating scale with custom labels
- **Date**: Date picker input
- **Time**: Time picker input

### Form Management
- **Edit**: Modify form structure and content
- **Preview**: See how the form appears to users
- **Duplicate**: Copy questions or sections
- **Copy/Paste**: Transfer content between sections
- **Validation**: Set required fields and validate responses

## State Management

The application uses Redux Toolkit with three main slices:

- **formsSlice**: Manages form metadata and current form selection
- **questionsSlice**: Handles sections, questions, and drag-and-drop operations
- **responsesSlice**: Manages form submissions and user responses

Data persists in localStorage automatically.

## Accessibility

- ARIA labels on form controls
- Keyboard navigation support
- Focus management
- Screen reader compatibility
- High contrast support

## Build & Deploy

```bash
# Build for production
npm run build

# Start production server
npm start
```

## License

MIT License - feel free to use this project for learning or commercial purposes.