import Stepper from "./Stepper"

const { render, screen } = require("@testing-library/react")

describe('Stepper Component', () => {
  // Step 1: RED - Write failing test for initial state
  test('should display initial counter value of 0', () => {
    render(<Stepper />);
    expect(screen.getByText('0')).toBeInTheDocument();
  });
});