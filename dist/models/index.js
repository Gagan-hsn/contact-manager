"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const ContactManager_1 = require("./ContactManager");
const cm = new ContactManager_1.ContactManager();
// 1) Add contacts
cm.addContact({ id: 1, name: "Alice", email: "alice@example.com", phone: "111-111-1111" });
cm.addContact({ id: 2, name: "Bob", email: "bob@example.com", phone: "222-222-2222" });
// 2) View contacts
console.log("📒 All contacts:", cm.viewContacts());
// 3) Modify an existing contact
cm.modifyContact(2, { phone: "222-000-3333", name: "Bobby" });
console.log("🔎 After modify:", cm.viewContacts());
// 4) Delete a contact
cm.deleteContact(1);
console.log("🔎 After delete:", cm.viewContacts());
// 5) Error handling demo (modify/delete non-existent)
try {
    cm.modifyContact(999, { name: "Ghost" });
}
catch (err) {
    console.error("❌", err.message);
}
try {
    cm.deleteContact(999);
}
catch (err) {
    console.error("❌", err.message);
}
