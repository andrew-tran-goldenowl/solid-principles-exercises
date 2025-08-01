/**
 * *****************************************
 * 📝 UNCOMMENT THE PRACTICE SECTION CODE YOU WANT BELOW AND START YOUR SOLUTION
 * *****************************************
 *
 * The following lines are currently commented out.
 * Uncomment them to start implementing your solution.
 * Happy coding! 🚀
 */

interface NotificationService {
    sendNotification(message: string): void;
}

class EmailService implements NotificationService {
    sendNotification(message: string): void {
        console.log(`Sending email with message: ${message}`);
    }
}

class SendNotification {
    constructor(private notificationService: NotificationService) {}

    sendNotification(message: string): void {
        this.notificationService.sendNotification(message);
    }
}

const notificationService = new EmailService();
const notification = new SendNotification(notificationService);
notification.sendNotification("Hello, this is a notification!");

export { EmailService, SendNotification };