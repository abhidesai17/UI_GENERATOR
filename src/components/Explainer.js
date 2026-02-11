import React, { useState } from 'react';
import { Card, Input, Button, Modal } from '.';

export default function Explainer({ currentPlan, previousPlan }) {
  const [explanation, setExplanation] = useState('');
  const [showModal, setShowModal] = useState(false);

  const generateExplanation = () => {
    if (!currentPlan) {
      setExplanation('No UI plan available to explain. Please generate a plan first using the Planner agent.');
      setShowModal(true);
      return;
    }

    try {
      const plan = typeof currentPlan === 'string' ? JSON.parse(currentPlan) : currentPlan;
      const prev = previousPlan ? (typeof previousPlan === 'string' ? JSON.parse(previousPlan) : previousPlan) : null;
      const explanationText = generateExplanationText(plan, prev);
      setExplanation(explanationText);
      setShowModal(true);
    } catch (error) {
      setExplanation('Error: Unable to parse the UI plan. Please check the plan format and try again.');
      setShowModal(true);
    }
  };

  const generateExplanationText = (plan, prev) => {
    let explanation = '';

    explanation += explainLayout(plan.layout);
    explanation += '\n\n';
    explanation += explainComponents(plan.components);
    explanation += '\n\n';

    if (plan.mode === 'modify' && prev) {
      explanation += explainModifications(plan, prev);
    } else {
      explanation += explainConsistency(plan);
    }

    return explanation;
  };

  const explainLayout = (layout) => {
    const explanations = {
      'single-column': 'The single-column layout was chosen for its simplicity and linear content flow. This layout provides a clear reading order and works well for forms, articles, or sequential information presentation.',
      'two-column': 'The two-column layout was selected to optimize screen real estate and create a visual hierarchy. This structure is ideal for content with primary and secondary information, allowing users to focus on main content while having supporting elements readily accessible.',
      'dashboard': 'The dashboard layout was implemented to accommodate multiple data visualization components and controls. This grid-based approach provides flexibility in arranging various widgets while maintaining visual balance and responsive behavior.'
    };

    return `Layout Choice: ${explanations[layout.type] || 'A standard layout was selected based on the content requirements.'}`;
  };

  const explainComponents = (components) => {
    let explanation = 'Component Selection:\n';

    const componentExplanations = {
      'Button': 'Buttons provide interactive elements for user actions and are essential for user engagement.',
      'Card': 'Cards create visual containers for related content, improving organization and readability.',
      'Input': 'Input fields enable data collection and user interaction with the application.',
      'Table': 'Tables organize structured data in rows and columns for easy comparison and analysis.',
      'Modal': 'Modals focus user attention on specific tasks or information without navigating away from the current context.',
      'Sidebar': 'Sidebars provide navigation or supplementary content that remains accessible while users interact with main content.',
      'Navbar': 'Navbars offer consistent navigation and branding across the application interface.',
      'Chart': 'Charts visualize data trends and patterns, making complex information more digestible.'
    };

    components.forEach((comp, index) => {
      const compExplanation = componentExplanations[comp.type] || `${comp.type} component serves a specific functional purpose in the interface.`;
      explanation += `\n- ${comp.type}: ${compExplanation}`;
    });

    return explanation;
  };

  const explainModifications = (current, previous) => {
    let explanation = 'Modifications Applied:\n';

    if (current.changes && current.changes.length > 0) {
      current.changes.forEach((change, index) => {
        explanation += `\n${index + 1}. ${change}`;
      });
    }

    explanation += '\n\nThese changes were appropriate because they directly address the user\'s modification request while maintaining the existing component structure and functionality. The modifications preserve the deterministic nature of the system by following the established patterns and component usage guidelines.';

    return explanation;
  };

  const explainConsistency = (plan) => {
    return 'UI Consistency:\n\nThe generated UI maintains consistency through standardized component usage, predictable layout patterns, and deterministic behavior. Each component follows established conventions for props, styling, and interaction patterns. This ensures that the generated interface remains stable and behaves predictably across different use cases and modifications.';
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(explanation);
  };

  return (
    <div>
      <Card title="📝 Explainer Agent">
        <p className="text-gray mb-4">
          Explains the reasoning behind UI structure and modifications.
        </p>

        <div className="mb-4">
          <label className="block mb-2 font-medium">
            Current Plan:
          </label>
          <Input
            value={typeof currentPlan === 'string' ? currentPlan : JSON.stringify(currentPlan, null, 2)}
            onChange={() => { }}
            placeholder="No plan available"
            className="input-lg json-display bg-white text-gray"
            disabled
          />
        </div>

        <div className="mb-4">
          <label className="block mb-2 font-medium">
            Previous Plan:
          </label>
          <Input
            value={previousPlan ? (typeof previousPlan === 'string' ? previousPlan : JSON.stringify(previousPlan, null, 2)) : ''}
            onChange={() => { }}
            placeholder="No previous plan available"
            className="input-lg json-display bg-white text-gray"
            disabled
          />
        </div>

        <Button onClick={generateExplanation} disabled={!currentPlan}>
          Generate Explanation
        </Button>
      </Card>

      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="UI Explanation"
      >
        <div className="mb-4">
          <Button onClick={copyToClipboard}>Copy Explanation</Button>
        </div>
        <div className="json-display h-400">
          {explanation}
        </div>
      </Modal>
    </div>
  );
}
