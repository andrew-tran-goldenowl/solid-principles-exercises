import { CreditCardPayment, PayPalPayment, CashPayment } from "../../Solid/3.Lsp/main";

describe('PaymentProcessor', () => {
    let creditCardPayment: CreditCardPayment;
    let payPalPayment: PayPalPayment;
    let cashPayment: CashPayment;

    beforeEach(() => {
        creditCardPayment = new CreditCardPayment();
        payPalPayment = new PayPalPayment();
        cashPayment = new CashPayment();
    })

    test('should process credit card payment successfully', () => {
        creditCardPayment.processPayment(100);
    });

    test('should process PayPal payment successfully', () => {
        payPalPayment.processPayment(200);
    });

    test('should process cash payment successfully', () => {
        cashPayment.processPayment(50);
    });
});
