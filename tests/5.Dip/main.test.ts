import { EmailService, SendNotification } from "../../Solid/5.Dip/main";

describe("SendNotification", () => {
    let notificationService: EmailService;
    let notification: SendNotification;

    beforeEach(() => {
        notificationService = new EmailService();
        notification = new SendNotification(notificationService);
    })

    it("should send an email notification", () => {
        notification.sendNotification("Hello, this is an email notification!");
    });
});