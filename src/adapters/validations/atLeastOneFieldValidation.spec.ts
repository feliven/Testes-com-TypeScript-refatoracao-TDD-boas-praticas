import { AtLeastOneFieldValidation } from ".";
import { MissingParamError } from "../presentations/api/errors/";

describe("AtLeastOneFieldValidation", () => {
  describe("campo único", () => {
    let sut: AtLeastOneFieldValidation;

    beforeEach(() => {
      sut = new AtLeastOneFieldValidation(["nome"]);
    });

    it("deve retornar void quando o campo está presente com valor válido", () => {
      const result = sut.validate({ nome: "João" });

      expect(result).toBeUndefined();
    });

    it("deve retornar MissingParamError quando o campo está presente mas vazio", () => {
      const result = sut.validate({ nome: "" });

      expect(result).toBeInstanceOf(MissingParamError);
    });

    it("deve incluir o nome do campo na mensagem de erro", () => {
      const result = sut.validate({ nome: "" }) as MissingParamError;

      expect(result.message).toContain("nome");
    });
  });

  describe("múltiplos campos", () => {
    let sut: AtLeastOneFieldValidation;

    beforeEach(() => {
      sut = new AtLeastOneFieldValidation(["nome", "email", "telefone"]);
    });

    it("deve retornar void quando todos os campos estão presentes com valores válidos", () => {
      const result = sut.validate({
        nome: "João",
        email: "joao@exemplo.com",
        telefone: "123456789",
      });

      expect(result).toBeUndefined();
    });

    it("deve retornar void quando ao menos um campo está presente com valor válido", () => {
      const result = sut.validate({
        nome: "João",
        email: undefined,
        telefone: null,
      });

      expect(result).toBeUndefined();
    });

    it("deve retornar MissingParamError quando um campo presente está vazio, mesmo que outros sejam válidos", () => {
      const result = sut.validate({
        nome: "",
        email: "joao@exemplo.com",
        telefone: "123456789",
      });

      expect(result).toBeInstanceOf(MissingParamError);
      expect((result as MissingParamError).message).toContain("nome");
    });

    it("deve retornar MissingParamError para o primeiro campo vazio encontrado na ordem da lista", () => {
      const result = sut.validate({
        nome: "João",
        email: "",
        telefone: "123456789",
      });

      expect(result).toBeInstanceOf(MissingParamError);
      expect((result as MissingParamError).message).toContain("email");
    });

    it("deve retornar MissingParamError referenciando o primeiro campo vazio quando há vários", () => {
      const result = sut.validate({
        nome: "",
        email: "",
        telefone: "",
      });

      expect(result).toBeInstanceOf(MissingParamError);
      expect((result as MissingParamError).message).toContain("nome");
    });

    it("deve ignorar campos extras que não estão na lista de validação", () => {
      const result = sut.validate({
        nome: "João",
        email: "joao@exemplo.com",
        telefone: "123456789",
        campoIrrelevante: "",
      });

      expect(result).toBeUndefined();
    });
  });

  describe("lista de campos vazia", () => {
    it("deve retornar void quando nenhum campo está configurado para validação", () => {
      const sut = new AtLeastOneFieldValidation([]);

      const result = sut.validate({ nome: "João" });

      expect(result).toBeUndefined();
    });
  });

  describe("casos de borda", () => {
    it("deve considerar o número 0 como valor presente e válido", () => {
      const sut = new AtLeastOneFieldValidation(["quantidade"]);

      const result = sut.validate({ quantidade: 0 });

      expect(result).toBeUndefined();
    });

    it("deve considerar false como valor presente e válido", () => {
      const sut = new AtLeastOneFieldValidation(["ativo"]);

      const result = sut.validate({ ativo: false });

      expect(result).toBeUndefined();
    });

    it("deve considerar string com apenas espaços como inválida", () => {
      const sut = new AtLeastOneFieldValidation(["nome"]);

      const result = sut.validate({ nome: "   " });

      expect(result).toBeInstanceOf(MissingParamError);
      expect((result as MissingParamError).message).toContain("nome");
    });

    it("deve distinguir entre campo ausente (null) e campo presente mas vazio (string vazia)", () => {
      const sut = new AtLeastOneFieldValidation(["nome", "apelido"]);

      // null → ausente, mas "apelido" é válido → ao menos um presente
      const resultComNulo = sut.validate({ nome: null, apelido: "Jo" });
      // "" → presente mas vazio → erro imediato
      const resultComVazio = sut.validate({ nome: "", apelido: "Jo" });

      expect(resultComNulo).toBeUndefined();
      expect(resultComVazio).toBeInstanceOf(MissingParamError);
    });
  });
});
