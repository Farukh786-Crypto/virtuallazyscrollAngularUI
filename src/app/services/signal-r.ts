import { Service } from '@angular/core';
import {
    HubConnection,
    HubConnectionBuilder
} from '@microsoft/signalr';
import { Post } from '../models/post';


@Service()
export class SignalR {
    private hubConnection !: HubConnection;
    private readonly storageKey = 'livePosts';

    async startConnection(): Promise<void> {
        this.hubConnection = new HubConnectionBuilder()
            .withUrl('https://localhost:7094/chatHub')
            .withAutomaticReconnect()
            .build()

        try {
            await this.hubConnection.start()
            console.log('Signal R connection Established');
        }
        catch (error) {
            console.error('SignalR Connection Error', error);
            throw error;
        }
    }

    listenForNewPost(callback: (post: Post) => void): void {
        this.hubConnection.on('newPost', (post: Post) => {
            console.log('New Posts received : ', post);
            debugger

            const existingPosts: Post[] = JSON.parse(localStorage.getItem(this.storageKey) || '[]');

            existingPosts.unshift(post);

            localStorage.setItem(this.storageKey, JSON.stringify(existingPosts));
            callback(post);
        });
    }

    async sendPost(post: any): Promise<void> {
        await this.hubConnection.invoke('SendPost', post);
    }
}
