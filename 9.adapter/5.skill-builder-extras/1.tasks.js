console.log('Task 1')
class OldImageGallery {
    constructor(images) {
        this.images = images;
    }
    render() {
        console.log("Rendering images using OldImageGallery format");
    }
}

class NewImageGallery {
    constructor(imageList) {
        this.imageList = imageList;
    }
    display() {
        console.log("Displaying images using NewImageGallery format");
    }
}

// CMS code that needs to work with both libraries
function displayGallery(gallery) {
    gallery.render();
}

const oldGallery = new OldImageGallery(['img1.jpg', 'img2.jpg']);
displayGallery(oldGallery);

const newGallery = new NewImageGallery(['img3.jpg', 'img4.jpg']);
// displayGallery(newGallery); // This would cause an error



console.log('Task 2')

class OldNotificationSystem {
    sendNotification(message) {
        console.log("Sending notification: " + message);
    }
}

class NewNotificationSystem {
    send(message) {
        console.log("New system sending: " + message);
    }
}

function notifyUser(notificationSystem, message) {
    notificationSystem.sendNotification(message);
}

const oldNotifier = new OldNotificationSystem();
notifyUser(oldNotifier, "Welcome to our CRM!");

const newNotifier = new NewNotificationSystem();
notifyUser(newNotifier, "Welcome to our CRM!"); // This would cause an error