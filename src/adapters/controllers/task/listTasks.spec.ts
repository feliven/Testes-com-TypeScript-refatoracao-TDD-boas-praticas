import { noContent } from "../../presentations/api/httpResponses/httpResponses";
import { ListTasksController } from "./listTasks";

describe("ListTasks Controller", () => {
  it("deve retornar 204 se lista estiver vazia", async () => {
    const sut = new ListTasksController();
    const tasks = await sut.handle({});

    expect(tasks).toEqual(noContent());
  });
});
