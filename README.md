# React UI Generator System

A deterministic React UI generation system with three specialized agents: Planner, Generator, and Explainer.

## Features

### 📋 Planner Agent
- Converts user intent into structured UI plans
- Outputs strict JSON format
- Supports create and modify modes
- Includes input sanitization
- Determines optimal layout (single-column, two-column, dashboard)

### ⚙️ Generator Agent
- Converts validated UI plans into React JavaScript code
- Generates proper component imports
- Creates layout-specific code structures
- Maintains component IDs and props
- Outputs clean, runnable React components

### 📝 Explainer Agent
- Explains reasoning behind UI structure
- Details component selection logic
- Describes layout choices
- Explains modifications when applicable
- Ensures consistency documentation

## Allowed Components

The system only uses these 8 predefined components:
- **Button** - Interactive elements with variants
- **Card** - Content containers with titles
- **Input** - Form input fields
- **Table** - Data tables with customizable columns
- **Modal** - Overlay dialogs
- **Sidebar** - Fixed side navigation
- **Navbar** - Top navigation bar
- **Chart** - Data visualization (line, bar, pie)

## Layout Types

1. **Single Column** - Stacked components vertically
2. **Two Column** - Split layout with main and secondary areas
3. **Dashboard** - Grid-based layout for multiple widgets

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open http://localhost:3000 in your browser

## Usage

1. **Start with the Planner** - Enter your UI requirements and generate a JSON plan
2. **Use the Generator** - Convert the plan into React code
3. **Review with Explainer** - Understand the reasoning behind the generated UI

## System Rules

- No custom components allowed beyond the 8 predefined ones
- No inline styles or CSS classes
- No external libraries except the specified dependencies
- Deterministic output - same input produces same result
- Component IDs remain stable across modifications
- Minimal changes for modifications

## File Structure

```
src/
├── components/
│   ├── index.js          # Component exports
│   ├── Button.js         # Button component
│   ├── Card.js           # Card component
│   ├── Input.js          # Input component
│   ├── Table.js          # Table component
│   ├── Modal.js          # Modal component
│   ├── Sidebar.js        # Sidebar component
│   ├── Navbar.js         # Navbar component
│   ├── Chart.js          # Chart component
│   ├── Planner.js        # Planner agent
│   ├── Generator.js      # Generator agent
│   └── Explainer.js      # Explainer agent
├── App.js                # Main application with routing
└── index.js              # React entry point
```

## Example Workflow

1. User enters: "Create a dashboard with user stats and charts"
2. Planner generates JSON plan with dashboard layout and Chart components
3. Generator creates React code with grid layout and Chart imports
4. Explainer describes why dashboard layout was chosen and how charts help visualize data

## Dependencies

- React 18.2.0
- React Router DOM 6.8.0
- Recharts 2.5.0 (for Chart component)
- React Scripts 5.0.1
