import { fireEvent, render, screen, within } from "@testing-library/react";
import Home from "./index";
import EventList from "../../containers/Events";
import { DataProvider } from "../../contexts/DataContext";

describe("When Form is created", () => {
  it("a list of fields card is displayed", async () => {
    render(<Home />);
    await screen.findByText("Email");
    await screen.findByText("Nom");
    await screen.findByText("Prénom");
    await screen.findByText("Personel / Entreprise");
  });

  describe("and a click is triggered on the submit button", () => {
    it("the success message is displayed", async () => {
      render(<Home />);
      fireEvent(
        await screen.findByText("Envoyer"),
        new MouseEvent("click", {
          cancelable: true,
          bubbles: true,
        })
      );
      await screen.findByText("En cours");
      await screen.findByText("Message envoyé !");
    });
  });
});

jest.mock("../../contexts/DataContext", () => ({
  useData: () => ({
    data: {
      events: [
        {
          id: 1,
          title: "1 espace d’exposition",
          date: "2022-02-24",
          cover: "/img.png",
          type: "Conférence",
        },
        {
          id: 2,
          title: "Conférence #productCON",
          date: "2022-02-26",
          cover: "/img2.png",
          type: "Conférence",
        },
      ],
    },
    last: {
      id: 2,
      title: "Conférence #productCON",
      date: "2022-02-26",
      cover: "/img2.png",
      type: "Conférence",
    },
    error: null,
  }),
}));

describe("When a page is created", () => {
  it("a list of events is displayed", async () => {
    render(<EventList />);

    expect(await screen.findByText((t) => t.includes("1 espace d’exposition"))).toBeInTheDocument();

    expect(await screen.findByText((t) => t.includes("Conférence #productCON"))).toBeInTheDocument();
  });

  it("a list of people is displayed", async () => {
    render(<Home />);

    expect(await screen.findByText("Samira")).toBeInTheDocument();
    expect(await screen.findByText("Jean-baptiste")).toBeInTheDocument();
    expect(await screen.findByText("Alice")).toBeInTheDocument();
    expect(await screen.findByText("Luís")).toBeInTheDocument();
    expect(await screen.findByText("Christine")).toBeInTheDocument();
    expect(await screen.findByText("Isabelle")).toBeInTheDocument();
  });

  it("a footer is displayed", async () => {
    render(<Home />);

    const footer = screen.getByRole("contentinfo");
    expect(footer).toBeInTheDocument();

    expect(screen.getByText("Contactez-nous")).toBeInTheDocument();

    expect(screen.getByText("45 avenue de la République, 75000 Paris")).toBeInTheDocument();

    expect(screen.getByText("01 23 45 67 89")).toBeInTheDocument();

    expect(screen.getByText("contact@724events.com")).toBeInTheDocument();
  });
  it("an event card, with the last event, is displayed", () => {
    render(<Home />);

    const footer = screen.getByRole("contentinfo");

    const card = within(footer).getByTestId("card-testid");

    expect(card).toHaveTextContent("Conférence #productCON");
  });
});
