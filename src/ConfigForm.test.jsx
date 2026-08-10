/** @vitest-environment jsdom */
import { describe, test, expect } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ConfigurationForm from "./form.jsx";
import "@testing-library/jest-dom";

describe("ConfigurationForm", () => {
  test("shows validation errors when submitted with empty fields", async () => {
    render(<ConfigurationForm onSubmit={async () => {}} />);

    await userEvent.click(
      screen.getByRole("button", { name: /save configuration/i }),
    );

    expect(
      await screen.findByText(/project name is required\./i),
    ).toBeInTheDocument();
    expect(screen.getByText(/api base url is required\./i)).toBeInTheDocument();
    expect(
      screen.getByText(/request timeout is required\./i),
    ).toBeInTheDocument();
  });

  test("disables the Save configuration button while submitting", async () => {
    let resolveSubmit;
    const submitPromise = new Promise((resolve) => {
      resolveSubmit = resolve;
    });

    const onSubmit = () => submitPromise;
    render(<ConfigurationForm onSubmit={onSubmit} />);

    await userEvent.type(screen.getByLabelText(/project name/i), "My Project");
    await userEvent.type(
      screen.getByLabelText(/api base url/i),
      "https://api.example.com",
    );
    await userEvent.clear(screen.getByLabelText(/request timeout/i));
    await userEvent.type(screen.getByLabelText(/request timeout/i), "30");

    const submitButton = screen.getByRole("button", {
      name: /save configuration/i,
    });
    await userEvent.click(submitButton);

    expect(submitButton).toBeDisabled();

    resolveSubmit();
    await waitFor(() => expect(submitButton).not.toBeDisabled());
  });
});
