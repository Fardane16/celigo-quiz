# Celigo Certification Quiz

A beautiful, interactive quiz application for Celigo platform certification exam preparation.

## Features

✨ **Beautiful Design**
- Glass morphism UI with modern styling
- Responsive design for all devices
- Smooth animations and transitions
- Dark theme with white glass overlays

🎯 **Quiz Functionality**
- 30 Celigo certification questions
- Multiple choice with checkbox selection
- Single and multi-answer questions
- Real-time progress tracking
- Instant answer verification
- Green highlighting for correct answers
- Red highlighting for incorrect selections

📊 **Score Tracking**
- Final score display with percentage
- Performance feedback
- Try again functionality

## Getting Started

### Prerequisites

- Node.js 16+ 
- npm or yarn

### Installation

1. Clone or extract this project
2. Install dependencies:

\`\`\`bash
npm install
\`\`\`

### Development

Run the development server:

\`\`\`bash
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) in your browser to see the quiz.

### Production Build

Build for production:

\`\`\`bash
npm run build
npm start
\`\`\`

## Project Structure

\`\`\`
celigo-quiz/
├── pages/
│   ├── _app.tsx          # Next.js app wrapper
│   ├── _document.tsx     # HTML document
│   └── index.tsx         # Main page
├── components/
│   └── Quiz.tsx          # Quiz component
├── lib/
│   └── questions.ts      # Question database
├── styles/
│   └── globals.css       # Global styles
├── public/               # Static assets
├── package.json
├── tsconfig.json
├── tailwind.config.js
├── postcss.config.js
├── next.config.js
└── README.md
\`\`\`

## Technologies Used

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **React Hooks** - State management

## Features in Detail

### Quiz Interface
- Clean, modern design with glass morphism effects
- Question numbering and progress tracking
- Checkbox selection for flexible answering
- Immediate visual feedback on submission

### Answer Verification
- Correct answers highlighted in green
- Incorrect selections highlighted in red
- Score calculation and percentage display
- Performance-based feedback messages

### Responsive Design
- Mobile-friendly layout
- Optimized for tablets and desktops
- Touch-friendly checkboxes
- Readable text at all sizes

## Customization

### Adding More Questions

Edit \`lib/questions.ts\`:

\`\`\`typescript
{
  id: 31,
  question: "Your question here?",
  options: ["Option 1", "Option 2", "Option 3", "Option 4"],
  correct: [0] // Index of correct answer(s)
}
\`\`\`

### Styling

Modify \`tailwind.config.js\` and \`styles/globals.css\` to customize colors and fonts.

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## Performance

- Optimized bundle size
- Fast page loads
- Smooth animations
- Efficient state management

## License

This project is open source and available for educational purposes.

## Support

For issues or questions, please refer to the Celigo documentation or contact support.

---

**Happy studying! Good luck on your Celigo certification exam! 🚀**
