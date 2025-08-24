"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ContactManager = void 0;
class ContactManager {
    constructor() {
        this.contacts = [];
    }
    addContact(contact) {
        if (this.contacts.some(c => c.id === contact.id)) {
            throw new Error(`Contact with id ${contact.id} already exists.`);
        }
        if (this.contacts.some(c => c.email.toLowerCase() === contact.email.toLowerCase())) {
            throw new Error(`Contact with email ${contact.email} already exists.`);
        }
        this.contacts.push({ ...contact });
        console.log(`✅ Contact added: ${contact.name} (id=${contact.id}).`);
    }
    viewContacts() {
        // Return a shallow copy to prevent external mutation
        return this.contacts.map(c => ({ ...c }));
    }
    modifyContact(id, updated) {
        const idx = this.contacts.findIndex(c => c.id === id);
        if (idx === -1) {
            throw new Error(`Contact with id ${id} does not exist.`);
        }
        const current = this.contacts[idx];
        // If ID is changing, ensure uniqueness
        if (updated.id !== undefined && updated.id !== id) {
            if (this.contacts.some(c => c.id === updated.id)) {
                throw new Error(`Contact with id ${updated.id} already exists.`);
            }
        }
        // If email is changing, ensure uniqueness
        if (updated.email && updated.email.toLowerCase() !== current.email.toLowerCase()) {
            if (this.contacts.some(c => c.email.toLowerCase() === updated.email.toLowerCase())) {
                throw new Error(`Contact with email ${updated.email} already exists.`);
            }
        }
        this.contacts[idx] = { ...current, ...updated };
        console.log(`✏️ Contact modified: id=${id}.`);
    }
    deleteContact(id) {
        const idx = this.contacts.findIndex(c => c.id === id);
        if (idx === -1) {
            throw new Error(`Contact with id ${id} does not exist.`);
        }
        const [removed] = this.contacts.splice(idx, 1);
        console.log(`🗑️ Contact deleted: ${removed.name} (id=${removed.id}).`);
    }
}
exports.ContactManager = ContactManager;
