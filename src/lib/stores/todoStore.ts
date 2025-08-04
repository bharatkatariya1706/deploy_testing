import { writable } from 'svelte/store';
import type { Writable } from 'svelte/store';

export type Task = {
	// Firestore uses string IDs
	id: string;
	text: string;
	done: boolean;
	createdAt: Date;
};

// The store is just a simple writable store.
// It will be populated by the Firestore 
export const todoStore: Writable<Task[]> = writable([]);
