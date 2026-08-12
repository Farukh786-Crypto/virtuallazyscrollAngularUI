import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { Postadd } from '../../services/postadd';
import { Post } from '../../models/post';
import { TableModule } from 'primeng/table';
import { ScrollerModule } from 'primeng/scroller';
import { SignalR } from '../../services/signal-r';


@Component({
  selector: 'app-display-feed',
  imports: [CommonModule, TableModule, ScrollerModule],
  templateUrl: './display-feed.html',
  styleUrl: './display-feed.scss',
})
export class DisplayFeed implements OnInit {

  private getPost = inject(Postadd);
  private signalRServide = inject(SignalR);


  public response: any;
  public postData = signal<Post[]>([]);
  readonly totalRecords = signal(100);
  public loading = false;

  async ngOnInit(): Promise<void> {

    await this.listenPost();

  }

  async listenPost(): Promise<void> {

    const storedPosts: Post[] = JSON.parse(localStorage.getItem('livePosts') || '[]');
    console.log('stored spost in localstorage', storedPosts);

    // show old and live post
    this.postData.set(storedPosts);
    // 3. Start SignalR
    await this.signalRServide.startConnection();
    // 4. Listen for future posts
    this.signalRServide.listenForNewPost((post: Post) => {
      debugger
      console.log('Live Post', post);
      // Add new post to UI
      this.postData.update(posts => [post, ...posts]);
    });
  }


  getFunction() {
    this.getPost.getFunctionUrl().subscribe({
      next: (response: any) => {
        if (response) {
          this.response = JSON.stringify(response);
        }
      },
      error: (err: any) => {
        console.error(err);
      },
      complete: () => {

      }
    })
  }

}
