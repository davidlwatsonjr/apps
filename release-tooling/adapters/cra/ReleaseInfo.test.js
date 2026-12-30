import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import ReleaseInfo, { UpdateNotice } from "./ReleaseInfo";

test("shows the running release and curated roadmap without navigation", async () => {
  const release = {version:"0.2.0", build:"a".repeat(40),history:[
    {version:"0.2.0",date:"2026-12-26",notes:[{type:"feature",summary:"See new releases."}]},
    {version:"0.1.0",date:"2026-12-25",notes:[]},
  ],roadmap:[{title:"New feature",summary:"A planned improvement.",status:"planned"}]};
  render(<ReleaseInfo release={release} />);
  expect(screen.getByText("v0.2.0 · aaaaaaa")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button",{name:"What's New"}));
  expect(screen.getByRole("dialog",{name:"What's New"})).toBeVisible();
  expect(screen.getByText("See new releases.")).toBeVisible();
  expect(screen.getByText("Maintenance release.")).toBeVisible();
  expect(screen.getByRole("heading",{name:"Coming Soon"})).toBeVisible();
  expect(screen.getByText("A planned improvement.")).toBeVisible();
  fireEvent.click(screen.getByRole("button",{name:"Close"}));
  await waitFor(()=>expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
});

test("update notice puts the primary action last and calls each action independently", () => {
  const callbacks = [jest.fn(), jest.fn(), jest.fn()];
  render(<UpdateNotice version="0.3.0" onHistory={callbacks[0]} onLater={callbacks[1]} onUpdate={callbacks[2]} />);
  const buttons = screen.getAllByRole("button");
  expect(buttons.map(button => button.textContent)).toEqual(["What's New", "Later", "Update now"]);
  expect(buttons[1]).toHaveClass("MuiButton-outlined");
  expect(buttons[2]).toHaveClass("MuiButton-contained");
  buttons.forEach((button, index) => {
    fireEvent.click(button);
    callbacks.forEach((callback, i) => expect(callback).toHaveBeenCalledTimes(i <= index ? 1 : 0));
  });
});
