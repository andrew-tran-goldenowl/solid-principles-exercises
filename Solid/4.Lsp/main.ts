/**
 * *****************************************
 * 📝 UNCOMMENT THE CODE BELOW AND BEGIN YOUR SOLUTION:
 * *****************************************
 *
 * The following lines are currently commented out.
 * Uncomment them to start implementing your solution.
 * Happy coding! 🚀
 */

interface Printer {
    print(document: string): void;
}

interface Scanner {
    scan(document: string): void;
}

interface Fax {
    fax(document: string): void;
}

class OldFashionedPrinter implements Printer {
    print(document: string): void {
        console.log(`Printing document: ${document}`);
    }
}

class NewFashionedPrinter implements Printer, Scanner, Fax {
    print(document: string): void {
        console.log(`Printing document: ${document}`);
    }

    scan(document: string): void {
        console.log(`Scanning document: ${document}`);
    }

    fax(document: string): void {
        console.log(`Faxing document: ${document}`);
    }
} 

const oldPrinter = new OldFashionedPrinter();
oldPrinter.print("Document 1");

const newPrinter = new NewFashionedPrinter();
newPrinter.print("Document 2");
newPrinter.scan("Document 3");
newPrinter.fax("Document 4");

export { OldFashionedPrinter, NewFashionedPrinter };