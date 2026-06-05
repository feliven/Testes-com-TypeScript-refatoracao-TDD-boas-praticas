import { Task } from "../../../entities/task";
import { AddTask, AddTaskModel } from "../../../usecases";
import { Validation } from "../../interfaces";
import { AddTaskController } from "./addTask";

class AddTaskStub implements AddTask {
  async add(_task: AddTaskModel): Promise<Task> {
    return Promise.resolve({
      id: "any_id",
      title: "any_title",
      description: "any_description",
      date: "30/06/2026",
    });
  }
}

class ValidationStub implements Validation {
  validate(_data: unknown): Error | void {
    return;
  }
}

describe("AddTask Controller", () => {
  test("Deve chamar AddTask com valores corretos", async () => {
    const httpRequest = {
      body: {
        title: "any_title",
        description: "any_description",
        date: "30/06/2026",
      },
    };

    const addTaskStub = new AddTaskStub();
    const addTaskController = new AddTaskController(addTaskStub, new ValidationStub());

    const addSpy = vi.spyOn(addTaskStub, "add");

    const httpResponse = await addTaskController.handle(httpRequest);

    expect(httpResponse.statusCode).toBe(201);
    expect(addSpy).toHaveBeenCalledWith({
      title: "any_title",
      description: "any_description",
      date: "30/06/2026",
    });
  });
});
