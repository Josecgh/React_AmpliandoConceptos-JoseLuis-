import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import HomePage from "./HomePage"

describe("Home Page", () => {
  it("Welcome message displays 'Bienvenido'", () => {
    const {getByTestId} = render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>
    );

    const welcomeMsg = getByTestId("welcome").textContent;
    expect(welcomeMsg).toEqual("Bienvenido");
  });
});