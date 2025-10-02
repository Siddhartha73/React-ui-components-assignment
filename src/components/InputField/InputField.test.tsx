import { render, screen, fireEvent } from "@testing-library/react";
import { InputField } from "./InputField";

describe("InputField", () => {
  it("renders with label and associates it with input", () => {
    render(<InputField label="Username" />);
    const input = screen.getByLabelText("Username");
    expect(input).toBeInTheDocument();
  });

  it("renders helper text with aria-describedby", () => {
    render(<InputField label="Email" helperText="We'll never share your email" />);
    const input = screen.getByLabelText("Email");
    const helper = screen.getByText("We'll never share your email");
    expect(helper).toBeInTheDocument();
    expect(input).toHaveAttribute("aria-describedby", helper.id);
  });

  it("renders error message with role=alert", () => {
    render(
      <InputField
        label="Password"
        invalid
        errorMessage="Password is too short"
      />
    );
    const error = screen.getByRole("alert");
    expect(error).toHaveTextContent("Password is too short");
  });

  it("allows clearing input via clear button", () => {
    const handleChange = jest.fn();
    render(<InputField label="Name" value="John" onChange={handleChange} />);
    const clearBtn = screen.getByLabelText("Clear input");
    fireEvent.click(clearBtn);
    expect(handleChange).toHaveBeenCalledWith("");
  });

  it("toggles password visibility", () => {
    render(<InputField label="Password" type="password" />);
    const toggleBtn = screen.getByLabelText("Toggle password visibility");
    expect(screen.getByLabelText("Password")).toHaveAttribute("type", "password");
    fireEvent.click(toggleBtn);
    expect(screen.getByLabelText("Password")).toHaveAttribute("type", "text");
  });
});
