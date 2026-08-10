import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { Postadd } from '../../services/postadd';
import { Post } from '../../models/post';
import { TableModule } from 'primeng/table';
import { ScrollerModule } from 'primeng/scroller';


@Component({
  selector: 'app-display-feed',
  imports: [CommonModule, TableModule, ScrollerModule],
  templateUrl: './display-feed.html',
  styleUrl: './display-feed.scss',
})
export class DisplayFeed implements OnInit {

  private getPost = inject(Postadd);
  public postData = signal<(Post | undefined)[]>(
    Array.from({ length: 100 })
  );
  readonly totalRecords = signal(100);
  public loading = false;

  ngOnInit(): void {
    this.passDataToLiveFeed();
  }

  loadPosts(event: any): void {
    console.log('Lazy event', event);
    const first = event.first ?? 0;
    const last = event.last ?? 0;

    const rows = last - first;
    console.log('Lazy Load', first, rows);

    this.getApprovedPosts(first, rows);
  }

  getApprovedPosts(first: any, rows: any) {
    debugger
    if (this.loading) {
      return;
    }
    this.loading = true;
    this.getPost.getApprovedPosts(first, rows).subscribe({
      next: (response: any) => {
        if (response) {
          console.log('Approved posts:', response);
          this.postData.update(posts => {

            const updatedPosts = [...posts];

            response.data.forEach((post: Post, index: number) => {

              updatedPosts[first + index] = post;

            });

            return updatedPosts;
          });
          //this.postData.set(response.data);
          this.totalRecords.set(response.totalRecords);
        }
      },
      error: (error) => {
        console.error('Error fetching approved posts:', error);
        this.loading = false;
      },
      complete: () => {
        console.log('Completed fetching approved posts.');
        this.loading = false;
      }
    })
  }

  passDataToLiveFeed() {
    // pass data to the service for live feed
    let count = 101;

    setInterval(() => {

      const newPost: Post = {
        id: count++,
        customerName: 'Sarah',
        message: 'Stand Together ❤️'
      };

      this.getPost.sendLiveFeed(newPost);

    }, 100000);


    // Listen for live posts and update the postData signal
    this.getPost.liveFeed$.subscribe({
      next: (newPost: Post) => {
        this.postData.update(posts => [newPost, ...posts]);
      }
    })
  }

}
