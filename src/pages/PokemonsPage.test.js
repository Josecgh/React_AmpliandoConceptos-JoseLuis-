import { fireEvent, getByTestId, render } from "@testing-library/react";
import PokemonsPage from "./PokemonsPage";
import { UserProviderWrapper } from "../context/user.context";


jest.mock("../components/PokemonList.jsx", () => {
  return {
    __esModule: true,
    default: () => <></>
  };
});
describe("Pokemons Page", () => {
  it("Hello message should be 'Hola Jose Luis", () => {
    const {getByTestId} = render(
      <UserProviderWrapper>
        <PokemonsPage />
      </UserProviderWrapper>
    );

    const userHello = getByTestId("user-hello").textContent;
    expect(userHello).toEqual("Hola Jose Luis");
  });

  it("Hello message should change to 'Hola Maria' after clicking the button", () => {
    const {getByTestId, getByRole} = render(
      <UserProviderWrapper>
        <PokemonsPage />
      </UserProviderWrapper>
    );

    const changeNameBtn = getByRole("button", { name: "Cambiar nombre"});
    fireEvent.click(changeNameBtn);

    const userHello = getByTestId("user-hello").textContent;
    expect(userHello).toEqual("Hola Maria");
  });
})