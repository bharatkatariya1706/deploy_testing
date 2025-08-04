import {
	addDoc,
	collection,
	deleteDoc,
	doc,
	onSnapshot,
	orderBy,
	query,
	serverTimestamp,
	updateDoc,
	where,
	writeBatch,
	getDocs
} from 'firebase/firestore';
import { db } from '$lib/firebase';
import { todoStore } from '$lib/stores/todoStore';
import type { Task } from '$lib/stores/todoStore';
import type { Unsubscribe, User } from 'firebase/auth';

const tasksCollection = collection(db, 'tasks');
let unsubscribeFromTasks: Unsubscribe | null = null;

/**
 * Sets up a real-time listener for a user's tasks.
 * It automatically updates the todoStore.
 * @param user - The authenticated Firebase user.
 */
export function listenForTasks(user: User | null) {
	// Unsubscribe from any previous listener
	if (unsubscribeFromTasks) {
		unsubscribeFromTasks();
		unsubscribeFromTasks = null;
	}

	if (user) {
		const q = query(tasksCollection, where('userId', '==', user.uid), orderBy('createdAt', 'desc'));

		unsubscribeFromTasks = onSnapshot(q, (querySnapshot) => {
			const tasks: Task[] = [];
			querySnapshot.forEach((doc) => {
				const data = doc.data();
				tasks.push({
					id: doc.id,
					text: data.text,
					done: data.done,
					createdAt: data.createdAt?.toDate() ?? new Date()
				});
			});
			// Update the store with the new data from Firestore
			todoStore.set(tasks);
		});
	} else {
		// If no user, set tasks to an empty array
		todoStore.set([]);
	}
}

/**
 * Adds a new task to Firestore.
 * @param text - The content of the task.
 * @param userId - The UID of the user.
 */
export async function addTask(text: string, userId: string) {
	await addDoc(tasksCollection, {
		text: text,
		done: false,
		createdAt: serverTimestamp(),
		userId: userId
	});
}

/**
 * Deletes a task from Firestore.
 * @param id - The document ID of the task.
 */
export async function deleteTask(id: string) {
	await deleteDoc(doc(db, 'tasks', id));
}

/**
 * Deletes all tasks for a specific user from Firestore.
 * @param userId - The UID of the user whose tasks will be deleted.
 */
export async function deleteAllTasks(userId: string) {
	const q = query(tasksCollection, where('userId', '==', userId));
	const querySnapshot = await getDocs(q);

	const batch = writeBatch(db);
	querySnapshot.forEach((doc) => {
		batch.delete(doc.ref);
	});

	await batch.commit();
}

/**
 * Updates the text of a task in Firestore.
 * @param id - The document ID of the task.
 * @param newText - The new text for the task.
 */
export async function editTask(id: string, newText: string) {
	await updateDoc(doc(db, 'tasks', id), {
		text: newText
	});
}

/**
 * Toggles the 'done' status of a task in Firestore.
 * @param id - The document ID of the task.
 * @param currentStatus - The current 'done' status of the task.
 */
export async function toggleTask(id: string, currentStatus: boolean) {
	await updateDoc(doc(db, 'tasks', id), {
		done: !currentStatus
	});
}
