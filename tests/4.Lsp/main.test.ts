import { NewFashionedPrinter, OldFashionedPrinter } from "../../Solid/4.Lsp/main";

describe("OldFashionedPrinter", () => {
    let printer: OldFashionedPrinter;

    beforeEach(() => {
        printer = new OldFashionedPrinter();
    })

    it("should print a document", () => {
        printer.print("Document 1");
    });
});

describe("NewFashionedPrinter", () => {
    let printer: NewFashionedPrinter;

    beforeEach(() => {
        printer = new NewFashionedPrinter();
    })

    it("should print a document", () => {
        printer.print("Document 1");
    });

    it("should scan a document", () => {
        printer.scan("Document 1");
    });

    it("should fax a document", () => {
        printer.fax("Document 1");
    });
});